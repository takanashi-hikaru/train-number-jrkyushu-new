const stations = {

    "熊本駅": {

        latitude: 32.7898,
        longitude: 130.6887,

        timetable: [
//鹿児島本線　博多方面
            {
                trainNo: "320M",
                time: "5:27",
                destination: "大牟田",
                note: ""
            },

            {
                trainNo: "324M",
                time: "5:54",
                destination: "大牟田",
                note: ""
            },

            {
                trainNo: "5320M",
                time: "6:04",
                destination: "大牟田",
                note: ""
            },

            {
                trainNo: "326M",
                time: "6:54",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5322M",
                time: "7:11",
                destination: "長洲",
                note: ""
            },

            {
                trainNo: "5324M",
                time: "7:29",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "328M",
                time: "7:49",
                destination: "植木",
                note: ""
            },

            {
                trainNo: "5326M",
                time: "8:01",
                destination: "長洲",
                note: ""
            },

            {
                trainNo: "試9120",
                time: "8:10",
                destination: "小総車",
                note: "疎開車KK入場試運転"
            },

            {
                trainNo: "5328M",
                time: "8:19",
                destination: "大牟田",
                note: ""
            },

            {
                trainNo: "332M",
                time: "8:30",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "4320M",
                time: "8:45",
                destination: "鳥栖",
                note: "区間快速　大牟田～鳥栖間快速"
            },

            {
                trainNo: "334M",
                time: "9:10",
                destination: "大牟田",
                note: ""
            },

            {
                trainNo: "5330M",
                time: "9:27",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5332M",
                time: "9:53",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "5334M",
                time: "10:14",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5336M",
                time: "10:46",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5338M",
                time: "11:12",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5340M",
                time: "11:44",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "342M",
                time: "12:14",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "試9320D",
                time: "12:38",
                destination: "博多",
                note: "BE220検測"
            },


            {
                trainNo: "5342M",
                time: "12:46",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5344M",
                time: "13:17",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "試9142D",
                time: "13:32",
                destination:"鳥栖",
                note: "DEC741検測"
            },

            {
                trainNo: "5346M",
                time: "13:48",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5348M",
                time: "14:18",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5350M",
                time: "14:46",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "356M",
                time: "15:23",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "358M",
                time: "15:58",
                destination: "門司港",
                note: "区間快速　二日市～福間間快速"
            },
            
            {
                trainNo: "5352M",
                time: "16:21",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5354M",
                time: "16:48",
                destination: "植木",
                note: ""
            },

            {
                trainNo: "5356M",
                time: "17:07",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5358M",
                time: "17:34",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "366M",
                time: "18:09",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5360M",
                time: "18:37",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "370M",
                time: "19:04",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "372M",
                time: "19:26",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5362M",
                time: "20:07",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "378M",
                time: "20:43",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "380M",
                time: "21:23",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5364M",
                time: "21:51",
                destination: "博多",
                note: "鳥栖にて2両増結"
            },

            {
                trainNo: "5366M",
                time: "22:31",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5368M",
                time: "23:36",
                destination: "大牟田",
                note: "熊本駅を発車する玉名方面の最終列車です。"
            },

//鹿児島本線　八代方面(おれんじ鉄道直通列車は除外)
            {
                trainNo: "6321M",
                time: "5:59",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6323M",
                time: "6:30",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6325M",
                time: "6:44",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6327M",
                time: "7:12",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5321M",
                time: "7:27",
                destination: "有佐",
                note: ""
            },

            {
                trainNo: "6329M",
                time: "7:42",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5323M",
                time: "8:01",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5325M",
                time: "8:27",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5327M",
                time: "8:48",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5329M",
                time: "9:06",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5331M",
                time: "9:39",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5333M",
                time: "10:14",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5335M",
                time: "10:41",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6331M",
                time: "11:09",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5337M",
                time: "11:40",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6333M",
                time: "12:14",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5339M",
                time: "12:33",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5341M",
                time: "12:56",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5343M",
                time: "13:29",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5345M",
                time: "13:59",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5347M",
                time: "14:27",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5349M",
                time: "14:54",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5351M",
                time: "15:33",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6335M",
                time: "15:57",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5353M",
                time: "16:22",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5355M",
                time: "16:47",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5357M",
                time: "17:11",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "5359M",
                time: "17:31",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6337M",
                time: "17:50",
                destination: "八代",
                note: ""
            },

            {
                trainNo: "6339M",
                time: "18:10",
                destination: "八代",
                note: ""
            },
        ]

    },

    "西熊本駅": {

        latitude: 32.76263888,
        longitude: 130.68305555,

        timetable: [
            //鹿児島本線　博多方面　豊肥本線　水前寺、武蔵塚方面
            {
                trainNo: "6320M",
                time: "5:42",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5320M",
                time: "6:14",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6322M",
                time: "6:32",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6324M",
                time: "6:48",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5322M",
                time: "7:02",
                destination: "長洲",
                note: ""
            },

            {
                trainNo: "6326M",
                time: "7:13",
                destination: "肥後大津",
                note: ""
            },

            {
                trainNo: "5324M",
                time: "7:21",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "6328M",
                time: "7:34",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5326M",
                time: "7:47",
                destination: "長洲",
                note: ""
            },

            {
                trainNo: "5328M",
                time: "8:01",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6330M",
                time: "8:24",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "4320M",
                time: "8:38",
                destination: "鳥栖",
                note: "区間快速　大牟田～鳥栖間快速"
            },

            {
                trainNo: "6322M",
                time: "8:59",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5330M",
                time: "9:21",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5332M",
                time: "9:44",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "5334M",
                time: "10:06",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5336M",
                time: "10:34",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5338M",
                time: "11:00",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5340M",
                time: "11:31",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6334M",
                time: "12:02",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5342M",
                time: "12:40",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5344M",
                time: "13:10",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5346M",
                time: "13:38",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5348M",
                time: "14:03",
                destination: "玉名",
                note: ""
            },

            {
                trainNo: "5350M",
                time: "14:34",
                destination: "鳥栖",
                note: ""
            },

            {
                trainNo: "6336M",
                time: "15:18",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6338M",
                time: "15:46",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5352M",
                time: "16:12",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5354M",
                time: "16:40",
                destination: "植木",
                note: ""
            },

            {
                trainNo: "5356M",
                time: "17:01",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "5358M",
                time: "17:23",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6340M",
                time: "17:50",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6342M",
                time: "18:09",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5360M",
                time: "18:31",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6344M",
                time: "18:49",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6348M",
                time: "19:28",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6350M",
                time: "19:45",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5362M",
                time: "20:01",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6352M",
                time: "20:22",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6354M",
                time: "20:50",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "6356M",
                time: "21:14",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5364M",
                time: "21:44",
                destination: "博多",
                note: ""
            },

            {
                trainNo: "5366M",
                time: "22:26",
                destination: "銀水",
                note: ""
            },

            {
                trainNo: "6358M",
                time: "22:59",
                destination: "熊本",
                note: ""
            },

            {
                trainNo: "5368M",
                time: "23:30",
                destination: "大牟田",
                note: "西熊本駅を発車する玉名方面の最終列車です。"
            },
        ]

    },

    "肥後高田駅": {

        latitude: 32.4754,
        longitude: 130.6125,

        timetable: [

            {
                trainNo: "6115D",
                time: "5:53",
                destination: "JR隈之城",
                note: "2両"
            },

            {
                trainNo: "6210D",
                time: "6:26",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6119D",
                time: "6:47",
                destination: "野田郷",
                note: "2両"
            },

            {
                trainNo: "6214D",
                time: "7:39",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6116D",
                time: "8:05",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6123D",
                time: "8:06",
                destination: "川内",
                note: "2両 二番乗り場から発車"
            },

            {
                trainNo: "8220D",
                time: "8:36",
                destination: "八代",
                note: "2両"
            },

             {
                trainNo: "6122D",
                time: "9:21",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6131D",
                time: "10:03",
                destination: "川内",
                note: "1両"
            },

            {
                trainNo: "6126D",
                time: "11:47",
                destination: "八代",
                note: "1両"
            },

            {
                trainNo: "6237D",
                time: "12:03",
                destination: "出水",
                note: "1両"
            },

            {
                trainNo: "6128D",
                time: "12:51",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6141D",
                time: "13:24",
                destination: "JR隈之城",
                note: "2両"
            },

            {
                trainNo: "6134D",
                time: "14:54",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6136D",
                time: "15:49",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6145D",
                time: "15:49",
                destination: "川内",
                note: "2両 二番乗り場から発車"
            },

            {
                trainNo: "6247D",
                time: "16:48",
                destination: "出水",
                note: "2両"
            },

            {
                trainNo: "6138D",
                time: "17:00",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6151D",
                time: "17:49",
                destination: "川内",
                note: "1両"
            },

            {
                trainNo: "6140D",
                time: "18:01",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6142D",
                time: "18:55",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6253D",
                time: "18:55",
                destination: "出水",
                note: "2両 二番乗り場から発車"
            },

            {
                trainNo: "8256D",
                time: "19:54",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "8257D",
                time: "20:11",
                destination: "出水",
                note: "2両"
            },

            {
                trainNo: "6248D",
                time: "21:00",
                destination: "JR新八代",
                note: "2両"
            },

            {
                trainNo: "6150D",
                time: "22:15",
                destination: "八代",
                note: "2両"
            },

            {
                trainNo: "6263D",
                time: "22:15",
                destination: "出水",
                note: "2両 二番乗り場から発車"
            },

        ]

    }

};
