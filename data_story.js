const STORY_DATA = {
    // 主線劇情
    main: [
        {
            id: "main_s1_1",
            chapterNumber: "001",
            name: "至少幫我塗點果醬",
            episodes: [
                { epNumber: "第1節", title: "序章", youtubeId: "_azTVTZ6XhU" },
                { epNumber: "第2節", title: "女王與教主", youtubeId: "Dc1X7qcqgFg" },
                { epNumber: "第3節", title: "修養錄揭露", youtubeId: "yLeRVGUOWZM" },
                { epNumber: "第4節", title: "魔法(?)師艾舒爾", youtubeId: "lkNL--QusJM" },
                { epNumber: "第5節", title: "探險家瑪麗", youtubeId: "OaQ40Cb7jYs" },
                { epNumber: "第6節", title: "收藏家瑪約", youtubeId: "hkpQ4A-pYEg" },
                { epNumber: "第7節", title: "逆轉叛亂", youtubeId: "AEcXWfWRqmk" },
                { epNumber: "第8節", title: "被叛亂逆轉", youtubeId: "a3gqSM0RHgI" }
            ]
        },
        {
            id: "main_s1_2",
            chapterNumber: "002",
            name: "獸糧大團結",
            episodes: [
                { epNumber: "第1節", title: "冷酷的開罐器", youtubeId: "FcU9N7orymo" },
                { epNumber: "第2節", title: "班尼，所向披靡", youtubeId: "VM0u38gJoDQ" },
                { epNumber: "第3節", title: "世界上沒有壞奶油", youtubeId: "aUZ9wkogy3k" },
                { epNumber: "第4節", title: "藥物女王", youtubeId: "zT0wEV_XB0M" },
                { epNumber: "第5節", title: "反對獸糧黨的反擊", youtubeId: "XYHm4ouJ9nM" },
                { epNumber: "第6節", title: "固執與偏見", youtubeId: "77ayeAgGCyE" },
                { epNumber: "第7節", title: "暴風後的喧鬧", youtubeId: "U53URCynXsc" }
            ]
        },
        {
            id: "main_s1_3",
            chapterNumber: "003",
            name: "慘劇的教訓",
            episodes: [
                { epNumber: "第1節", title: "教科書式入場方法", youtubeId: "Wlgev9XaXno" },
                { epNumber: "第2節", title: "結巴指南", youtubeId: "8EjW9jQh7ms" },
                { epNumber: "第3節", title: "市長、秘書、士兵、間諜", youtubeId: "wSYa53u9D2Y" },
                { epNumber: "第4節", title: "自由交流", youtubeId: "NBKRDm4s3UA" },
                { epNumber: "第5節", title: "D-Day零時", youtubeId: "Dy5f5n2g84w" },
                { epNumber: "第6節", title: "大姐姐", youtubeId: "vJNOxGzPlQ0" },
                { epNumber: "第7節", title: "正義將至", youtubeId: "spToMD9_ZV0" }
            ]
        },
        {
            id: "main_s1_4",
            chapterNumber: "004",
            name: "王國爆炸前5分鐘",
            episodes: [
                { epNumber: "第1節", title: "苦澀的同伴", youtubeId: "SjeYQ64bOMU" },
                { epNumber: "第2節", title: "魔女的巫術", youtubeId: "NyzPNp6ZcKo" },
                { epNumber: "第3節", title: "佩佩的祕密活動", youtubeId: "VWSWPtjKj3k" },
                { epNumber: "第4節", title: "真誠的計畫", youtubeId: "EHDMeSSav3I" },
                { epNumber: "第5節", title: "破曉的號角聲", youtubeId: "xIO6TPuvXUA" },
                { epNumber: "第6節", title: "單挑是過時的想法", youtubeId: "yy3aapFtK_c" },
                { epNumber: "第7節", title: "暫時找回的和平", youtubeId: "iWH79_FSkxA" }
            ]
        },
        {
            id: "main_s1_5",
            chapterNumber: "005",
            name: "圍觀隔離火災",
            episodes: [
                { epNumber: "第1節", title: "精靈會騙你兩次", youtubeId: "dQZ2hctRnoM" },
                { epNumber: "第2節", title: "不安的同盟", youtubeId: "0TOV5sa_4yU" },
                { epNumber: "第3節", title: "無風不起浪", youtubeId: "nIIlUIZkVn0" },
                { epNumber: "第4節", title: "一半是真心的", youtubeId: "nwvwA79y_Hg" },
                { epNumber: "第5節", title: "滅火隊", youtubeId: "9QsVa4xc71g" },
                { epNumber: "第6節", title: "尾聲", youtubeId: "eDSGBAFahJk" }
            ]
        },
        {
            id: "main_s1_6",
            chapterNumber: "006",
            name: "三拜九叩",
            episodes: [
                { epNumber: "第1節", title: "再次迎來的春天", youtubeId: "06onN-6zZGQ" },
                { epNumber: "第2節", title: "不怎麼樣的謎團", youtubeId: "8ZdA9LYMovc" },
                { epNumber: "第3節", title: "名為艾利亞斯的巨大密室", youtubeId: "_74VuvXpAL0" },
                { epNumber: "第4節", title: "水印水上樂園", youtubeId: "junnfHcdxCU" },
                { epNumber: "第5節", title: "深陷地底", youtubeId: "tkDdNZxRgL8" },
                { epNumber: "第6節", title: "如火的關係", youtubeId: "6AQGj5646-A" },
                { epNumber: "第7節", title: "秘密保鏢", youtubeId: "pcHl_nnBy8U" },
                { epNumber: "第8節", title: "風的力量", youtubeId: "lBIRtJkgZ54" },
                { epNumber: "第9節", title: "捕風者", youtubeId: "4K0e89rI3rc" },
                { epNumber: "第10節", title: "靈感應", youtubeId: "3pn0OY7xDDA" }
            ]
        },
        {
            id: "main_s1_7",
            chapterNumber: "007",
            name: "藤條是最好的解方",
            episodes: [
                { epNumber: "第1節", title: "沒有夢的夢想隊", youtubeId: "ZqGvMys3KEQ" },
                { epNumber: "第2節", title: "命運的沼澤", youtubeId: "-CrtMuGNesA" },
                { epNumber: "第3節", title: "身分認同危機", youtubeId: "TM60yQq862E" },
                { epNumber: "第4節", title: "南瓜教主", youtubeId: "YDmzGujUmd4" },
                { epNumber: "第5節", title: "間諜行動", youtubeId: "NnogREG5lkQ" },
                { epNumber: "第6節", title: "真正的冰冷者", youtubeId: "k_W7-FfHncI" },
                { epNumber: "第7節", title: "琳的世界", youtubeId: "GpLNdSjgYAA" },
                { epNumber: "第8節", title: "主人影子的世界", youtubeId: "-UecomYhWhs" },
                { epNumber: "第9節", title: "影子遊戲", youtubeId: "QKmW_wgQ6LU" },
                { epNumber: "第10節", title: "該忘記的和忘記的", youtubeId: "XE9UbLho2jU" }
            ]
        },
        {
            id: "main_s1_8",
            chapterNumber: "008",
            name: "發‧電‧廠",
            episodes: [
                { epNumber: "第1節", title: "地底下的頹廢音樂", youtubeId: "aSZQyemUA-U" },
                { epNumber: "第2節", title: "見風轉舵的商人", youtubeId: "XshdOtFLFp4" },
                { epNumber: "第3節", title: "翡翠螺栓", youtubeId: "tqkvGDwljEQ" },
                { epNumber: "第4節", title: "鍛鍊過的寶石", youtubeId: "PE6prIxqK0s" },
                { epNumber: "第5節", title: "逆行排名", youtubeId: "LKtLUfvV50M" },
                { epNumber: "第6節", title: "奔跑吧，社畜", youtubeId: "OYnoMb0sSZE" },
                { epNumber: "第7節", title: "鑽石切割機", youtubeId: "HmgE0seC8zY" },
                { epNumber: "第8節", title: "唯一的真王", youtubeId: "6rLsgEDJiaM" }
            ]
        },
        {
            id: "main_s1_9",
            chapterNumber: "009",
            name: "最後一刻的逆轉",
            episodes: [
                { epNumber: "第1節", title: "強襲魔女", youtubeId: "JrW0l6TFFA8" },
                { epNumber: "第2節", title: "叛徒的叛徒", youtubeId: "nfCV7jtw6aQ" },
                { epNumber: "第3節", title: "腹黑的攝政王", youtubeId: "HZZCugLPA2s" },
                { epNumber: "第4節", title: "反突擊症候群", youtubeId: "N25D_XsaGXM" },
                { epNumber: "第5節", title: "可可的樂園", youtubeId: "lLcXqk3G5jw" },
                { epNumber: "第6節", title: "宮殿的秘密", youtubeId: "VvbyurB1s2E" },
                { epNumber: "第7節", title: "叛徒的叛徒的叛徒", youtubeId: "8WaSShhsKyA" },
                { epNumber: "第8節", title: "魔女童話", youtubeId: "bOS51EalqAg" },
                { epNumber: "第9節", title: "真正的和平", youtubeId: "EHsICkCrSMY" }
            ]
        },
        {
            id: "main_s1_sp1",
            chapterNumber: "SP1",
            name: "回顧與祈禱",
            episodes: [
                { epNumber: "第1節", title: "回憶錄：同病相憐", youtubeId: "XN1AmmWiCAs" },
                { epNumber: "第2節", title: "回憶錄：糖果流氓", youtubeId: "VN3xTNtLgHs" },
                { epNumber: "第3節", title: "回憶錄：信仰的一擊", youtubeId: "luJ6S1CLrKo" },
                { epNumber: "第4節", title: "回憶錄：淺眠", youtubeId: "l3J2hGfI_cY" },
                { epNumber: "第5節", title: "回憶錄：心靈的恩師", youtubeId: "9SbEwwPHRKU" },
                { epNumber: "第6節", title: "夢中的祈禱：午睡", youtubeId: "0ZTivuMdia4" },
                { epNumber: "第7節", title: "夢中的祈禱：新綻之花", youtubeId: "pAYiCBMB5bc" },
                { epNumber: "第8節", title: "夢中的祈禱：敷衍的日記", youtubeId: "znLtbYn7N50" },
                { epNumber: "第9節", title: "夢中的祈禱：祭司修行錄", youtubeId: "GWi23w_4Jcw" },
                { epNumber: "第10節", title: "夢中的祈禱：我可愛的命運", youtubeId: "0yPTOSv6Lv0" }
            ]
        },
        {
            id: "main_s1_sp2",
            chapterNumber: "SP2",
            name: "學園鬧翻天",
            episodes: [
                { epNumber: "第1節", title: "求學之地", youtubeId: "5boY6VBtSss" },
                { epNumber: "第2節", title: "表現自然", youtubeId: "3MXVHM1kEnI" },
                { epNumber: "第3節", title: "我要學壞了", youtubeId: "NLGrUpjfnyE" },
                { epNumber: "第4節", title: "催淚課堂", youtubeId: "iwJP2A74Dpc" },
                { epNumber: "第5節", title: "校鐘響起的傍晚", youtubeId: "q1dtw3o0K4w" },
                { epNumber: "第6節", title: "秘密輔導教室", youtubeId: "_OeWu5lPIwI" },
                { epNumber: "第7節", title: "突破校門", youtubeId: "bJBwDL4iwoI" },
                { epNumber: "第8節", title: "奇奇妙妙高中", youtubeId: "3tylvekWNF4" },
                { epNumber: "第9節", title: "女王變身無罪", youtubeId: "eKaYWZvlqVk" },
                { epNumber: "第10節", title: "回學校的路上", youtubeId: "YpWgyV3NZk8" }
            ]
        },
        {
            id: "main_s2_1",
            chapterNumber: "S2_001",
            name: "零分共同體",
            episodes: [
                { epNumber: "第1節", title: "經典課堂時間", youtubeId: "JA3e517fG34" },
                { epNumber: "第2節", title: "軟蛇", youtubeId: "N6bj7JfsIKI" },
                { epNumber: "第3節", title: "蛇走過的故事", youtubeId: "9rJJ56W3sa4" },
                { epNumber: "第4節", title: "零分拍檔", youtubeId: "87fpWrC61Jo" },
                { epNumber: "第5節", title: "才不要不合格", youtubeId: "EomXqr3kXg8" },
                { epNumber: "第6節", title: "離家出走的心", youtubeId: "0SMhTv6zmuA" },
                { epNumber: "第7節", title: "才不要假期補課", youtubeId: "2NjESwwMZjs" }
            ]
        },
    ],
    // 活動劇情
    event: [
        {
            id: "event_034",
            chapterNumber: "034",
            name: "記憶中漂泊的旅者",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "ggb9E8RfA_A" }
            ]
        },
        {
            id: "event_033",
            chapterNumber: "033",
            name: "派對中的祝福與安慰",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "yfNK9pRY0M0" },
                { epNumber: "第1節", title: "派對的序章", youtubeId: "tEVewAwehjI" },
                { epNumber: "第2節", title: "派對要開始囉！", youtubeId: "AW1gWIaUcsI" },
                { epNumber: "第3節", title: "派對搞砸了！", youtubeId: "4dFna5MbThI" },
                { epNumber: "第4節", title: "獻給手作鬧鐘的派對", youtubeId: "yziY0XApMCI" },
                { epNumber: "第5節", title: "獻給夾爪的派對", youtubeId: "1MNR-luIgTs" },
                { epNumber: "第6節", title: "獻給麵包老闆王冠的派對", youtubeId: "M4VZajenhtY" },
                { epNumber: "第7節", title: "獻給妳和我的派對", youtubeId: "ZLakyEe7Yrg" },
                { epNumber: "第8節", title: "獻給大家的派對", youtubeId: "Vjpv5n2GoBQ" }
            ]
        },
        {
            id: "event_032",
            chapterNumber: "032",
            name: "有罪！英雄審判日！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Vg2UGAHjQ9s" },
                { epNumber: "第1節", title: "正義的獅子", youtubeId: "aokXELn1btE" },
                { epNumber: "第2節", title: "飢餓的獅子", youtubeId: "nJXC1O1iSvE" },
                { epNumber: "第3節", title: "誘惑的獅子", youtubeId: "eDb4nVdQ6rk" },
                { epNumber: "第4節", title: "後悔的獅子", youtubeId: "K_tGoB5J31s" },
                { epNumber: "第5節", title: "決心與獅子", youtubeId: "_cAru6eVV5c" },
                { epNumber: "第6節", title: "審判的獅子", youtubeId: "3qFxxk7fqdU" },
                { epNumber: "第7節", title: "寬恕與獅子", youtubeId: "PLcF4moPHZw" }
            ]
        },
        {
            id: "event_031",
            chapterNumber: "031",
            name: "機智的女僕生活",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "HFAdni1bu8k" },
                { epNumber: "第1節", title: "斯皮奇，決定逃跑", youtubeId: "aARo9vB-SJc" },
                { epNumber: "第2節", title: "斯皮奇，決定當可麗餅", youtubeId: "Zzwyc6iUtg4" },
                { epNumber: "第3節", title: "斯皮奇，決定打掃", youtubeId: "Je_41sLHM5I" },
                { epNumber: "第4節", title: "斯皮奇，終於明白了", youtubeId: "YxfooUv2Fag" },
                { epNumber: "第5節", title: "斯皮奇，決定用南瓜", youtubeId: "657_ls1Wsoo" },
                { epNumber: "第6節", title: "斯皮奇，決定當女僕", youtubeId: "q3NiXvNRXVI" },
                { epNumber: "第7節", title: "斯皮奇，成為女僕", youtubeId: "GuHnktEMGeM" }
            ]
        },
        {
            id: "event_030",
            chapterNumber: "030",
            name: "篡奪與脫序之間",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "M62O1z6ajLk" },
                { epNumber: "第1節", title: "最後的進擊", youtubeId: "LP1rtT-OhNs" },
                { epNumber: "第2節", title: "無聲的進擊", youtubeId: "RWnPL85oHLU" },
                { epNumber: "第3節", title: "意志的進擊", youtubeId: "2Bbiyf1GJVE" },
                { epNumber: "第4節", title: "真心的進擊", youtubeId: "9MqAhV8-TD8" },
                { epNumber: "第5節", title: "朝王座進擊", youtubeId: "x-dVTVApaTw" },
                { epNumber: "第6節", title: "笨蛋的進擊", youtubeId: "XqBHbPVBA0k" },
                { epNumber: "第7節", title: "淚水的進擊", youtubeId: "hcjujJU_k9U" }
            ]
        },
        {
            id: "event_029",
            chapterNumber: "029",
            name: "乘浪而來的企鵝人",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "K-NtiLSm8Ow" },
                { epNumber: "第1節", title: "艾利亞斯冒險", youtubeId: "1WwKqjvxYq4" },
                { epNumber: "第2節", title: "疑點重重的冒險", youtubeId: "rBoyt-5LtPA" },
                { epNumber: "第3節", title: "管制區冒險", youtubeId: "POy2tFe5HVY" },
                { epNumber: "第4節", title: "憂鬱的冒險", youtubeId: "B7o4EYAGUX0" },
                { epNumber: "第5節", title: "半露營冒險", youtubeId: "yjdim9ki9a4" },
                { epNumber: "第6節", title: "問題滿滿的冒險", youtubeId: "fVldW7pIgBA" },
                { epNumber: "第7節", title: "友情中的冒險", youtubeId: "jIIHKMn-d-s" }
            ]
        },
        {
            id: "event_028",
            chapterNumber: "028",
            name: "妄想狂大騷動",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "DO3gvA002gs" },
                { epNumber: "第1節", title: "海莉與異形怪物", youtubeId: "QHIzkjJFoX8" },
                { epNumber: "第2節", title: "海莉與非法實驗", youtubeId: "RvqtuNezbjs" },
                { epNumber: "第3節", title: "海莉與緊急廣播", youtubeId: "c9NLXpcdlwA" },
                { epNumber: "第4節", title: "海莉與治療劑", youtubeId: "Ir4ITLTdzSo" },
                { epNumber: "第5節", title: "海莉與殭屍女王", youtubeId: "WWO6xlAFcjk" },
                { epNumber: "第6節", title: "海莉與失憶", youtubeId: "trTwNR86Xcw" },
                { epNumber: "第7節", title: "海莉與雷射療法", youtubeId: "WH-Aw1rX0wc" }
            ]
        },
        {
            id: "event_027",
            chapterNumber: "027",
            name: "為誰祈禱",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Odz_0FRWgRI" },
                { epNumber: "第1節", title: "從地下醒來", youtubeId: "2LrXGvhUCk0" },
                { epNumber: "第2節", title: "甦醒的信仰", youtubeId: "2BKmlv6ryv8" },
                { epNumber: "第3節", title: "主人與信仰", youtubeId: "wAtoyXpYbU0" },
                { epNumber: "第4節", title: "受考驗的信仰", youtubeId: "OpP2j8qg1eE" },
                { epNumber: "第5節", title: "受傷的信仰", youtubeId: "bRoug1YYj5I" },
                { epNumber: "第6節", title: "迷惘中的信仰", youtubeId: "gZ0YwRvMSLY" },
                { epNumber: "第7節", title: "你一路累積的信仰", youtubeId: "OHbxfI6ZBsE" },
                { epNumber: "第8節", title: "準備好的信仰", youtubeId: "tKRLblgWbHo" },
                { epNumber: "第9節", title: "動搖的信仰", youtubeId: "jXhTFPuU-wI" },
                { epNumber: "第10節", title: "盲目的信仰", youtubeId: "NaVlBvAISjQ" },
                { epNumber: "第11節", title: "並肩同行的信仰", youtubeId: "0ViL3Kyfxig" },
                { epNumber: "第12節", title: "失控的信仰", youtubeId: "FmPGTVcmdgI" },
                { epNumber: "第13節", title: "錯誤的信仰", youtubeId: "oBDrwsfDBSw" },
                { epNumber: "第14節", title: "重生的信仰", youtubeId: "ZkJeqaAdb2g" }
            ]
        },
        {
            id: "event_026",
            chapterNumber: "026",
            name: "無處可去的書籤",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "v6-Zhe4qM6c" },
                { epNumber: "第1節", title: "被抓到把柄的紀錄", youtubeId: "AMCdfejk34g" },
                { epNumber: "第2節", title: "幽靈的紀錄", youtubeId: "YsrGl9jTRvA" },
                { epNumber: "第3節", title: "獸人的紀錄", youtubeId: "31PiPUP4zVs" },
                { epNumber: "第4節", title: "妖精的紀錄", youtubeId: "h_IMoq879zk" },
                { epNumber: "第5節", title: "錯誤的紀錄", youtubeId: "LDPejz0jl4o" },
                { epNumber: "第6節", title: "教主的紀錄", youtubeId: "XCx-bE8fNiQ" },
                { epNumber: "第7節", title: "提問的紀錄", youtubeId: "GQ0Yptxa8AQ" },
                { epNumber: "第8節", title: "我的紀錄", youtubeId: "495rUi8IM3Y" },
                { epNumber: "第9節", title: "告白的紀錄", youtubeId: "0rBMRMXFcA8" },
                { epNumber: "第10節", title: "日記本的紀錄", youtubeId: "ZA4li2LJ8bM" }
                
            ]
        },
        {
            id: "event_025",
            chapterNumber: "025",
            name: "即使閃閃發光的未必都是黃金",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Ks-W4FGbugc" }
            ]
        },
        {
            id: "event_024",
            chapterNumber: "024",
            name: "冰封的你的名字之上",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "LZ-xDYirVIo" }
            ]
        },
        {
            id: "event_023",
            chapterNumber: "023",
            name: "奇奇妙妙羅蕾特連結",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "1Ys1SATOJwE" },
                { epNumber: "第1節", title: "惡夢中的馬戲團", youtubeId: "WOqH3FXiZdA" },
                { epNumber: "第2節", title: "剪裁的馬戲團    ", youtubeId: "7Uk3cjr5i90h" },
                { epNumber: "第3節", title: "閒聊中的馬戲團", youtubeId: "HriLjWOh1Wg" },
                { epNumber: "第4節", title: "沒有反轉的馬戲團", youtubeId: "IVQzC79WjRI" },
                { epNumber: "第5節", title: "木偶馬戲團", youtubeId: "xPef3f9342A" },
                { epNumber: "第6節", title: "月光下的馬戲團", youtubeId: "rQ3SJsNjhVM" },
                { epNumber: "第7節", title: "世界中的馬戲團", youtubeId: "vbMS01-3RYg" }
            ]
        },
        {
            id: "event_022",
            chapterNumber: "022",
            name: "艾利亞斯奧德賽",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "YrVjAgHWofQ" },
                { epNumber: "第1節", title: "艾利亞斯之主", youtubeId: "oSjWGK52AUo" },
                { epNumber: "第2節", title: "英雄的第一個寶物", youtubeId: "TeEsHUmLVcQ" },
                { epNumber: "第3節", title: "英雄的第二個寶物", youtubeId: "eCDL3ecO5eo" },
                { epNumber: "第4節", title: "英雄的第三個寶物", youtubeId: "h2wOEyZsiNQ" },
                { epNumber: "第5節", title: "英雄的第四個寶物", youtubeId: "wP9rMfmeRh4" },
                { epNumber: "第6節", title: "英雄的第五個寶物", youtubeId: "2DmbxSoz0S8" },
                { epNumber: "第7節", title: "英雄的最後一個寶物", youtubeId: "LR5G5_MAOmY" }
            ]
        },
        {
            id: "event_021",
            chapterNumber: "021",
            name: "午夜木偶",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "_t-1mARoqUc" },
                { epNumber: "第1節", title: "玩偶的詛咒", youtubeId: "8aV7wHUYyrc" },
                { epNumber: "第2節", title: "玩偶之家", youtubeId: "qLeQY717yeo" },
                { epNumber: "第3節", title: "玩偶的第一個考驗", youtubeId: "FVIpreN2lcU" },
                { epNumber: "第4節", title: "玩偶的第二個考驗", youtubeId: "BxaT6zUE_Hk" },
                { epNumber: "第5節", title: "玩偶的新主人", youtubeId: "rVr0CVNCx40" },
                { epNumber: "第6節", title: "玩偶的真面目", youtubeId: "ZwU39D_pKqM" },
                { epNumber: "第7節", title: "玩偶的真正主人", youtubeId: "C8VuVeCDQc8" }
            ]
        },
        {
            id: "event_020",
            chapterNumber: "020",
            name: "總有一天會再次到來的時機",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "YkwSPPwqZuc" },
                { epNumber: "第1節", title: "時間的意志", youtubeId: "wFHZG9Jw0v0" },
                { epNumber: "第2節", title: "迷失時空", youtubeId: "3UrbYrURkuc" },
                { epNumber: "第3節", title: "倒轉時間", youtubeId: "5P1Hb0sRXzI" },
                { epNumber: "第4節", title: "中場休息", youtubeId: "9Jsi8jdkDW0" },
                { epNumber: "第5節", title: "就在此刻", youtubeId: "8mtbytr5lUM" },
                { epNumber: "第6節", title: "時空戰警", youtubeId: "Ex-dlpz0ByQ" },
                { epNumber: "第7節", title: "時間連續體", youtubeId: "rmHin8v4wSs" }
            ]
        },
        {
            id: "event_019",
            chapterNumber: "019",
            name: "半個世界的格羅夫",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "VpskLXBaPF8" },
                { epNumber: "第1節", title: "暗網之王，駭客", youtubeId: "_QGzXrWGRAk" },
                { epNumber: "第2節", title: "無計畫無節制的駭客", youtubeId: "0W21VDgYgzg" },
                { epNumber: "第3節", title: "祕密場所的駭客", youtubeId: "dFpN0eS_EVU" },
                { epNumber: "第4節", title: "真誠的友善駭客", youtubeId: "-NZT7L5MUsg" },
                { epNumber: "第5節", title: "駭入幸福", youtubeId: "_RMVps7AwQM" },
                { epNumber: "第6節", title: "駭入妳的本心", youtubeId: "1NbDOj4iHJ0" },
                { epNumber: "第7節", title: "破解生活駭客", youtubeId: "rK5qarHew2o" }
            ]
        },
        {
            id: "event_018",
            chapterNumber: "018",
            name: "縫向樂園",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "TpTdNEqNidg" },
                { epNumber: "第1節", title: "被趕走的玩偶師", youtubeId: "UqRd-ENI2vQ" },
                { epNumber: "第2節", title: "街頭的玩偶師", youtubeId: "RaWjcQnHAAU" },
                { epNumber: "第3節", title: "孤獨的玩偶師", youtubeId: "dNijvCBsglE" },
                { epNumber: "第4節", title: "咒語與玩偶師", youtubeId: "XhAWMhQ0Rhk" },
                { epNumber: "第5節", title: "熱情的玩偶師", youtubeId: "mVROYbVsvW8" },
                { epNumber: "第6節", title: "暴風中的玩偶師", youtubeId: "kZdrJU0W3aY" },
                { epNumber: "第7節", title: "樂土的玩偶師", youtubeId: "HaaEv_4gUIQ" }
            ]
        },
        {
            id: "event_017",
            chapterNumber: "017",
            name: "甜蜜苦澀的花園生活",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "krlsd4PKUco" },
                { epNumber: "第1節", title: "被盜的花園", youtubeId: "u_BmuhqTz1A" },
                { epNumber: "第2節", title: "甜美的花園", youtubeId: "DajsnKfRiWs" },
                { epNumber: "第3節", title: "線索的花園", youtubeId: "LgLvk5C0IZU" },
                { epNumber: "第4節", title: "袐密的花園", youtubeId: "eUuk3tjintI" },
                { epNumber: "第5節", title: "鑰匙的花園", youtubeId: "wVptI0U9M2Q" },
                { epNumber: "第6節", title: "牽手的花園", youtubeId: "BquXVRiYPTo" },
                { epNumber: "第7節", title: "你和我的花園", youtubeId: "yrvaWrOt47w" }
            ]
        },
        {
            id: "event_016",
            chapterNumber: "016",
            name: "凝結記憶的池塘",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Zuo9TFdWPR4" },
                { epNumber: "第1節", title: "魔靈山的毛毛雨", youtubeId: "LtT1JybFvVQ" },
                { epNumber: "第2節", title: "魔靈洞穴的毛毛雨", youtubeId: "cLWT5FXIBk0" },
                { epNumber: "第3節", title: "獨自落下的毛毛雨", youtubeId: "TaJUtPXT6ls" },
                { epNumber: "第4節", title: "思念中的毛毛雨", youtubeId: "7jpveM8CitI" },
                { epNumber: "第5節", title: "姊姊家的毛毛雨", youtubeId: "mUTH7on_4fo" },
                { epNumber: "第6節", title: "記憶中的毛毛雨", youtubeId: "BTn56Lonp0s" },
                { epNumber: "第7節", title: "夢醒時分的毛毛雨", youtubeId: "Lh_19CQhAoQ" }
            ]
        },
        {
            id: "event_015",
            chapterNumber: "015",
            name: "大膽放肆的驚魂聖誕",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Jp0du7PxzGM" },
                { epNumber: "第1節", title: "惡夢自動販賣機與瑟琳娜", youtubeId: "SdPEU2mWgm8" },
                { epNumber: "第2節", title: "大樹與瑟琳娜", youtubeId: "suciNW8YRL0" },
                { epNumber: "第3節", title: "間諜與瑟琳娜", youtubeId: "XJvFSiyGpBE" },
                { epNumber: "第4節", title: "鹿？與瑟琳娜", youtubeId: "zlz3oo3UBgg" },
                { epNumber: "第5節", title: "魔靈與瑟琳娜", youtubeId: "wPAnlyOZhfo" },
                { epNumber: "第6節", title: "毛毛雨與瑟琳娜", youtubeId: "mIZNQDEkB7g" },
                { epNumber: "第7節", title: "聖誕節的瑟琳娜", youtubeId: "M50Btrn2Ywc" }
            ]
        },
        {
            id: "event_014",
            chapterNumber: "014",
            name: "黑幫無王國",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "PmmcCvdQopw" },
                { epNumber: "第1節", title: "歸來的黑幫", youtubeId: "ygO7ZztZI_A" },
                { epNumber: "第2節", title: "重操舊業的黑幫", youtubeId: "8ZZFmDu-Hd0" },
                { epNumber: "第3節", title: "教團的黑幫", youtubeId: "n86NCtyZIh0" },
                { epNumber: "第4節", title: "金主與黑幫", youtubeId: "eDrKEkkM_qs" },
                { epNumber: "第5節", title: "黃金與黑幫", youtubeId: "EgQdMnWEuT4" },
                { epNumber: "第6節", title: "三角黑幫", youtubeId: "hbYaTkKNoMo" },
                { epNumber: "第7節", title: "夢想中的黑幫", youtubeId: "VtovfuDE6MQ" }
            ]
        },
        {
            id: "event_013",
            chapterNumber: "013",
            name: "夢想永恆的電綿羊",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "t_6ZdAN4CVQ" },
                { epNumber: "第1節", title: "遺棄之地的夢", youtubeId: "-PKlldZG2tM" },
                { epNumber: "第2節", title: "失敗者的夢", youtubeId: "ZzVhc3jbEz4" },
                { epNumber: "第3節", title: "流亡的夢", youtubeId: "L_vaqieiJIw" },
                { epNumber: "第4節", title: "援助者的夢", youtubeId: "Pn7abW8ibVw" },
                { epNumber: "第5節", title: "黑暗的夢", youtubeId: "qY86nMLZ6u0" },
                { epNumber: "第6節", title: "願望之夢", youtubeId: "xk1LlHd4vFw" },
                { epNumber: "第7節", title: "永遠做夢的人", youtubeId: "pIw9Qf-JCPo" }
            ]
        },
        {
            id: "event_012",
            chapterNumber: "012",
            name: "奔跑！憤怒的快遞！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "7cIYSvOHeUM" },
                { epNumber: "第1節", title: "英雄傳令官修帕", youtubeId: "D_CyigEQxYU" },
                { epNumber: "第2節", title: "羊羮失業者修帕", youtubeId: "Q-kZnE3QBD8" },
                { epNumber: "第3節", title: "鐵匠和修帕", youtubeId: "aC6zL6B_UW0" },
                { epNumber: "第4節", title: "復仇之火與修帕", youtubeId: "JsnlO3eUMfc" },
                { epNumber: "第5節", title: "蛋糕粉碎機修帕", youtubeId: "Ea7Q0nZmPuw" },
                { epNumber: "第6節", title: "暴走族修帕", youtubeId: "56oV5TqPlGQ" },
                { epNumber: "第7節", title: "奔跑吧修帕", youtubeId: "-bPIcetfh5M" }
            ]
        },
        {
            id: "event_011",
            chapterNumber: "011",
            name: "湖中女神",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "wYF0K52TJ0U" },
                { epNumber: "第1節", title: "在那湖裡⋯⋯", youtubeId: "MgJfhDhOJ8U" },
                { epNumber: "第2節", title: "奈雅，好無聊！", youtubeId: "X4u6c5TAwN0" },
                { epNumber: "第3節", title: "奈雅，掉進去了！", youtubeId: "6yZfrfdNk2Q" },
                { epNumber: "第4節", title: "奈雅，變聰明了！", youtubeId: "F4vr6MiDSYI" },
                { epNumber: "第5節", title: "奈雅，變強壯了！", youtubeId: "5Fzy6Pcdthg" },
                { epNumber: "第6節", title: "奈雅，變年輕了！", youtubeId: "iQG1w7bVztk" },
                { epNumber: "第7節", title: "奈雅，其實是⋯⋯！", youtubeId: "gfnGU836xXk" }
            ]
        },
        {
            id: "event_010",
            chapterNumber: "010",
            name: "自行選擇的黑暗道路",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "mS4HE3AT4rc" },
                { epNumber: "第1節", title: "樹木與閃光", youtubeId: "HJfWXLdFRMQ" },
                { epNumber: "第2節", title: "黑暗中的閃光", youtubeId: "2VYU6wSqjQk" },
                { epNumber: "第3節", title: "一線閃光", youtubeId: "uZ6xto2TPXg" },
                { epNumber: "第4節", title: "金色閃光", youtubeId: "ioTpNyDS-Zc" },
                { epNumber: "第5節", title: "逐漸消逝的閃光", youtubeId: "QLFsfFQBTwY" },
                { epNumber: "第6節", title: "黑色閃光", youtubeId: "YT6gdETrOhI" },
                { epNumber: "第7節", title: "接續的閃光", youtubeId: "Q-2NqH-8vz8" }
            ]
        },
        {
            id: "event_009",
            chapterNumber: "009",
            name: "皮可菈的導師恐懼症",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "cgjhxQWtvVo" },
                { epNumber: "第1節", title: "掌門弟子皮可菈", youtubeId: "0rowJ_dwpTM" },
                { epNumber: "第2節", title: "逃亡者皮可菈", youtubeId: "SqltpNjfIjE" },
                { epNumber: "第3節", title: "麵包店的皮可菈", youtubeId: "wYXiDyLMYac" },
                { epNumber: "第4節", title: "露宿街頭的皮可菈", youtubeId: "QGF8YPuP8O0" },
                { epNumber: "第5節", title: "宮廷的皮可菈", youtubeId: "nz40LhY4Btw" },
                { epNumber: "第6節", title: "被坑的皮可菈", youtubeId: "8sYi_3a1fA8" },
                { epNumber: "第7節", title: "迷路的皮可菈", youtubeId: "SMexWqsQYxU" }
            ]
        },
        {
            id: "event_008",
            chapterNumber: "008",
            name: "再次綻放的藍玫瑰",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "EOaShY_-44s" },
                { epNumber: "第1節", title: "藍玫瑰與試煉", youtubeId: "CpSozOUUld0" },
                { epNumber: "第2節", title: "與藍玫瑰的相遇", youtubeId: "hJG9lrWc7JY" },
                { epNumber: "第3節", title: "藍玫瑰的成長", youtubeId: "PHuDybKBPpk" },
                { epNumber: "第4節", title: "藍玫瑰與機會", youtubeId: "qbOdFhbfmRM" },
                { epNumber: "第5節", title: "藍玫瑰與競爭", youtubeId: "QGc-xRqakMs" },
                { epNumber: "第6節", title: "藍玫瑰與覺醒", youtubeId: "IumuBP6hy1o" },
                { epNumber: "第7節", title: "藍玫瑰與真心", youtubeId: "APYdwcuc0P8" }
            ]
        },
        {
            id: "event_007",
            chapterNumber: "007",
            name: "為了你而讚頌",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "JPFw7FHCegk" },
                { epNumber: "第1節", title: "宴會與艾皮卡", youtubeId: "aczUt_gXHok" },
                { epNumber: "第2節", title: "宴會外的艾皮卡", youtubeId: "UEEUp3B-eVs" },
                { epNumber: "第3節", title: "教主與艾皮卡", youtubeId: "GgecoHDRNjw" },
                { epNumber: "第4節", title: "壞結局的艾皮卡", youtubeId: "y35wOEijC80" },
                { epNumber: "第5節", title: "逆轉中的艾皮卡", youtubeId: "ldkq0LYQNzc" },
                { epNumber: "第6節", title: "劇本中的艾皮卡", youtubeId: "T8TbHjw-A6A" },
                { epNumber: "第7節", title: "艾皮卡的好結局", youtubeId: "EczwoXzYAUE" }
            ]
        },
        {
            id: "event_006",
            chapterNumber: "006",
            name: "鋼鐵般的地獄訓練",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "LnkKTpm8c08" },
                { epNumber: "第1節", title: "角落的鋼鐵", youtubeId: "Eg0dnYJGiOE" },
                { epNumber: "第2節", title: "風中的鋼鐵", youtubeId: "thjGNL8QilY" },
                { epNumber: "第3節", title: "稍微有點軟的鐵？", youtubeId: "N8oPdJp6IPQ" },
                { epNumber: "第4節", title: "變得堅韌的鋼鐵？", youtubeId: "y0t_uURtPXc" },
                { epNumber: "第5節", title: "鍛鍊的鋼鐵", youtubeId: "tSrQxesV_b8" },
                { epNumber: "第6節", title: "較量的鋼鐵", youtubeId: "thV5JR983pc" },
                { epNumber: "第7節", title: "勇敢的鋼鐵", youtubeId: "HgN2nLZQuoE" }
            ]
        },
        {
            id: "event_005",
            chapterNumber: "005",
            name: "市長、市長，我的市長！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "yKr3Dsn7jEQ" },
                { epNumber: "第1節", title: "市長登場日", youtubeId: "EsOSaJq9aMQ" },
                { epNumber: "第2節", title: "市長通話", youtubeId: "uE7ugmsedKs" },
                { epNumber: "第3節", title: "市長鈞鑒", youtubeId: "BSKt4qgeDKo" },
                { epNumber: "第4節", title: "市長舊事", youtubeId: "ZtUE9zpbPwk" },
                { epNumber: "第5節", title: "市長諮詢", youtubeId: "A2ei46EMTnE" },
                { epNumber: "第6節", title: "市長培育法", youtubeId: "uTtsy9cLVg8" },
                { epNumber: "第7節", title: "市長，我的市長", youtubeId: "LUMSMvrkJI4" }
                
            ]
        },
        {
            id: "event_004",
            chapterNumber: "004",
            name: "有毒的銀色小鎮",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Fby0ulv_sRk" },
                { epNumber: "第1節", title: "甦醒的銀", youtubeId: "QCABpYO3hwE" },
                { epNumber: "第2節", title: "挑戰者與銀", youtubeId: "03snxDKuIyg" },
                { epNumber: "第3節", title: "進擊的銀", youtubeId: "qb3PHqXb4nc" },
                { epNumber: "第4節", title: "痕跡中的銀", youtubeId: "O5RtPIwEAWg" },
                { epNumber: "第5節", title: "袐密中的銀", youtubeId: "JbLQ6aq_NSM" },
                { epNumber: "第6節", title: "柔軟的銀", youtubeId: "KPFGFoTXRoA" },
                { epNumber: "第7節", title: "包容的銀", youtubeId: "2UNkZhQOJW4" }
                
            ]
        },
        {
            id: "event_003",
            chapterNumber: "003",
            name: "卡片簿裡跳舞的命運",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "KPQqyliXlDc" },
                { epNumber: "第1節", title: "命運的捉弄者，愛麗絲", youtubeId: "1Dce3vxU3DE" },
                { epNumber: "第2節", title: "窺莉之眼與愛麗絲", youtubeId: "4iX7IfuZUoA" },
                { epNumber: "第3節", title: "規則強迫症與愛麗絲", youtubeId: "k85Dnpc7tio" },
                { epNumber: "第4節", title: "愛麗絲暢遊地下", youtubeId: "TBJic5Zhun4" },
                { epNumber: "第5節", title: "引發危機的愛麗絲", youtubeId: "fd-3louz-VQ" },
                { epNumber: "第6節", title: "提示的占卜與愛麗絲", youtubeId: "NhERb0p3_4s" },
                { epNumber: "第7節", title: "放鬆警惕的愛麗絲", youtubeId: "ylaeB9TVyxE" }
                
            ]
        },
        {
            id: "event_002",
            chapterNumber: "002",
            name: "被融化的奶油",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "P9sifql-AE4" },
                { epNumber: "第1節", title: "奶油與免費勞工", youtubeId: "id2IMqEpXlg" },
                { epNumber: "第2節", title: "奶油與學校", youtubeId: "iVBZch2InfY" },
                { epNumber: "第3節", title: "奶油與贓物", youtubeId: "yqiSM2_-WgM" },
                { epNumber: "第4節", title: "奶油與憤怒", youtubeId: "-mph5496U1s" },
                { epNumber: "第5節", title: "奶油與報復", youtubeId: "bCfAzjzS7r0" },
                { epNumber: "第6節", title: "奶油與失憶", youtubeId: "0jACLXGpwEU" },
                { epNumber: "第7節", title: "奶油與心理諮商", youtubeId: "dVTKIQ7B5HA" }
                
            ]
        },
        {
            id: "event_001",
            chapterNumber: "001",
            name: "注視著月光的花",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "8TroQFA15tg" },
                { epNumber: "第1節", title: "沒有記憶的月亮", youtubeId: "5rikUni2fEY" },
                { epNumber: "第2節", title: "記憶中的月亮", youtubeId: "qQ2xO2aTOpE" },
                { epNumber: "第3節", title: "凝視的月亮", youtubeId: "LoP8wf9hiDg" },
                { epNumber: "第4節", title: "看不見的月亮", youtubeId: "f61TqMH2IBQ" },
                { epNumber: "第5節", title: "滿月", youtubeId: "bXFgVhzDVjk" },
                { epNumber: "第6節", title: "堅定心志的月亮", youtubeId: "vn3qbv8Da4k" },
                { epNumber: "第7節", title: "信仰中的月亮", youtubeId: "Z2DQXJNC3uE" }
            ]
        }
    ],
    // 便服故事
    skin: [
        {
            id: "event_sister",
            chapterNumber: "001",
            name: "任務完成！奇幻冒險團！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "toI4c7LfUZM" },
                { epNumber: "第1節", title: "冒險的起點，永遠都在！", youtubeId: "yc63K0AGTKw" },
                { epNumber: "第2節", title: "冒險少不了露營！", youtubeId: "Qhg5pY5uNBY" },
                { epNumber: "第3節", title: "冒險本來就充滿意外！", youtubeId: "-zrxpPLaJS4" },
                { epNumber: "第4節", title: "冒險的樂趣就在招募隊員！", youtubeId: "t7q7kBCEazE" },
                { epNumber: "第5節", title: "冒險就是人多才有趣！", youtubeId: "rzBpgj-9w8o" },
                { epNumber: "第6節", title: "冒險必不可少的地下城探險！", youtubeId: "WyPre1EeVQk" },
                { epNumber: "第7節", title: "冒險的終點，在所難免！", youtubeId: "wDPnjIZ7vho" }
            ]
        },
        {
            id: "event_bunny",
            chapterNumber: "002",
            name: "兔兔，咖啡廳大作戰！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "I79abNBywN4" },
                { epNumber: "第1節", title: "兔兔，大作戰！", youtubeId: "Tb4TJ3B3NYg" },
                { epNumber: "第2節", title: "兔兔，蛋包飯！", youtubeId: "snYJeTKmsBY" },
                { epNumber: "第3節", title: "兔兔，Happy！", youtubeId: "hoycHaW5U5U" }
            ]
        },
        {
            id: "event_party",
            chapterNumber: "003",
            name: "教團驚喜派對",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "Rar_TDnvT0k" },
                { epNumber: "第1節", title: "秘密的祭司派對", youtubeId: "vlgxqaUKhQs" },
                { epNumber: "第2節", title: "讓人發抖的祭司派對", youtubeId: "ryNb9alY0qA" },
                { epNumber: "第3節", title: "教主與祭司派對", youtubeId: "K4MFwU_V3VM" }
            ]
        },
        {
            id: "event_maid",
            chapterNumber: "004",
            name: "為作你的完美女僕努力侍奉！",
            episodes: [
                { epNumber: "第0節", title: "官方PV", youtubeId: "F4u13MC-HM8" },
                { epNumber: "第1節", title: "新人女僕指南", youtubeId: "eCJ9FQVlgT0" },
                { epNumber: "第2節", title: "闖禍精女僕指南", youtubeId: "anXewuaO2l4" },
                { epNumber: "第3節", title: "完美女僕指南", youtubeId: "FlkCRnR-GKg" }
            ]
        }
    ]
};
