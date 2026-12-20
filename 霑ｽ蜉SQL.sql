-- 新プロジェクトのSQL Editorで実行してください。
-- 一般ユーザー向けに、公開範囲を確認した時刻表だけを返す関数です。
create or replace function public.get_visible_train_schedules()
returns table (
  id uuid,
  service_id uuid,
  valid_from date,
  valid_to date,
  operation_dates date[],
  timetable jsonb,
  notes text,
  visibility text
)
language sql
stable
security definer
set search_path = public, auth
as $$
  select
    s.id,
    s.service_id,
    s.valid_from,
    s.valid_to,
    s.operation_dates,
    coalesce((
      select jsonb_agg(x.stop_value order by x.ordinality)
      from jsonb_array_elements(coalesce(s.timetable, '[]'::jsonb))
           with ordinality as x(stop_value, ordinality)
      where
        public.is_site_admin()
        or coalesce(x.stop_value->>'visibility', 'public') = 'public'
        or (
          auth.uid() is not null
          and coalesce(x.stop_value->>'visibility', 'public') = 'members'
        )
        or (
          auth.uid() is not null
          and coalesce(x.stop_value->>'visibility', 'public') = 'selected'
          and (
            exists (
              select 1 from public.stop_user_access sua
              where sua.schedule_id = s.id
                and sua.stop_index = (x.ordinality - 1)::integer
                and sua.user_id = auth.uid()
            )
            or exists (
              select 1 from public.stop_group_access sga
              join public.member_group_members mgm on mgm.group_id = sga.group_id
              where sga.schedule_id = s.id
                and sga.stop_index = (x.ordinality - 1)::integer
                and mgm.user_id = auth.uid()
            )
          )
        )
    ), '[]'::jsonb) as timetable,
    s.notes,
    s.visibility
  from public.train_schedules s
  where
    public.is_site_admin()
    or s.visibility = 'public'
    or (auth.uid() is not null and s.visibility = 'members')
    or (
      auth.uid() is not null
      and s.visibility = 'selected'
      and (
        exists (
          select 1 from public.schedule_user_access sua
          where sua.schedule_id = s.id and sua.user_id = auth.uid()
        )
        or exists (
          select 1 from public.schedule_group_access sga
          join public.member_group_members mgm on mgm.group_id = sga.group_id
          where sga.schedule_id = s.id and mgm.user_id = auth.uid()
        )
      )
    );
$$;

revoke all on function public.get_visible_train_schedules() from public;
grant execute on function public.get_visible_train_schedules() to anon, authenticated;

-- 管理者が会員一覧を閲覧できるようにする（既存ポリシーがあっても安全に追加）。
drop policy if exists "admins_read_all_member_profiles" on public.member_profiles;
create policy "admins_read_all_member_profiles"
on public.member_profiles for select
using (public.is_site_admin());
