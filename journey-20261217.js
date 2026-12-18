(function(){
'use strict';
const spots = [
  {
    "id": "arun",
    "name": "鄭王廟",
    "en": "Wat Arun",
    "area": "吞武里",
    "cat": "文化古蹟",
    "mins": 60,
    "desc": "從河對岸影低白色佛塔全景，再過河走近塔身，細看由彩瓷碎片和貝殼拼成的花紋。",
    "url": "https://www.tourismthailand.org/Articles/top-5-must-visit-temples-in-bangkok-once-in-a-lifetime",
    "keywords": "黎明寺 曉寺 鄭王寺 湄南河 河畔 吞武里 Temple of Dawn"
  },
  {
    "id": "damnoen",
    "name": "丹嫩沙多水上市場",
    "en": "Damnoen Saduak Floating Market",
    "area": "叻丕府",
    "cat": "市集美食",
    "mins": 120,
    "desc": "朝早到運河邊，看小販划艇賣水果。想坐船穿梭小巷，可以先問清楚收費同航程。",
    "url": "https://www.tourismthailand.org/Destinations/Provinces/Ratchaburi/232",
    "keywords": "丹能莎朵 丹嫩莎朵 丹能沙多 近郊 一日遊 水上市集 水上市場 水果 近郊 郊區",
    "map": "Damnoen Saduak Floating Market, Ratchaburi",
    "out": true
  },
  {
    "id": "iconsiam",
    "name": "ICONSIAM",
    "en": "ICONSIAM",
    "area": "湄南河畔",
    "cat": "購物商場",
    "mins": 180,
    "desc": "先去 G 層 SOOKSIAM 試各區小食，黃昏再去 River Park 望河景。水舞同聖誕燈光匯演分開舉行，當日場次請向商場確認。",
    "url": "https://iconsiam.com/en/shopping/sooksiam",
    "keywords": "暹羅天地 暹羅之城 水上市場 SOOKSIAM Icon Siam 湄南河 空訕",
    "loc": "299 Charoen Nakhon Soi 5 · 金線 Charoen Nakhon 站",
    "hours": "水舞常規 19:00、20:00、21:00",
    "more": [
      "水舞時間",
      "https://iconsiam.com/en/events-activities/the-iconic-multimedia-water-features"
    ]
  },
  {
    "id": "yaowarat",
    "name": "唐人街",
    "en": "Yaowarat Road",
    "area": "耀華力路",
    "cat": "市集美食",
    "mins": 120,
    "desc": "入夜後沿耀華力路逐檔試小食，幾個人可以分一碗粿汁、點份烤海鮮，最後再去食中式糖水。",
    "url": "https://www.tourismthailand.org/Articles/the-adventure-through-bangkok-s-chinatown",
    "keywords": "曼谷中國城 華人街 Chinatown 耀華力 夜市 街頭小食 海鮮 糖水"
  },
  {
    "id": "skywalk",
    "name": "王權大京都觀景台",
    "en": "Mahanakhon SkyWalk",
    "area": "是隆",
    "cat": "玩樂體驗",
    "mins": 90,
    "desc": "先喺室內觀景台認吓曼谷地標，想試膽量就上天台行玻璃地板，低頭望住腳下嘅車流。",
    "url": "https://www.kingpowermahanakhon.co.th/experience/mahanakhon-skywalk",
    "keywords": "King Power Mahanakhon 王權大廈 玻璃天橋 玻璃棧道 高空 夜景 日落 Chong Nonsi"
  },
  {
    "id": "chatuchak",
    "name": "翟道翟週末市集",
    "en": "Chatuchak Weekend Market",
    "area": "翟道翟",
    "cat": "市集美食",
    "mins": 180,
    "desc": "週六或週日來逛最齊全，喜歡手作可以先逛第八至十一區，記低檔口巷號就方便回頭再買。",
    "url": "https://www.chatuchakmarket.org/sections/",
    "keywords": "洽圖洽 恰圖恰 乍都乍 札都甲 扎道扎 JJ Market 周末市集 手信 手工藝 服飾"
  },
  {
    "id": "pho",
    "name": "臥佛寺",
    "en": "Wat Pho",
    "area": "舊城區",
    "cat": "文化古蹟",
    "mins": 75,
    "desc": "沿着長達 46 米的金色臥佛走到佛腳，試試從腳底的螺鈿圖案中找出蓮花和一對魚。",
    "url": "https://watpho.com/en/buddha/detail/204",
    "keywords": "卧佛寺 菩提寺 臥佛像 睡佛寺 Wat Po"
  },
  {
    "id": "asiatique",
    "name": "Asiatique 河濱夜市",
    "en": "Asiatique The Riverfront",
    "area": "湄南河畔",
    "cat": "市集美食",
    "mins": 120,
    "desc": "黃昏先沿河邊散步，趁天色漸暗坐上摩天輪，從高處看兩岸燈光逐一亮起，再到河畔揀餐廳。",
    "url": "https://www.asiatiquethailand.com/",
    "keywords": "碼頭夜市 河岸夜市 摩天輪 湄南河 夜景 曼谷河畔夜市"
  },
  {
    "id": "lumphini",
    "name": "倫披尼公園",
    "en": "Lumphini Park",
    "area": "巴吞旺",
    "cat": "自然戶外",
    "mins": 60,
    "desc": "由拉瑪六世紀念像出發，沿湖邊慢慢行，搵個樹蔭位坐低，睇吓曼谷人點樣過一個悠閒嘅早上。",
    "url": "https://greener.bangkok.go.th/en/park/suan-lumpini/",
    "keywords": "Lumpini Park 是隆 隆披尼公園 倫批尼公園 侖披尼公園 藍毗尼公園 早晨 慢跑 散步",
    "loc": "Rama IV Road · MRT Si Lom／Lumphini",
    "hours": "一般 04:30–22:00"
  },
  {
    "id": "train",
    "name": "席娜卡琳火車夜市",
    "en": "Train Night Market Srinagarindra",
    "area": "席娜卡琳",
    "cat": "市集美食",
    "mins": 150,
    "desc": "先行一轉露天小食檔，再去舊倉庫區尋寶，睇老爺車、復古招牌同二手衫。",
    "url": "https://bangkoknightmarket.com/srinakarin-train-market/",
    "keywords": "Srinakarin Rod Fai 斯里納卡林 詩娜卡琳 夜市 古著"
  },
  {
    "id": "talatnoi",
    "name": "噠叻仔老街",
    "en": "Talat Noi",
    "area": "唐人街",
    "cat": "文化古蹟",
    "mins": 90,
    "desc": "沿住小巷慢慢行，搵吓老店鐵閘上嘅街頭畫。行攰咗，就揀間由舊屋改建嘅咖啡店坐低。",
    "url": "https://www.tourismthailand.org/Articles/1-day-in-talat-noi",
    "keywords": "塔拉諾伊 達叻仔 Talad Noi 咖啡 打卡 文青 壁畫"
  },
  {
    "id": "sea",
    "name": "曼谷海洋世界",
    "en": "SEA LIFE Bangkok Ocean World",
    "area": "暹羅",
    "cat": "玩樂體驗",
    "mins": 120,
    "desc": "行到暹羅百麗宮，可以落去水族館嘅海底隧道，睇鯊魚同鷹鰩喺頭頂游過，四周仲有成群細魚。",
    "url": "https://www.visitsealife.com/bangkok/en/explore/aquarium-zones/ocean-tunnels/",
    "keywords": "暹羅海洋世界 海生館 水族館 水族箱 Siam Paragon 室內 親子"
  },
  {
    "id": "banthat",
    "name": "朱拉隆功美食街",
    "en": "Banthat Thong Road",
    "area": "巴吞旺",
    "cat": "市集美食",
    "mins": 90,
    "desc": "預留一個晚上沿街搵食，同行朋友可以分幾款泰式小炒，再留返個胃去下一間食甜品。",
    "url": "https://llrn7bangkok.law.chula.ac.th/practical-information/",
    "keywords": "Bantadthong 班塔通路 朱拉大學 朱拉隆功大學夜市 小食 街頭美食"
  },
  {
    "id": "ancient",
    "name": "暹羅古城",
    "en": "Muang Boran, The Ancient City",
    "area": "北欖府",
    "cat": "藝術展館",
    "mins": 240,
    "desc": "租架單車遊呢個露天博物館，沿途由宮殿踩到寺廟，睇吓泰國各地嘅屋頂同雕花有咩分別。",
    "url": "https://www.muangboranmuseum.com/en/",
    "keywords": "Ancient Siam Muangboran Samut Prakan 古城七十二府 古城七十六府 古城76府 古城72府 露天博物館 單車 近郊 郊區",
    "map": "Muang Boran The Ancient City, Samut Prakan",
    "out": true
  },
  {
    "id": "benjakitti",
    "name": "班嘉奇蒂森林公園",
    "en": "Benjakitti Park",
    "area": "空堤",
    "cat": "自然戶外",
    "mins": 90,
    "desc": "沿住長約一點六公里嘅空中步道穿過樹林，揀個轉彎位停低，將濕地同遠處嘅高樓一齊影入鏡。",
    "url": "https://greener.bangkok.go.th/en/park/benjakitti-park/",
    "keywords": "Benjakitti Forest Park Benchakitti 阿索克 Asok 班嘉奇蒂公園 班嘉琦緹公園 散步 影相"
  },
  {
    "id": "erawan",
    "name": "三頭象神博物館",
    "en": "The Erawan Museum",
    "area": "北欖府",
    "cat": "藝術展館",
    "mins": 90,
    "desc": "影完門外嘅巨型三頭象，入到大堂記得抬頭，彩色玻璃天花用黃、白、紅、藍四種顏色代表地風火水。",
    "url": "https://erawanmuseum.com/en/floor/",
    "keywords": "Samut Prakan 三頭象博物館 三頭神象博物館 粉紅色 彩色玻璃 影相 近郊 郊區",
    "map": "The Erawan Museum, Samut Prakan",
    "out": true
  },
  {
    "id": "maeklong",
    "name": "美功鐵道市場",
    "en": "Mae Klong Railway Market",
    "area": "夜功府",
    "cat": "市集美食",
    "mins": 90,
    "desc": "火車經過前，攤販會收起兩旁遮篷。想睇呢一幕，記得先查當日班次，跟從職員指示等候。",
    "url": "https://www.tourismthailand.org/Attraction/mae-klong-railway-market-hoop-rom-market",
    "keywords": "Maeklong Railway Market 美功火車市場 美功鐵路市場 近郊 一日遊 近郊 郊區",
    "map": "Maeklong Railway Market, Samut Songkhram",
    "out": true
  },
  {
    "id": "paragon",
    "name": "Siam Paragon",
    "en": "Siam Paragon",
    "area": "暹羅",
    "cat": "購物商場",
    "mins": 120,
    "desc": "第一晚可以先喺 G 層嘅美食區食晚餐，再去 Gourmet Market 買零食手信。想睇展覽，搭𨋢上五樓就有 NEXTOPIA。",
    "url": "https://www.siamparagon.co.th/directory",
    "keywords": "暹羅百麗宮 暹羅模範購物中心 百麗宮 百貨 美食廣場",
    "loc": "991/1 Rama I Road · BTS Siam 3 號出口",
    "hours": "一般 10:00–22:00",
    "more": [
      "前往商場",
      "https://www.siamparagon.co.th/getting-here"
    ]
  },
  {
    "id": "saket",
    "name": "金山寺",
    "en": "Wat Saket",
    "area": "舊城區",
    "cat": "文化古蹟",
    "mins": 60,
    "desc": "沿着環山石級慢慢行上山頂，近看供奉佛舍利的金色佛塔，還可以留意寺內描繪天堂與地獄的壁畫。",
    "url": "https://www.tourismthailand.org/Articles/top-5-must-visit-temples-in-bangkok-once-in-a-lifetime",
    "keywords": "金山寺 金山廟 金山佛寺 普考通寺 Golden Mount"
  },
  {
    "id": "bacc",
    "name": "曼谷藝術文化中心",
    "en": "Bangkok Art and Culture Centre",
    "area": "暹羅",
    "cat": "藝術展館",
    "mins": 90,
    "desc": "從國家體育館站經天橋直達三樓，挑個有興趣的展覽慢慢睇，再到藝術圖書館翻翻畫冊。",
    "url": "https://www.bacc.or.th/en/plan-your-visit",
    "keywords": "BACC 曼谷文化藝術中心 曼谷文藝中心 藝術館 藝術圖書館"
  },
  {
    "id": "boat",
    "name": "湄南河觀光船",
    "en": "Chao Phraya Tourist Boat",
    "area": "沙吞碼頭",
    "cat": "玩樂體驗",
    "mins": 60,
    "desc": "由沙吞碼頭上船，沿河欣賞兩岸景色，想近距離睇鄭王廟嘅花瓷佛塔，就喺鄭王廟碼頭落船。",
    "url": "https://www.chaophrayatouristboat.com/",
    "keywords": "昭披耶河 藍旗船 沙吞碼頭 Sathorn Pier Saphan Taksin 遊船 鄭王廟",
    "map": "Sathorn Pier, Bangkok"
  },
  {
    "id": "songwat",
    "name": "嵩越路",
    "en": "Song Wat Road",
    "area": "唐人街",
    "cat": "文化古蹟",
    "mins": 90,
    "desc": "由舊貨倉行到百年店屋，留意街角壁畫，途中同朋友分一碗麵，再去河邊歎杯咖啡。",
    "url": "https://guide.michelin.com/th/en/article/travel/song-wat-bangkok-neighborhood-guide",
    "keywords": "頌越路 松瓦路 宋瓦路 Songwat 老街 咖啡 文青"
  },
  {
    "id": "centralworld",
    "name": "centralwOrld",
    "en": "centralwOrld",
    "area": "拉差巴頌",
    "cat": "購物商場",
    "mins": 150,
    "desc": "想買泰國時裝、護膚品或運動用品，可以分頭逛心水店舖，再約埋去美食廣場一齊食飯。",
    "url": "https://www.centralworld.co.th/en/about",
    "keywords": "Central World 尚泰世界 中央世界購物中心 暹羅 奇隆 Chit Lom 購物"
  },
  {
    "id": "flower",
    "name": "曼谷花市",
    "en": "Pak Khlong Talat",
    "area": "舊城區",
    "cat": "市集美食",
    "mins": 45,
    "desc": "傍晚來看花販整理一束束玫瑰和蘭花，想影相可以先問檔主，記得留條通道畀人搬貨。",
    "url": "https://www.tourismthailand.org/Attraction/pak-khlong-talat-night-market",
    "keywords": "帕空花市 鮮花市場 花墟 Pak Khlong Talad Flower Market"
  },
  {
    "id": "marble",
    "name": "雲石寺",
    "en": "Wat Benchamabophit",
    "area": "律實區",
    "cat": "文化古蹟",
    "mins": 45,
    "desc": "大殿用意大利雲石建成，欣賞完白色外牆，可以入內找找描繪暹羅八座重要佛塔歷史的壁畫。",
    "url": "https://www.tourismthailand.org/Articles/top-5-must-visit-temples-in-bangkok-once-in-a-lifetime",
    "keywords": "大理石寺 大理石佛寺 杜實區 Marble Temple"
  },
  {
    "id": "jim",
    "name": "金湯普森故居",
    "en": "Jim Thompson House Museum",
    "area": "暹羅",
    "cat": "藝術展館",
    "mins": 90,
    "desc": "沿小巷走進熱帶花園，看看六幢舊柚木屋如何拼成一座運河邊的大宅，留意窗下的木雕細節。",
    "url": "https://jimthompsonhouse.org/the-thai-house/",
    "keywords": "占湯臣故居 吉姆湯普森之家 湯普森博物館 泰絲大王之家 泰絲博物館"
  },
  {
    "id": "bangkr",
    "name": "邦喀造單車遊",
    "en": "Bang Krachao",
    "area": "北欖府",
    "cat": "自然戶外",
    "mins": 180,
    "desc": "喺有「曼谷綠肺」之稱嘅邦喀造租架單車，沿途穿過林蔭小路，再去植物園登上觀鳥塔搵雀仔。",
    "url": "https://www.tourismthailand.org/Attraction/si-nakhon-khuean-khan-park-and-botanical-garden",
    "keywords": "Bang Kachao Bangkachao 邦喀早 曼谷綠肺 踩單車 觀鳥 植物園 踏單車 近郊 郊區",
    "map": "Sri Nakhon Khuean Khan Park and Botanical Garden, Samut Prakan",
    "out": true
  },
  {
    "id": "khao",
    "name": "考山路",
    "en": "Khao San Road",
    "area": "舊城區",
    "cat": "市集美食",
    "mins": 90,
    "desc": "夜晚沿街食小食、逛手信檔，鍾意音樂可以搵間露天餐廳，邊聽歌邊睇人來人往。",
    "url": "https://thai.tourismthailand.org/Attraction/ถนนข้าวสาร",
    "keywords": "靠山路 高山路 Khaosan Road 夜市 背包客 酒吧 夜生活"
  },
  {
    "id": "terminal",
    "name": "Terminal 21 Asok",
    "en": "Terminal 21 Asok",
    "area": "阿索克",
    "cat": "購物商場",
    "mins": 90,
    "desc": "跟住不同城市的主題逐層行，到三藩市主題的五樓，就可以在 Pier 21 美食廣場試幾款小食。",
    "url": "https://www.terminal21.co.th/asok/shop/pier21/en",
    "keywords": "航站樓百貨 碼頭21 航站21 Asoke Terminal21 素坤逸 阿索 21航廈"
  },
  {
    "id": "moca",
    "name": "曼谷當代藝術館",
    "en": "MOCA Bangkok",
    "area": "翟道翟",
    "cat": "藝術展館",
    "mins": 120,
    "desc": "在中庭找找陽光投在地上的茉莉花紋，再到樓上看傳統孔劇面具、東南亞皮影和泰國超現實畫作。",
    "url": "https://www.mocabangkok.com/permanent-exhibition/",
    "keywords": "泰國當代藝術博物館 曼谷當代藝術博物館 藝術館 Museum of Contemporary Art"
  },
  {
    "id": "traimit",
    "name": "金佛寺",
    "en": "Wat Traimit",
    "area": "唐人街",
    "cat": "文化古蹟",
    "mins": 60,
    "desc": "先看看展覽，了解曼谷唐人街的歷史和金佛的來歷，再登上四樓近看素可泰風格的純金坐佛。",
    "url": "https://www.tourismthailand.org/Articles/top-5-must-visit-temples-in-bangkok-once-in-a-lifetime",
    "keywords": "黃金佛寺 華南蓬 耀華力路 純金佛 金佛像 Golden Buddha"
  },
  {
    "id": "dream",
    "name": "夢幻世界樂園",
    "en": "Dream World",
    "area": "巴吞他尼府",
    "cat": "玩樂體驗",
    "mins": 360,
    "desc": "鍾意刺激可以坐懸吊式過山車，想同朋友一齊玩雪，就去冰雪小鎮試吓由大斜坡滑落嚟。",
    "url": "https://www.dreamworld.co.th/information?section=facilities",
    "keywords": "Dreamworld Pathum Thani 夢幻世界遊樂園 主題樂園 過山車 親子 冰雪世界 近郊 郊區",
    "map": "Dream World, Pathum Thani",
    "out": true
  },
  {
    "id": "ortorkor",
    "name": "柯多哥市場",
    "en": "Or Tor Kor Market",
    "area": "翟道翟",
    "cat": "市集美食",
    "mins": 60,
    "desc": "逛完附近的翟道翟市集，可以來熟食檔揀幾款泰菜做午餐，再到水果檔買時令生果一齊分。",
    "url": "https://tourismproduct.tourismthailand.org/wp-content/uploads/2022/10/ASEAN-World-Class-Culinary-Heritage-Cities.pdf#page=3",
    "keywords": "奧多哥市場 歐多哥市場 水果市場 高級菜市場 生果 熟食 農夫市集"
  },
  {
    "id": "siamuseum",
    "name": "暹羅博物館",
    "en": "Museum Siam",
    "area": "舊城區",
    "cat": "藝術展館",
    "mins": 90,
    "desc": "走入互動廚房探索泰菜的故事，再到模擬課室坐一坐，感受以前泰國學生上堂的情景。",
    "url": "https://www.museumsiam.org/exhibition-detail.php?CID=203&CONID=2545",
    "keywords": "暹羅博物院 暹羅探索博物館 暹羅探索館 泰國歷史博物館 解碼泰國"
  },
  {
    "id": "mbk",
    "name": "MBK Center",
    "en": "MBK Center",
    "area": "暹羅",
    "cat": "購物商場",
    "mins": 90,
    "desc": "想一次過買齊手信，可以直去三樓 D 區，從泰國各地的乾貨、零食和手製布藝裏慢慢揀。",
    "url": "https://www.mbk-center.co.th/en/zone/souvenir-shop-zone-in-bangkok/",
    "keywords": "群僑商業中心 群僑購物中心 暹羅 MBK Centre Mahboonkrong 手信 國家體育館"
  },
  {
    "id": "chatpark",
    "name": "翟道翟公園",
    "en": "Chatuchak Park",
    "area": "翟道翟",
    "cat": "自然戶外",
    "mins": 45,
    "desc": "行完翟道翟市集想抖吓，可以過嚟池邊散步，抬頭望吓大樹嘅枝椏，可能會見到松鼠跳嚟跳去。",
    "url": "https://greener.bangkok.go.th/en/park/suan-chatuchak/",
    "keywords": "恰圖恰公園 乍都節公園 乍都乍公園 散步 松鼠"
  },
  {
    "id": "shama",
    "name": "Shama Sukhumvit",
    "en": "Shama Sukhumvit Bangkok",
    "area": "素坤逸 4 巷",
    "cat": "住宿休閒",
    "mins": 45,
    "loc": "12 Sukhumvit Soi 4 · BTS Nana／Phloen Chit",
    "hours": "天台泳池、健身室 06:00–22:00",
    "desc": "到埗先放低行李，問前台確認入住同退房後寄存安排。晚上想游水或做運動，就要喺設施關門前返到酒店。",
    "url": "https://www.shama.com/sukhumvit/at-a-glance",
    "keywords": "莎瑪 酒店 公寓 泳池 健身室 行李 Nana check in 退房",
    "map": "Shama Sukhumvit Bangkok, 12 Sukhumvit Soi 4, Bangkok",
    "more": [
      "酒店位置",
      "https://www.shama.com/sukhumvit/location"
    ]
  },
  {
    "id": "herehai",
    "social": "https://www.instagram.com/herehaifoods/p/Dg2B0v1Rpgc/",
    "name": "Here Hai 蟹肉炒飯",
    "en": "Here Hai (Vadhana)",
    "area": "Ekkamai",
    "cat": "餐廳甜品",
    "mins": 90,
    "loc": "112/1 Sukhumvit Soi 63 · Ekkamai 店",
    "hours": "週二至日 10:00–15:00、16:00–17:30",
    "desc": "幾個人分一碟蟹肉炒飯，再揀蒜香胡椒瀨尿蝦或蟹肉蛋卷。建議早啲到，預時間排隊。《米芝蓮指南》列明只收現金。",
    "url": "https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/here-hai",
    "keywords": "蟹肉蛋卷 海鮮 蟹肉奄列 皮皮蝦 泰菜 Herehai 蟹肉炒飯 億甲邁",
    "map": "Here Hai, 112/1 Sukhumvit 63, Bangkok",
    "more": [
      "招牌菜式",
      "https://www.ktc.co.th/article/dining/delivery/food-made-to-order"
    ],
    "socialLabel": "12 月 12 日店方公告",
    "updates": [
      [
        "店方最新安排",
        "12 月 12 日起至新年假期，Ekkamai 原店只接受即場排隊。11 月有食客分享過 LINE 訂位經驗，今次旅程唔適用。",
        "11 月 Threads 分享",
        "https://www.threads.com/@lastbitematters/post/DgXEjFzESlu"
      ]
    ]
  },
  {
    "id": "maevaree",
    "name": "Mae Varee 芒果糯米飯",
    "en": "Mae Varee Mango Sticky Rice",
    "area": "Thong Lo",
    "cat": "餐廳甜品",
    "mins": 20,
    "loc": "1 Sukhumvit Soi 55 · BTS Thong Lo 站附近",
    "hours": "各平台時間有出入，建議日間到訪",
    "desc": "返車站前拎外賣最方便。可以問有冇三色糯米飯，椰奶同脆豆仁食之前先加。",
    "url": "https://thailandnavigator.com/directory/mae-varee-mango-sticky-rice-thong-lo",
    "keywords": "蜜瓦麗 Thonglor 芒果飯 糯米飯 甜品 通羅",
    "map": "Mae Varee Mango Sticky Rice, Sukhumvit 55, Bangkok"
  },
  {
    "id": "topkart",
    "name": "TopKart 卡丁車",
    "en": "TopKart Bangkok",
    "area": "水門東",
    "cat": "玩樂體驗",
    "mins": 90,
    "loc": "1087/170 Phetchaburi Rd · Makkasan",
    "hours": "每日 10:00–22:00",
    "desc": "成人普通場每節 8 分鐘，原價 ฿700。平日 17:00 前有學生八折，香港學生證要先問。普通場即場排隊，網購唔會留位。穿包趾鞋，戶外賽道遇雨可能暫停。",
    "url": "https://www.topkartbangkok.com/go-karting-prices/",
    "keywords": "高卡車 卡丁車 賽車 Top Kart go kart 學生優惠",
    "map": "TopKart Bangkok, 1087/170 Phetchaburi Rd, Bangkok",
    "more": [
      "聯絡場地",
      "https://www.topkartbangkok.com/contact/"
    ],
    "social": "https://www.instagram.com/topkartbangkok/p/DguV6PQOVpM/",
    "socialLabel": "場地節日公告",
    "updates": [
      [
        "場地提示",
        "節日期間夜晚場次容易滿，場方建議 19:00 前到。你哋星期五想問學生優惠，建議先去賽車，再去掃貨。"
      ]
    ]
  },
  {
    "id": "tofu",
    "name": "TOFU 藥妝超市",
    "en": "TOFU SKINCARE MEGAMART",
    "area": "拉差巴頌",
    "cat": "購物商場",
    "mins": 75,
    "loc": "Platinum POP 1 樓 · 111 Ratchadamri Rd",
    "hours": "一般 10:00–00:00",
    "desc": "認住 Big C 旁邊嘅 Platinum POP。先按清單搵護膚品、彩妝，再睇手信。可準備泰銖後備，付款方式同存貨以現場為準。",
    "url": "https://theplatinumgroup.co.th/platinum-pop-food-beauty-destination-lai-jie-tofu-mega-mart-eveandboy/",
    "keywords": "水門 藥房 藥妝 保養品 美妝 TOFU skincare megamart 化妝品",
    "map": "TOFU SKINCARE MEGAMART Platinum POP, 111 Ratchadamri Rd, Bangkok",
    "more": [
      "營業資料",
      "https://www.findglocal.com/TH/Bangkok/601952553188154/TOFU-Skincare"
    ],
    "updates": [
      [
        "Threads 旅客分享",
        "有旅客提到店內有行李櫃，慢慢揀可預兩個鐘。櫃位、收費同可放嘅行李尺寸未經店方確認，唔好預一定有位。",
        "睇旅客原帖",
        "https://www.threads.com/@yoyo_eyebrowtattoo_/post/DguafKbjLz-"
      ]
    ]
  },
  {
    "id": "aurasol",
    "name": "AURASOL 泰式按摩",
    "en": "AURASOL – Signature Thai Massage",
    "area": "沙吞",
    "cat": "住宿休閒",
    "mins": 90,
    "loc": "Sathorn Nakorn Tower 11 樓 · BTS Chong Nonsi",
    "hours": "店方 IG 列出 10:00–00:00，最後接客時間請先確認",
    "desc": "到大堂搭低層區升降機上 11 樓。想做精油或深層按摩，可以預約時講低偏好同力度。行程預留嘅時間唔代表已經訂位。",
    "url": "https://aurasol.co/branch",
    "keywords": "AURASOL SPA 沙吞 Sathorn 是隆 精油 泰式 深層組織按摩",
    "map": "AURASOL Signature Thai Massage, Sathorn Nakorn Tower, 100 North Sathon Rd, Bangkok",
    "more": [
      "預約按摩",
      "https://aurasol.co/reserve"
    ],
    "social": "https://www.instagram.com/aurasolbangkok/",
    "socialLabel": "店方 Instagram"
  },
  {
    "id": "rung",
    "name": "榮泰豬肉粉麵",
    "en": "Rung Rueang Tung Pork Noodle",
    "area": "Phrom Phong",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "21/2 Sukhumvit Soi 26 · BTS Phrom Phong",
    "hours": "每日 08:00–17:00",
    "desc": "由素坤逸路入 26 巷，揀左手邊《米芝蓮指南》介紹嘅 Tung，旁邊另有同名店。試肉碎湯粉配白灼豬腸，想食乾撈就落單時講。記得帶現金。",
    "url": "https://guide.michelin.com/th/en/bangkok-region/bangkok/restaurant/guay-tiew-mu-rung-rueang",
    "keywords": "Rung Rueang Pork Noodles 榮泰粉麵 榮泰豬肉麵 榮泰麵家 豬雜 右店 right shop 澎蓬",
    "map": "Rung Rueang Tung Pork Noodle 21/2 Sukhumvit Soi 26 Bangkok"
  },
  {
    "id": "thongsmith",
    "name": "ThongSmith 船麵",
    "en": "ThongSmith · Central Embassy",
    "area": "Phloen Chit",
    "cat": "餐廳甜品",
    "mins": 60,
    "loc": "Central Embassy 5 樓 · 5-01/1R",
    "hours": "返程當日視乎航班同候位時間",
    "desc": "建議揀呢間分店，食完可逛同層聖誕市集，再返 Shama 取行李。想試招牌可點和牛肉眼船麵，配牛筋、牛丸，落單時揀辣度。",
    "url": "https://www.centralembassy.com/store/thongsmith/",
    "keywords": "Thong Smith 泰式船麵 船河 牛肉麵 Central Embassy 牛肉船麵",
    "map": "ThongSmith Central Embassy Bangkok",
    "more": [
      "同層聖誕市集",
      "https://www.centralembassy.com/season-of-giving-2027/"
    ]
  },
  {
    "id": "onebkk",
    "name": "One Bangkok",
    "en": "One Bangkok",
    "area": "倫披尼",
    "cat": "購物商場",
    "mins": 60,
    "loc": "Wireless Road · MRT Lumphini 1 號出口",
    "hours": "",
    "desc": "逛完公園想涼一涼，可以由地鐵站一帶轉入商場。同行有人想買嘢，有人想睇藝術，就約定喺 The Storeys 會合。",
    "url": "https://www.onebangkok.com/en/location/",
    "keywords": "One Bangkok 一曼谷 倫批尼公園 無線電路 商場",
    "map": "One Bangkok, Bangkok, Thailand"
  },
  {
    "id": "nextopia",
    "name": "NEXTOPIA 周年展",
    "en": "NEXTOPIA · Siam Paragon",
    "area": "暹羅",
    "cat": "藝術展館",
    "mins": 35,
    "loc": "Siam Paragon 5 樓",
    "hours": "2026/11/25 至 2027/1/7",
    "desc": "同晚餐同一座商場。上五樓睇自然、設計同創意活動，落機遲都唔使另外搭車。個別工作坊按當日場次開放。",
    "url": "https://www.siamparagon.co.th/events/nextopia-1st-anniversary-199",
    "keywords": "Siam Paragon 限時 綠化 環保 工作坊 暹羅百麗宮",
    "map": "NEXTOPIA Siam Paragon Bangkok"
  },
  {
    "id": "ods",
    "name": "ODS 聖誕插畫展",
    "en": "ODS Festive Party",
    "area": "暹羅",
    "cat": "藝術展館",
    "mins": 40,
    "loc": "Siam Discovery 3 樓 · ODS",
    "hours": "2026/11/6 至 2027/1/31",
    "desc": "三位泰國插畫家聯展，現場可以免費填色、畫低自己貼上藝術牆，或者買細張版畫做手信。",
    "url": "https://www.siamdiscovery.co.th/en/event/ods-festive-party",
    "keywords": "Siam Discovery 展覽 手作 期間限定 聖誕節",
    "map": "ODS Siam Discovery Bangkok"
  },
  {
    "id": "nara",
    "name": "NARA 泰菜",
    "en": "NARA Thai Cuisine · Siam Paragon",
    "area": "暹羅",
    "cat": "餐廳甜品",
    "mins": 60,
    "loc": "Siam Paragon G 層",
    "hours": "一般 10:00–22:00",
    "desc": "第一晚想坐低食餐泰菜，可以約齊人喺 G 層叫幾款餸分食。食完順路去 Gourmet Market，唔使再轉場。",
    "url": "https://naracuisine.com/branches/",
    "keywords": "Nara Thai cuisine 泰國菜 暹羅 晚餐",
    "map": "NARA Thai Cuisine Siam Paragon Bangkok"
  },
  {
    "id": "dsports",
    "name": "D-Sports 運動場",
    "en": "D-Sports Stadium",
    "area": "Ekkamai",
    "cat": "玩樂體驗",
    "mins": 90,
    "loc": "DONKI Mall Thonglor 5 樓 · 107 Sukhumvit 63",
    "hours": "週一至四 10:00–22:00，週五至日 10:00–00:00",
    "desc": "Here Hai 對面就係商場。可以打羽毛球、玩棒球機或抱石，幾個人輪流試。想包獨立羽毛球場，出發前先問場地可唔可以預約。",
    "url": "https://www.d-sports-thai.com/",
    "keywords": "DONKI Thong Lo Thonglor D Sports 羽毛球 badminton 運動 棒球 抱石",
    "map": "D-Sports Stadium 5F Donki Mall Thonglor Bangkok",
    "more": [
      "商場資料",
      "https://www.donkimallthonglor.com/shop_guide/shop_51.php"
    ]
  },
  {
    "id": "wattana",
    "name": "Wattana Panich 牛腩麵",
    "en": "Wattana Panich",
    "area": "Ekkamai",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "336–338 Ekkamai Road",
    "hours": "",
    "desc": "如果 Here Hai 條龍太長，同一條路仲有老湯牛腩麵。可以叫一碗牛腩牛筋麵，或者叫淨餸幾個人分。",
    "url": "https://www.timeout.com/bangkok/restaurants/wattana-panich",
    "keywords": "老湯 牛肉麵 瓦塔納燉牛肉 牛腩 燉牛肉 午餐",
    "map": "Wattana Panich, Bangkok, Thailand"
  },
  {
    "id": "commons",
    "name": "theCOMMONS 咖啡",
    "en": "Roots · theCOMMONS Thonglor",
    "area": "Thong Lo",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "theCOMMONS Thonglor M 層 · Thong Lo 17 巷",
    "hours": "Roots 08:00–19:00",
    "desc": "想坐低傾偈就去 Roots 試泰國咖啡。同行朋友可以喺附近攤檔各自買小食，之後沿 55 巷返去車站買芒果糯米飯。",
    "url": "https://thecommonsbkk.com/thonglor/vendors/roots",
    "keywords": "The Commons 通羅 Thonglor 咖啡 café coffee",
    "map": "Roots at theCOMMONS Thonglor Bangkok"
  },
  {
    "id": "onsen",
    "name": "Let’s Relax 日式溫泉",
    "en": "Let’s Relax Onsen & Spa Thonglor",
    "area": "Thong Lo",
    "cat": "住宿休閒",
    "mins": 120,
    "loc": "Grande Centre Point Sukhumvit 55 · 5 樓",
    "hours": "一般 10:00–00:00",
    "desc": "想留喺通羅放鬆，可以將下午交畀溫泉。入場前先睇店方嘅泡湯規則同最後入場時間，第二晚再去沙吞按摩。",
    "url": "https://letsrelaxspa.com/branches/bangkok-thonglor-onsen-and-spa/",
    "keywords": "Lets Relax Thonglor spa 浸溫泉 按摩 休息",
    "map": "Let’s Relax Onsen & Spa Thonglor, Bangkok, Thailand"
  },
  {
    "id": "khaoeat",
    "name": "Khao 米倉泰菜",
    "en": "Khao · Ekkamai",
    "area": "Ekkamai",
    "cat": "餐廳甜品",
    "mins": 90,
    "loc": "15 Soi Ekkamai 10",
    "hours": "11:30–14:00、17:30–22:00",
    "desc": "留喺 Ekkamai 食晚餐，可以試呢間以米倉為設計主題嘅泰菜餐廳。想食主廚餐桌要預訂，普通晚餐亦建議先問位。",
    "url": "https://guide.michelin.com/th/en/bangkok-region/bangkok/restaurant/khao",
    "keywords": "Khao Ekkamai fine dining 米芝蓮 泰國菜 晚餐",
    "map": "Khao Ekkamai 15 Soi Ekkamai 10 Bangkok"
  },
  {
    "id": "openhouse",
    "name": "Open House 書店",
    "en": "Open House · Central Embassy",
    "area": "Phloen Chit",
    "cat": "藝術展館",
    "mins": 35,
    "loc": "Central Embassy 6 樓",
    "hours": "",
    "desc": "食完船麵上多一層，翻吓藝術同設計書，順便睇節日佈置。同行有人要繼續買嘢，約喺書店集合就得。",
    "url": "https://www.centralembassy.com/anchor/openhouse/",
    "keywords": "Openhouse 書店 咖啡 設計書 手信",
    "map": "Open House Central Embassy Bangkok",
    "more": [
      "節日活動",
      "https://www.centralembassy.com/season-of-giving-2027/"
    ]
  },
  {
    "id": "padel",
    "name": "TopPadel 板式網球",
    "en": "TopPadel at TopKart Bangkok",
    "area": "水門東",
    "cat": "玩樂體驗",
    "mins": 60,
    "loc": "TopKart 同場 · 1087/170 Phetchaburi Rd",
    "hours": "",
    "desc": "想加多樣運動又唔想轉場，可以試板式網球。場地有球拍出租，波要另外買，先查空場同收費。",
    "url": "https://www.topkartbangkok.com/top-padel/",
    "keywords": "Padel 球場 網球 運動 Top Kart",
    "map": "TopPadel at TopKart Bangkok"
  },
  {
    "id": "goang",
    "name": "水門粉紅海南雞飯",
    "en": "Go-Ang Kaomunkai Pratunam",
    "area": "水門",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "960–962 Soi Phetchaburi 30",
    "hours": "",
    "desc": "玩完卡丁車先過嚟食午餐。試白切雞、雞油飯同蘸醬，想留肚食晚飯就兩個人分一份雞。",
    "url": "https://www.thailandtravel.or.jp/go-ang-kaomunkai-pratunam/",
    "keywords": "水門雞飯 粉紅衫 雞肉飯 Go Ang 海南雞",
    "map": "Go-Ang Kaomunkai Pratunam, Phetchaburi 30 Bangkok"
  },
  {
    "id": "rink",
    "name": "The Rink 室內溜冰",
    "en": "The Rink · centralwOrld",
    "area": "拉差巴頌",
    "cat": "玩樂體驗",
    "mins": 90,
    "loc": "centralwOrld 2 樓 · Forum Zone",
    "hours": "",
    "desc": "如果落雨令戶外賽車停場，可以改去商場溜冰。先查當日公眾場次，玩完再去附近嘅 TOFU。",
    "url": "https://centralworld.co.th/en/news/what-to-do-at-centralworld-beyond-shopping",
    "keywords": "Central World 滑冰 溜冰場 雨天 室內",
    "map": "The Rink Ice Arena CentralWorld Bangkok"
  },
  {
    "id": "platinum",
    "name": "白金時裝商場",
    "en": "Platinum Fashion Mall",
    "area": "水門",
    "cat": "購物商場",
    "mins": 60,
    "loc": "222 Phetchaburi Road",
    "hours": "一般 09:00–20:00",
    "desc": "想買衫、帽或飾物，可以先行呢度，睇清楚單買同批發價。去 TOFU 要再行去另一座 Platinum POP。",
    "url": "https://platinumfashionmall.com/contact/",
    "keywords": "水門批發商場 白金批發 商場 時裝 服飾",
    "map": "Platinum Fashion Mall, Bangkok, Thailand"
  },
  {
    "id": "bigc",
    "name": "Big C 手信超市",
    "en": "Big C Supercenter Ratchadamri",
    "area": "拉差巴頌",
    "cat": "購物商場",
    "mins": 45,
    "loc": "97/11 Ratchadamri Road · Platinum POP 旁",
    "hours": "",
    "desc": "可以比較泰茶、椰子卷同果乾價錢。晚上要去按摩，建議留返大件手信最後先買，唔使拎住幾袋周圍行。",
    "url": "https://blog-corporate.bigc.co.th/en/big-c-tourist-favorite-store-in-thailand/",
    "keywords": "BigC Big C 超市 零食 CentralWorld 手信",
    "map": "Big C Supercenter Ratchadamri, Bangkok, Thailand"
  },
  {
    "id": "thaihub",
    "name": "Thai Taste Hub",
    "en": "Thai Taste Hub · Mahanakhon CUBE",
    "area": "是隆",
    "cat": "餐廳甜品",
    "mins": 60,
    "loc": "Mahanakhon CUBE 1 樓 · BTS Chong Nonsi",
    "hours": "每日 10:00–20:30，20:00 截單",
    "desc": "同按摩店近同一個 BTS 站。想食粿汁可以去 Nai Ek，想食炒金邊粉就去 Pad Thai Fai Ta Lu，大家分頭買完再一齊食。",
    "url": "https://www.kingpowermahanakhon.co.th/about-us/mahanakhon-cube/thai-taste-hub",
    "keywords": "沙吞 晚餐 粿汁 炒金邊粉 美食廣場 Mahanakhon Cube",
    "map": "Thai Taste Hub Mahanakhon CUBE Bangkok"
  },
  {
    "id": "roof",
    "name": "Dusit 空中花園",
    "en": "Dusit Central Park Roof Park",
    "area": "是隆",
    "cat": "自然戶外",
    "mins": 30,
    "loc": "Dusit Central Park · 公園對面",
    "hours": "一般 06:00–22:00",
    "desc": "行完倫披尼公園，可以換個角度，由商場天台花園望落湖面同綠地。晨早到訪請跟花園入口指示。",
    "url": "https://dusitcentralpark.com/cn/new/dusit-central-park-unveils-roof-park/",
    "keywords": "Dusit Central Park 天台花園 打卡 Lumphini 倫批尼",
    "map": "Dusit Central Park Roof Park, Bangkok, Thailand"
  },
  {
    "id": "wireless",
    "name": "無線電報站小館",
    "en": "The Wireless House One Bangkok",
    "area": "倫披尼",
    "cat": "藝術展館",
    "mins": 30,
    "loc": "One Bangkok · The Storeys G 層",
    "hours": "每日 10:00–20:00",
    "desc": "用半個鐘睇泰國早期無線電報站嘅故事，留意展出嘅天線基座。適合想知手機發明前點樣隔空傳訊嘅朋友。",
    "url": "https://www.onebangkok.com/en/art-and-culture/the-wireless-house/",
    "keywords": "科技 博物館 無線通訊 電報站 One Bangkok",
    "map": "The Wireless House One Bangkok, Bangkok, Thailand"
  },
  {
    "id": "benjasiri",
    "name": "班哲希利公園",
    "en": "Benjasiri Park",
    "area": "Phrom Phong",
    "cat": "自然戶外",
    "mins": 35,
    "loc": "BTS Phrom Phong · 素坤逸 22 至 24 巷之間",
    "hours": "每日 04:30–22:00",
    "desc": "只想短程散步嘅話，可以用呢個公園代替倫披尼。沿湖睇雕塑，之後行去 26 巷食榮泰，慳返一程車。",
    "url": "https://greener.bangkok.go.th/en/park/utthayan-benjasiri/",
    "keywords": "Benchasiri 澎蓬 榮泰 附近公園 雕塑",
    "map": "Benjasiri Park, Bangkok, Thailand"
  },
  {
    "id": "japan",
    "name": "日本角色限定展",
    "en": "ICONSIAM Japanese Character Kingdom",
    "area": "ICONSIAM",
    "cat": "藝術展館",
    "mins": 45,
    "loc": "ICONSIAM · Meeting Rooms 1–5",
    "hours": "展期 2026/12/2 至 2027/1/4，各區日期不同",
    "desc": "今次旅行期間可以睇 LOFT 日系文具、模型同潮玩。鍾意收藏可以先行展覽，再去河邊等燈光匯演。",
    "url": "https://iconsiam.com/th/events-activities/iconsiam-japanese-character-kingdom",
    "keywords": "日本 卡通 手辦 模型 潮玩 LOFT 期間限定 ICONSIAM",
    "map": "ICONSIAM Bangkok"
  },
  {
    "id": "illumination",
    "name": "河畔聖誕燈光匯演",
    "en": "ICONSIAM Bangkok Illumination 2026",
    "area": "ICONSIAM",
    "cat": "玩樂體驗",
    "mins": 30,
    "loc": "ICONSIAM · River Park G 層",
    "hours": "至 12/25，常規 18:30、19:30、20:30",
    "desc": "沿河搵 21 米高嘅聖誕樹。建議睇 18:30 燈光演出，之後留低睇 19:00 水舞。兩場分開，12 月 19 日有冇臨時改動要即日確認。",
    "url": "https://iconsiam.com/en/events-activities/iconsiam-bangkok-illumination-2026",
    "keywords": "聖誕樹 燈飾 水舞 燈光秀 夜景 湄南河",
    "map": "River Park ICONSIAM Bangkok",
    "more": [
      "水舞節目表",
      "https://iconsiam.com/en/events-activities/the-iconic-multimedia-water-features"
    ]
  },
  {
    "id": "eathai",
    "name": "Talad Eathai 手信市場",
    "en": "Talad Eathai · Central Embassy",
    "area": "Phloen Chit",
    "cat": "購物商場",
    "mins": 30,
    "loc": "Central Embassy LG 層",
    "hours": "",
    "desc": "食完船麵搭𨋢落 LG 層，睇吓泰國零食、社區出品同小手作。如果趕時間，唔使再去另一個商場。",
    "url": "https://www.centralembassy.com/store/talad-eathai/",
    "keywords": "伴手禮 手信 食品 超市 Central Embassy",
    "map": "Talad Eathai Central Embassy Bangkok"
  },
  {
    "id": "kaithong",
    "name": "Kaithong 泰奶刨冰",
    "en": "The Dessert by Kaithong Original",
    "area": "Phloen Chit",
    "cat": "餐廳甜品",
    "mins": 25,
    "loc": "Central Embassy 3 樓 · 3-16",
    "hours": "",
    "desc": "想食埋甜品先返酒店，可以叫一碗泰奶刨冰分住食。唔想食泰奶亦有美祿或抹茶口味。",
    "url": "https://www.centralembassy.com/store/the-dessert-by-kaithong-original/",
    "keywords": "泰式奶茶 甜品 刨冰 Central Embassy",
    "map": "The Dessert by Kaithong Original Central Embassy Bangkok"
  },
  {
    "id": "brainwake",
    "name": "Brainwake Café",
    "en": "Brainwake Café · Shama Sukhumvit",
    "area": "素坤逸 4 巷",
    "cat": "餐廳甜品",
    "mins": 35,
    "loc": "Shama Sukhumvit Bangkok 大堂",
    "hours": "每日 07:00–19:00，早餐至 11:00",
    "desc": "落機攰可以直接喺酒店食泰式或西式簡餐。返程當日如果唔夠時間出街食船麵，留喺酒店食早餐會更從容。",
    "url": "https://www.shama.com/sukhumvit/dine",
    "keywords": "酒店 早餐 咖啡 Nana Brainwake Cafe",
    "map": "Brainwake Cafe at Shama Sukhumvit Bangkok"
  },
  {
    "id": "reserve",
    "name": "河景咖啡店",
    "en": "Starbucks Reserve Chao Phraya Riverfront",
    "area": "ICONSIAM",
    "cat": "餐廳甜品",
    "mins": 40,
    "loc": "ICONSIAM 7 樓",
    "hours": "一般 10:00–22:00",
    "desc": "想等天黑先落河邊影夜景，可以上七樓坐低飲杯咖啡。沿窗河景位要睇當日人流。",
    "url": "https://iconsiam.com/en/dining/starbucks-reservetm-chao-phraya-riverfront-iconsiam-7th-fl",
    "keywords": "星巴克 日落 Starbucks Reserve 河景 休息",
    "map": "Starbucks Reserve Chao Phraya Riverfront ICONSIAM Bangkok"
  },
  {
    "id": "shrine",
    "name": "四面佛",
    "en": "Erawan Shrine",
    "area": "奇隆",
    "cat": "文化古蹟",
    "mins": 25,
    "loc": "Ratchaprasong 路口 · BTS Chit Lom",
    "hours": "",
    "desc": "由酒店去暹羅途中，可以喺奇隆落車。想參拜就按現場指示排隊，留意禮節同其他參拜者嘅空間。",
    "url": "https://www.tourismthailand.org/Attraction/erawan-shrine",
    "keywords": "四面神 愛侶灣 Erawan Shrine Chidlom CentralWorld",
    "map": "Erawan Shrine Ratchaprasong Bangkok"
  },
  {
    "id": "afteryou",
    "name": "After You 蜜糖吐司",
    "en": "After You Dessert Café · J Avenue",
    "area": "Thong Lo",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "J Avenue · Thong Lo 13 巷",
    "hours": "一般 11:00–23:00",
    "desc": "呢間係 After You 翻新後嘅創始店。可以幾個人分一份 Shibuya 蜜糖厚多士，或者試自選配料嘅刨冰。",
    "url": "https://thestandard.co/life/after-you-thonglor-13-og-reopened/",
    "keywords": "Afteryou 甜品 刨冰 蜜糖多士 通羅 Thonglor",
    "map": "After You Dessert Cafe J Avenue Thonglor 13 Bangkok"
  },
  {
    "id": "wednesday",
    "name": "Wednesday 聖誕展",
    "en": "Wednesday Merry Home Aloooooone",
    "area": "ICONSIAM",
    "cat": "藝術展館",
    "mins": 30,
    "loc": "ICONSIAM M 層 · Charoennakorn Hall",
    "hours": "2026/12/15 至 2027/1/15",
    "desc": "泰國插畫家 NEWYEAR 同 MINISO 合作嘅聖誕主題展同期間限定店。建議先去 M 層睇插畫、揀禮物，之後落 G 層 River Park 等燈光匯演。",
    "url": "https://www.thaipr.net/life/3787189",
    "social": "https://www.instagram.com/iconsiam/p/Dg6-dCBCkD6/",
    "socialLabel": "商場 IG 公告",
    "keywords": "聖誕 快閃 市集 ICONSIAM 暹羅天地 pop-up MINISO NEWYEAR",
    "map": "Charoennakorn Hall ICONSIAM Bangkok",
    "event": [
      "ICONSIAM",
      "Wednesday",
      "聖誕插畫展",
      "15 DEC — 15 JAN"
    ]
  },
  {
    "id": "merry",
    "name": "聖誕禮物市集",
    "en": "The Merry Market",
    "area": "Central Embassy",
    "cat": "購物商場",
    "mins": 30,
    "loc": "Central Embassy 5 樓 · 同 ThongSmith 同層",
    "hours": "2026/11/17 至 2027/1/10",
    "desc": "食完船麵可以順便行一轉，揀聖誕手信，同層亦有禮物包裝服務。預留返酒店取行李同去機場嘅時間，趕時間就直接返酒店。",
    "url": "https://www.centralembassy.com/season-of-giving-2027/",
    "keywords": "禮物 快閃 聖誕市集 手信 船麵 ThongSmith Central Embassy The Merry Market",
    "map": "Central Embassy Bangkok Thailand",
    "event": [
      "CENTRAL EMBASSY",
      "Merry Market",
      "聖誕禮物市集",
      "17 NOV — 10 JAN"
    ]
  }
];

// Original stops stay separate from optional stops. Anchor an addition to its closest stop when possible.
const tripDays = [
 {
  title:'素坤逸與暹羅',
  intro:'到埗早可以加個插畫展，夜咗就喺 Siam Paragon 食飯。',
  plan:[
   ['shama',45,'到埗先入住或問前台寄存行李。'],
   ['paragon',120,'傍晚逛街、買手信同食晚餐。想返酒店游水或健身，記得預留 22:00 前嘅時間。']
  ],
  notes:[
   ['由酒店出發','酒店喺素坤逸 4 巷 12 號。安頓好後，可以行去 BTS Nana 或 Phloen Chit，坐素坤逸線到 Siam 站 3 號出口。'],
   ['晚餐前揀一個','時間鬆動就去 Siam Discovery 3 樓睇 ODS 插畫展。想少行路，留喺 Siam Paragon 5 樓逛 NEXTOPIA，再到 G 層食晚飯。'],
   ['到埗日彈性安排','12 月 16 日係泰國特別公假。未有航班資料，先唔鎖死到店時間，酒店泳池同健身室常規開到 22:00。']
  ],
  links:[['交通位置','https://www.shama.com/sukhumvit/at-a-glance'],['特別公假公告','https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/559233']],
  picks:[
   ['ods','鄰近商場 · 免費填色','paragon'],['nara','同場晚餐 · G 層','paragon'],['nextopia','同場展覽 · 5 樓','paragon'],['shrine','去暹羅途中 · 奇隆站','shama'],['brainwake','酒店大堂 · 簡餐','shama'],['sea','同場室內活動','paragon'],['bacc','想多睇一個展覽','paragon'],['centralworld','回程可加嘅商場','paragon']
  ]
 },
 {
  title:'Ekkamai 與 Thong Lo',
  intro:'食完海鮮，去對面打波或者到通羅飲咖啡，返車站先買芒果飯。',
  plan:[
   ['herehai',90,'早午餐 · Ekkamai 原店節日期間只接受即場排隊，記得帶現金。'],
   ['maevaree',20,'下午 · 返 Thong Lo 站前外帶芒果糯米飯。']
  ],
  notes:[
   ['早啲食海鮮','由 BTS Ekkamai 轉車入 63 巷。建議 10:00 左右到 Here Hai，店方 12 月 12 日公布，原店直至新年期間只接受即場輪候。午市到 15:00，晚一段只開 16:00 至 17:30。'],
   ['兩種飯後安排','鍾意運動，去對面 DONKI Mall 5 樓試羽毛球同棒球機。想坐低傾偈，去 Thong Lo 17 巷 theCOMMONS 飲咖啡。兩樣唔使全部排。'],
   ['最後先買甜品','Mae Varee 近 BTS Thong Lo 站，臨走先買會方便啲。如果留喺 Ekkamai 食晚飯，就要預返入區嘅時間。']
  ],
  links:[['12 月 12 日店方公告','https://www.instagram.com/herehaifoods/p/Dg2B0v1Rpgc/'],['Here Hai 位置及時間','https://guide.michelin.com/us/en/bangkok-region/bangkok/restaurant/here-hai'],['運動場設施','https://www.d-sports-thai.com/']],
  picks:[
   ['dsports','Here Hai 對面 · 羽毛球','herehai'],['commons','回程飲咖啡 · 17 巷','herehai'],['wattana','午餐後備 · 同一條路','herehai'],['afteryou','甜品後備 · 13 巷','herehai'],['onsen','想放鬆 · 日式風呂','herehai'],['khaoeat','留喺 Ekkamai 食晚餐','herehai']
  ]
 },
 {
  title:'水門賽車與沙吞按摩',
  intro:'先去戶外賽車，再買藥妝。晚餐揀近按摩店嘅 Chong Nonsi 站。',
  plan:[
   ['topkart',90,'日間 · 穿包趾鞋，帶埋學生證。普通場即場排隊，場方建議節日期間 19:00 前到。'],
   ['tofu',75,'下午 · Platinum POP 1 樓，近 Big C。'],
   ['aurasol',90,'晚上 · Sathorn Nakorn Tower 低層區升降機上 11 樓。療程同時段待預約。']
  ],
  notes:[
   ['先去 TopKart','星期五 17:00 前有學生八折。未確認香港學生證適用，先問職員再買。普通場成人每節 8 分鐘、฿700，網上買票都唔會留時段。場方建議節日期間 19:00 前到。落雨可改去 The Rink。'],
   ['水門午餐同藥妝','想食海南雞飯就先到 Phetchaburi 30 巷。TOFU 喺 Big C 旁嘅 Platinum POP 1 樓，另一座 Platinum Fashion Mall 主要賣衫。想慢慢揀，參考 Threads 旅客分享，可預兩個鐘。'],
   ['晚餐同按摩同區','由 Chit Lom 乘 BTS 到 Siam，轉是隆線去 Chong Nonsi。Thai Taste Hub 20:00 截單。按摩先確認預約時間，再預留去大廈同上樓嘅時間。']
  ],
  links:[['賽車價目及規則','https://www.topkartbangkok.com/go-karting-prices/'],['TopKart 節日安排','https://www.instagram.com/topkartbangkok/p/DguV6PQOVpM/'],['TOFU 旅客分享','https://www.threads.com/@yoyo_eyebrowtattoo_/post/DguafKbjLz-'],['AURASOL 店方 IG','https://www.instagram.com/aurasolbangkok/'],['預約 AURASOL','https://aurasol.co/reserve']],
  picks:[
   ['goang','賽車後午餐 · 水門','topkart'],['thaihub','按摩前晚餐 · 20:00 截單','tofu'],['bigc','TOFU 旁邊 · 買手信','tofu'],['padel','賽車場旁 · 可租拍','topkart'],['rink','落雨後備 · 室內溜冰','topkart'],['platinum','水門買衫 · 非 TOFU','topkart'],['skywalk','按摩前 · 玻璃觀景台','tofu'],['shrine','由藥妝店去 BTS 途中','tofu']
  ]
 },
 {
  title:'公園、榮泰與 ICONSIAM',
  intro:'想少啲折返，可以先食榮泰再行公園，之後搭車過河。',
  plan:[
   ['lumphini',60,'早上 · 沿湖散步。'],
   ['rung',45,'早午餐 · 由素坤逸路入 26 巷揀左手邊 21/2 號，帶現金。'],
   ['iconsiam',180,'傍晚 · SOOKSIAM 小食同河景。水舞常規 19:00、20:00、21:00，當日再確認。']
  ],
  notes:[
   ['原定次序','先去倫披尼公園，再到 Phrom Phong 食榮泰，最後去 ICONSIAM。由公園去榮泰要先向東，再向西返河邊。'],
   ['少折返嘅排法','先到 Phrom Phong 食榮泰（08:00 起），再去倫披尼公園。由公園西南面去 BTS Sala Daeng，搭是隆線到 Krung Thon Buri，轉金線去 Charoen Nakhon。'],
   ['河畔兩場表演','可以去 M 層睇 Wednesday 聖誕展，或者去 Meeting Rooms 1–5 睇日系文具，再落 G 層 River Park。建議 18:30 睇聖誕燈光，19:00 接水舞。兩場都係官網常規安排，當日再向商場核對。']
  ],
  links:[['BTS 路線圖','https://www.bts.co.th/btsroutes/btsroutes.pdf?view=map#page=1'],['Wednesday 聖誕展','https://www.instagram.com/iconsiam/p/Dg6-dCBCkD6/'],['聖誕燈光','https://iconsiam.com/en/events-activities/iconsiam-bangkok-illumination-2026'],['水舞場次','https://iconsiam.com/en/events-activities/the-iconic-multimedia-water-features']],
  picks:[
   ['illumination','18:30 燈光 · 19:00 水舞','iconsiam'],['wednesday','新展開幕 · M 層','iconsiam'],['japan','商場限定 · 文具同潮玩','iconsiam'],['roof','公園對面 · 天台花園','lumphini'],['benjasiri','公園後備 · 近榮泰','rung'],['reserve','等日落 · 商場 7 樓','iconsiam'],['wireless','公園東面 · 電報站','lumphini'],['onebkk','MRT 站旁 · 室內休息','lumphini']
  ]
 },
 {
  title:'船麵、手信與返程',
  intro:'Central Embassy 5 樓食船麵，同層有聖誕市集。其餘按航班時間再揀。',
  plan:[
   ['thongsmith',60,'午餐 · 建議去 Central Embassy 5 樓，視乎航班同候位時間。'],
   ['shama',20,'返酒店取行李，再去機場。機場、航班同出發時間待定。']
  ],
  notes:[
   ['先決定幾點要走','先核對機票係 BKK 定 DMK，再按航空公司報到要求、車程同取行李所需時間倒推。未有航班時間，暫時唔排固定離開時間。'],
   ['只去一個商場','Central Embassy 距酒店約 1 公里。5 樓 ThongSmith 食船麵後，同層有 The Merry Market 聖誕禮物市集，活動至 2027 年 1 月 10 日。'],
   ['時間多先加站','想買泰國零食就去 LG 層 Talad Eathai，想坐低就去 3 樓食泰奶刨冰或 6 樓 Open House。若要早走，可以留喺酒店食早餐。']
  ],
  links:[['酒店位置','https://www.shama.com/sukhumvit/location'],['船麵分店','https://www.centralembassy.com/store/thongsmith/'],['聖誕市集','https://www.centralembassy.com/season-of-giving-2027/']],
  picks:[
   ['merry','食完船麵 · 同層市集','thongsmith'],['eathai','買手信 · 同商場 LG 層','thongsmith'],['kaithong','飯後刨冰 · 3 樓','thongsmith'],['openhouse','藝術書店 · 6 樓','thongsmith'],['brainwake','早機後備 · 酒店大堂','^']
  ]
 }
];
function baseDay(d){return tripDays[d].plan.map(([id,mins,note])=>({id,mins,note,time:''}))}
function missingDay(days,d){
 // Leave existing stops, including those the traveller has already moved, in place.
 return baseDay(d).filter(i=>!days[d].some(j=>i.id===j.id)&&
   (i.id==='shama'||!days.some(a=>a.some(j=>j.id===i.id))));
}
function applyIdeas(days,idx){
 const out=structuredClone(days);
 for(let d of idx){
  const extra=missingDay(out,d);
  const order=tripDays[d].plan.map(i=>i[0]);
  for(const i of extra){
   const n=out[d].findIndex(j=>order.indexOf(j.id)>order.indexOf(i.id));
   out[d].splice(n<0?out[d].length:n,0,i)
  }
 }
 return out;
}

// Pins in the same building share coordinates. The final field can specify a branch for Google Maps.
const geo = {
  "arun": [
    13.74361,
    100.48889,
    "https://en.wikipedia.org/wiki/Wat_Arun",
    "寺廟範圍"
  ],
  "damnoen": [
    13.519284,
    99.959302,
    "https://api.tat.or.th/upload/multimedia/ebrochure/file/live/Salam-Routes-1540874234.pdf#page=49",
    "水上市場一帶"
  ],
  "iconsiam": [
    13.726694,
    100.510498,
    "https://www.latlong.net/place/iconsiam-bangkok-thailand-31057.html",
    "商場位置"
  ],
  "yaowarat": [
    13.738803,
    100.512178,
    "https://www.wikidata.org/wiki/Q1518029",
    "耀華力路沿線參考點"
  ],
  "skywalk": [
    13.72315,
    100.52808,
    "https://mapcarta.com/N6259620985",
    "觀景台所在大廈"
  ],
  "chatuchak": [
    13.799279,
    100.5486,
    "https://www.thailandee.com/en/visit-thailand/chatuchak-week-end-market-bangkok-227",
    "週末市集範圍"
  ],
  "pho": [
    13.746508,
    100.493096,
    "https://watpho.com/en/contact/trip",
    "寺方公布位置"
  ],
  "asiatique": [
    13.70419,
    100.50277,
    "https://mapcarta.com/W196107455",
    "河濱夜市範圍"
  ],
  "lumphini": [
    13.730556,
    100.541664,
    "https://www.latlong.net/place/lumphini-park-bangkok-thailand-27504.html",
    "公園範圍"
  ],
  "train": [
    13.693704,
    100.651206,
    "https://thailandnavigator.com/places/srinagarindra-train-night-market",
    "夜市範圍"
  ],
  "talatnoi": [
    13.732936,
    100.512716,
    "https://www.thailandee.com/en/visit-thailand/talad-noi-bangkok-677",
    "老街一帶"
  ],
  "sea": [
    13.7468,
    100.53494,
    "https://mapcarta.com/W781138575",
    "Siam Paragon 商場位置，水族館喺場內"
  ],
  "banthat": [
    13.745326,
    100.523977,
    "https://www.lovethailand.org/travel/en/17-Bangkok/16530-Banthat-Thong-Road.html",
    "美食街沿線參考點"
  ],
  "ancient": [
    13.538941,
    100.622815,
    "https://edemgo.com/en/thailand/upper-gulf/places/ancient-city-muang-boran/",
    "園區入口附近"
  ],
  "benjakitti": [
    13.729627,
    100.556135,
    "https://thailandnavigator.com/places/benjakitti-park",
    "森林公園範圍"
  ],
  "erawan": [
    13.62845,
    100.588956,
    "https://edemgo.com/en/thailand/upper-gulf/places/erawan-museum/",
    "博物館入口附近"
  ],
  "maeklong": [
    13.407635,
    100.00028,
    "https://thailandnavigator.com/places/mae-klong-railway-market",
    "鐵道市場範圍"
  ],
  "paragon": [
    13.7468,
    100.53494,
    "https://mapcarta.com/W781138575",
    "商場位置"
  ],
  "saket": [
    13.75385,
    100.50669,
    "https://mapcarta.com/15556468",
    "金山寺範圍"
  ],
  "bacc": [
    13.74675,
    100.53027,
    "https://mapcarta.com/W48966995",
    "藝術中心位置"
  ],
  "boat": [
    13.71837,
    100.51257,
    "https://mapcarta.com/N4566970962",
    "沙吞碼頭位置"
  ],
  "songwat": [
    13.737522,
    100.50899,
    "https://www.lovethailand.org/travel/en/17-Bangkok/16508-Song-Wat-Road.html",
    "嵩越路一帶"
  ],
  "centralworld": [
    13.74652,
    100.53901,
    "https://mapcarta.com/W157482067",
    "商場位置"
  ],
  "flower": [
    13.74168,
    100.49632,
    "https://mapcarta.com/W1423814928",
    "花市範圍"
  ],
  "marble": [
    13.76612,
    100.51371,
    "https://mapcarta.com/26035834",
    "寺院範圍"
  ],
  "jim": [
    13.74933,
    100.52818,
    "https://mapcarta.com/W341577340",
    "博物館位置"
  ],
  "bangkr": [
    13.69681,
    100.5667,
    "https://mapcarta.com/W40348145",
    "以植物園為準"
  ],
  "khao": [
    13.7589,
    100.49732,
    "https://mapcarta.com/Bangkok/Khao_San_Road",
    "考山路一帶"
  ],
  "terminal": [
    13.73792,
    100.56042,
    "https://mapcarta.com/W157656710",
    "商場位置"
  ],
  "moca": [
    13.85191,
    100.56265,
    "https://mapcarta.com/W248978431",
    "博物館位置"
  ],
  "traimit": [
    13.73809,
    100.51363,
    "https://mapcarta.com/26163568",
    "寺院範圍"
  ],
  "dream": [
    13.99198,
    100.6755,
    "https://mapcarta.com/W124857541",
    "樂園範圍"
  ],
  "ortorkor": [
    13.79713,
    100.54758,
    "https://mapcarta.com/W156639205",
    "市場範圍"
  ],
  "siamuseum": [
    13.74396,
    100.49385,
    "https://mapcarta.com/W349609932",
    "博物館位置"
  ],
  "mbk": [
    13.74451,
    100.52986,
    "https://mapcarta.com/W157487610",
    "商場位置"
  ],
  "chatpark": [
    13.80807,
    100.55549,
    "https://mapcarta.com/W23486417",
    "公園範圍"
  ],
  "shama": [
    13.73957,
    100.55317,
    "https://mapcarta.com/32110726",
    "酒店位置"
  ],
  "herehai": [
    13.730266,
    100.586342,
    "https://xn--o3caafld1cf0cwe8b4hf6czc.com/directory/business/1381860/",
    "Ekkamai 原店附近"
  ],
  "maevaree": [
    13.724,
    100.579361,
    "https://froggybitsoflife.blogspot.com/2020/02/thai-mango-rice-mae-varee-sweet-sticky.html?m=0",
    "通羅店附近"
  ],
  "topkart": [
    13.749852,
    100.543752,
    "https://burayagidelim.com/en/place/bangkok/topkart-bangkok",
    "賽車場範圍"
  ],
  "tofu": [
    13.7481,
    100.54205,
    "https://mapcarta.com/W539806478",
    "Platinum POP 商場位置"
  ],
  "aurasol": [
    13.72298,
    100.53023,
    "https://mapcarta.com/W156569420",
    "Sathorn Nakorn Tower 大廈位置"
  ],
  "rung": [
    13.72839,
    100.57065,
    "https://smokedby.ai/browse/bangkok/rung-rueang",
    "兩間榮泰附近，請核對店名同門牌"
  ],
  "thongsmith": [
    13.74402,
    100.54669,
    "https://mapcarta.com/32700038",
    "Central Embassy 商場位置"
  ],
  "onebkk": [
    13.72709,
    100.54728,
    "https://mapcarta.com/38582988",
    "One Bangkok 商場範圍"
  ],
  "nextopia": [
    13.7468,
    100.53494,
    "https://mapcarta.com/W781138575",
    "Siam Paragon 商場位置"
  ],
  "ods": [
    13.74668,
    100.5315,
    "https://mapcarta.com/W157770877/Map",
    "Siam Discovery 商場位置"
  ],
  "nara": [
    13.7468,
    100.53494,
    "https://mapcarta.com/W781138575",
    "Siam Paragon 商場位置"
  ],
  "dsports": [
    13.7311,
    100.585731,
    "https://www.novotellivingbangkoklegacy.com/places/donki-mall-thonglor/",
    "DONKI 商場位置"
  ],
  "wattana": [
    13.73417,
    100.58772,
    "https://mapcarta.com/th/N4148034689",
    "餐廳位置"
  ],
  "commons": [
    13.735047,
    100.582235,
    "https://www.lovethailand.org/travel/en/17-Bangkok/16620-The-Commons-Thonglor.html",
    "theCOMMONS 商場位置"
  ],
  "onsen": [
    13.73169,
    100.582214,
    "https://www.hotelplanner.com/Hotels/306180/Reservations-Grande-Centre-Point-Sukhumvit-55-Bangkok-300-Soi-Sukhumvit-55-10110",
    "Grande Centre Point 酒店位置"
  ],
  "khaoeat": [
    13.72923,
    100.587889,
    "https://www.worldtrip.guide/foodie/l/KHAO__Ekkamai__13.729229499999999_100.5878889",
    "餐廳位置"
  ],
  "openhouse": [
    13.74402,
    100.54669,
    "https://mapcarta.com/32700038",
    "Central Embassy 商場位置"
  ],
  "padel": [
    13.749852,
    100.543752,
    "https://burayagidelim.com/en/place/bangkok/topkart-bangkok",
    "TopKart 同場位置"
  ],
  "goang": [
    13.7496269,
    100.542095,
    "https://th.near-place.com/go-ang-kaomunkai-pratunam-960-962-phetchaburi-road-makkasan-ratchathewi",
    "水門 960–962 號店位置"
  ],
  "rink": [
    13.74652,
    100.53901,
    "https://mapcarta.com/W157482067",
    "centralwOrld 商場位置，溜冰場喺 2 樓"
  ],
  "platinum": [
    13.75,
    100.53944,
    "https://en.wikipedia.org/wiki/Platinum_Fashion_Mall",
    "商場位置"
  ],
  "bigc": [
    13.747168,
    100.541271,
    "https://corporate.bigc.co.th/find-a-store?lang=en",
    "Big C 拉差丹利分店位置"
  ],
  "thaihub": [
    13.72397,
    100.52859,
    "https://mapcarta.com/W376797216",
    "Mahanakhon CUBE 大樓位置，美食廣場喺 1 樓"
  ],
  "roof": [
    13.72829,
    100.53782,
    "https://mapcarta.com/W756634304",
    "Dusit Central Park 範圍，按天台花園電梯指示前往"
  ],
  "wireless": [
    13.7266,
    100.54581,
    "https://mapcarta.com/W1365786068",
    "電報站展館位置"
  ],
  "benjasiri": [
    13.7303389,
    100.5673194,
    "https://en.wikipedia.org/wiki/Benchasiri_Park",
    "公園範圍，非指定入口"
  ],
  "brainwake": [
    13.73957,
    100.55317,
    "https://mapcarta.com/32110726",
    "酒店大堂位置"
  ],
  "shrine": [
    13.74432,
    100.54042,
    "https://mapcarta.com/26237920",
    "四面佛位置"
  ],
  "afteryou": [
    13.73464,
    100.582,
    "https://www.lovethailand.org/travel/en/17-Bangkok/16820-Market-Place-Thonglor.html",
    "Market Place Thonglor（前 J Avenue）商場位置"
  ],
  "japan": [
    13.726694,
    100.510498,
    "https://www.latlong.net/place/iconsiam-bangkok-thailand-31057.html",
    "ICONSIAM 商場位置，請前往 Meeting Rooms 1–5"
  ],
  "wednesday": [
    13.726694,
    100.510498,
    "https://www.latlong.net/place/iconsiam-bangkok-thailand-31057.html",
    "ICONSIAM 商場位置，請前往 M 層 Charoennakorn Hall"
  ],
  "illumination": [
    13.726694,
    100.510498,
    "https://www.latlong.net/place/iconsiam-bangkok-thailand-31057.html",
    "ICONSIAM 商場位置，請前往 G 層 River Park"
  ],
  "reserve": [
    13.726694,
    100.510498,
    "https://www.latlong.net/place/iconsiam-bangkok-thailand-31057.html",
    "ICONSIAM 商場位置，請前往 7 樓"
  ],
  "eathai": [
    13.74402,
    100.54669,
    "https://mapcarta.com/32700038",
    "Central Embassy 商場位置，請前往 LG 層"
  ],
  "kaithong": [
    13.74402,
    100.54669,
    "https://mapcarta.com/32700038",
    "Central Embassy 商場位置，請前往 3 樓"
  ],
  "merry": [
    13.74402,
    100.54669,
    "https://mapcarta.com/32700038",
    "Central Embassy 商場位置，請前往 5 樓"
  ],
  "flour": [
    13.74652,
    100.53901,
    "https://mapcarta.com/W157482067",
    "商場位置 · Beacon 區 7 樓",
    "Flour n Flutter CentralWorld, Bangkok"
  ],
  "muji": [
    13.74652,
    100.53901,
    "https://mapcarta.com/W157482067",
    "商場位置",
    "MUJI Central World, Bangkok"
  ],
  "niko": [
    13.74496,
    100.53376,
    "https://mapcarta.com/W365999406",
    "Siam Square One 商場位置",
    "niko and ... Siam Square One, 388 Rama I Rd, Bangkok"
  ],
  "choco": [
    13.7468,
    100.53494,
    "https://mapcarta.com/W781138575",
    "商場位置 · G 層",
    "The Chocolate Factory Siam Paragon, Bangkok"
  ],
  "hands": [
    13.730266,
    100.586342,
    "https://ameblo.jp/take1229maki0317/entry-12981244245.html",
    "用隔籬 Here Hai 原店位置估算",
    "small hands สะมอลแฮนด์ Ekkamai, Bangkok"
  ],
  "forest": [
    13.7266427,
    100.5799946,
    "https://www.myfunnow.com/en/branches/3045044886128",
    "通羅店位置 · 61/5 Thong Lo",
    "Forest Massage & Spa Onsen Thonglor, 61/5 Thong Lo, Bangkok"
  ],
  "emsphere": [
    13.73218,
    100.56606,
    "https://mapcarta.com/W405853851",
    "商場位置",
    "Gourmet Market EmSphere, Bangkok"
  ],
  "trokmor": [
    13.74958,
    100.49924,
    "https://mapcarta.com/N12915497488",
    "早市位置，非個別攤檔",
    "Trok Mor Morning Market, Ratchabophit Rd, Phra Nakhon, Bangkok"
  ],
  "ddmall": [
    13.79906,
    100.54771,
    "https://mapcarta.com/W209558878",
    "商場位置 · Bangsue Junction",
    "DD Mall Bangsue Junction, 587/10 Kamphaeng Phet 2 Rd, Chatuchak, Bangkok"
  ],
  "damnoensky": [
    13.524837,
    99.974046,
    "https://sayhithailand.com/th/view_place/?id=33&lang=en",
    "地圖中心約略位置 · 叻丕府近郊",
    "Damnoen Sky คาเฟ่เครื่องบิน 188 Srisurat, Damnoen Saduak, Ratchaburi 70130, Thailand"
  ],
  "outlet": [
    13.69385,
    100.83129,
    "https://mapcarta.com/W1303281801",
    "商場位置 · 市中心以外",
    "Siam Premium Outlets Bangkok, Thailand"
  ],
  "mrjoe": [
    13.7091825,
    100.5141618,
    "https://reelsmap.app/en/places/thailand/bangkok/kuay-jab-mr-joe",
    "Chan 路店位置",
    "Kuay Jab Mr. Joe, 313/7 Chan Rd, Bang Kho Laem, Bangkok"
  ],
  "roti": [
    13.7077628,
    100.543309,
    "https://thi.worldorgs.com/%E0%B9%81%E0%B8%84%E0%B8%95%E0%B8%95%E0%B8%B2%E0%B8%A5%E0%B9%87%E0%B8%AD%E0%B8%81/%E0%B9%80%E0%B8%82%E0%B8%95-%E0%B8%AA%E0%B8%B2%E0%B8%97%E0%B8%A3/%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94/%E0%B8%99%E0%B8%B2%E0%B8%87%E0%B8%A5%E0%B8%B4%E0%B9%89%E0%B8%99%E0%B8%88%E0%B8%B5%E0%B9%88-%E0%B9%82%E0%B8%A3%E0%B8%95%E0%B8%B5%E0%B9%84%E0%B8%97%E0%B8%A2",
    "5/1 巷口附近 · 流動攤檔",
    "นางลิ้นจี่ โรตีไทย Nang Linchi Thai Roti, 128/11 Nang Linchi Rd, Sathon, Bangkok"
  ],
  "samosorn": [
    13.741801,
    100.523051,
    "https://burayagidelim.com/en/place/bangkok/ice-cream-samosorn",
    "Chula 1 巷店位置",
    "Ice Cream Samosorn 368 Soi Chula 1, Wang Mai, Pathum Wan, Bangkok"
  ]
};
// Preserve original line numbers for checklist state and links back to the guide.
const handbook = [
  {
    "title": "限時消息同出門提示",
    "tab": "tips",
    "rows": [
      {
        "num": 9,
        "text": "**大皇宮、玉佛寺暫停開放**：2026 年 12 月 12 至 20 日因詩麗吉王太后皇家火葬典禮關閉，預計 12 月 21 日重開。替代行程：鄭王廟、臥佛寺、河邊。12 月 15 至 19 日皇家田廣場及舊城區多處封路；12 月 16 日係特別假日，原帖提到銀行、移民局休息及 BTS、MRT 黃線、SRT 紅線同機鐵免票安排，適用範圍要逐一核實。[Threads 資訊一](https://www.threads.com/@thaispeedtour/post/DgypSgCjmhW) · [資訊二](https://www.threads.com/@thailand_roger/post/Dg1Mb3DEjaP)",
        "id": ""
      },
      {
        "num": 10,
        "text": "**曼谷空氣污染**：12 月 14、15 日 PM2.5 高，市政府呼籲居家辦公，預計 16 日再升。人在曼谷建議戴口罩、戶外行程改室內，出門前查 AirBKK。[Threads](https://www.threads.com/@hxiaoji/post/Dg58MVEj6hn)",
        "id": ""
      },
      {
        "num": 11,
        "text": "**Train Night Market Ratchada 火車夜市已結業**，現場有保安，唔好再安排去。[影片](https://www.threads.com/@thaithai_judy/post/DfnMFvJIC9s)",
        "id": ""
      },
      {
        "num": 12,
        "text": "**IKEA 泰國 15 週年限定**活動期係 2026 年 11 月 3 至 30 日，**已經完咗**，只作紀錄。[短片](https://www.instagram.com/reel/DguupvQyXJv/)",
        "id": ""
      },
      {
        "num": 13,
        "text": "**泰國麥當勞 × ChaTraMue 手標泰奶**：帖中話賣至 2027 年 1 月 5 日，指定分店。泰奶 Oreo 麥旋風 49 泰銖、泰奶吉士批 35 泰銖、炸油條配泰奶沾醬 55 泰銖。[短片](https://www.instagram.com/reel/DgPboRbzn_1/) · [圖文](https://www.instagram.com/p/DfYk29LGrcW/)",
        "id": ""
      }
    ]
  },
  {
    "title": "交通、唱錢同禮儀",
    "tab": "tips",
    "rows": [
      {
        "num": 134,
        "text": "**唱錢**：推介 SuperRich，話係全曼谷最好匯率，比較過 5 間找換店。**要核實：**確實分店同路線喺片入面，兌換前最好再即時比較匯率。[短片](https://www.instagram.com/reel/DfkByB7S-3m/)",
        "id": ""
      },
      {
        "num": 135,
        "text": "**曼谷機場入境**：建議行右邊入境通道，試多部 e-gate，唔好一開始就排人工櫃位長龍，片中話可慳約 45 分鐘；實際視乎當日安排同護照資格。[短片](https://www.instagram.com/reel/De9axE2PO0V/)",
        "id": ""
      },
      {
        "num": 136,
        "text": "**市區去素萬那普機場**：由泰國文化中心站搭 MRT 到 Phetchaburi，步行去 Makkasan 站轉 Airport Rail Link，跟「A1 Suvarnabhumi」方向；售票機有英文介面。[短片](https://www.instagram.com/reel/Dgy0npNkk6m/)",
        "id": ""
      },
      {
        "num": 137,
        "text": "**泰國禮儀禁忌**：唔好踩有國王頭像嘅硬幣、唔好坐近僧侶、唔好用腳指佛像、唔好摸小朋友個頭。[短片](https://www.instagram.com/reel/Df4dJBBh3DM/)",
        "id": ""
      },
      {
        "num": 138,
        "text": "**實用泰文**：「唔辣」、「少少辣」、「唔甜」、「少糖」、「微糖」嘅泰文同讀音，句尾加禮貌助詞。[短片](https://www.instagram.com/reel/DfBxBC6SftE/)",
        "id": ""
      },
      {
        "num": 139,
        "text": "**酒店房務小費趣聞**：連續畀小費並要求毛巾造型，最後成床都係毛巾動物；唔係特定酒店推介。[短片](https://www.instagram.com/reel/DfFL-H6TjzU/)",
        "id": ""
      },
      {
        "num": 140,
        "text": "**香港自駕去曼谷**：第 12 日老撾段旅程紀錄，冇曼谷景點資訊。[短片](https://www.instagram.com/reel/DgCApMfBoaf/)",
        "id": ""
      }
    ]
  },
  {
    "title": "飲食提醒",
    "tab": "tips",
    "rows": [
      {
        "num": 59,
        "text": "**船麵健康警告**：新聞圖文提醒泰式船麵可能涉及豬鏈球菌感染，嚴重可致聽力受損甚至死亡；唔係所有船麵都有問題，但生／未全熟豬肉製品要小心。[圖文](https://www.instagram.com/p/DgzbhYDzPeP/)",
        "id": ""
      }
    ]
  },
  {
    "title": "購物清單來源",
    "tab": "tips",
    "rows": [
      {
        "num": 74,
        "text": "**便利店 8 款小食** · 來源：[短片](https://www.instagram.com/reel/Dgtq6jopv8o/)",
        "id": ""
      },
      {
        "num": 84,
        "text": "**便利店 5 款甜點** · 來源：[圖文](https://www.instagram.com/p/Df831bjGScR/)",
        "id": ""
      },
      {
        "num": 104,
        "text": "**EmSphere 超市** · 備註：片中話泰奶同開心果芒果乾偏甜偏貴。旅客會員 95 折兼可退稅。[短片](https://www.instagram.com/reel/DfPgrOFxoFG/)",
        "id": "emsphere"
      },
      {
        "num": 117,
        "text": "**藥妝清單** · Boots、Watsons、藥房同部分 7-Eleven 有售；口服藥要先確認成分同用法。[圖文](https://www.instagram.com/p/Df7H2pVySt1/)",
        "id": ""
      }
    ]
  },
  {
    "title": "未確認嘅分享",
    "tab": "tips",
    "rows": [
      {
        "num": 146,
        "text": "Damnoen Sky 實際位置、Bartels 店名地址、SuperRich 確實分店，出發前要再核實，唔好只靠短片 caption。",
        "id": ""
      }
    ]
  },
  {
    "title": "關於朋友嘅分享",
    "tab": "tips",
    "rows": [
      {
        "num": 3,
        "text": "整理自朋友分享嘅 Instagram 同 Threads 公開帖文，更新至 2026 年 12 月 15 日。",
        "id": ""
      },
      {
        "num": 5,
        "text": "價錢、營業時間同優惠都係短片／帖文入面嘅講法，出發前最好再確認一次。標咗「要核實」嘅項目，係原帖冇畀齊地址或者位置未肯定。",
        "id": ""
      }
    ]
  },
  {
    "title": "暹羅與 centralwOrld",
    "tab": "food",
    "rows": [
      {
        "num": 19,
        "text": "**Flour & Flutter**（CentralWorld）：人氣歐式烘焙，麵包、蛋糕、布甸，泰國人都要排隊。[短片](https://www.instagram.com/reel/DccZhzxzws0/)",
        "id": "flour"
      },
      {
        "num": 20,
        "text": "**MUJI CentralWorld**：泰國限定零食、香氛、T 恤、限量帆布袋；留意同一層有兩間 MUJI，唔好入錯。[短片](https://www.instagram.com/reel/Dfzd5ZtzHsO/)",
        "id": "muji"
      },
      {
        "num": 21,
        "text": "**TOFU Skincare Megamart**（CentralWorld 對面 Platinum POP 1 樓）：超過 2,000 坪，買一件都有批發價；彩妝、護膚、防曬、面膜、藥妝、零食、手信一次買齊，有行李櫃同退稅，開至凌晨 12 點，建議預留至少 2 小時。[短片](https://www.instagram.com/reel/DguaQybK1aW/)",
        "id": "tofu"
      },
      {
        "num": 22,
        "text": "**niko and …（Siam）**：日系生活雜貨，片中見到 Evangelion 聯乘 T 恤特價。[短片](https://www.instagram.com/reel/DgB9a9IMST9/)",
        "id": "niko"
      },
      {
        "num": 23,
        "text": "**The Chocolate Factory**（Siam Paragon 地下 Gourmet Market 附近）：Dark Brownie Cracker 朱古力餅做手信，唔太甜。[短片](https://www.instagram.com/reel/DemVg7HP6YZ/)",
        "id": "choco"
      }
    ]
  },
  {
    "title": "素坤逸、Ekkamai 同通羅",
    "tab": "food",
    "rows": [
      {
        "num": 27,
        "text": "**Here Hai**（Sukhumvit 63）：連續 7 年米芝蓮指南；蟹炒飯、蟹肉奄列、蒜香瀨尿蝦、燒大頭蝦，海鮮由 Surat Thani 直送。[短片](https://www.instagram.com/reel/DgulX7uhaWe/)",
        "id": "herehai"
      },
      {
        "num": 28,
        "text": "**Small Hands**（Ekkamai）：新開約 3 個月嘅麵包店，招牌斑斕咖央爆漿包，仲有椰子忌廉包、酸種佛卡夏、紅豆麻糬包。[短片](https://www.instagram.com/reel/Dg2TwRXBaFa/)",
        "id": "hands"
      },
      {
        "num": 29,
        "text": "**Forest Massage**（Thonglor 站附近）：森林系按摩，入店先用海鹽洗腳、填問卷定力度；推介「辦公室症候群按摩」，原價 1 小時 650 泰銖，片中話經 Klook 訂約 500 多泰銖；指定按摩師次序 Dao、We、Yen。[短片](https://www.instagram.com/reel/DfUvS6Kxe38/)",
        "id": "forest"
      },
      {
        "num": 30,
        "text": "**EmSphere Gourmet Market 超市**，話比 Big C 平同冇咁擠；旅客會員 95 折兼可退稅。推介見下面購物清單。[短片](https://www.instagram.com/reel/DfPgrOFxoFG/)",
        "id": "emsphere"
      }
    ]
  },
  {
    "title": "中國城同舊城區",
    "tab": "food",
    "rows": [
      {
        "num": 34,
        "text": "**嵩越路 Song Wat**：百年老街、年輕人熱點，近中國城；6 個打卡點包括復古海報牆、壁畫、進駐老房子嘅 Adidas、咖啡店、本地香水品牌、芒果糯米飯同河邊日落。[短片一](https://www.instagram.com/reel/DfR1PgmDNJo/) · [短片二](https://www.instagram.com/reel/DgUgpSuS3U7/)",
        "id": "songwat"
      },
      {
        "num": 35,
        "text": "**12 月 15 日群組新增路線**：建議下午 2 點後去，光線較好、店舖較齊；MRT Wat Mangkon 站行約 10 分鐘或搭 Grab。次序可先食老店，再去老房子咖啡店影相，最後買香氛同設計小物。帖中推介 % Arabica x adidas（河景）、LOST in Songwat（150 年庭院老房子）、Baan Rim Naam；購物有 Copenn.、SAAN SONGWAT、I Found Something Good；食物有米芝蓮必比登 Urai 鹵水鵝、Rong Klan Nuea 泰式牛肉麵，同塗鴉牆附近嘅百年手工包店。[Threads 路線](https://www.threads.com/@secret.travel.list/post/Dg7a6vpGuro)",
        "id": "songwat"
      },
      {
        "num": 36,
        "text": "**Trok Mor Morning Market 早市**：即炸豬肉乾 100 泰銖一份，片中話值得掃嚟做手信；市場入口對面有齋蒸粟米、花生等，約 5–10 泰銖。[豬肉乾](https://www.instagram.com/reel/Dgr8OmRvRWC/) · [粟米花生](https://www.instagram.com/reel/DgNKU5izI23/)",
        "id": "trokmor"
      },
      {
        "num": 37,
        "text": "**大皇宮替代行程**：鄭王廟、臥佛寺、河邊（大皇宮關閉日期見上面）。",
        "id": "arun"
      }
    ]
  },
  {
    "title": "翟道翟一帶",
    "tab": "food",
    "rows": [
      {
        "num": 41,
        "text": "**DD Mall**：近恰圖恰嘅室內商場，有冷氣、廁所同座位，衫、袋、鞋、毛公仔平；天氣差時可以代替戶外逛恰圖恰。[短片](https://www.instagram.com/reel/Dgr7WxHhImQ/)",
        "id": "ddmall"
      },
      {
        "num": 42,
        "text": "**恰圖恰手信實測**：帶泰國同事去睇本地人係咪真係買遊客熱門手信——大象褲、鼻通、虎標膏、芒果乾等，唔係只有遊客買。[短片](https://www.instagram.com/reel/DgxNh3YR4Zr/)",
        "id": "chatuchak"
      }
    ]
  },
  {
    "title": "公園同近郊",
    "tab": "food",
    "rows": [
      {
        "num": 46,
        "text": "**Benjakitti Park＋Lumphini Park**：雙公園跑步路線經 Green Bridge 連接，全程約 9.4 公里；Benjakitti 環湖約 1.85 公里，Lumphini 環園約 2.5 公里，後者有廁所、淋浴間、置物櫃同補給站，仲有巨蜥同貓。[短片](https://www.instagram.com/reel/DgxNkIsBQai/)",
        "id": "benjakitti"
      },
      {
        "num": 47,
        "text": "**Damnoen Sky 飛機咖啡廳**：飛機改裝咖啡廳，可入駕駛艙影相，仲有獨木舟、小火車；片中話 300 泰銖包一杯飲品同一份蛋糕。**要核實：**片名指向 Damnoen 一帶，未必喺曼谷市中心，去之前確認實際位置同交通。[短片](https://www.instagram.com/reel/Dgj3zRLSg_k/)",
        "id": "damnoensky"
      },
      {
        "num": 48,
        "text": "**Siam Premium Outlets Bangkok**：距市中心約 30 分鐘車程，Nike、Adidas、Longchamp、Polo Ralph Lauren 等低至 2 至 5 折。[短片](https://www.instagram.com/reel/DghVf3Gx65I/)",
        "id": "outlet"
      }
    ]
  },
  {
    "title": "其他食店同甜品",
    "tab": "food",
    "rows": [
      {
        "num": 52,
        "text": "**Guay Jub Mr. Joe / Kuay Jab Mr. Joe**：連續九年米芝蓮推介，招牌脆皮豬配胡椒味濃嘅粿汁湯，本地人會帶鍋去買。[短片一](https://www.instagram.com/reel/Dd9G85Myc5i/) · [短片二](https://www.instagram.com/reel/DgE-1HmRJON/)",
        "id": "mrjoe"
      },
      {
        "num": 53,
        "text": "**Here Hai**：見 Sukhumvit 一帶。",
        "id": "herehai"
      },
      {
        "num": 54,
        "text": "**40 年斑斕香蕉煎餅路邊攤**：Nang Linchi 路，近 Soi Nang Linchi 5/1、7-Eleven 對面；原味 15 泰銖，16:00–21:00，賣完提早收。[短片](https://www.instagram.com/reel/Dg7Q54oI216/)",
        "id": "roti"
      },
      {
        "num": 55,
        "text": "**Bartels 酸種麵包店**：推介土耳其蛋、煙三文魚沙律、北歐風冰拿鐵。**要核實：**原帖 caption 冇直接寫店名，店名係由影片內容辨識，出發前再確認地址。[短片](https://www.instagram.com/reel/Dgd_0NMzci0/)",
        "id": ""
      },
      {
        "num": 56,
        "text": "**No Drama Burger**：曼谷熱門 smash burger，推介優質牛肉同自家醬汁。[短片](https://www.instagram.com/reel/DgC3Xe0ytL9/)",
        "id": ""
      },
      {
        "num": 57,
        "text": "**Ice Cream Samosorn**：焦糖燉蛋配雪糕、香蕉同脆脆，仲有芒果刨冰。[短片](https://www.instagram.com/reel/De4F8oJiDGR/)",
        "id": "samosorn"
      },
      {
        "num": 58,
        "text": "**Choongman 韓式炸雞**：喺曼谷酒店試食，配生洋蔥同蛋黃醬；片中冇畀分店地址，資訊較少。[短片](https://www.instagram.com/reel/DfwpvfEuos0/)",
        "id": ""
      }
    ]
  },
  {
    "title": "7-Eleven · 8 款小食",
    "tab": "shops",
    "rows": [
      {
        "num": 65,
        "text": "蛋撻口味熱壓吐司",
        "id": ""
      },
      {
        "num": 66,
        "text": "日式煎餃",
        "id": ""
      },
      {
        "num": 67,
        "text": "打拋豬肉飯",
        "id": ""
      },
      {
        "num": 68,
        "text": "蟹肉棒蒸蛋",
        "id": ""
      },
      {
        "num": 69,
        "text": "草莓抹茶拿鐵",
        "id": ""
      },
      {
        "num": 70,
        "text": "即飲燕窩",
        "id": ""
      },
      {
        "num": 71,
        "text": "After You 奶油麵包",
        "id": ""
      },
      {
        "num": 72,
        "text": "杜拜朱古力軟餅",
        "id": ""
      }
    ]
  },
  {
    "title": "7-Eleven · 5 款甜點",
    "tab": "shops",
    "rows": [
      {
        "num": 78,
        "text": "After You × YogurBara 草莓乳酪戚風蛋糕",
        "id": ""
      },
      {
        "num": 79,
        "text": "Collon × 阿華田奶霜大福",
        "id": ""
      },
      {
        "num": 80,
        "text": "阿華田熱壓牛角吐司",
        "id": ""
      },
      {
        "num": 81,
        "text": "Tokachi × Monchhichi 香蕉朱古力豆大福",
        "id": ""
      },
      {
        "num": 82,
        "text": "Dubai Chewy Cookie 杜拜開心果軟餅",
        "id": ""
      }
    ]
  },
  {
    "title": "便利店其他推介",
    "tab": "shops",
    "rows": [
      {
        "num": 88,
        "text": "**阿華田丹麥吐司**：泰國 7-Eleven 限定，店員加熱再加煉奶。[短片](https://www.instagram.com/reel/DegOdxTSfKI/)",
        "id": ""
      },
      {
        "num": 89,
        "text": "**香蕉朱古力奶自製飲品**：香蕉奶 28 泰銖＋朱古力奶 12 泰銖＋冰杯 10 泰銖，合共 50 泰銖。[短片](https://www.instagram.com/reel/DfQqqcaSyji/)",
        "id": ""
      },
      {
        "num": 90,
        "text": "**EZYGO × SUKISHI 韓式餐點**：一次出 7 款，最平 42 泰銖，包括泡菜炒飯、芝士糖餅、韓式炒魷魚飯。[Threads](https://www.threads.com/@bslinccc/post/Dg2UvbjiTn5)",
        "id": ""
      },
      {
        "num": 91,
        "text": "**美妝保養小包裝**：防曬、粉底、唇彩、面膜、護髮等旅行裝，推介 10 款，適合旅行用或者送人。[圖文](https://www.instagram.com/p/DgPruzIEfie/)",
        "id": ""
      },
      {
        "num": 92,
        "text": "**7-Eleven Thailand 帆布袋**（12 月 15 日群組新增）：米白配深藍、綠色標誌嘅限定 tote，片中話好搶手；同場仲見到條紋襪、格紋保冷袋同棒球帽。短片係 10 月拍嘅，去到先睇仲有冇貨。[短片](https://www.instagram.com/reel/DePHUTPKHSU/)",
        "id": ""
      }
    ]
  },
  {
    "title": "EmSphere Gourmet Market",
    "tab": "shops",
    "rows": [
      {
        "num": 98,
        "text": "Sunkist 開心果奶 3 入 66 泰銖",
        "id": "emsphere"
      },
      {
        "num": 99,
        "text": "吞拿魚抹醬餅乾 42 泰銖",
        "id": "emsphere"
      },
      {
        "num": 100,
        "text": "椰子糖 120 泰銖",
        "id": "emsphere"
      },
      {
        "num": 101,
        "text": "鹹蛋黃即食麵 4 入 54 泰銖",
        "id": "emsphere"
      },
      {
        "num": 102,
        "text": "荷包蛋醬油 18 泰銖",
        "id": "emsphere"
      },
      {
        "num": 103,
        "text": "BONBACK 玻璃瓶燕窩 73 泰銖（可用洗乾淨嘅襪包住寄艙防碎）",
        "id": "emsphere"
      }
    ]
  },
  {
    "title": "其他手信",
    "tab": "shops",
    "rows": [
      {
        "num": 108,
        "text": "The Chocolate Factory Dark Brownie Cracker 朱古力餅（Siam Paragon）",
        "id": "choco"
      },
      {
        "num": 109,
        "text": "MUJI CentralWorld 泰國限定零食、香氛、T 恤、帆布袋",
        "id": "muji"
      },
      {
        "num": 110,
        "text": "Trok Mor 即炸豬肉乾 100 泰銖",
        "id": "trokmor"
      },
      {
        "num": 111,
        "text": "恰圖恰：大象褲、鼻通、虎標膏、芒果乾",
        "id": "chatuchak"
      },
      {
        "num": 112,
        "text": "**Hygiene 衣物去跡筆**：約 100 泰銖／帖中寫港幣 25 元，去咖啡漬、鳥糞漬，過水後乾淨；適合着白衫嘅人。[短片](https://www.instagram.com/reel/Dg42-kmTkCU/)",
        "id": ""
      },
      {
        "num": 113,
        "text": "**空篋去泰國**：只帶必需品去，預留空間買嘢返嚟。[短片](https://www.instagram.com/reel/DerRExbS_eZ/)",
        "id": ""
      }
    ]
  },
  {
    "title": "泰國藥妝清單",
    "tab": "shops",
    "rows": [
      {
        "num": 119,
        "text": "青草膏",
        "id": ""
      },
      {
        "num": 120,
        "text": "虎標膏",
        "id": ""
      },
      {
        "num": 121,
        "text": "Counterpain 酸痛膏",
        "id": ""
      },
      {
        "num": 122,
        "text": "Soffell 防蚊液",
        "id": ""
      },
      {
        "num": 123,
        "text": "鼻通",
        "id": ""
      },
      {
        "num": 124,
        "text": "通鼻貼",
        "id": ""
      },
      {
        "num": 125,
        "text": "甘桔喉糖",
        "id": ""
      },
      {
        "num": 126,
        "text": "喉嚨噴霧",
        "id": ""
      },
      {
        "num": 127,
        "text": "木瓜止癢滾珠",
        "id": ""
      },
      {
        "num": 128,
        "text": "胃藥",
        "id": ""
      },
      {
        "num": 129,
        "text": "暈車藥",
        "id": ""
      },
      {
        "num": 130,
        "text": "機能軟糖",
        "id": ""
      }
    ]
  }
];
spots.push(...[
  {
    "id": "flour",
    "name": "Flour n Flutter 麵包店",
    "en": "Flour n Flutter · centralwOrld",
    "area": "拉差巴頌",
    "cat": "餐廳甜品",
    "mins": 30,
    "loc": "centralwOrld 7 樓 · Beacon 區",
    "desc": "喺商場行攰咗，上七樓揀個麵包或布甸做下午茶。想試多幾款，可以同朋友分。",
    "keywords": "朋友推介 IG Flour & Flutter 布甸 烘焙 蛋糕",
    "map": "Flour n Flutter CentralWorld, Bangkok",
    "event": [
      "拉差巴頌",
      "Flour n Flutter",
      "歐式麵包",
      "朋友推介"
    ],
    "url": "https://www.centralworld.co.th/en/news/CTW-Where-to-Eat-at-centralwOrld",
    "social": "https://www.instagram.com/reel/DccZhzxzws0/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "muji",
    "name": "MUJI CentralWorld",
    "en": "MUJI · centralwOrld",
    "area": "拉差巴頌",
    "cat": "購物商場",
    "mins": 35,
    "loc": "centralwOrld",
    "desc": "想搵泰國限定手信，先睇零食同香氛，再揀帆布袋或 T 恤。片中款式要睇當日存貨。",
    "keywords": "朋友推介 IG 無印良品 手信 零食 帆布袋 香氛",
    "map": "MUJI Central World, Bangkok",
    "event": [
      "拉差巴頌",
      "MUJI",
      "泰國手信",
      "朋友推介"
    ],
    "url": "https://mapcarta.com/W157482067",
    "social": "https://www.instagram.com/reel/Dfzd5ZtzHsO/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "niko",
    "name": "niko and … 暹羅店",
    "en": "niko and … Siam Square One",
    "area": "暹羅",
    "cat": "購物商場",
    "mins": 35,
    "loc": "Siam Square One · 388 Rama I Rd",
    "desc": "揀日系家品同衫，鍾意動漫可以留意聯乘 T 恤。短片入面嘅折扣未必仲有。",
    "keywords": "朋友推介 IG Evangelion 日系 選物 雜貨 衫",
    "map": "niko and ... Siam Square One, 388 Rama I Rd, Bangkok",
    "event": [
      "暹羅",
      "niko and …",
      "日系雜貨",
      "朋友推介"
    ],
    "url": "https://mapcarta.com/W365999406",
    "social": "https://www.instagram.com/reel/DgB9a9IMST9/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "choco",
    "name": "The Chocolate Factory",
    "en": "The Chocolate Factory · Siam Paragon",
    "area": "暹羅",
    "cat": "購物商場",
    "mins": 15,
    "loc": "Siam Paragon G 層 · Gourmet Market 附近",
    "desc": "食完晚餐順路睇吓有冇朋友介紹嘅 Dark Brownie Cracker。買嚟送人可先睇包裝同食用期限。",
    "keywords": "朋友推介 IG 朱古力餅 手信 布朗尼 Dark Brownie Cracker",
    "map": "The Chocolate Factory Siam Paragon, Bangkok",
    "event": [
      "暹羅",
      "Chocolate",
      "朱古力餅",
      "朋友推介"
    ],
    "url": "https://mapcarta.com/W781138575",
    "social": "https://www.instagram.com/reel/DemVg7HP6YZ/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "hands",
    "name": "Small Hands 麵包店",
    "en": "Small Hands · Ekkamai",
    "area": "Ekkamai",
    "cat": "餐廳甜品",
    "mins": 20,
    "loc": "素坤逸 63 巷 · Here Hai 原店旁邊",
    "desc": "食完海鮮過隔籬買個斑斕咖央包。鍾意椰香嘅話，問吓當日有冇椰子忌廉包。",
    "keywords": "朋友推介 IG 班蘭 斑蘭 斑斕 咖央 爆漿包 椰子",
    "map": "small hands สะมอลแฮนด์ Ekkamai, Bangkok",
    "event": [
      "Ekkamai",
      "Small Hands",
      "斑斕咖央包",
      "朋友推介"
    ],
    "url": "https://ameblo.jp/take1229maki0317/entry-12981244245.html",
    "social": "https://www.instagram.com/reel/Dg2TwRXBaFa/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "forest",
    "name": "Forest Massage 通羅店",
    "en": "Forest Massage & Spa Onsen Thonglor",
    "area": "Thong Lo",
    "cat": "住宿休閒",
    "mins": 75,
    "loc": "61/5 Thong Lo · BTS Thong Lo 附近",
    "desc": "買完芒果糯米飯想休息，可以約一節按摩。預約時先問價錢、時長同可唔可以揀力度。",
    "keywords": "朋友推介 IG 通羅 泰式 森林 按摩 Spa",
    "map": "Forest Massage & Spa Onsen Thonglor, 61/5 Thong Lo, Bangkok",
    "event": [
      "Thong Lo",
      "Forest Spa",
      "通羅按摩",
      "朋友推介"
    ],
    "url": "https://www.myfunnow.com/en/branches/3045044886128",
    "social": "https://www.instagram.com/reel/DfUvS6Kxe38/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "emsphere",
    "name": "EmSphere 手信超市",
    "en": "Gourmet Market · EmSphere",
    "area": "Phrom Phong",
    "cat": "購物商場",
    "mins": 45,
    "loc": "EmSphere · BTS Phrom Phong",
    "desc": "食完榮泰可以順路去超市。按清單搵開心果奶、吞拿魚抹醬餅乾同椰子糖，先比較價錢再買。",
    "keywords": "朋友推介 IG 澎蓬 超市 手信 零食 開心果奶",
    "map": "Gourmet Market EmSphere, Bangkok",
    "event": [
      "Phrom Phong",
      "EmSphere",
      "手信超市",
      "朋友推介"
    ],
    "url": "https://emsphere.co.th/gourmet-market-emsphere/",
    "social": "https://www.instagram.com/reel/DfPgrOFxoFG/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "trokmor",
    "name": "Trok Mor 早市",
    "en": "Trok Mor Morning Market",
    "area": "舊城區",
    "cat": "市集美食",
    "mins": 45,
    "loc": "Ratchabophit Rd · Phra Nakhon",
    "desc": "朝早去搵即炸豬肉乾、蒸粟米同花生。檔口每日可能唔同，出發前先查舊城區交通。",
    "keywords": "朋友推介 IG 街市 小食 豬肉乾 粟米",
    "map": "Trok Mor Morning Market, Ratchabophit Rd, Phra Nakhon, Bangkok",
    "event": [
      "舊城區",
      "Trok Mor",
      "舊城早市",
      "朋友推介"
    ],
    "url": "https://mapcarta.com/N12915497488",
    "social": "https://www.instagram.com/reel/Dgr8OmRvRWC/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "ddmall",
    "name": "DD Mall 室內市集",
    "en": "DD Mall · Bangsue Junction",
    "area": "翟道翟",
    "cat": "購物商場",
    "mins": 75,
    "loc": "587/10 Kamphaeng Phet 2 Rd",
    "desc": "行翟道翟遇着落雨或者太熱，可以轉入商場搵衫、袋同鞋。多人同行就約定一個集合位。",
    "keywords": "朋友推介 IG Chatuchak 恰圖恰 古著 商場 二手",
    "map": "DD Mall Bangsue Junction, 587/10 Kamphaeng Phet 2 Rd, Chatuchak, Bangkok",
    "event": [
      "翟道翟",
      "DD Mall",
      "室內尋寶",
      "朋友推介"
    ],
    "url": "https://mapcarta.com/W209558878",
    "social": "https://www.instagram.com/reel/Dgr7WxHhImQ/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "damnoensky",
    "name": "Damnoen Sky 飛機咖啡廳",
    "en": "Damnoen Sky",
    "area": "叻丕府",
    "cat": "餐廳甜品",
    "mins": 60,
    "loc": "188 Srisurat · Damnoen Saduak",
    "desc": "呢間飛機咖啡廳喺曼谷市外，適合同丹嫩沙多水上市場一齊安排。出發前確認入場收費同回程交通。",
    "keywords": "朋友推介 IG 近郊 水上市場 飛機 咖啡 打卡",
    "map": "Damnoen Sky คาเฟ่เครื่องบิน 188 Srisurat, Damnoen Saduak, Ratchaburi 70130, Thailand",
    "event": [
      "叻丕府",
      "Damnoen Sky",
      "飛機咖啡廳",
      "朋友推介"
    ],
    "url": "https://sayhithailand.com/th/view_place/?id=33&lang=en",
    "social": "https://www.instagram.com/reel/Dgj3zRLSg_k/",
    "socialLabel": "朋友分享嘅短片",
    "out": true
  },
  {
    "id": "outlet",
    "name": "Siam Premium Outlets",
    "en": "Siam Premium Outlets Bangkok",
    "area": "曼谷東郊",
    "cat": "購物商場",
    "mins": 150,
    "loc": "曼谷市中心以東 · Siam Premium Outlets",
    "desc": "想集中買波鞋同衫，可以另外預半日。折扣同車程會變，唔好單靠短片估算去機場嘅時間。",
    "keywords": "朋友推介 IG 近郊 Outlet 名牌 運動鞋 折扣",
    "map": "Siam Premium Outlets Bangkok, Thailand",
    "event": [
      "曼谷東郊",
      "Siam Outlets",
      "特賣商場",
      "朋友推介"
    ],
    "url": "https://www.siampremiumoutlets.com/en/getting_there",
    "social": "https://www.instagram.com/reel/DghVf3Gx65I/",
    "socialLabel": "朋友分享嘅短片",
    "out": true
  },
  {
    "id": "mrjoe",
    "name": "Mr. Joe 脆皮豬粿汁",
    "en": "Kuay Jab Mr. Joe",
    "area": "Bang Kho Laem",
    "cat": "餐廳甜品",
    "mins": 45,
    "loc": "313/7 Chan Rd",
    "desc": "試吓用胡椒湯配粿汁，想食到脆皮豬嘅口感，可以問店員可唔可以分開上。",
    "keywords": "朋友推介 IG Guay Jub Mr. Joe 燒肉 脆皮豬 胡椒",
    "map": "Kuay Jab Mr. Joe, 313/7 Chan Rd, Bang Kho Laem, Bangkok",
    "event": [
      "Bang Kho Laem",
      "Mr. Joe",
      "脆皮豬粿汁",
      "朋友推介"
    ],
    "url": "https://reelsmap.app/en/places/thailand/bangkok/kuay-jab-mr-joe",
    "social": "https://www.instagram.com/reel/Dd9G85Myc5i/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "roti",
    "name": "斑斕香蕉煎餅",
    "en": "Nang Linchi Thai Roti",
    "area": "沙吞",
    "cat": "市集美食",
    "mins": 20,
    "loc": "Nang Linchi 5/1 巷口附近 · 流動攤檔",
    "desc": "去到巷口先搵吓綠色斑斕煎餅，想食甜啲可以加香蕉。地圖標示大概位置，未必每日出攤。",
    "keywords": "朋友推介 IG 班蘭 斑蘭 香蕉煎餅 薄餅 街頭小食",
    "map": "นางลิ้นจี่ โรตีไทย Nang Linchi Thai Roti, 128/11 Nang Linchi Rd, Sathon, Bangkok",
    "event": [
      "沙吞",
      "Thai Roti",
      "斑斕煎餅",
      "朋友推介"
    ],
    "url": "https://www.ryoiireview.com/review/nang-linchee-roti-thai-review",
    "social": "https://www.instagram.com/reel/Dg7Q54oI216/",
    "socialLabel": "朋友分享嘅短片"
  },
  {
    "id": "samosorn",
    "name": "Ice Cream Samosorn",
    "en": "Ice Cream Samosorn",
    "area": "巴吞旺",
    "cat": "餐廳甜品",
    "mins": 30,
    "loc": "368 Soi Chula 1 · Wang Mai",
    "desc": "行完朱拉隆功美食街，想食甜品可以試朋友推介嘅焦糖燉蛋雪糕，配香蕉同脆脆。",
    "keywords": "朋友推介 IG 班塔通 朱拉隆功 焦糖燉蛋 刨冰 雪糕",
    "map": "Ice Cream Samosorn 368 Soi Chula 1, Wang Mai, Pathum Wan, Bangkok",
    "event": [
      "巴吞旺",
      "Samosorn",
      "燉蛋雪糕",
      "朋友推介"
    ],
    "url": "https://www.timeout.com/bangkok/restaurants/ice-cream-samosorn",
    "social": "https://www.instagram.com/reel/De4F8oJiDGR/",
    "socialLabel": "朋友分享嘅短片"
  }
]);
tripDays[0].picks.push(['choco','同場手信 · G 層','paragon'],['niko','Siam 站旁 · 日系雜貨','paragon']);
tripDays[1].picks.push(['hands','Here Hai 隔籬 · 咖央包','herehai'],['forest','通羅站附近 · 按摩','maevaree']);
tripDays[2].picks.push(['flour','centralwOrld · 下午茶','tofu'],['muji','centralwOrld · 手信','tofu']);
tripDays[3].picks.push(['emsphere','榮泰附近 · 逛超市','rung']);

'use strict';
const art={
 bed:'<path d="M3 4v16M3 16h18v4M3 13h18v3M11 13V8h7a3 3 0 0 1 3 3v2"/><circle cx="7" cy="9" r="2"/>',
 dots:'<g fill="currentColor"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></g>',
 rain:'<path d="M2 13a10 10 0 0 1 20 0q-2.5-3-5 0-2.5-3-5 0-2.5-3-5 0-2.5-3-5 0ZM12 13v6q0 4-4 2M12 1v2"/>',
 route:'<circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10"/>',

 book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
 locate:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
 plane:'<path d="m3 13 7-3 1-6q1-3 2 0l1 6 7 3v2l-7-1-1 5 3 2H8l3-2-1-5-7 1z" transform="rotate(36 12 12)"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 dir:'<path d="M12 2 2 12l10 10 10-10ZM8 14v-3h8l-2-2m2 2-2 2"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.6 5.4L8 16l2.6-5.4z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 17h1m3 0h1"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
 heart:'<path d="M20.7 5.7C18.1 3.1 14.2 4 12 6.8 9.8 4 5.9 3.1 3.3 5.7.6 8.6 2.4 13 5.2 15.5l6.8 5.6 6.8-5.6c2.8-2.5 4.6-6.9 1.9-9.8Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16.3 16.3 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 temple:'<path d="M12 2v3m-8 1c1 3 6 1 8-2 2 3 7 5 8 2M6 8v3m12-3v3M3 11c3 3 7 0 9-2 2 2 6 5 9 2M5 13v7m14-7v7M2 21h20m-12-1v-4h4v4"/>',
 food:'<path d="M3 3v5q0 3 4 3t4-3V3M7 3v18m12 0V3c-3 0-4 6-4 11h4"/>',
 bag:'<path d="m4.5 7-1 12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2l-1-12ZM8.5 10V6a3.5 3.5 0 0 1 7 0v4"/>',
 ticket:'<path d="M2 10V6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v4a2 2 0 0 0 0 4v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a2 2 0 0 0 0-4ZM15 5v3m0 3v2m0 3v3"/>',
 leaf:'<path d="M5 19C-2 6 12 5 21 3c0 9-2 21-14 16m-4 3 12-12"/>',
 gallery:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m4 18 4-4 3 3 5-6 5 5"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9h.01"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>',
 up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3m-10 0 1.5 15h11L19 6M10 10v7m4-7v7"/>',
 edit:'<path d="m16 4 4 4M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20Z"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9q0 2 2 2"/>',
 print:'<path d="M6 8V3h12v5M6 17H3v-7q0-2 2-2h14q2 0 2 2v7h-3m-1-6h1"/><path d="M6 14h12v7H6Z"/>'
};
function icon(key) {return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+art[key]+'</svg>'}
const $=selector=>document.querySelector(selector);
document.querySelectorAll('[data-icon]').forEach(el=>{el.outerHTML=icon(el.dataset.icon)});
const modal=$('#modal'),grid=$('#cards'),tray=$('#phoneTray'),phone=matchMedia('(max-width: 900px)');
const cats={'全部':'grid','餐廳甜品':'food','玩樂體驗':'ticket','購物商場':'bag','市集美食':'food','住宿休閒':'pin','自然戶外':'leaf','文化古蹟':'temple','藝術展館':'gallery'};

// v3. Retain the exact earlier defaults so a user's edited day is never replaced.
const oldWeek=tripDays.map((_,d)=>baseDay(d));
const skyMap='https://maps.app.goo.gl/rLuEUoCuKBMsQXJu8';
const boatHours='https://chaophrayatouristboat.com/timetable21.htm';
const dogShop='https://www.petloverscentre.co.th/en-us/products/dogster-play-white-sweet-potato-40g';
const parkInfo='https://www.centralparkbangkok.com/en/services';
const festivalLink='https://www.centralworld.co.th/en/shop-dine/CTW-AGAIN-AND-AGAIN-FESTIVAL';
const premiumSiam='https://www.siampremiumoutlets.com/en/service';
const seafood='https://iconsiam.com/en/dining/laem-charoen-seafood';
const pinCodes={sampeng:'ChIJu3jkshiZ4jARij9xWHjr6r4',ratchawong:'ChIJ27V3BB-Z4jARHFPkqM5c9vk',ddmall:'ChIJ_aUOoDid4jARr9Kx4E8T6bY',roof:'ChIJDU6DKyGf4jARPKAqurjpees',damnoensky:'ChIJRa8Ss-jX4jARlTCbyYgrOuQ',aurasol:'ChIJocnYN9qf4jARDFyM7Egi-G4',tofu:'ChIJMeVaw8ie4jARShA67gJ5SLY',muji:'ChIJLQTQH9Ce4jARsuAdROnpssU',flour:'ChIJT4iuyeqf4jARSXzhR1l81Gs',maeklong:'ChIJ__8_mI7T4jARbMjJc_TUEs4',petsafari:'ChIJX1CoeWCZ4jARLjM5b2VIGIM',rongklan:'ChIJd6ADLcOZ4jARi3zHoEpvWI8'};
const dinnerMap='https://maps.app.goo.gl/K6vC5xyTnuSAqeEr7?g_st=ic';
const massageMap='https://maps.app.goo.gl/kgy1WbJqB9CnBSLr7?g_st=ic';
const massageBook='https://book.makkhahealthandspa.com/';
const worldInfo='https://centralworld.co.th/en/news/centralworld-store-guide';
const dinnerThai='ตุ้ย หมูกระทะ-หมูจุ่ม (เจริญนคร 16) ซอยเจริญนคร 16 แขวงคลองต้นไทร เขตคลองสาน กรุงเทพฯ 10600';
const massageThai='Makkha Health & Spa สาขาเพลินจิต ชั้น 7 โรงแรมดับเบิลทรี บาย ฮิลตัน กรุงเทพ เพลินจิต 12 ซอยสุขุมวิท 2 คลองเตย กรุงเทพฯ 10110';
const addPin=(id,name,en,area,cat,mins,loc,desc,map,url,point,tag)=>{
 spots.push({id,name,en,area,cat,mins,loc,desc,map,url,keywords:[name,map,loc,tag].join(' '),event:[area,en,name,tag]});
 geo[id]=[...point,map];
};
addPin('tui','必食 · ตุ้ย 泰式燒烤火鍋','Tui Mookata · Charoen Nakhon 16','昭披耶河西岸','餐廳甜品',100,dinnerThai,'揀เจริญนคร 16 分店。七位先問可唔可以坐埋一齊，預埋排隊時間。泰式燒烤同火鍋可以一齊食。電話 086 377 1353。',dinnerThai,dinnerMap,[13.7199165,100.5063453,dinnerMap,'Google Maps · เจริญนคร 16 分店'],'晚餐 · เจริญนคร 16');
addPin('makkha','Makkha 按摩 · Ploenchit','Makkha Health & Spa Bangkok (Ploenchit)','素坤逸 2 巷','住宿休閒',75,massageThai,'喺 DoubleTree by Hilton Bangkok Ploenchit 7 樓。先致電 065 269 4447 確認七人時段。預早 15 分鐘報到，另預 60 分鐘按摩。',massageThai,massageMap,[13.7403906,100.5518031,massageMap,'Google Maps · Ploenchit 分店'],'DoubleTree 7 樓');
addPin('sampeng','三聘市場','Sampeng Market','唐人街','市集美食',60,'ซอยวานิช 1 · ถนนราชวงศ์','由 Ratchawong 路入巷。睇布袋、髮飾同飾物，先問單件同七件價。人多時分組行，返同一街口集合。','ตลาดสำเพ็ง ซอยวานิช 1 ถนนราชวงศ์ กรุงเทพฯ','https://visit.bangkok.go.th/place/2231',[13.74239,100.50493,'https://visit.bangkok.go.th/place/2231','三聘巷一帶約位'],'三聘巷 Sampheng');
addPin('ratchawong','N5 碼頭','Ratchawong Pier','唐人街','玩樂體驗',5,'ท่าเรือราชวงศ์ N5','向職員確認藍旗船往 Sathorn 方向，中途停 ICONSIAM。留意臨時改航。','ท่าเรือราชวงศ์ N5 กรุงเทพฯ',boatHours,[13.73847,100.50437,'https://mapcarta.com/N974438658','碼頭附近'],'昭披耶河觀光船');
const sameSite=(id,ref,n,en,cat,mins,loc,desc,map,url,tag)=>{
 const host=spots.find(s=>s.id===ref);
 addPin(id,n,en,host.area,cat,mins,loc,desc,map,url,geo[ref].slice(0,4),tag);
};


sameSite('petsafari','iconsiam','狗狗手信','The Pet Safari','購物商場',20,'ICONSIAM B1 · B106','睇 DOGSTER PLAY 白番薯 FDWP40。問店員可否輕易掰碎，太硬就略過。先睇成分同狗狗平時飲食，庫存以分店為準。','The Pet Safari ICONSIAM Bangkok',dogShop,'B1 · B106');
sameSite('playerbox','iconsiam','街機遊戲場','Playerbox','玩樂體驗',60,'ICONSIAM 6 樓','想玩街機就預一小時，同行朋友可以分開買手信，再去 After You 集合。即日票種同場次先問職員。','Playerbox ICONSIAM Bangkok','https://playerbox.co/venues/iconsiam','6 樓');
sameSite('tummy','iconsiam','泰國味超市','Dear Tummy','購物商場',30,'ICONSIAM G 層','Taste of Thailand 區睇泰式零食，揀有密封包裝同寫明保存期嘅手信。想食新鮮斑蘭小蛋糕再去 Little P。','Dear Tummy ICONSIAM Bangkok','https://dear-tummy.com/en/taste-thailand','G 層');
sameSite('laem','iconsiam','魚露炸鱸魚','Laem Charoen Seafood','餐廳甜品',90,'ICONSIAM 5 樓 · 514/2','七人可分魚露炸鱸魚、青檸魷魚同椒鹽蝦。先問大枱等幾耐，有食客話出菜較慢。','แหลมเจริญซีฟู้ด ไอคอนสยาม',seafood,'5 樓 · 514/2');
sameSite('rongklan','songwat','燉牛肉麵','Rong Klan Nuea','餐廳甜品',45,'937–939 ถนนทรงวาด','鋪面細，七人接受分枱就易安排。唔食牛可以改食街上包點，Urai 嘅午市要早啲到。','โรงกลั่นเนื้อ ถนนทรงวาด','https://www.phuket101.net/bangkok/rong-klan-nuea/','嵩越路');
sameSite('choong','mbk','洋蔥韓式炸雞','Choongman Chicken','餐廳甜品',45,'MBK 7 樓 · SF Town','想早啲食午餐就試 Snow Onion 炸雞，食完直接去嵩越路。','Choongman Chicken MBK Center Bangkok','https://www.mbk-center.co.th/blog/mbk-korean-eatery/','7 樓');
const revise=(id,data)=>Object.assign(spots.find(s=>s.id===id),data);
revise('ddmall',{name:'DD Mall 紅樓',en:'Bang Sue Junction',map:'ตึกแดง จตุจักร ถนนกำแพงเพชร 2 Bang Sue Junction',loc:'ตึกแดง จตุจักร · Bang Sue Junction',desc:'3、4 樓搵古著，5 樓睇玩具同配件，6 樓食飯。二手衫價錢差異大，有冷氣都要預人多。'});
geo.ddmall[4]='ตึกแดง จตุจักร Bang Sue Junction';
revise('roof',{name:'Central Park 商場與天台花園',en:'Central Park Bangkok',map:'เซ็นทรัล พาร์ค สีลม ถนนพระรามที่ 4',url:parkInfo,loc:'Dusit Central Park · Sala Daeng',desc:'先去 Roof Park 望湖同樹海，再行商場同食晚飯。落雨或戶外暫停開放，就留室內。'});
revise('damnoensky',{map:'Damnoen Sky 188 ต.ศรีสุราษฎร์ อ.ดำเนินสะดวก จ.ราชบุรี',desc:'飛機咖啡廳喺叻丕府。遊客鍾意飛機、蛋糕同活動，但車程長，要先問清外籍成人價同套餐。',url:skyMap});
revise('songwat',{map:'ถนนทรงวาด โรงกลั่นเนื้อ 937-939',desc:'937–939 號牛肉麵起步，再揀古籠包、SAAN 或老宅咖啡。行向 N5 碼頭，留意上船時間。'});
revise('muji',{loc:'centralwOrld 4 樓 · I 區'});
revise('flour',{loc:'centralwOrld 7 樓 · Beacon 區'});
revise('tofu',{map:'TOFU SKINCARE MEGAMART Platinum POP 111 ถนนราชดำริ'});
revise('rung',{map:'ก๋วยเตี๋ยวหมูรุ่งเรืองตั๋ง 21/2 ซอยสุขุมวิท 26 กรุงเทพฯ'});
revise('iconsiam',{map:'ไอคอนสยาม 299 ถนนเจริญนคร กรุงเทพฯ'});
revise('mbk',{map:'เอ็ม บี เค เซ็นเตอร์ มาบุญครอง กรุงเทพฯ'});
const marketStops=[
 ['clothes','衣服小巷','Section 2 · Soi 41/2'],
 ['tea','泰奶','Section 4 · Soi 50/1 · No. 190'],
 ['shoes','鞋店','Section 16 · Soi 23/8']
];
const marketRoute=marketStops.map(([,what,where])=>what+' '+where).join(' → ');
const marketSource='Threads 帖文提到鞋價約 ฿150–180，檔位同價錢以現場為準。';
revise('chatuchak',{map:'ตลาดนัดจตุจักร ทางออก 2 MRT กำแพงเพชร กรุงเทพฯ',desc:'建議行法係'+marketRoute+'。'+marketSource});
revise('topkart',{map:'TopKart Bangkok 1087/170 ถนนเพชรบุรี มักกะสัน'});
revise('lumphini',{map:'สวนลุมพินี ทางออกศาลาแดง กรุงเทพฯ'});
revise('damnoen',{map:'ตลาดน้ำดำเนินสะดวก ราชบุรี'});
revise('aurasol',{map:'AURASOL อาคารสาธรนครทาวเวอร์ ชั้น 11 100 ถนนสาทรเหนือ'});
revise('emsphere',{map:'Gourmet Market เอ็มสเฟียร์ ถนนสุขุมวิท กรุงเทพฯ'});
Object.assign(tripDays[0],{
 title:'到埗與暹羅回顧',intro:'兩餐美食廣場、蟹肉炒飯同水門夜市已完成。以下時間只係原定估算。',
 plan:[['shama',45,'到酒店安頓。'],['paragon',120,'暹羅逛街同食飯。']],
 picks:[['brainwake','酒店早餐','shama'],['choco','朱古力脆餅 · G 層','paragon']],
 notes:[['已完成','Eathai、暹羅一帶食咗兩餐美食廣場同蟹肉炒飯。'],['夜晚','水門夜市同 Foodland 已行過，之後幾日留時間畀其他區。'],['時間記錄','時間係原定估算，未有實際到站時間。']]
});
Object.assign(tripDays[1],{
 title:'特色手信、泰式燒烤同按摩',intro:'MBK 大象褲、三聘巷小物、ICONSIAM 泰國零食，再食 ตุ้ย 同去 Makkha。',
 plan:[
 ['mbk',75,'3 樓 D 區睇大象褲，問單件價同產地。再落 G 層 Tops。過咗 11:45 仲未走就略過三聘巷。'],
 ['sampeng',60,'入 Wanit 1 睇飾物同布袋。先問單件同七件價，約返 Ratchawong 路口集合。'],
 ['songwat',100,'937–939 號 Rong Klan Nuea 食燉牛肉麵。14:00 古籠包或 SAAN，再揀一間咖啡店。'],
 ['ratchawong',5,'先核對碼頭通告。藍旗船往 Sathorn，15:18 或 15:48 開，喺 ICONSIAM 落。'],
 ['iconsiam',130,'B1 狗狗零食 → G 層 Dear Tummy → 4 樓 ICONCRAFT → 6 樓 After You。17:35 返 G 層 River Park 集合，17:45 走。'],
 ['tui',100,'必食晚餐 · เจริญนคร 16 分店。七位到齊先問等幾耐，預 19:40 走。'],
 ['makkha',75,'DoubleTree by Hilton Bangkok Ploenchit 7 樓。目標 20:45 報到、21:00–22:00 按摩。七人未預約，先問有冇位。']
 ],
 notes:[['買褲與零食','MBK 3 樓 D 區睇布料、車線同尺碼。問「กางเกงช้างตัวนี้ผลิตในไทยไหมครับ」確認係咪泰國製造。想早食可去 7 樓 SF Town 食 Choongman。'],
 ['老街同船班','嵩越路有 % Arabica × adidas 河景位或 LOST 老宅。14:50 前行去碼頭。停航就由 MRT Wat Mangkon 去 Si Lom，轉 BTS Sala Daeng 到 Krung Thon Buri，再轉金線 G2。'],
 ['ICONSIAM 集合','17:00 喺 6 樓 After You，17:35 返 G 層 River Park 集合。落雨喺 G 層通往 River Park 嘅室內門口等。17:45 出發食燒烤。'],
 ['七人按摩未預約','Ploenchit 分店喺素坤逸 2 巷 DoubleTree 7 樓。先確認時段，晚餐等得耐就聯絡按摩店。']],
 links:[['MBK 手信區','https://www.mbk-center.co.th/en/zone/souvenir-shop-zone-in-bangkok/'],['三聘巷','https://visit.bangkok.go.th/place/2231'],['藍旗船時間',boatHours],['商場交通','https://iconsiam.com/en/getting-here'],['必食晚餐',dinnerMap],['按摩定位',massageMap],['查詢按摩時段',massageBook]],
 picks:[['choong','早午餐 · MBK 7 樓','mbk'],['rongklan','937–939 號 · 燉牛肉麵','songwat'],['wednesday','臘腸狗聖誕展 · M 層','iconsiam'],['petsafari','狗狗手信 · B1','iconsiam'],['playerbox','有時間先玩 · 6 樓','iconsiam'],['tummy','泰國味超市 · G 層','iconsiam'],['laem','晚餐後備 · 5 樓','iconsiam'],['illumination','河邊燈光 · 即日確認','iconsiam'],['reserve','河景咖啡 · 7 樓','iconsiam'],['japan','文具 · 先核對日子','iconsiam'],['niko','Siam 站旁 · 日系雜貨','mbk']]
});
Object.assign(tripDays[2],{
 title:'飛機咖啡廳與 Central Park',intro:'七人包車要先確認。沒有包車可改去 Ekkamai、Thong Lo 食嘢再睇公園。',
 plan:[['damnoen',30,'未訂車。到埗只行岸邊，買小食。預計 11:45 後先到就直去飛機咖啡廳。'],
 ['damnoensky',75,'入場前確認外籍成人價、餐飲同活動。食午餐、望椰林、影飛機。'],
 ['lumphini',35,'沿湖散步，向 Sala Daeng 出口行。塞車或下雨就直接去 Central Park。'],
 ['roof',160,'先去 Roof Park 望湖景，再入商場行街同食晚飯。'],
 ['aurasol',60,'只限已約好時段先去。Sathorn Nakorn Tower 低層區升降機上 11 樓，療程長度按預約改。']],
 notes:[['出發前','七位乘客另加司機，問清楚來回費、路費同超時費。船價要先問，唔一定要搭。'],
 ['美功換公園','想睇火車，咖啡廳之後直去美功，目標 14:00 到，等 14:30 入站。以車站通告為準，之後返 Central Park。'],
 ['市區方案','Here Hai 食蝦同蟹奄列，Small Hands 買咖央包，再去 Mae Varee 分芒果糯米飯。下午揀 EmSphere 或 Benjakitti，傍晚再去 Central Park。']],
 links:[['飛機咖啡廳',skyMap],['水上市場','https://damnoensaduakthailand.com/th/opening-hours/'],['天台花園',parkInfo],['按摩預約','https://aurasol.co/reserve']],
 picks:[['maeklong','替代倫披尼公園','damnoensky'],['onebkk','公園旁 · 室內後備','lumphini'],['herehai','無包車方案 · 先食蝦','^'],['hands','Here Hai 附近 · 咖央包','herehai'],['maevaree','芒果糯米飯','hands'],['benjakitti','湖邊散步','maevaree'],['dsports','室內打波','herehai'],['forest','替代沙吞按摩','maevaree'],['mrjoe','原店 · 脆皮豬粿汁','lumphini'],['roti','Nang Linchi 路邊攤','lumphini']]
});

const excursion=baseDay(2);
Object.assign(tripDays[2],{
 title:'手信日 · EmSphere、centralwOrld 同 Big C',
 intro:'朝早睇泰國食品，中午上花園抖一抖，下午集中行 centralwOrld，最後先買大包裝。',
 plan:[['emsphere',100,'G 層 Gourmet Market 先揀椰子糖、鹹蛋黃即食麵同脆卷。普通超市都有嘅款式影低價錢，夜晚先入貨。'],
 ['roof',90,'Central Park 食午餐，去 Roof Park 望倫披尼公園。落雨就留喺室內。'],
 ['centralworld',270,'14:15 先去 MUJI 4 樓 I 區睇泰式零食。16:00 到 7 樓 Beacon 區 Flour n Flutter 休息。17:30 食晚飯，18:45 喺 MUJI 門口集合。'],
 ['bigc',80,'對返手信清單，先買未齊嘅芒果乾、椰子脆卷同手標金裝茶包。先睇獨立包裝、淨重同食用期限，預時間排隊埋單。']],
 notes:[['先買特別款','Gourmet Market 買細包試味。留返行李位畀 centralwOrld 嘅泰式零食，最後去 Big C 買大包裝。'],
 ['分組行街','centralwOrld 先影低 MUJI 門口。有人想買衫、有人想飲茶就分組，18:45 返同一位置。'],
 ['有包車先改線','想去水上市場同飛機咖啡廳，可以預覽包車方案，會少咗半日買手信。']],
 links:[['Gourmet Market','https://emsphere.co.th/gourmet-market-emsphere/'],['Central Park',parkInfo],['centralwOrld',worldInfo],['Big C','https://www.bigc.co.th/'],['飛機咖啡廳後備',skyMap]],
 picks:[['muji','4 樓 I 區 · 泰式零食','centralworld'],['flour','7 樓 Beacon · 下午茶','centralworld'],['rink','想玩先去 · 溜冰','centralworld'],['lumphini','想散步先去','roof'],['aurasol','預約咗先去','roof'],...tripDays[2].picks]
});
Object.assign(tripDays[3],{
 title:'週末市集、賽車同藥妝',intro:'早行恰圖恰，熱就過紅樓。下午想玩先去 TopKart，重嘢留返夜晚買。',
 plan:[['chatuchak',110,'先試衫同補大象褲，再揀細包芒果乾。約 12:10 返 MRT Kamphaeng Phet 2 號出口地面集合。'],
 ['ddmall',65,'紅樓 Bang Sue Junction，3、4 樓古著，5 樓玩具同配件，6 樓食午餐。'],
 ['topkart',90,'穿包趾鞋。成人普通車參考價 8 分鐘 ฿700。等逾半個鐘就略過，最遲 15:50 離開。'],
 ['tofu',90,'Big C 旁 Platinum POP 1 樓。先買面膜同護膚品，再睇零食。'],
 ['bigc',90,'後備 · 呢區食晚飯，仲有嘢未買先去 Big C。手信買齊就撳略過，由 TOFU 直接返酒店。']],
 notes:[['恰圖恰三站',marketRoute+'。'+marketSource],['避暑安排','恰圖恰熱就早啲過紅樓。想食水果可用 Or Tor Kor 代替紅樓。'],['賽車要有彈性','到場先問排隊時間，未必可以七人同場。落雨或等太耐，就早去 TOFU。'],['晚飯同補貨','TOFU 地址係 111 ถนนราชดำริ。手信應該已經買齊，Big C 留作後備。想再行先經天橋去 centralwOrld。']],
 links:[['恰圖恰','https://www.chatuchakmarket.org/tips-and-faqs/'],['賽車收費','https://www.topkartbangkok.com/go-karting-prices/'],['Platinum POP','https://theplatinumgroup.co.th/platinum-pop-food-beauty-destination-lai-jie-tofu-mega-mart-eveandboy/'],['二手市集',festivalLink]],
 picks:[['ortorkor','曼谷水果市場 · 午餐後備','chatuchak'],['platinum','水門買衫 · 另一商場','tofu'],['centralworld','後備 · 晚飯同逛街','tofu'],['goang','水門雞飯','tofu'],['muji','泰式零食 · 4 樓 I 區','centralworld'],['flour','麵包布甸 · 7 樓 Beacon','centralworld'],['rink','室內活動','centralworld']]
});
// Keep the previous defaults for people with a locally saved itinerary.
const previousFriday=baseDay(2),previousSaturday=baseDay(3);
const bigCInfo='https://blog-corporate.bigc.co.th/bigc-rajdamri-bangkok-a-complete-floor-guide-what-tourists-shouldnt-miss/';
const tofuInfo=spots.find(s=>s.id==='tofu').url,kartInfo=spots.find(s=>s.id==='topkart').url;
revise('centralworld',{hours:'每日 10:00–22:00',loc:'999/9 Rama I Rd · BTS Chit Lom',map:'centralwOrld เซ็นทรัลเวิลด์ 999/9 ถนนพระรามที่ 1 กรุงเทพฯ',url:worldInfo});
revise('tofu',{name:'TOFU · Platinum POP',desc:'認住 Big C 旁邊嘅 Platinum POP 1 樓，門牌 111。先睇面膜、防曬同細包裝護膚品，預時間排隊畀錢。'});
revise('topkart',{updates:[['七個人想同場','普通場要即場排隊。買飛前先問等幾耐、七個人可唔可以同場，同埋香港學生證有冇優惠。','聯絡車場','https://www.topkartbangkok.com/contact/']]});
revise('bigc',{name:'Big C Ratchadamri',map:'Big C Supercenter Ratchadamri บิ๊กซี ราชดำริ 97/11 ถนนราชดำริ กรุงเทพฯ',hours:'2–3 樓 09:00–00:00 · 4 樓美食廣場 09:00–21:00',url:bigCInfo,desc:'2 樓搵泰茶、椰子脆卷同果乾。睇清楚包裝、淨重同食用日期。買好手信就上 4 樓美食廣場食晚飯。'});
Object.assign(tripDays[2],{
 title:'centralwOrld、TOFU、TopKart 同 Big C',
 intro:'09:30 由 Shama 出發。先行商場同食午飯，再買藥妝、玩卡丁車。大袋手信留到最後先買。',
 plan:[
  ['centralworld',165,'4 樓 I 區 MUJI 睇泰式零食。想食布甸去 7 樓 Beacon 區 Flour n Flutter。喺商場食午飯，12:45 集合。'],
  ['tofu',70,'Big C 旁 Platinum POP 1 樓，認住門牌 111。揀面膜、防曬同小包裝，14:10 出發去車場。'],
  ['topkart',100,'着包趾鞋。普通場即場排隊，先問七個人可唔可以同場。成人普通車每節 8 分鐘 ฿700。預 16:10 離開。'],
  ['bigc',210,'2 樓搵 Doi Kham 芒果乾、Thong Ampai 椰子脆卷同手標金裝茶包。19:00 上 4 樓美食廣場食晚飯，20:00 集合返酒店。']
 ],
 notes:[['分組行街','12:45 喺 centralwOrld 集合，行天橋去 Platinum POP 1 樓嘅 TOFU。小心去錯另一間 Platinum Fashion Mall。'],
 ['學生優惠','TopKart 平日 17:00 前賽車有學生八折，未確認香港學生證適用。帶埋學生證，買飛前先問清楚。網上買飛唔會留時段。'],
 ['落雨或等太耐','離開 TOFU 前先問車場有冇開。停場就直接行去隔籬 Big C，想玩車可以留到星期六再決定。'],
 ['七人返酒店','20:00 分兩架車，兩架都揀 Shama Sukhumvit Bangkok，認住 Sukhumvit Soi 4。預計 20:35 到酒店。']],
 links:[['centralwOrld',worldInfo],['午餐選擇','https://www.centralworld.co.th/en/news/CTW-Where-to-Eat-at-centralwOrld'],['TOFU 樓層',tofuInfo],['TopKart 收費',kartInfo],['聯絡車場','https://www.topkartbangkok.com/contact/'],['Big C 樓層',bigCInfo]],
 picks:[['muji','4 樓 I 區 · 泰式零食','centralworld'],['flour','7 樓 Beacon · 麵包布甸','centralworld'],['rink','想玩先去 · 室內溜冰','centralworld'],['goang','水門雞飯 · 午餐後備','tofu'],['platinum','水門買衫 · 另一商場','tofu']]
});
Object.assign(tripDays[3],{
 title:'恰圖恰同 DD Mall 紅樓',intro:'早上行週末市集，過對面紅樓睇古著同食午飯。13:30 集合，下午自由活動。',
 plan:tripDays[3].plan.slice(0,2),
 notes:[...tripDays[3].notes.slice(0,2),['午飯之後','可以繼續行，或者搭 MRT 轉 BTS 返酒店。星期五漏咗賽車或買手信，先考慮再去水門。']],
 links:[tripDays[3].links[0],['紅樓樓層','https://www.funliday.com/posts/bangkok-chatuchakmarket-ddmall-guide-tw/']],
 picks:[['ortorkor','曼谷水果市場 · 午餐後備','chatuchak']]
});
Object.assign(tripDays[4],{
 title:'榮泰、超市與返程',intro:'先確認返程機場同離店時間，夠時間先去榮泰同 EmSphere。',
 plan:[['rung',45,'已安排寄存行李、趕得切上機先去。素坤逸 26 巷左邊 21/2，叫肉碎湯粉或乾撈麵。'],['emsphere',60,'去 G 層 Gourmet Market 補椰子糖同泰式脆卷。留意食用限期同重量。'],['shama',20,'返酒店取好行李，確認機場同航班後再出發。']],
 notes:[['先查機票','按航班倒推車程同取行李時間。12:45 取好行李只係目標，時間唔夠就成段取消。'],['近酒店替代','商場開門後去 Central Embassy 5 樓食 ThongSmith 船麵。唔食辣可以講「ไม่เผ็ด」。'],['Outlet 只限 BKK 晚機','先確認寄存位置同七人連行李交通再決定。選 Outlet 就放棄市區兩個方案。']],
 links:[['榮泰','https://guide.michelin.com/gb/en/bangkok-region/bangkok/restaurant/guay-tiew-mu-rung-rueang'],['超市','https://emsphere.co.th/gourmet-market-emsphere/'],['船麵','https://www.centralembassy.com/store/thongsmith/'],['Outlet 寄存',premiumSiam]],
 picks:[['brainwake','早機留酒店','^'],['thongsmith','近酒店替代 · 5 樓','^'],['outlet','只限確認 BKK 晚機','^'],['benjasiri','超市附近休息','rung']]
});
const revisedLegs={
 'shama-centralworld':[30,'行去 BTS Nana，往 Khu Khot 方向搭兩站到 Chit Lom，沿天橋入商場','transit'],
 'centralworld-tofu':[15,'經天橋行去 Big C 旁嘅 Platinum POP，去 1 樓搵 TOFU','walking'],
 'centralworld-topkart':[25,'經天橋往水門，跟地圖行去 Phetchaburi Road 嘅車場入口','walking'],
 'tofu-topkart':[20,'步行去 Phetchaburi Road 1087/170，預時間過馬路同搵入口','walking'],
 'topkart-bigc':[20,'由車場步行返 Ratchadamri 路，入 Big C 上 2 樓','walking'],
 'ddmall-shama':[50,'MRT Kamphaeng Phet 去 Sukhumvit，轉 BTS Asok 到 Nana，再步行返酒店','transit'],
 'ddmall-tofu':[50,'分兩架車去 Platinum POP，兩架都揀 Ratchadamri 路 111 號','driving'],
 'iconsiam-tui':[15,'分兩架車去 เจริญนคร 16 分店。塞車就提早走','driving'],
 'tui-makkha':[65,'兩架車都揀 DoubleTree by Hilton Bangkok Ploenchit，預埋過河、塞車同上樓時間','driving'],
 'makkha-shama':[15,'落返酒店大堂，步行返 Shama，按地圖行公眾通道','walking'],
 'shama-emsphere':[30,'BTS Nana 搭到 Phrom Phong，經天橋入 EmSphere','transit'],
 'emsphere-roof':[35,'BTS Phrom Phong 到 Asok，轉 MRT Sukhumvit 到 Si Lom','transit'],
 'roof-centralworld':[30,'BTS Sala Daeng 去 Siam，沿天橋行去 centralwOrld','transit'],
 'centralworld-bigc':[15,'沿天橋過對面，認住 Big C Ratchadamri','walking'],
 'tofu-bigc':[15,'離開 Platinum POP，步行到隔籬 Big C 上 2 樓','walking'],
 'tofu-shama':[35,'帶住藥妝可分兩架車返酒店','driving'],
 'bigc-shama':[35,'買完重嘢先分兩架車返酒店，塞車就搭 BTS Chit Lom 去 Nana','driving'],
 'shama-mbk':[35,'BTS Nana 到 Siam 轉是隆線，一站到 National Stadium','transit'],
 'mbk-sampeng':[40,'分兩架車去 Ratchawong 路口。塞車可經 MRT Sam Yan 去 Wat Mangkon 再步行','driving'],
 'mbk-songwat':[40,'分車直去嵩越路，落車點用同一間牛肉麵店','driving'],
 'sampeng-songwat':[10,'由 Ratchawong 路向河邊行，轉入 Song Wat 路','walking'],
 'songwat-ratchawong':[15,'沿嵩越路向西，轉去 N5 碼頭','walking'],
 'ratchawong-iconsiam':[25,'藍旗船往 Sathorn，已預等船同上落船時間','transit'],
 'iconsiam-shama':[55,'金線 G2 去 Krung Thon Buri，轉 BTS 經 Siam 到 Nana','transit'],
 'shama-damnoen':[110,'預約七人包車，確認來回價錢同等候時間','driving'],
 'shama-damnoensky':[115,'預約包車直達飛機咖啡廳','driving'],
 'damnoen-damnoensky':[20,'由岸邊上車，前往飛機咖啡廳','driving'],
 'damnoensky-lumphini':[155,'包車返市區，預留塞車時間','driving'],
 'damnoensky-roof':[155,'包車直去 Central Park 商場','driving'],
 'lumphini-roof':[15,'往 Sala Daeng 方向出口，過馬路去商場','walking'],
 'roof-aurasol':[30,'BTS Sala Daeng 一站到 Chong Nonsi，再步行上樓','transit'],
 'shama-chatuchak':[50,'BTS Nana 到 Asok，轉 MRT Sukhumvit 去 Kamphaeng Phet，2 號出口','transit'],
 'chatuchak-ddmall':[15,'過對面紅樓，認住 Bang Sue Junction','walking'],
 'ddmall-topkart':[50,'分車去 Phetchaburi 路，先問場地有冇開','driving'],
 'topkart-tofu':[20,'步行往 Platinum POP，預時間過馬路同搵入口','walking'],
 'tofu-centralworld':[20,'經天橋步行過對面，再入商場','walking'],
 'centralworld-shama':[30,'經天橋行到 BTS Chit Lom，坐到 Nana','transit'],
 'rung-emsphere':[15,'沿素坤逸路步行去商場','walking'],
 'emsphere-shama':[30,'BTS Phrom Phong 坐兩站到 Nana，再步行','transit'],
 'herehai-hands':[5,'步行去附近麵包店','walking'],
 'hands-maevaree':[20,'乘車去 Thong Lo 站口','driving'],
 'maevaree-benjakitti':[35,'BTS Thong Lo 去 Asok，再步行去公園','transit'],
 'benjakitti-roof':[45,'經 MRT 去 Si Lom，按指示入商場','transit'],
 'shama-thongsmith':[30,'往 Phloen Chit，入 Central Embassy 5 樓','transit']
};
const shopLines=[
 'MBK 3 樓 D 區 · 大象褲，檢查車線、產地同尺碼',
 'MBK G 層 Tops · 泰式一口包味 Lay’s เมี่ยงคำ',
 'ICONSIAM B1 B106 · DOGSTER PLAY 白番薯 FDWP40，先問硬度同成分',
 '6 樓 After You · 甜辣鹽番石榴乾 ฿115',
 '6 樓 After You · 辣鹽菠蘿乾 ฿125',
 '6 樓 After You · 鹹蛋麵包脆粒 ฿95',
 '4 樓 ICONCRAFT · Siamaya Thailand Collection ฿300',
 '4 樓 S&P · 金絲蛋黃脆 ฝอยทองกรอบ ฿75',
 'G 層 PunThai · 小指蕉脆片 ฿45',
 'G 層 PunThai · 原味脆卷 ฿60'
];
handbook.unshift({tab:'shops',title:'MBK 與 ICONSIAM · 參考價',rows:shopLines.map((text,k)=>({num:810+k,id:k<2?'mbk':'iconsiam',text}))});
const bigCGifts=[
 [830,'Doi Kham 芒果乾 40g','ดอยคำ มะม่วงอบแห้ง','https://www.bigc.co.th/product/doikham-dehydrated-mango-40-g.83857'],
 [831,'Thong Ampai 椰子脆卷 100g','ทองอำไพ ทองม้วน กะทิสด','https://www.bigc.co.th/product/thong-ampai-coconut-crispy-roll-original-100-g.6563253'],
 [832,'手標金裝泰茶 50 包','ชาตรามือ ฉลากทอง','https://www.bigc.co.th/product/chatramue-thai-tea-extra-gold-125-g-2-5-g-x-50-ea.72423']
];
handbook.splice(1,0,{tab:'shops',title:'18 日 · Big C 補貨',rows:bigCGifts.map(([num,name,thai,url])=>({num,id:'bigc',text:name+' · '+thai+' [睇包裝]('+url+')'}))});
const rewriteTips={
 21:'**TOFU** 在 Big C 旁邊 Platinum POP 1 樓。有人讚大又好逛，亦有人覺得唔值得特登去。建議先列清單，再比較單件價。[店舖分享](https://www.threads.com/@yoyo_eyebrowtattoo_/post/DguafKbjLz-)',
 30:'**EmSphere Gourmet Market** 喺 G 層。想補手信就睇椰子糖、脆卷。有人覺得較貴，唔保證平過 Big C 或有旅客優惠。[IG 討論](https://www.instagram.com/reel/DfPgrOFxoFG/)',
 41:'**DD Mall 紅樓** 認住 Bang Sue Junction，天熱可入去休息、食飯、試古著，個別貨品未必平。[IG 討論](https://www.instagram.com/reel/Dgr7WxHhImQ/)',
 47:'**Damnoen Sky** 喺叻丕府，地址 188 ต.ศรีสุราษฎร์ อ.ดำเนินสะดวก。食客報價有差異，問清楚外籍成人收費同包咩再買票。[Google 地圖]('+skyMap+')'
};
for(const line of handbook.flatMap(g=>g.rows))if(rewriteTips[line.num])line.text=rewriteTips[line.num];

const index=new Map(spots.map(s=>[s.id,s]));
const weekdays=['三','四','五','六','日'];
const portable=false;
const key='tripnote-bangkok-github-20261216-v1';
const noticeURL='https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/567792';
const marketURL='https://www.chatuchakmarket.org/tips-and-faqs/';
const seededDay=d=>d?baseDay(d):baseDay(d).map(i=>({...i,status:'done'}));
const newPlan=()=>({days:weekdays.map((_,d)=>seededDay(d)),fav:[],day:0,seed:5});
const oldMarketNote='M 層睇展，B1 揀狗狗手信。6 樓玩街機，G 層買小食、睇河景，5 樓食海鮮。詳見上面樓層指南。';
const oldWorldNote='4 樓 I 區 MUJI 睇泰式零食，7 樓 Beacon 區 Flour n Flutter 布甸同麵包。食晚飯，再睇有冇時間行二手市集。';
function upgradeShopping(days){
 const day=days[1],mall=day.find(i=>i.id==='iconsiam');
 if(mall&&mall.note===oldMarketNote&&!mall.status){
  if(mall.mins===265)mall.mins=130;
  mall.note=tripDays[1].plan[4][2];
 }
 if(mall&&day.at(-1)===mall&&!mall.status){
  for(const i of baseDay(1).slice(-2))if(!day.some(j=>j.id===i.id))day.push(i);
 }
}
function upgradeFourStops(days,seed){
 const untouched=(a,b)=>a.length===b.length&&a.every((x,k)=>!x.status&&!x.delay&&!x.time&&x.mins===b[k].mins&&x.note===b[k].note&&x.id===b[k].id);
 const [fri,sat]=days.slice(2,4);
 const oldSaturday=previousSaturday.slice(0,4).concat({id:'centralworld',mins:150,note:oldWorldNote});
 if(untouched(fri,previousFriday)||(seed===3&&(untouched(fri,excursion)||untouched(fri,excursion.slice(0,4)))))days[2]=baseDay(2);
 if(untouched(sat,previousSaturday)||untouched(sat,oldSaturday))days[3]=baseDay(3);
}
const daily='順路推介';
function dailyOn(){return cat===daily&&view==='spots'&&!term}
function dayPick(id,d=state.day){return tripDays[d].picks.find(([key])=>key===id)}

function seedStored(stored){
 if(stored.seed===2){
  const changed=stored.days.map((day,d)=>JSON.stringify(day)!==JSON.stringify(oldWeek[d]));
  const keep=new Set(stored.days.filter((day,d)=>changed[d]).flat().map(item=>item.id));
  stored.days=stored.days.map((day,d)=>changed[d]?day:seededDay(d).filter(item=>item.id==='shama'||!keep.has(item.id)));
 }
 if(stored.seed===3)upgradeShopping(stored.days);
 if(stored.seed===3||stored.seed===4)upgradeFourStops(stored.days,stored.seed);
 stored.seed=5;
 return stored;
}
function readState(){
 try{
 const stored=JSON.parse(localStorage.getItem(key));
 if(stored&&stored.days?.length===5&&stored.days.every(a=>Array.isArray(a)&&a.every(i=>i&&(index.has(i.id)||(!i.id&&i.name))&&Number.isInteger(i.mins)))&&Array.isArray(stored.fav)&&weekdays[stored.day]) return seedStored(stored);
 }catch{$('#storageWarn').hidden=false}
 return newPlan();
}
let state=readState(),view='day',cat=daily,term='',openPane='',timer,undo=null,selected=null,chosenDay=state.day;
const esc=str=>String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shortDate=d=>'12/'+(16+d);
const dayText=d=>'12 月 '+(d+16)+' 日（星期'+weekdays[d]+'）';
const activity=i=>i.id==='shama'?hotelSpot():index.get(i.id)||i;
const exists=(id,d=state.day)=>state.days[d].some(i=>i.id===id);
const total=d=>timetable(d).stay;
const formatted=m=>m%60===0?m/60+' 小時':m<60?m+' 分鐘':Math.floor(m/60)+' 小時 '+m%60+' 分';
const compact=m=>m>=60&&m%30===0?m/60+' 小時':m+' 分鐘';
const full=()=>state.days.flat().length;
const photo=s=>'assets/'+s.id+'.webp';
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-·,，、.]/g,'');
const pinParam=(s,k)=>pinCodes[s?.id]?'&'+k+'_place_id='+pinCodes[s.id]:'';
const mapURL=s=>s.id==='tui'?dinnerMap:s.id==='makkha'?massageMap:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.map||((s.en||s.name)+', Bangkok, Thailand'))+pinParam(s,'query');
const external=(url,name)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+name+'</a>';
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state));$('#storageWarn').hidden=true}catch{$('#storageWarn').hidden=false}
}
function hideToast(){clearTimeout(timer);$('#toast').classList.remove('visible');$('#toast').replaceChildren();undo=null}
function notify(msg,action){
 hideToast();undo=action;
 const t=$('#toast');t.innerHTML=esc(msg)+(action?'<button data-act="undo">復原</button>':'');
 (modal.open?modal:document.body).append(t);
 t.classList.add('visible');timer=setTimeout(hideToast,action?4800:2800);
}
function show(html,kind,style=''){
 hideToast();document.body.append($('#toast'));openPane=kind;
 modal.className=style;
 modal.innerHTML='<button type="button" class="close" aria-label="關閉" data-act="close">'+icon('x')+'</button>'+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function closeDialog(){hideToast();document.body.append($('#toast'));if(modal.open)modal.close();openPane=''}
modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
modal.addEventListener('click',e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog()}});
function scheduleHint(s,d){
 if(s.id==='chatuchak'&&d<3)return d===2?'星期五主要做批發，想行足全場，建議揀 19 或 20 日。':'當日主要開放植物區，想行足全場，建議揀 19 或 20 日。';
 if(s.id==='train'&&d===0)return '夜市通常星期四至日開放，建議改揀 17 至 20 日。';
 return '';
}
function notice(s,d){
 if(s.id==='topkart'&&(d>=3||d===0))return '<p class="notice">'+(d===0?'16 號係特別公假，平日學生優惠要先向場地查詢。':'呢日係週末，官網嘅平日學生優惠唔適用。')+'</p>';
 if(s.id==='iconsiam'&&d<=3)return '<p class="notice">表演或因活動而更改，請即日確認。搭金線到 Charoen Nakhon 可以避開舊城碼頭。</p>';
 const hint=scheduleHint(s,d);
 if(hint)return '<p class="notice">'+hint+' '+external(s.id==='chatuchak'?marketURL:s.url,'查看安排')+'</p>';
 if(s.out)return '<p class="notice">呢個景點喺曼谷市區以外，記得另外預留來回車程。</p>';
 if(d<4&&['arun','pho','saket','siamuseum','boat','flower','khao'].includes(s.id))return '<p class="notice">12 月 16 至 19 日，舊城區及附近碼頭一帶可能封路或塞車。 '+external(noticeURL,'查看公告')+'</p>';
 return '';
}
function likeBtn(s){
 const liked=state.fav.includes(s.id);
 return '<button class="heart'+(liked?' liked':'')+'" data-act="like" data-val="'+s.id+'" aria-pressed="'+liked+'" aria-label="收藏'+esc(s.name)+'">'+icon('heart')+'</button>';
}
function meta(s){return '<div class="meta"><span>'+icon('pin')+esc(s.area)+'</span><span>'+icon('clock')+compact(s.mins)+'</span></div>'}
function eventCard(s){
 const [mall,name,zh,date]=s.event;
 return '<div class="event-poster '+s.id+'" aria-hidden="true"><span>'+esc(mall)+'</span><b>'+esc(name)+'</b><strong>'+esc(zh)+'</strong><em>'+esc(date)+'</em></div>';
}
function news(s){
 return (s.updates||[]).map(([label,body,text,url])=>'<div class="extra-info"><b>'+esc(label)+'</b><p>'+esc(body)+'</p>'+(url?external(url,text):'')+'</div>').join('');
}
function card(s,n){
 if(s.id==="shama")s=hotelSpot();
 const context=dailyOn()?dayPick(s.id):null;
 const days=weekdays.map((w,d)=>exists(s.id,d)?shortDate(d):'').filter(Boolean);
 const has=exists(s.id),addLabel=has?'從 '+shortDate(state.day)+' 移除'+s.name:'加入'+s.name+'到 '+shortDate(state.day);
 return '<article class="card" data-id="'+s.id+'"><div class="photo">'+(s.event?eventCard(s):'<img alt="" '+(n<6?'':'loading="lazy" ')+'src="'+photo(s)+'">')+(days.length?'<span class="assigned">'+days.join(' · ')+' 已安排</span>':'')+'</div>'+likeBtn(s)+'<div class="card-info"><div><button class="name" data-act="detail" data-val="'+s.id+'">'+esc(s.name)+'</button>'+(context?'<span class="reason">'+esc(context[1])+'</span>':'')+meta(s)+'</div><button aria-label="'+esc(addLabel)+'" title="'+esc(addLabel)+'" class="plus'+(has?' added':'')+'" data-act="plus" data-val="'+s.id+'">'+icon(has?'check':'plus')+'</button></div></article>'
}
function renderCards(){
 const fav=view==='fav';
 const d=state.day,local=dailyOn(),route=tripDays[d];
 $('#title').textContent=fav?'我的收藏':local?shortDate(d)+' 順路推介':'探索景點';
 const categories=fav?cats:{[daily]:'map',...cats};
 const chosen=term&&cat===daily?'全部':cat;
 const chips=$('#categories');
 const pos=chips.scrollLeft;
 chips.innerHTML=Object.entries(categories).map(([name,k])=>'<button class="chip'+(chosen===name?' active':'')+'" data-act="filter" data-val="'+name+'" aria-pressed="'+(name===chosen)+'">'+icon(k)+name+(name==='全部'&&!fav?' '+spots.length:'')+'</button>').join('');
 chips.scrollLeft=pos;
 const matches=s=>(!fav||state.fav.includes(s.id))&&(['全部',daily].includes(cat)||s.cat===cat)&&(!term||norm([s.name,s.en,s.area,s.cat,s.keywords,s.loc].join(' ')).includes(term));
 const results=local?route.picks.map(([id])=>index.get(id)):spots.filter(matches);
 $('#resultCount').textContent=results.length+' 個'+(local?'選擇':'地點');
 $('#quickDays').innerHTML=phone.matches?tabs(d):'';
 $('#dayGuide').innerHTML=local?'<div class="guide-row"><div><h3>'+route.title+'</h3><p>'+route.intro+'</p></div><button class="more-guide" data-act="guide" data-val="'+d+'">'+icon('map')+'睇路線</button></div>':'';
 const blank=fav&&!state.fav.length;
 const palace=term&&/大皇宮|大皇宫|玉佛寺|大王宮|grandpalace|watphrakaew|皇宮/.test(term);
 grid.innerHTML=(palace?'<div class="notice closed">大皇宮及玉佛寺在 12 月 12 至 20 日暫停開放。'+external(noticeURL,'泰國政府公告')+'</div>':'')+(results.length?results.map(card).join(''):'<div class="no-results">'+icon(blank?'heart':'search')+'<h3>'+(blank?'未有收藏景點':palace?'不如揀其他寺廟？':'搵唔到符合條件嘅景點')+'</h3><p>'+(blank?'見到想去嘅地方，撳心形就可以儲低。':'可以試下其他關鍵字，或者自訂一個行程。')+'</p><button data-act="clear" class="btn">'+(blank?'探索景點':'查看全部景點')+'</button></div>');
}
function tabs(d,act='day'){
 return '<div class="tabs" aria-label="選擇日期">'+weekdays.map((w,i)=>'<button type="button" class="day'+(d===i?' active':'')+(state.days[i].length?' filled':'')+'" data-act="'+act+'" data-val="'+i+'" aria-label="'+dayText(i)+'" aria-pressed="'+(d===i)+'"><strong>'+shortDate(i)+'</strong><span>週'+w+'</span></button>').join('')+'</div>';
}
function stat(d){const len=state.days[d].filter(i=>i.status!=='skip').length;return '<span class="mini-stat">'+len+' 個行程'+(len?' · '+formatted(total(d)):'')+'</span>'}
function item(i,n,d){
 const s=activity(i),hint=scheduleHint(s,d);
 if(i.id==='shama' && i.note===tripDays[4].plan[2][2])i={...i,note:'返酒店取行李，再去機場。'};
 if(customHotel() && i.id==='paragon' && i.note===tripDays[0].plan[1][2])i={...i,note:'傍晚逛街、買手信同食晚餐。'};
 function tools(act,label,disabled=false){return '<button class="small-btn '+act+'" data-act="'+act+'" title="'+label+'" aria-label="'+label+esc(s.name)+'" '+(disabled?'disabled':'')+'>'+icon(act)+'</button>'}
 const minutes=(i.status==='done'?'已完成 · ':i.status==='skip'?'已略過 · ':'')+formatted(i.mins);
 return '<li class="plan-row" data-day="'+d+'" data-pos="'+n+'"><div class="stop"><button data-act="edit" class="item-name" aria-label="編輯'+esc(s.name)+'"><span class="num">'+(n+1)+'</span>'+(s.event?'<span class="miniature festival '+s.id+'">'+icon('ticket')+'</span>':s.id?'<img class="miniature" alt="" src="'+photo(s)+'">':'<span class="miniature">'+icon('pin')+'</span>')+'<span class="stop-text"><strong>'+esc(s.name)+'</strong><small>'+(i.time?'<b>'+esc(i.time)+'</b> · ':'')+minutes+'</small></span></button><button class="small-btn edit" data-act="edit" aria-label="修改'+esc(s.name)+'">'+icon('edit')+'</button></div>'+(i.note?'<p class="memo">'+esc(i.note)+'</p>':'')+(hint?'<p class="notice">'+hint+'</p>':'')+'<div class="item-controls">'+(s.id?'<span class="item-links">'+external(mapURL(s),icon('map')+'地圖')+'<button data-act="stopInfo" data-val="'+s.id+'">詳情</button></span>':'<span></span>')+'<div class="rowtn">'+tools('up','上移',n===0)+tools('down','下移',n===state.days[d].length-1)+tools('trash','移除')+'</div></div></li>'
}
function list(d){return '<ol class="stops">'+state.days[d].map((i,n)=>item(i,n,d)).join('')+'</ol>'}
function custom(d){return '<button class="blank-btn" data-act="custom" data-val="'+d+'">'+icon('plus')+'新增自訂行程</button>'}
function panel(isMobile){
 const d=state.day;
 return '<div class="panel"><div class="panel-top"><h2 '+(isMobile?'id="dialogTitle"':'')+'>'+icon('calendar')+'每日行程</h2>'+stat(d)+'</div>'+tabs(d)+'<div class="panel-main">'+(state.days[d].length?list(d):'<div class="empty"><img src="assets/map.svg" alt=""><h3>暫未加入行程</h3><p>撳景點旁邊嘅「＋」加入行程</p></div>')+'</div>'+custom(d)+(isMobile?'<button class="btn wide" data-act="close">繼續揀景點</button>':'')+'</div>';
}
function renderPanel(){
 const d=state.day,small=phone.matches;
 const old=$('#itinerary .panel-main')?.scrollTop||0;
 $('#itinerary').innerHTML=small?'':panel(false)+'<button class="tip" data-act="notice">'+icon('info')+'<span>行前提示 · 大皇宮及玉佛寺暫停開放</span></button>';
 if(!small)$('#itinerary .panel-main').scrollTop=old;
 tray.innerHTML='<div class="wrap"><button data-act="dates" aria-label="更改行程日期">'+icon('calendar')+shortDate(d)+' 週'+weekdays[d]+icon('down')+'</button><button data-act="plan" class="btn">'+icon('map')+'每日行程（'+state.days[d].length+'）</button></div>';
 if(openPane==='plan'&&small){const y=$('#modal .panel-main').scrollTop;show(panel(true),'plan','phone-panel');$('#modal .panel-main').scrollTop=y}
}
function routeGuide(d){
 const day=adaptGuide(d),missing=missingDay(state.days,d);
 const chips=day.plan.map(([id])=>'<button data-act="guideInfo" data-index="'+d+'" data-val="'+id+'">'+esc(index.get(id).name)+'</button>').join('<span>·</span>');
 const notes=day.notes.map(([title,desc])=>'<section class="guide-copy"><h3>'+title+'</h3><p>'+desc+'</p></section>').join('');
 const links=day.links.map(([title,url])=>external(url,title)).join('');
 const reorder=false;
 const reverse=reorder&&state.days[3].findIndex(i=>i.id==='rung')<state.days[3].findIndex(i=>i.id==='lumphini');
 const action=missing.length?'<button class="btn wide" data-act="importDay" data-val="'+d+'">補回當日原定行程（'+missing.length+'）</button>':'';
 const eventId=d===1?'wednesday':null;
 const market=eventId&&!exists(eventId,d)?'<button class="btn secondary wide" data-act="guideInfo" data-val="'+eventId+'" data-index="'+d+'">'+icon('plus')+(d===4?'加入同層聖誕市集':'加入 Wednesday 聖誕展')+'</button>':'';
 const swap=reorder?'<button class="btn secondary wide" data-act="swap" data-val="3">'+(reverse?'改回先去倫披尼公園':'改為先食榮泰，再去公園')+'</button>':'';
 show('<section class="modal-content guide"><div class="eyebrow">'+dayText(d)+' · 原定行程</div><h2 id="dialogTitle">'+day.title+'</h2><div class="guide-stops">'+chips+'</div>'+notes+'<div class="guide-links">'+links+'</div>'+action+swap+market+'<button class="btn wide" data-act="browse" data-val="'+d+'">睇當日順路推介</button></section>','guide');
}
function offerImport(){
 const pending=tripDays.map((day,d)=>[d,missingDay(state.days,d)]).filter(a=>a[1].length);
 const lines=pending.map(([d,items])=>'<section class="guide-copy"><h3>'+shortDate(d)+' 週'+weekdays[d]+'</h3><p>'+items.map(i=>esc(index.get(i.id).name)).join('、')+'</p></section>').join('');
 show('<div class="modal-content"><h2 id="dialogTitle">補回原定行程</h2><p class="helper">只會加入以下地點。你已編排嘅行程、時間同備註會保留。</p>'+lines+'<button class="btn wide" data-act="importAll">加入以上行程</button></div>','import');
}
function importDays(idx){
 const before=structuredClone(state.days);
 state.days=applyIdeas(state.days,idx);
 if(idx.length===1)state.day=idx[0];
 persist();closeDialog();render();notify('已補回原定行程',()=>restore(before));
}
function renderOverview(){
 const missing=tripDays.some((_,d)=>missingDay(state.days,d).length);
 const importButton=missing?'<button class="more-guide" data-act="offer">'+icon('plus')+'補回原定行程</button>':'';
 $('#overview').innerHTML='<div class="section-top"><div class="title-line"><h2>行程總覽</h2><button class="more-guide" data-act="view" data-val="day">每日行程</button><span class="helper">共 '+full()+' 個行程</span></div><div class="ov-tools">'+importButton+'<button class="btn secondary" data-act="print">'+icon('print')+'列印</button></div></div><p class="helper ov-info">逗留時間未計交通。每日行程頁可查看交通預算及航班安排，按摩時段未預約。</p><div class="overview-grid">'+state.days.map((a,d)=>'<section class="day-card"><div class="day-header"><h3>'+shortDate(d)+' 週'+weekdays[d]+'</h3>'+stat(d)+'</div><button class="day-route" data-act="guide" data-val="'+d+'">'+icon('map')+'原定路線 · '+tripDays[d].title+'</button>'+(a.length?list(d):'<div class="empty"><p>未有行程</p></div>')+'<div class="day-buttons"><button class="btn" data-act="browse" data-val="'+d+'">'+icon('compass')+'揀景點</button>'+custom(d)+'</div></section>').join('')+'</div>';
}
function render(){
 const all=view==='all',extra=['day','near','book'].includes(view);
 $('#extra').hidden=!extra;
 if(!extra)$('#extra').replaceChildren();
 document.body.dataset.view=view;
 $('.hero').hidden=view!=='day';
 document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.val===(all?'day':view));if(b.dataset.val===(all?'day':view))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 $('#catalog').hidden=$('#itinerary').hidden=tray.hidden=all||extra;
 $('#overview').hidden=!all;
 if(extra)renderCity();else if(all)renderOverview();else{renderPanel();renderCards()}
}
function go(next,top=true){
 closeDialog();view=next;term='';cat=next==='spots'?daily:'全部';$('#search').value='';$('#categories').scrollLeft=0;render();
 if(top)window.scrollTo({top:0,behavior:'instant'});
}
function setDay(d){
 if(state.day!==d)editMode=false;state.day=d;persist();render();
 document.querySelectorAll('.panel-main').forEach(el=>el.scrollTop=0);
}
function restore(days){
 state.days=days;persist();render();notify('已復原');
}
function remove(d,n){
 const old=structuredClone(state.days);
 const [i]=state.days[d].splice(n,1);
 persist();render();notify('已移除'+activity(i).name,()=>restore(old));
}
function add(s,d){
 if(exists(s.id,d)){notify(shortDate(d)+' 已經有呢個景點');return}
 const old=structuredClone(state.days);
 const idea=dayPick(s.id,d),a=state.days[d];
 let pos=a.length;
 if(idea){
  const anchor=idea[2],at=a.findIndex(i=>i.id===anchor);
  if(anchor==='^')pos=0;
  else if(at!==-1){
   pos=at+1;
   while(pos<a.length&&dayPick(a[pos].id,d)?.[2]===anchor)pos++;
  }
  if(d===1&&s.id==='wednesday'){
   const showIndex=a.findIndex(i=>i.id==='illumination');
   if(showIndex>=0)pos=Math.min(pos,showIndex);
  }
 }
 a.splice(pos,0,{id:s.id,mins:s.mins,note:'',time:''});
 state.day=d;persist();closeDialog();render();
 const scroller=$('#itinerary .panel-main');
 if(scroller&&scroller.children[0]?.children[pos]){
  const added=scroller.children[0].children[pos];
  const rowBox=added.getBoundingClientRect(),box=scroller.getBoundingClientRect();
  if(rowBox.bottom>box.bottom)scroller.scrollTop+=rowBox.bottom-box.bottom;
  if(rowBox.top<box.top)scroller.scrollTop+=rowBox.top-box.top;
 }
 notify(s.name+' 已加入 '+shortDate(d),()=>restore(old));
}
function factBlock(s){
 return (s.loc?'<p class="address">'+icon('pin')+esc(s.loc)+'</p>':'')+(s.hours?'<p class="address">'+icon('clock')+esc(s.hours)+'</p>':'')
}
function choose(s,d=state.day){
 if(s.id==='shama'&&customHotel()){travelSettings();return}
 selected=s;chosenDay=d;
 show('<div class="detail-img">'+(s.event?eventCard(s):'<img src="'+photo(s)+'" alt="'+esc(s.name)+' AI 示意圖"><small>AI 示意圖</small>')+likeBtn(s)+'</div><div class="modal-content"><div class="eyebrow">'+icon(cats[s.cat])+s.cat+(s.out?' · 近郊':'')+'</div><h2 id="dialogTitle">'+esc(s.name)+'</h2>'+(s.en!==s.name?'<p class="subname">'+esc(s.en)+'</p>':'')+meta(s)+factBlock(s)+'<p class="desc">'+esc(s.desc)+'</p>'+news(s)+'<div class="sources">'+external(mapURL(s),icon('map')+' Google 地圖')+external(s.url,icon('info')+' 資料來源')+(s.more?external(s.more[1],s.more[0]):'')+(s.social?external(s.social,esc(s.socialLabel||'Instagram')):'')+'</div>'+pinLink(s)+'<div id="whichDay"></div></div>','detail','details');
 drawChoice();
}
function drawChoice(){
 const d=chosenDay,s=selected,has=exists(s.id,d);
 $('#whichDay').innerHTML='<h3>揀日子</h3>'+tabs(d,'chooseDay')+notice(s,d)+'<button data-act="'+(has?'viewDay':'add')+'" class="btn wide">'+icon(has?'calendar':'plus')+(has?'已加入 · 查看 '+shortDate(d)+' 行程':'加入 '+shortDate(d)+' 行程')+'</button>';
}
function editor(d,n){
 const old=state.days[d][n],s=old&&activity(old);
 show('<form class="modal-content" id="editForm"><h2 id="dialogTitle">'+(old?'編輯行程':'新增自訂行程')+'</h2>'+(s?.id?'<h3 class="editing-name">'+esc(s.name)+'</h3>':'<label>行程名稱<input required maxlength="70" name="title" placeholder="例如酒店入住、晚餐、航班" value="'+esc(s?.name)+'"></label>')+'<label>日期<select name="date">'+weekdays.map((w,i)=>'<option value="'+i+'" '+(i===d?'selected':'')+'>'+dayText(i)+'</option>').join('')+'</select></label><div class="fields"><label>開始時間（可選）<input type="time" name="time" value="'+esc(old?.time)+'"></label><label>預計分鐘<input type="number" name="mins" min="1" max="1440" step="1" required value="'+(old?.mins??60)+'"></label></div><label>備註<textarea rows="3" name="note" maxlength="500" placeholder="例如集合位置、訂位資料">'+esc(old?.note)+'</textarea></label><p id="error" role="alert"></p><button class="btn wide" type="submit">'+(old?'儲存更改':'加入行程')+'</button></form>','edit');
 const form=$('#editForm');
 form.onsubmit=e=>{
  e.preventDefault();
  const args=new FormData(form),dest=Number(args.get('date')),name=String(args.get('title')||'').trim();
  if(!s?.id&&!name){$('#error').textContent='請輸入行程名稱';return}
  if(s?.id&&dest!==d&&exists(s.id,dest)){$('#error').textContent='當日已經有呢個景點，請揀另一日。';return}
  const next={id:s?.id||'',name,time:args.get('time'),mins:Number(args.get('mins')),note:args.get('note').trim()};
  const before=structuredClone(state.days);
  if(dest===d&&old)state.days[d][n]={...old,...next,delay:next.time?0:old.delay};
  else{
   if(old)state.days[d].splice(n,1);
   state.days[dest].push(next);
  }
  closeDialog();setDay(dest);notify('已儲存 '+shortDate(dest)+' 行程',()=>restore(before));
 };
}
function openPlan(){
 if(phone.matches)show(panel(true),'plan','phone-panel');
 else $('#itinerary').scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');
 if(!b||b.disabled)return;
 const {act,val}=b.dataset,s=index.get(val),row=b.closest('.plan-row'),d=Number(row?.dataset.day??val),n=Number(row?.dataset.pos);
 switch(act){
  case 'home':goToday();break;
  case 'view':if(val==='near')openAround();else go(val);break;
  case 'clear':go('spots',false);cat='全部';renderCards();break;
  case 'guide':routeGuide(d);break;
  case 'guideInfo':choose(s,Number(b.dataset.index));break;
  case 'stopInfo':choose(s,Number(row.dataset.day));break;
  case 'offer':offerImport();break;
  case 'importDay':importDays([d]);break;
  case 'importAll':importDays([0,1,2,3,4]);break;
  case 'swap':{
   const before=structuredClone(state.days),a=state.days[3];
   const i=a.findIndex(i=>i.id==='rung'),j=a.findIndex(i=>i.id==='lumphini');
   if(i<0||j<0)break;
   [a[i],a[j]]=[a[j],a[i]];
   closeDialog();setDay(3);notify('已對調榮泰同倫披尼公園',()=>restore(before));break;
  }
  case 'close':closeDialog();break;
  case 'filter':cat=val;if(val===daily||val==='全部'){term='';$('#search').value=''}renderCards();break;
  case 'like':{
   const k=state.fav.indexOf(val);
   if(k<0)state.fav.push(val);else state.fav.splice(k,1);
   persist();render();
   if(openPane==='detail')$('#modal .heart').outerHTML=likeBtn(s);
   notify(k<0?'已收藏'+s.name:'已取消收藏'+s.name);break;
  }
  case 'detail':choose(s);break;
  case 'chooseDay':chosenDay=d;drawChoice();break;
  case 'viewDay':closeDialog();if(view==='all'){setDay(chosenDay);document.querySelectorAll('.day-card')[chosenDay]?.scrollIntoView({block:'start'})}else{state.day=chosenDay;persist();go('day')}break;
  case 'day':if(view==='day'&&location.hash.startsWith('#day-'))history.replaceState(null,'',location.pathname+location.search);if(openPane==='dates')closeDialog();setDay(d);if(dailyOn()&&$('#main').getBoundingClientRect().top<0)$('#main').scrollIntoView({block:'start'});break;
  case 'browse':state.day=d;persist();go('spots',false);$('#main').scrollIntoView({block:'start'});break;
  case 'plan':openPlan();break;
  case 'dates':show('<div class="modal-content"><h2 id="dialogTitle">揀日子</h2>'+tabs(state.day)+'<button class="btn wide" data-act="custom" data-val="'+state.day+'">'+icon('plus')+'新增自訂行程</button><button class="tip" data-act="notice">'+icon('info')+'行前提示 · 大皇宮及玉佛寺暫停開放</button></div>','dates');break;
  case 'plus':{
   const i=state.days[state.day].findIndex(a=>a.id===val);
   if(i>=0)remove(state.day,i);
   else if(scheduleHint(s,state.day))choose(s);
   else add(s,state.day);
   break;
  }
  case 'add':add(selected,chosenDay);break;
  case 'edit':editor(d,n);break;
  case 'custom':editor(d,-1);break;
  case 'up':case 'down':{
   const to=n+(act==='up'?-1:1),a=state.days[d];
   if(!a[to])break;
   [a[to],a[n]]=[a[n],a[to]];persist();hideToast();render();
   const scope=modal.open?modal:view==='all'?$('#overview'):view==='day'?$('#extra'):$('#itinerary');
   scope.querySelector('[data-day="'+d+'"][data-pos="'+to+'"]')?.scrollIntoView({block:'nearest'});
   break;
  }
  case 'trash':remove(d,n);break;
  case 'undo':if(undo)undo();break;
  case 'share':openTripShare();break;


  case 'print':window.print();break;
  case 'notice':show('<div class="modal-content"><h2 id="dialogTitle">行前提示</h2><p class="desc">大皇宮同玉佛寺由 12 月 12 至 20 日暫停開放，所以今次冇列入可選景點。12 月 16 至 19 日，舊城區同附近碼頭一帶可能封路或塞車。出發前請留意最新交通安排。</p>'+external(noticeURL,'泰國政府公告')+'<h3 class="editing-name">翟道翟週末市集</h3><p class="desc">星期三、四主要開放植物區，星期五以批發為主。想行足全場，建議揀星期六或日，即係 19、20 號。</p>'+external(marketURL,'市集開放安排')+'</div>','info');break;
 }
});
$('#search').addEventListener('input',e=>{term=norm(e.target.value);renderCards()});
phone.addEventListener('change',()=>{if(openPane==='plan'||openPane==='dates')closeDialog();render()});
window.addEventListener('storage',e=>{if(e.key===key&&!modal.open){hideToast();state=readState();render()}});
window.addEventListener('beforeprint',()=>{renderOverview();$('#overview').hidden=false});
window.addEventListener('afterprint',()=>{$('#overview').hidden=view!=='all'});

'use strict';
// Times are local to the indicated airport. Estimates are editable planning buffers.
function tfKnownHotel(p=prefs){
 const name=String(p.hotel||'').trim().toLowerCase().replace(/\s+/g,' ');
 return !name||['shama sukhumvit','shama sukhumvit bangkok'].includes(name);
}
function hotelPoint(){
 const valid=s=>s!=null&&String(s).trim()!==''&&Number.isFinite(Number(s));
 if(valid(prefs.hotelLat)&&valid(prefs.hotelLng)&&Math.abs(prefs.hotelLat)<=90&&Math.abs(prefs.hotelLng)<=180)return [+prefs.hotelLat,+prefs.hotelLng];
 return tfKnownHotel()&&geo.shama?geo.shama.slice(0,2):null;
}
function hotelSpot(){
 const s=index.get('shama'),pt=hotelPoint();
 if(tfKnownHotel()) return {...s,name:'Shama Sukhumvit Bangkok',loc:'12 Sukhumvit 4 Alley，空堤區 10110，曼谷，泰國',...(pt&&prefs.hotelLat!==''&&prefs.hotelLat!=null?{map:pt.join(',')}:{})};
 const name=String(prefs.hotel||'').trim();
 const map=pt?pt.join(','):name+', Bangkok, Thailand';
 return {...s,name,en:name,map,area:'我的酒店',loc:pt?'自訂位置 · '+pt.join(', '):'未設定座標',hours:'',keywords:name+' 酒店 住宿',desc:'出發前請向酒店確認入住、退房同寄存行李安排。',url:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(map),more:null};
}
function tfTime(v){
 return /^([01]\d|2[0-3]):[0-5]\d$/.test(v||'')?Number(v.slice(0,2))*60+Number(v.slice(3)):null;
}
function tfClock(n){
 const t=((n%1440)+1440)%1440;
 return (n<0?'前一日 ':n>=1440?'翌日 ':'')+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
}
function tfMins(p,k){
 const defaults={entry:60,advance:180,inTravel:p.inPort==='DMK'?100:80,outTravel:p.outPort==='DMK'?100:80};
 return p[k]!==''&&Number.isInteger(Number(p[k]))&&Number(p[k])>=0&&p[k]!=null?Number(p[k]):defaults[k];
}
function hotelArrival(p=prefs){
 const n=tfTime(p.landing);
 return n===null?null:n+tfMins(p,'entry')+tfMins(p,'inTravel');
}
function hotelLeave(p=prefs){
 const n=tfTime(p.takeoff);
 return n===null?null:n-tfMins(p,'advance')-tfMins(p,'outTravel');
}
function travelSettings(){
 const field=(key,label,type='time',attr='')=>'<label>'+label+'<input name="'+key+'" type="'+type+'" '+attr+' value="'+esc(key==='hotel'?(prefs.hotel||'Shama Sukhumvit Bangkok'):(prefs[key]??''))+'"></label>';
 const airport=(key,label)=>'<label>'+label+'<select name="'+key+'">'+[['','待確認'],['BKK','BKK 素萬那普'],['DMK','DMK 廊曼']].map(([value,name])=>'<option value="'+value+'"'+(prefs[key]===value?' selected':'')+'>'+name+'</option>').join('')+'</select></label>';
 const mins=(key,label,min,max)=>field(key,label,'number','inputmode="numeric" min="'+min+'" max="'+max+'" placeholder="'+tfMins({},key)+'"');
 const pair=(a,b)=>'<div class="tf-pair">'+a+b+'</div>';
 show('<form class="modal-content tf-form" id="tf-form"><h2 id="dialogTitle">航班與酒店</h2><p class="helper">照機票填當地時間，香港比曼谷快 1 小時。未確定可留白。</p>'+
 '<h3>12 月 16 日 · 去程</h3>'+pair(airport('inPort','抵達機場'),field('inCode','航班編號','text','maxlength="12" placeholder="選填"'))+
 pair(field('hkOut','香港起飛'),field('landing','曼谷落機'))+
 '<h3>12 月 20 日 · 回程</h3>'+pair(airport('outPort','出發機場'),field('outCode','航班編號','text','maxlength="12" placeholder="選填"'))+
 pair(field('takeoff','曼谷起飛'),field('hkIn','香港落機'))+
 '<h3>入住酒店</h3><p class="helper">已確認住宿 · 曼谷莎瑪素坤逸服務式公寓<br>Shama Sukhumvit Bangkok<br>12 Sukhumvit 4 Alley，空堤區 10110，曼谷，泰國</p>'+field('hotel','行程使用嘅酒店名稱或地址','text','maxlength="120" placeholder="留白沿用已確認酒店"')+
 '<details class="tf-loc"'+(prefs.hotelLat!==""&&prefs.hotelLat!=null?' open':'')+'><summary>酒店座標（選填）</summary><p class="helper">改住其他酒店，可輸入地圖座標計附近距離。兩欄留白會停用自訂酒店嘅距離計算。</p>'+
 pair(field('hotelLat','緯度','number','step="any" min="-90" max="90" placeholder="13.…"'),field('hotelLng','經度','number','step="any" min="-180" max="180" placeholder="100.…"'))+'</details>'+
 '<h3>預留時間 · 分鐘</h3><p class="helper">灰字係預設值，已計等車、轉車及步行。可按交通同航空公司要求調整。</p>'+
 pair(mins('entry','入境及取行李',0,360),mins('inTravel','機場到酒店',1,720))+
 pair(mins('outTravel','酒店到機場',1,720),mins('advance','起飛前到機場',0,720))+
 '<p class="tf-preview" aria-live="polite"></p><p class="tf-error" role="alert"></p><div class="tf-actions"><button type="submit" class="btn wide">儲存航班與酒店</button></div></form>','travel','tf-modal');
 const f=$('#tf-form'),el=f.elements;
 const values=()=>Object.fromEntries(Array.from(new FormData(f),([k,v])=>[k,v.trim()]));
 const preview=()=>{
  const v=values(),arrive=hotelArrival(v),leave=hotelLeave(v);
  for(const k of ['inTravel','outTravel','entry','advance'])el.namedItem(k).placeholder=String(tfMins({...v,[k]:''},k));
  f.querySelector('.tf-preview').textContent=[arrive==null?'等候落機時間':'預計 '+tfClock(arrive)+' 到酒店',leave==null?'等候起飛時間':'建議 '+tfClock(leave)+' 離開酒店'].join('  ·  ');
  f.querySelector('.tf-error').textContent='';
 };
 f.addEventListener('input',e=>{
  if(e.target.name==='hotel'){el.namedItem('hotelLat').value='';el.namedItem('hotelLng').value='';}
  preview();
 });
 f.addEventListener('change',preview);
 f.onsubmit=e=>{
  e.preventDefault();
  const v=values();
  if(Boolean(v.hotelLat)!==Boolean(v.hotelLng)){
   f.querySelector('.tf-loc').open=true;
   f.querySelector('.tf-error').textContent='請一併填寫緯度及經度，或者兩欄都留白。';
   el.namedItem(!v.hotelLat?'hotelLat':'hotelLng').focus();
   return;
  }
  Object.assign(prefs,v);savePrefs();closeDialog();render();
  notify('已更新航班同酒店資料');
 };
 preview();
}
function flightBlock(d){
 if(d!==0&&d!==4||d===0&&state.days[d].length&&state.days[d].every(i=>i.status==='done'||i.status==='skip'))return '';
 const arr=d===0,ap=arr?prefs.inPort:prefs.outPort;
 const port=['BKK','DMK'].includes(ap)?ap:'',code=String((arr?prefs.inCode:prefs.outCode)||'').trim();
 const a=tfTime(arr?prefs.hkOut:prefs.takeoff),b=tfTime(arr?prefs.landing:prefs.hkIn);
 const estimate=arr?hotelArrival():hotelLeave();
 const ride=tfMins(prefs,arr?'inTravel':'outTravel'),pad=tfMins(prefs,arr?'entry':'advance');
 const other=port||'曼谷',start=arr?'香港':other,end=arr?other:'香港';
 const nextDay=a!=null&&b!=null&&(arr?a-60:a+60)>=b;
 const route=start+' '+(a==null?'--:--':tfClock(a))+'　/　'+end+' '+(b==null?'--:--':tfClock(b))+(nextDay?(arr?'（核對日期）':'（翌日）'):'');
 const airport=port==='BKK'?'素萬那普':port==='DMK'?'廊曼':'機場待定';
 const title=(arr?'去程':'回程')+' · '+(code?esc(code)+' · ':'')+airport;
 const status=estimate==null?(arr?'未填落機時間，到埗行程只作參考。':'未填起飛時間，午餐暫定。填好後會倒推離店時間。'):(arr?'預計 '+tfClock(estimate)+' 到酒店':'建議 '+tfClock(estimate)+' 離開酒店');
 const hotel=hotelSpot(),shama=tfKnownHotel();
 const arl='https://suvarnabhumi.airportthai.co.th/service/way-to-airport/detail/Transportation_BKK?lang=en';
 const a1='https://donmueang.airportthai.co.th/service/transportation/detail/205';
 const links=[];
 const options=port?[port]:['BKK','DMK'];
 const descriptions=options.map(p=>{
   const bkk=p==='BKK';
   const stop=bkk?'Phaya Thai':'Mo Chit';
   const destination=bkk?'Suvarnabhumi Airport Bangkok':'Don Mueang International Airport Bangkok';
   const map='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(arr?destination:hotel.map)+'&destination='+encodeURIComponent(arr?hotel.map:destination)+'&travelmode=transit';
   const rideIn=bkk?'主樓 B1 搭機鐵，約 30 分鐘到 Phaya Thai。':'T1 一樓 6 號門搭 A1，到 BTS Mo Chit 落車，唔好坐到巴士總站。';
   const rideOut=bkk?'轉機鐵往素萬那普機場。':'轉 A1 巴士往廊曼機場，留意行車方向。';
   const text=arr?rideIn+(shama?'轉 BTS 到 Nana，步行約 650 米。':'再按酒店位置轉車。'):(shama?'由 Nana 搭 BTS 到 ':'先去 BTS ')+stop+'，'+rideOut;
   links.push(external(bkk?arl:a1,bkk?'BKK 機鐵':'DMK 巴士'));
   return '<p><b>'+p+'</b>　'+text+' '+external(map,'睇路線')+'</p>';
 }).join('');
 if(shama) links.push(external('https://www.shama.com/sukhumvit/location','酒店位置'));
 const foot=arr&&port!=='DMK'?'<p>16 號 BKK 機鐵有'+external('https://www.thaigov.go.th/th/news/172293','免票安排')+'，BTS 有冇優惠請另向車站確認。</p>':'';
 return '<section class="tf-flight"><div class="tf-top"><b>'+title+'</b><button type="button" data-city="settings">'+icon('edit')+'編輯</button></div>'+
 (a!=null||b!=null?'<div class="tf-times">'+route+'</div>':'')+'<p class="tf-status">'+status+'</p>'+
 '<details><summary>機場交通 · 預 '+ride+' 分鐘</summary><p>'+esc(hotel.name)+(shama?' · 12 Sukhumvit 4 Alley':'')+'</p>'+
 '<p>'+(arr?'入境及取行李預 '+pad+' 分鐘。':'起飛前預留 '+pad+' 分鐘辦理登機，另預時間取行李。')+'車程係估算，深夜或繁忙時請再核對班次及路況。</p>'+descriptions+foot+'<div class="tf-links">'+links.join('')+'</div></details></section>';
}
function legInfo(a,b,km){
 const x=a?.id,y=b?.id;
 const revised=revisedLegs[x+'-'+y];
 if(revised&&(tfKnownHotel()||![x,y].includes('shama')))return revised;
 const pair=(f,t)=>(x===f&&y===t)||(x===t&&y===f);
 const near=(ids)=>ids.includes(x)&&ids.includes(y);
 if(x&&y&&x===y)return [0,'同一地點','walking'];
 if(near(['paragon','nextopia','nara','sea','choco'])||near(['iconsiam','japan','illumination','wednesday','reserve'])||near(['thongsmith','eathai','kaithong','openhouse','merry'])||near(['centralworld','flour','muji']))return [8,'同一商場，預留搵舖及上落樓時間','walking'];
 if(tfKnownHotel()){
  if(pair('shama','brainwake'))return [3,'酒店大堂步行','walking'];
  if(pair('shama','paragon'))return [28,'BTS Nana 或 Phloen Chit 往返 Siam','transit'];
  if(pair('shama','herehai'))return [40,'BTS Nana 往返 Ekkamai，再接駁的士','transit'];
  if(pair('shama','rung'))return [25,'BTS Nana 往返 Phrom Phong，再步行','transit'];
  if(pair('shama','topkart'))return [25,'的士，繁忙時另預塞車時間','driving'];
  if(pair('shama','lumphini'))return [25,'的士往返公園，留意上落車位置','driving'];
  if([x,y].includes('shama')&&[x,y].some(s=>['thongsmith','eathai','kaithong','openhouse','merry'].includes(s)))return [20,'經 Phloen Chit 步行，有行李可改乘的士','walking'];
 }
 if(pair('herehai','maevaree'))return [20,'的士接駁 Ekkamai 同 Thong Lo 站口','driving'];
 if(pair('herehai','dsports'))return [8,'過馬路往返 DONKI 商場，預時間上落樓','walking'];
 if(pair('topkart','tofu'))return [12,'步行往返水門，跟地圖搵行人過路處','walking'];
 if(pair('tofu','aurasol')||pair('tofu','thaihub'))return [40,'BTS Chit Lom 經 Siam 轉是隆線往返 Chong Nonsi','transit'];
 if(pair('aurasol','thaihub'))return [12,'經 Chong Nonsi 步行，預留上樓時間','walking'];
 if(pair('rung','lumphini'))return [35,x==='rung'?'BTS Phrom Phong 到 Asok，轉 MRT Sukhumvit 到 Lumphini':'MRT Lumphini 到 Sukhumvit，轉 BTS Asok 到 Phrom Phong','transit'];
 if(pair('rung','iconsiam'))return [55,x==='rung'?'Phrom Phong 經 Siam 轉是隆線，再經 Krung Thon Buri 轉金線 G2':'金線 G2 到 Krung Thon Buri，經 Siam 轉車到 Phrom Phong','transit'];
 if(pair('lumphini','iconsiam'))return [40,x==='lumphini'?'BTS Sala Daeng 經 Krung Thon Buri 轉金線 G2':'金線 G2 到 Krung Thon Buri，轉 BTS 到 Sala Daeng','transit'];
 if(km==null||!Number.isFinite(km)||km<0)return [30,'位置未定，暫留交通時間，請查地圖','driving'];
 if(km<=1.15)return [Math.max(5,Math.ceil(km*17/5)*5),'步行估算，遇河道或天橋請先睇地圖','walking'];
 const mins=km<=10?12+km*4:52+(km-10)*1.5;
 return [Math.ceil(mins/5)*5,'的士車程粗估，按實際路線調整','driving'];
}

'use strict';
const prefsKey=key+'-city';
function readPrefs(){
 try{return JSON.parse(localStorage.getItem(prefsKey))||{}}catch{return {}}
}
const prefs=readPrefs();
function savePrefs(){try{localStorage.setItem(prefsKey,JSON.stringify(prefs))}catch{$('#storageWarn').hidden=false}}
const customHotel=()=>!tfKnownHotel();
const pin=id=>id==='shama'?hotelSpot():index.get(id);
const coord=id=>id==='shama'?hotelPoint():geo[id];
const hotelAddress='曼谷莎瑪素坤逸服務式公寓 · 12 Sukhumvit 4 Alley，空堤區 10110';
const textBtn=(act,text,val='',cls='c-link')=>`<button type="button" class="${cls}" data-city="${act}" data-v="${esc(val)}">${text}</button>`;
const navBtn=(tab,text,cls='c-link')=>`<button class="${cls}" data-act="view" data-val="${tab}">${text}</button>`;
const action=(act,val,html,cls='c-link')=>`<button type="button" class="${cls}" data-act="${act}" data-val="${esc(val)}">${html}</button>`;
const option=(id,value,selected)=>`<option value="${esc(id)}" ${id===selected?'selected':''}>${esc(value)}</option>`;
const elExtra=$('#extra'),fmt=m=>(m<0?'前一日 ':m>=1440?'翌日 ':'')+String(Math.floor((((m%1440)+1440)%1440)/60)).padStart(2,'0')+':'+String((m%60+60)%60).padStart(2,'0');
const minute=t=>Number(t.split(':')[0])*60+Number(t.split(':')[1]);
function adaptGuide(d){
 const day=structuredClone(tripDays[d]);

 if(d===4){
  day.notes[0]=['先決定幾點要走','按航空公司報到要求、車程同取行李時間倒推。填好機票後，記得對照每日行程嘅離店時間。'];
  if(customHotel())day.notes[1][0]='船麵替代';
 }
 if(customHotel())day.links=day.links.filter(([l,u])=>!u.includes('shama.com'));
 return day;
}
const meteo='https://api.open-meteo.com/v1/forecast?latitude=13.7563&longitude=100.5018&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FBangkok&start_date=2026-12-16&end_date=2026-12-20';
const tmd='https://www.tmd.go.th/en/forecast/sevenday';
const fallback=[[26,35,'晴有薄霧',false],[27,36,'晚間有驟雨',true],[27,35,'驟雨',true],[27,36,'短暫驟雨',true],[25,35,'驟雨',true]];
let forecast=fallback,updated='',weatherBusy=false,weatherFailed=false;
const wxSource=()=>updated?'Open-Meteo · '+updated+' 更新':'12 月 17 日更新 · 16 日為舊預報';
function symbol(rain,cloud){
 const sun='<g stroke="#ef9426" stroke-width="2.4" stroke-linecap="round"><circle cx="14" cy="14" r="7.6" fill="#ffcb57"/><path d="M14 1v2m0 22v2M1 14h2m22 0h2M5 5l1.5 1.5m15 15L23 23M5 23l1.5-1.5m15-15L23 5"/></g>';
 return `<svg class="sky" viewBox="0 0 38 38" aria-hidden="true">${rain||cloud?sun+'<path fill="#f8fdff" stroke="#81afc5" stroke-width="1.8" d="M10 27a5.4 5.4 0 1 1 1.3-10.7A9.4 9.4 0 0 1 29.8 17 5 5 0 0 1 30 27Z"/>'+(rain?'<path stroke="#3499d4" stroke-width="2.8" stroke-linecap="round" d="m13 31-1.5 4m9-4-1.5 4m9-4-1.5 4"/>':''):'<g transform="translate(3.5 4)">'+sun+'</g>'}</svg>`;
}
const dayAdvice=[
 ['短袖、薄長褲同波鞋。機艙同商場有冷氣，薄外套放隨身袋。','落雨留喺 Siam Paragon，晚餐都喺商場解決。'],
 ['短袖、輕身袋同好行嘅鞋，搭船前收好手機。','帶摺遮。大雨可縮短三聘巷，改搭金線去 ICONSIAM。'],
 ['去 TopKart 要着包趾鞋，帶埋學生證同摺遮。','離開 TOFU 前確認賽道有冇開。停場就直接去 Big C。'],
 ['行市集帶帽同水，着對好行嘅鞋。','大雨或太熱就早啲過紅樓，留喺室內食午飯。'],
 ['短袖配薄長褲，外套留喺手提行李。帶個摺袋裝最後買嘅手信。','留喺 Central Embassy 食飯，預多啲時間返酒店。']
];
function advice(d){
 const [,hi,label,rain,prob]=forecast[d];
 return `<span><b>${label}${prob!=null?' · 最高降雨機率 '+prob+'%':''}</b>　${dayAdvice[d][0]} ${rain?dayAdvice[d][1]:hi>=33?'中午留多啲時間喺室內。':''}</span>`;
}
function wxDialog(){
 show(`<section class="modal-content"><div class="eyebrow">曼谷 · 攝氏度</div><h2 id="dialogTitle">五日天氣同穿搭</h2><p class="helper">${wxSource()}${weatherFailed?'，暫時未能取得新預報。':''}</p>
 ${forecast.map(([lo,hi,label,rain],d)=>`<article class="wx-card">${symbol(rain,/雲|陰/.test(label))}<div><h3>${shortDate(d)} 週${weekdays[d]}　${lo}–${hi}°C</h3>${advice(d)}</div></article>`).join('')}
 <p class="helper">天氣隨時有變。去碼頭、公園同戶外賽車前，先向場地核對安排。</p>
 <div class="guide-links">${external(tmd,'泰國氣象局')}${external('https://open-meteo.com/','Weather data by Open-Meteo')}${external(meteo,'五日數據')}</div>
 <button data-city="weatherRefresh" class="btn wide" ${weatherBusy?'disabled':''}>${weatherBusy?'更新中…':'更新預報'}</button>${textBtn('pack','睇行李清單','','btn secondary wide')}</section>`,'wx');
}
async function refreshForecast(force=false){
 if(weatherBusy)return;
 weatherBusy=true;
 if(force)wxDialog();
 const ctrl=new AbortController(),timerId=setTimeout(()=>ctrl.abort(),8000);
 try{
  const r=await fetch(meteo,{signal:ctrl.signal,cache:'no-store'});
  if(!r.ok)throw Error();
  const a=(await r.json()).daily;
  const next=weekdays.map((w,d)=>{
   const lo=a.temperature_2m_min[d],hi=a.temperature_2m_max[d],c=a.weather_code[d],p=a.precipitation_probability_max?.[d];
   if(a.time[d]!=='2026-12-'+(16+d)||![lo,hi,c].every(Number.isFinite)||hi<lo)throw Error();
   const rain=c>=51||p>=50;
   return [Math.round(lo),Math.round(hi),c>=95?'雷雨':c>=80?'驟雨':c>=51?'有雨':rain?'可能有雨':c>=45?'有霧':c>=3?'密雲':c>=1?'晴間多雲':'天晴',rain,p];
  });
  forecast=next;
  updated=new Intl.DateTimeFormat('zh-HK',{timeZone:'Asia/Bangkok',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
  weatherFailed=false;
 }catch{weatherFailed=true}finally{
  clearTimeout(timerId);weatherBusy=false;
  if(view==='day'&&$('#climate')){$('#climate').innerHTML=wxStrip();$('#wxBrief').innerHTML=wxBrief(state.day)}
  if(openPane==='wx')wxDialog();
 }
}

const enc=encodeURIComponent;
const centreId=()=>hotelPoint()?'shama':(state.days[state.day].find(i=>coord(i.id))?.id||'paragon');
const friendIds=new Set(handbook.flatMap(s=>s.rows.map(i=>i.id)).filter(Boolean));
let center=centreId(),gps=null,locating=false,gpsMsg='',radius=3,nearCat='全部',ranking='pick',placesShown=12,focusPin='',focusDay=-1;
const destination=s=>['tui','makkha'].includes(s.id)?geo[s.id].slice(0,2).join(','):s.map||geo[s.id]?.[4]||((s.en||s.name)+', Bangkok, Thailand');
const directions=(a,b,mode)=>'https://www.google.com/maps/dir/?api=1&destination='+enc(destination(b))+pinParam(b,'destination')+(a?'&origin='+enc(destination(a))+pinParam(a,'origin'):'')+(mode?'&travelmode='+mode:'');
function kmBetween(a,b){
 if(!a||!b)return null;
 const rad=Math.PI/180;
 const h=Math.sin((b[0]-a[0])*rad/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin((b[1]-a[1])*rad/2)**2;
 return 12742*Math.asin(Math.sqrt(Math.min(1,h)));
}
const apart=km=>km<.05?'同一帶':km<1?'約 '+Math.round(km*100)*10+' 米':'約 '+km.toFixed(1)+' km';
function pinLink(s){
 if(!coord(s.id))return '';
 return `<div class="pin-link">${textBtn('near',icon('locate')+' 睇附近推介',s.id)}${external(geo[s.id][2],'座標參考')}<small>${esc(geo[s.id][3])}</small></div>`;
}
function nearList(id,limit,category,range,order,exclude=false){
 const loc=id==='gps'?gps:coord(id);
 if(!loc)return [];
 const out=[];
 for(const obj of spots){
  const s=pin(obj.id);
  if(id===s.id||!coord(s.id)||(exclude&&exists(s.id))||scheduleHint(s,state.day))continue;
  if(category==='我的收藏'?!state.fav.includes(s.id):category==='朋友推介'?!friendIds.has(s.id):category!=='全部'&&category!==s.cat)continue;
  const km=kmBetween(loc,coord(s.id));
  if(km>range)continue;
  const reasons=[],pick=dayPick(s.id),liked=state.fav.includes(s.id);
  if(liked)reasons.push('已收藏');
  if(pick)reasons.push('當日順路');
  if(friendIds.has(s.id))reasons.push('朋友推介');
  let score=km;
  if(order==='pick')score-=Number(liked)*.65+Number(!!pick)*.52+Number(friendIds.has(s.id))*.35;
  out.push({s,km,score,reasons});
 }
 return out.sort((a,b)=>a.score-b.score||a.km-b.km).slice(0,limit);
}
function placeRow({s,km,reasons},short=false){
 const quick=exists(s.id),label=quick?'已加入':'加入';
 return `<article class="place${short?' quick':''}"><button class="place-info" data-act="detail" data-val="${s.id}">
 ${s.event?`<span class="miniature category-ico">${icon(cats[s.cat])}</span>`:`<img class="miniature" alt="" loading="lazy" src="${photo(s)}">`}
 <span><strong>${esc(s.name)}</strong><small><b>${apart(km)}</b> · ${esc(short?s.area:s.cat)}${reasons.length?' · '+reasons.join(' · '):''}</small></span></button>
 ${quick?textBtn('returnDay',icon('check')+'<span class="sr">已安排，睇行程</span>','','check-add'):`<button class="c-add" data-act="plus" data-val="${s.id}" aria-label="加入${esc(s.name)}到${shortDate(state.day)}">${icon('plus')}</button>`}
 ${short?'':`<div class="place-tools">${textBtn('near',icon('pin')+' 睇地圖',s.id)}${external(directions(null,s),icon('dir')+' 由我位置出發')}${action('detail',s.id,quick?'已安排 · 詳情':'詳情及揀日子')}</div>`}</article>`;
}
function embedMap(id,big=false){
 const me=id==='gps',s=me?null:pin(id);
 const q=me?gps.slice(0,2).map(t=>t.toFixed(4)).join(','):destination(s);
 const u='https://www.google.com/maps?q='+enc(q)+'&z=15&hl=zh-TW&output=embed';
 const url=me?'https://www.google.com/maps/search/?api=1&query='+enc(q):mapURL(s);
 return `<div class="map-frame${big?' big-map':''}"><iframe referrerpolicy="no-referrer-when-downgrade" src="${esc(u)}" allowfullscreen loading="lazy" title="Google 地圖 · ${me?'我嘅位置':esc(s.name)}"></iframe></div>
 <div class="map-links">${external(url,icon('map')+' Google 地圖')}${me?textBtn('forget','清除定位'):external(directions(null,s),icon('dir')+' 由現時位置出發')}</div>`;
}
function goNear(id){
 center=id&&coord(id)?id:centreId();nearCat='全部';placesShown=12;gpsMsg='';radius=3;go('near');
}
function spotOptions(id,onlyStops=false){
 const ids=[...new Set(['shama',...state.days[state.day].map(i=>i.id)].filter(x=>coord(x)))];
 const rest=spots.filter(s=>!ids.includes(s.id)&&coord(s.id)).sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'));
 return (gps&&!onlyStops?option('gps','我嘅位置',id):'')+ids.map(k=>option(k,(k==='shama'?'酒店 · ':'')+pin(k).name,id)).join('')+(onlyStops?'':`<optgroup label="其他地點">${rest.map(s=>option(s.id,s.name,id)).join('')}</optgroup>`);
}
function geoAsk(){
 show(`<div class="modal-content"><div class="eyebrow">附近地圖</div><h2 id="dialogTitle">用你嘅位置搵附近景點</h2>
 <p class="desc">只讀取一次，喺呢個分頁計算距離。地圖會將約略座標交畀 Google 顯示位置。網站唔會儲存座標或加落分享行程。</p>
 <button data-city="gps" class="btn wide">${icon('locate')}定位並顯示地圖</button>${textBtn('near','改用酒店附近','shama','btn secondary wide')}</div>`,'geo');
}
function getGPS(){
 closeDialog();if(view!=='near')go('near');
 const fail=e=>{locating=false;gpsMsg=e.code===1?'未獲定位權限，可以由下拉選單揀酒店或景點。':e.code===3?'定位逾時。試吓去開揚位置再定位，或者手動揀地點。':'暫時讀唔到位置，請揀酒店或景點做中心。';if(view==='near')renderCity()};
 if(!navigator.geolocation)return fail({});
 locating=true;gpsMsg='';renderCity();
 try{navigator.geolocation.getCurrentPosition(({coords:c})=>{
  locating=false;
  if(view!=='near')return;
  const pos=[c.latitude,c.longitude,c.accuracy];
  if(kmBetween(pos,geo.paragon)>130){gpsMsg='你而家喺曼谷範圍外，暫用已揀地點。到埗後再撳「用我位置」。';renderCity();return}
  gps=pos;center='gps';radius=3;nearCat='全部';placesShown=12;renderCity();
 },fail,{enableHighAccuracy:true,timeout:12000,maximumAge:45000})}catch{fail({})}
}
function nearResults(){
 const list=nearList(center,spots.length,nearCat,radius,ranking);
 return `<div class="c-head"><h3>附近有咩好去處 <small>${list.length}</small></h3><select aria-label="排序" id="rankMode">${option('pick','心水優先',ranking)}${option('km','距離最近',ranking)}</select></div>
 <div class="controls"><select id="nearCategory" aria-label="附近分類">${[...Object.keys(cats),'朋友推介','我的收藏'].map(v=>option(v,v==='全部'?'全部分類':v,nearCat)).join('')}</select>
 <select id="range" aria-label="搜尋範圍">${[.5,1,3,5,10,200].map(n=>option(n,n===.5?'500 米內':n===200?'不限範圍':n+' km 內',radius)).join('')}</select>
 ${textBtn('dates',icon('plus')+' '+shortDate(state.day),'','soft')}</div>
 <p class="fine">${ranking==='pick'?'按距離、當日順路程度、收藏同朋友推介排序。':'按直線距離排序。'}只計攻略中有座標嘅地點。Google 評分可撳入地圖睇。撳 ＋ 加入 ${shortDate(state.day)}。</p>
 ${list.length?list.slice(0,placesShown).map(row=>placeRow(row)).join(''):`<div class="no-near">範圍內未有合適地點。${textBtn('widen','放大範圍，睇全部分類')}</div>`}
 ${list.length>placesShown?textBtn('more','睇多啲地點','','blank-btn'):''}`;
}
function nearScreen(){
 if((center==='gps'&&!gps)||center!=='gps'&&!coord(center))center=centreId();
 const me=center==='gps',p=me?null:pin(center),source=geo[center];
 const hint=me?'定位誤差約 '+Math.ceil(gps[2])+' 米。移動後請重新定位。':center==='shama'&&!customHotel()?hotelAddress:customHotel()&&center==='shama'?'自訂酒店位置':source[3];
 return `<div class="c-head near-head"><div><h2>附近地圖</h2><p class="fine">${spots.length} 個景點、餐廳同活動 · 直線距離只供參考</p></div>${textBtn('ask',icon('locate')+(locating?'定位中…':'用我位置'),'','btn')}</div>
 ${gpsMsg?`<p role="status" class="warn">${esc(gpsMsg)}</p>`:''}
 <div class="near-layout"><section class="sheet mapper">
 <div class="near-anchor">搜尋中心 · ${me?'我嘅位置':esc(p.name)}</div><label class="picker">${icon('pin')}<select aria-label="地圖中心" id="centerSelect">${spotOptions(center)}</select></label>
 ${embedMap(center,true)}
 <p class="fine">${esc(hint)} ${me||center==='shama'&&customHotel()?'':external(source[2],'位置來源')} ${me?'':action('detail',center,'睇詳情')}</p>
 <div class="search-google"><strong>喺 Google 地圖睇更多</strong>
 ${[['restaurants','食飯'],['cafes','咖啡'],['convenience stores','便利店'],['pharmacies','藥房']].map(([q,t])=>external('https://www.google.com/maps/search/?api=1&query='+enc(q+' near '+(me?gps.slice(0,2).map(i=>i.toFixed(4)).join(','):destination(p))),t+'')).join('')}</div>
 </section><section class="sheet nearby" id="nearby">${nearResults()}</section></div>`;
}

function routeLinks(d){
 const stops=state.days[d].filter(i=>i.status!=='skip').map(activity);
 if(!stops.length)return '';
 if(stops[0].id!=='shama')stops.unshift(hotelSpot());
 if(stops.at(-1).id!=='shama')stops.push(hotelSpot());
 if(stops.length<2)return '';
 const buttons=[];
 for(let k=0;k<stops.length-1;k+=4){
  const chunk=stops.slice(k,k+5),via=chunk.slice(1,-1).map(s=>destination(s)).join('|');
  const url=directions(chunk[0],chunk.at(-1),'driving')+(via?'&waypoints='+enc(via):'');
  buttons.push(external(url,(stops.length>5?'路線 '+(buttons.length+1):'全日路線')+''));
 }
 return '<div class="route-links">'+icon('dir')+'<span>Google 地圖 · 駕車路線參考</span>'+buttons.join(' ')+'</div>';
}
function mapSide(d){
 if(focusDay!==d||!coord(focusPin)||!state.days[d].some(i=>i.id===focusPin)&&focusPin!=='shama'){
  focusDay=d;focusPin=nextPin(d);
 }
 const next=nearList(focusPin,3,'全部',3,'pick',true);
 return `<div class="c-head"><h3>${icon('map')} 行程地圖</h3>${textBtn('near','睇附近',focusPin)}</div>
 <label class="picker">${icon('pin')}<select aria-label="查看行程地點" id="dailyPin">${spotOptions(focusPin,true)}${!state.days[d].some(i=>coord(i.id))&&!hotelPoint()?option('paragon','Siam Paragon','paragon'):''}</select></label>
 ${embedMap(focusPin)}${routeLinks(d)}
 <div class="c-head close-head"><h3>附近推介</h3><small>直線距離 · 3 km 內</small></div>
 ${next.map(row=>placeRow(row,true)).join('')||'<p class="fine">附近嘅攻略地點已排晒，試吓擴大搜尋範圍。</p>'}
 ${textBtn('near','睇更多附近好去處',focusPin,'blank-btn')}`;
}
const luggage=[
 ['隨身袋',['護照、機票同住宿確認，手機存一份離線副本','入境資料及保險文件','泰銖現金、銀行卡同卡套','學生證，去 TopKart 先問優惠','手機、上網安排、充電線同尿袋','眼鏡及備用眼鏡。戴開隱形眼鏡就帶足份量。','平日藥物及所需文件、紙巾同濕紙巾']],
 ['五日四夜衫褲 · 連出發日',['透氣短袖 4 件、快乾衫 2 件','易襯短褲 3 條、薄長褲 1 條','薄恤衫 1 件，方便影相同入冷氣地方','輕便外套 1 件，機艙同回港時用','底衫褲同襪各 6 套、睡衣 1 套','著慣嘅包趾波鞋，行街同賽車用','泳衣、拖鞋同濕衫袋，酒店游水用']],
 ['晨跑、打波同日用品',['打算晨跑就帶運動襪、反光配件同手錶充電線','約咗羽毛球先帶室內場鞋、替換衫，租拍安排先確認','摺遮、帽、太陽眼鏡同水樽','防曬、平日用開嘅潔面同清爽保濕','梳、牙刷、牙膏、旅行裝護髮素','轉插、充電器同耳機','摺袋、密實袋同細袋裝汗衫，留位買藥妝手信']]
].map(([title,items],a)=>({tab:'pack',title,rows:items.map((text,i)=>({num:'p'+a+'_'+i,text}))}));
const sections=[...handbook,...luggage],bookTabs={food:'朋友推介',shops:'購物清單',tips:'實用資訊',pack:'執行李'};
let bookTab='food',bookQuery='',unchecked=false;
const isTick=s=>s.tab==='shops'||s.tab==='pack';
const bookTotal=tab=>sections.filter(s=>s.tab===tab).flatMap(s=>s.rows);
const done=num=>!!prefs.checked?.[num];
const bookStats=tab=>{
 const rows=bookTotal(tab);
 return rows.filter(i=>done(i.num)).length+' / '+rows.length;
};
function inlineGuide(s){
 return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,(_,t,link)=>external(link.replaceAll('&amp;','&'),t+''));
}
function bookContent(){
 const q=norm(bookQuery);
 const list=sections.filter(s=>q||s.tab===bookTab).map(s=>{
  const entries=s.rows.filter(r=>(q?norm([s.title,r.text,index.get(r.id)?.keywords].join(' ')).includes(q):!unchecked||!done(r.num)));
  if(!entries.length)return '';
  return `<section class="sheet notebook"><h3>${esc(s.title)}${isTick(s)?`<small data-stat="${esc(s.title)}">${s.rows.filter(r=>done(r.num)).length} / ${s.rows.length}</small>`:''}</h3>${entries.map(r=>{
   const text=inlineGuide(r.text);
   if(isTick(s))return `<label class="tick"><input type="checkbox" data-tick="${r.num}" ${done(r.num)?'checked':''}><span>${text}</span></label>`;
   const fix=r.num===9?'<p class="fine">交通優惠要逐條線核對，唔好假設全程免費。 '+external(noticeURL,'官方交通公告')+'</p>':'';
   return `<article class="guide-entry">${text}${fix}${index.has(r.id)?`<div>${action('detail',r.id,icon('calendar')+(exists(r.id)?' 已安排 · 詳情':' 揀日子'))}${textBtn('near',icon('pin')+' 附近',r.id)}</div>`:''}</article>`;
  }).join('')}</section>`;
 }).join('');
 return list||`<section class="sheet no-near">${q?'搵唔到相關資料，試吓其他關鍵字。':'今頁清單全部剔好喇。'}${textBtn('tab','查看全部',bookTab)}</section>`;
}
function bookScreen(){
 const checking=['shops','pack'].includes(bookTab);
 return `<div class="c-head book-head"><h2>旅行攻略</h2><label class="search">${icon('search')}<input type="search" aria-label="搜尋所有攻略" id="bookSearch" value="${esc(bookQuery)}" placeholder="搜尋攻略、手信、行李…"></label></div>
 <div class="book-tabs">${Object.entries(bookTabs).map(([k,t])=>textBtn('tab',t,k,'chip'+(k===bookTab&&!bookQuery?' active':''))).join('')}</div>
 <div id="bookBar" class="c-head">
 ${checking?`<strong>已剔選 <b id="bookCount">${bookStats(bookTab)}</b></strong><label><input type="checkbox" id="unfinished" ${unchecked?'checked':''}> 只睇未剔選</label>`:''}
 </div><p class="fine" id="bookIntro">${bookTab==='pack'&&!bookQuery?'按跑步、羽毛球、泳池同五日行程建議，運動用品按需要先帶。':'朋友分享及旅客評價整理至 12 月 17 日。價錢、供應、優惠及原帖說法未逐一核實，請以店方同官方公布為準。'}</p>
 <div class="book-grid" id="entries">${bookContent()}</div>`;
}
function renderCity(){
 elExtra.innerHTML=view==='day'?dayScreen():view==='near'?nearScreen():bookScreen();
}
function switchBook(tab){
 bookTab=tab;bookQuery='';unchecked=false;go('book');
}
function redrawNearby(){
 const box=$('#nearby');
 if(box)box.innerHTML=nearResults();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-city]');
 if(!b)return;
 const {city,v}=b.dataset;
 switch(city){
  case 'weather':wxDialog();break;
  case 'weatherRefresh':refreshForecast(true);break;
  case 'settings':travelSettings();break;
  case 'near':goNear(v);break;
  case 'mapJump':$('#dailyMap').scrollIntoView({block:'start'});break;
  case 'ask':if(!locating)geoAsk();break;
  case 'gps':getGPS();break;
  case 'forget':gps=null;goNear(centreId());break;
  case 'returnDay':go('day');break;
  case 'widen':nearCat='全部';radius=200;redrawNearby();break;
  case 'more':placesShown+=12;redrawNearby();break;
  case 'dates':show('<section class="modal-content"><h2 id="dialogTitle">附近推介加入邊日？</h2>'+tabs(state.day)+'</section>','dates');break;
  case 'pack':switchBook('pack');break;
  case 'tab':switchBook(v);break;
 }
});
document.addEventListener('change',e=>{
 const t=e.target;
 switch(t.id){
  case 'dailyPin':focusPin=t.value;$('#dailyMap').innerHTML=mapSide(state.day);break;
  case 'centerSelect':center=t.value;placesShown=12;gpsMsg='';renderCity();break;
  case 'nearCategory':nearCat=t.value;placesShown=12;redrawNearby();break;
  case 'rankMode':ranking=t.value;redrawNearby();break;
  case 'range':radius=Number(t.value);placesShown=12;redrawNearby();break;
  case 'unfinished':unchecked=t.checked;$('#entries').innerHTML=bookContent();break;
 }
 if(t.dataset.gift){
  prefs.checked={...prefs.checked,[t.dataset.gift]:t.checked};
  savePrefs();
  const box=t.closest('.gift-list'),items=[...box.querySelectorAll('[data-gift]')];
  box.querySelector('[data-count]').textContent=items.filter(el=>el.checked).length+' / '+items.length;
  return;
 }
 if(t.dataset.jj){
  prefs.jjStops={...prefs.jjStops,[t.dataset.jj]:t.checked};
  savePrefs();
  return;
 }
 if(t.dataset.tick){
  if(!prefs.checked)prefs.checked={};
  prefs.checked[t.dataset.tick]=t.checked;
  savePrefs();
  if($('#bookCount'))$('#bookCount').textContent=bookStats(bookTab);
  if(unchecked&&!bookQuery){$('#entries').innerHTML=bookContent();return}
  const counter=t.closest('.notebook').querySelector('small');
  const line=sections.find(s=>s.title===counter.dataset.stat);
  if(line)counter.textContent=line.rows.filter(i=>done(i.num)).length+' / '+line.rows.length;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id!=='bookSearch')return;
 bookQuery=e.target.value.trim();
 $('#bookBar').hidden=!!bookQuery;
 $('#bookIntro').textContent=bookQuery?'搜尋全部攻略、購物同執行李清單。朋友原帖資料有待核實。':bookTab==='pack'?'按五日活動、晨跑及打波需要建議。':'朋友分享及旅客評價整理至 12 月 17 日，原帖說法有待核實。';
 document.querySelectorAll('.book-tabs button').forEach(b=>b.classList.toggle('active',!bookQuery&&b.dataset.v===bookTab));
 $('#entries').innerHTML=bookContent();
});
'use strict';
// The copyable message and the offline card use the same route snapshot.
function famTrip(d){
 const plan=timetable(d),list=plan.rows.filter(r=>!r.skip);
 const known=tfKnownHotel();
 const hotel=known?'Shama Sukhumvit Bangkok':String(hotelSpot().name||'酒店').trim();
 const hotelName=/[-+]?\d{1,3}\.\d+\s*[,， ]\s*[-+]?\d{1,3}\.\d+/.test(hotel)?'酒店':hotel;
 const address=known?'12 Sukhumvit Soi 4, Khlong Toei, Bangkok 10110, Thailand':'';
 const stopData=list.map(r=>{
  const s=r.s||activity(r.item),home=s.id==='shama',name=home?hotelName:s.name;
  // Only link to a catalogue entry. Custom hotel coordinates never enter a message.
  const entry=index.get(s.id);
  const url=entry&&(!home||known)?mapURL(entry):'';
  const shareNotes={
   tui:'Tui Mookata · เจริญนคร 16',
   makkha:'DoubleTree by Hilton Ploenchit 7 樓 · 建議 21:00 按摩，七位未預約',
   iconsiam:d===1?'B1 狗狗零食 → G 層超市 → 4 樓手信 → 6 樓 After You。17:35 G 層 River Park 集合。':'',
   centralworld:d===2?'4 樓 I 區 MUJI · 7 樓 Beacon 區 Flour n Flutter':'',
   tofu:'Platinum POP 1 樓 · 111 ถนนราชดำริ',
   topkart:'TopKart Bangkok · 着包趾鞋，即場問七人同場及輪候時間',
   bigc:d===3?'後備 · 買齊可以略過':'Big C Ratchadamri · 2 樓買手信，4 樓食晚飯',
   emsphere:d===2?'G 層 Gourmet Market · 椰子糖、鹹蛋黃即食麵':''
  };
  const detail=shareNotes[s.id]?shareNotes[s.id]:s.id==='chatuchak'?'Chatuchak Weekend Market · '+marketRoute:s.en&&s.en!==name&&!home?s.en:'';
  const leg=r.leg?'約 '+r.leg.mins+' 分鐘 · '+r.leg.desc:'';
  const when=Number.isFinite(r.t)?fmt(r.t):'待定';
  const tag=[r.done?'已去':r.conflict?'原訂 '+fmt(r.fixed):r.nested?'場內活動':r.fixed!=null||r.item.time?'已設定':'預計',formatted(r.item.mins)].join(' · ');
  return {name,detail,url,leg,when,tag};
 });
 const tips=[];
 if(d===0&&hotelArrival()==null)tips.push('落機時間待定，以下時間只供參考。');
 if(d===4)tips.push(hotelLeave()==null?'去機場時間待定，出發前再確認。':'建議 '+fmt(hotelLeave())+' 離開酒店去機場');
 if(d!==0&&list[0]?.leg&&Number.isFinite(plan.firstLeave))tips.push('約 '+fmt(plan.firstLeave)+' 由酒店出發');
 if(!list.length)tips.push('暫時未有安排');
 if(plan.warning)tips.push(plan.warning);
 const back=plan.lastReturn&&list.length&&Number.isFinite(plan.finish)?'約 '+fmt(plan.finish)+(d===4?' 返酒店取好行李':' 返到酒店')+' · '+plan.lastReturn.desc+'（約 '+plan.lastReturn.mins+' 分鐘）':'';
 return {d,hotelName,address,tips,stops:stopData,back};
}
function famMessage(trip,maps,includeHotel=true){
 const msg=['曼谷 · '+dayText(trip.d)+' · 當地時間',...trip.tips];
 for(const s of trip.stops){
  if(s.leg)msg.push('↳ '+s.leg);
  msg.push(s.when+'  '+s.name+'（'+s.tag+'）');
  if(s.detail)msg.push(s.detail);
  if(maps&&s.url)msg.push(s.url);
 }
 if(trip.back)msg.push(trip.back);
 if(includeHotel)msg.push('','住宿 · '+trip.hotelName,trip.address);
 return msg.join('\n').trim();
}
function famImage(trip){
 const c=document.createElement('canvas'),g=c.getContext('2d');
 const font=(size,bold)=> (bold?'700 ':'400 ')+size+'px DM, "PingFang HK", "Noto Sans CJK TC", sans-serif';
 const dark='#153543',green='#006b63',muted='#4c6976',cream='#fff2d7';
 // Measure the entire card first so a long name never covers the next stop.
 function split(text,width,size,bold){
  g.font=font(size,bold);
  const lines=[];let line='';
  const tokens=String(text).match(/[a-zA-Z0-9.:/-]+|./gu)||[];
  for(let part of tokens){
   if(line&&g.measureText(line+part).width>width){lines.push(line.trimEnd());line=''}
   if(g.measureText(part).width>width){
    for(const ch of part){
     if(g.measureText(line+ch).width>width){lines.push(line);line=''}
     line+=ch;
    }
   }else if(line||part.trim())line+=part;
  }
  if(line)lines.push(line.trimEnd());
  return lines;
 }
 const draw=[];
 function para(text,x,y,width,size,color,bold=false){
  const lines=split(text,width,size,bold),step=Math.ceil(size*1.36);
  draw.push(()=>{
   g.font=font(size,bold);g.fillStyle=color;
   lines.forEach((line,i)=>g.fillText(line,x,y+i*step));
  });
  return y+step*lines.length;
 }
 function box(x,y,w,h,col,r=0){
  draw.push(()=>{
   g.fillStyle=col;
   if(!r||typeof g.roundRect!=='function'){g.fillRect(x,y,w,h);return}
   g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
  });
 }
 function dot(x,y){
  draw.push(()=>{g.fillStyle='#029687';g.beginPath();g.arc(x,y,9,0,Math.PI*2);g.fill()});
 }
 box(0,0,720,182,dark);
 draw.push(()=>{
  g.fillStyle='#ffb160';g.beginPath();g.arc(628,90,56,Math.PI,Math.PI*2);g.fill();
  g.fillStyle='#66c8b7';for(let i=0;i<3;i++)g.fillRect(573+i*12,100+i*13,110-i*24,5);
 });
 para('TripNote   /   BANGKOK     DAY 0'+(trip.d+1),36,25,530,23,'#a4e5d6',true);
 para('12 月 '+(16+trip.d)+' 日    星期'+weekdays[trip.d],36,62,522,45,'white',true);
 para('2026  ·  曼谷當地時間   Bangkok time',36,128,630,23,'#e3f4f3');
 let y=211;
 for(const tip of trip.tips){
  const height=split(tip,610,26,true).length*36+28;
  box(32,y,656,height,cream,16);
  y=para(tip,53,y+14,610,26,'#754114',true)+30;
 }
 for(const s of trip.stops){
  if(s.leg)y=para(s.leg,38,y+3,645,23,muted)+13;
  const top=y;
  y=para(s.name,191,top+14,484,32,dark,true);
  if(s.detail)y=para(s.detail,191,y+4,480,24,muted)+3;
  y=para(s.tag,191,y+6,480,23,green,true)+21;
  const ty=para(s.when,37,top+15,109,29,green,true);
  y=Math.max(y,ty+14);
  box(161,top+30,3,y-top-30,'#badfd9');dot(162,top+31);
  box(38,y,644,2,'#dce6e8');y+=20;
 }
 if(trip.back)y=para(trip.back,38,y+2,644,25,dark,true)+21;
 const hotelLines=split(trip.hotelName,610,30,true).length*41,addrLines=split(trip.address,610,23,false).length*32;
 box(31,y,658,94+hotelLines+addrLines,'#e4f5f1',17);
 y=para('住宿  /  HOTEL',54,y+20,610,21,green,true)+6;
 y=para(trip.hotelName,54,y,610,30,dark,true)+4;
 if(trip.address)y=para(trip.address,54,y,610,23,muted);
 const stamp=new Intl.DateTimeFormat('zh-HK',{timeZone:'Asia/Bangkok',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
 y=para('製圖時間 '+stamp+'  ·  交通時間為估算',38,y+57,644,21,muted)+30;
 const scale=Math.min(1.5,4070/y);
 c.width=Math.round(720*scale);c.height=Math.ceil(y*scale);
 g.scale(scale,scale);g.textBaseline='top';g.fillStyle='#ffffff';g.fillRect(0,0,722,y+1);
 for(const paint of draw)paint();
 const png=c.toDataURL('image/png');c.width=c.height=1;
 if(!png.startsWith('data:image/png'))throw Error('canvas');
 return png;
}
function openTripShare(){
 const link=new URL('./?v=18-four',location.href).href;
 const dates=weekdays.map((_,i)=>'<option value="'+i+'" '+(i===state.day?'selected':'')+'>'+dayText(i)+'</option>').join('');
 const companion=portable?'':'<div class="portable"><a href="Bangkok-17-20-Plan.pdf?v=18-four" download="Bangkok-17-20-Plan.pdf">17–20 日行程 PDF</a><a href="breakfast.html">酒店早餐外賣</a><a href="reviews.html?v=18-four">旅客評價</a><p class="helper">下載 PDF 可離線睇原定行程。修改後嘅行程可用圖片分享。</p></div>';
 show('<section class="modal-content fam-panel"><h2 id="dialogTitle">分享行程</h2>'+
 '<button id="famLink" class="btn wide">'+icon('copy')+'複製旅伴網址</button><p class="helper fam-info">有網址就可以睇原定行程同酒店，毋須登入。各自修改唔會同步。要分享你改過嘅安排，請用下面嘅文字或圖片。</p>'+
 '<label for="famDate">揀分享日期</label><select id="famDate">'+dates+'<option value="all">五日行程 · 文字版</option></select>'+
 '<label class="check"><input id="famMap" type="checkbox">文字附上景點地圖連結</label>'+
 '<textarea id="famCopy" rows="8" aria-label="行程文字預覽" readonly></textarea>'+
 '<p class="helper fam-info">包括住宿同自訂行程名稱，略過已跳過嘅站。個人備註、航班編號同定位唔會加入。</p>'+
 '<div class="toolbar"><button class="btn '+(navigator.share?'secondary':'')+'" id="famClipboard">'+icon('copy')+'複製文字</button>'+
 (navigator.share?'<button class="btn" id="famNative">'+icon('share')+'分享文字</button>':'')+'</div>'+
 '<button class="wide btn secondary" id="famPicture">'+icon('gallery')+'預覽及儲存行程圖</button><div id="famPreview" hidden></div>'+companion+'</section>','share','fam-modal');
 const date=$('#famDate'),maps=$('#famMap'),copy=$('#famCopy'),img=$('#famPicture'),preview=$('#famPreview');
 let snapshot;
 const update=()=>{
  const all=date.value==='all';
  img.hidden=all;preview.hidden=true;preview.replaceChildren();
  const days=all?[0,1,2,3,4]:[Number(date.value)];
  snapshot=days.map(famTrip);
  copy.value=snapshot.map((t,i)=>famMessage(t,maps.checked,i===days.length-1)).join('\n\n');
  copy.scrollTop=0;
 };
 update();date.onchange=maps.onchange=update;
 $('#famLink').onclick=async()=>{
  const url=link+(date.value==='all'?'':'#day-'+(16+Number(date.value)));
  try{await navigator.clipboard.writeText(url);notify('已複製旅伴網址')}
  catch{let field=$('#manualLink');if(!field){field=document.createElement('input');field.id='manualLink';field.readOnly=true;field.setAttribute('aria-label','旅伴網址');field.style.width='100%';$('#famLink').after(field)}field.value=url;field.select();notify('請長按複製網址')}
 };
 $('#famClipboard').onclick=async()=>{
  try{await navigator.clipboard.writeText(copy.value)}
  catch{
   copy.focus();copy.select();copy.setSelectionRange(0,copy.value.length);
   let success=false;try{success=document.execCommand('copy')}catch{}
   if(!success){notify('已選取文字，請長按複製。');return}
  }
  notify('已複製行程文字');
 };
 if($('#famNative'))$('#famNative').onclick=async()=>{
  try{await navigator.share({text:copy.value})}
  catch(e){if(e.name!=='AbortError')notify('分享未成功，可以先複製文字。')}
 };
 img.onclick=()=>{
  const t=snapshot[0];
  try{
   const png=famImage(t),name='Bangkok-2026-12-'+(16+t.d)+'.png';
   preview.innerHTML='<a class="btn wide" download="'+name+'">下載行程圖 PNG</a><p class="helper">可以長按下圖儲存到手機，離線睇返。圖片唔包括地圖連結。</p><img alt="曼谷 '+dayText(t.d)+' 行程圖">';
   preview.querySelector('a').href=png;preview.querySelector('img').src=png;
   preview.hidden=false;img.hidden=true;preview.scrollIntoView({block:'start'});
  }catch{notify('未能製作圖片，請先複製行程文字。')}
 };
}

'use strict';
// The travel clock uses Bangkok calendar days, regardless of the device's time zone.
function bangkokTime(now=Date.now()){
 const local=new Date(now+7*3600000);
 return {day:Math.floor((local-Date.UTC(2026,11,16))/86400000),mins:local.getUTCHours()*60+local.getUTCMinutes()};
}
const inTrip=i=>i>=0&&i<5;
const tripDate=()=>Math.max(0,Math.min(4,bangkokTime().day));
let editMode=false,proposal=null;
const slotTimes={tui:1080,makkha:1245};
const insideStop={petsafari:'iconsiam',tummy:'iconsiam',playerbox:'iconsiam',laem:'iconsiam',choong:'mbk',rongklan:'songwat',nextopia:'paragon',choco:'paragon',nara:'paragon',sea:'paragon',wednesday:'iconsiam',japan:'iconsiam',reserve:'iconsiam',illumination:'iconsiam',flour:'centralworld',muji:'centralworld'};
function timetable(d,items=state.days[d]){
 const landing=hotelArrival(),leave=hotelLeave(),start=[landing??840,570,570,570,570][d];
 let clock=start,prev=d===0?null:hotelSpot(),seen=0,firstLeave=null,lastReturn=null,travel=0,stay=0,inside=null;
 const warnings=[],warningsByTime=[];
 const legTo=s=>{
  if(!prev||(prev.id&&prev.id===s.id))return null;
  const [mins,desc,mode]=legInfo(prev,s,kmBetween(coord(prev.id),coord(s.id)));
  travel+=mins;return {from:prev,to:s,mins,desc,mode};
 };
 const rows=items.map((item,n)=>{
  const s=activity(item),fixed=item.time?minute(item.time):null,done=item.status==='done',skip=item.status==='skip';
  const row={n,item,s,fixed,done,skip,leg:null,gap:0,t:null};
  if(skip)return row;
  const nested=!!inside&&insideStop[s.id]===inside.id;
  const leg=nested?null:legTo(s),delay=Number(item.delay)||0;
  const base=nested?inside.cursor:clock+(leg?.mins||0);
  const dayIdea=tripDays[d].plan.some(a=>a[0]===s.id);
  let slot=dayIdea?slotTimes[s.id]??0:0;
  if(s.id==='illumination'){
   slot=[1110,1170,1230].find(t=>t>=base+delay)??0;
   if(!slot&&fixed===null)warnings.push('到達時可能錯過燈光匯演，請再查場次。');
  }
  if(s.id==='iconsiam'&&leg?.from.id==='ratchawong'){
   const ready=base-leg.mins+delay;
   const sail=[678,708,738,768,798,828,858,888,918,948,978,998,1038,1068,1098,1128].find(t=>t>=ready+3);
   if(sail){
    slot=Math.max(0,sail+17-delay);
    leg.desc='藍旗船往 Sathorn，預計 '+fmt(sail)+' 開，'+fmt(sail+8)+' 到碼頭。先核對現場告示';
   }else warnings.push('可能錯過藍旗船，請核對碼頭公告或轉搭金線。');
  }
  const flexible=Math.max(base,slot)+delay;
  const minArrival=(!seen&&(d!==0||landing==null))?0:base;
  const t=fixed==null?flexible:Math.max(minArrival,fixed);
  const conflict=fixed!=null&&t>fixed;
  if(conflict)warningsByTime.push(s.name+' 原訂 '+fmt(fixed)+'，預計最快 '+fmt(t)+' 到。');
  if(seen===0)firstLeave=t-(leg?.mins||0);
  const gap=seen&&!nested?Math.max(0,t-base):0;
  if(nested){
   inside.cursor=t+item.mins;
   stay+=Math.max(0,inside.cursor-clock);
   clock=Math.max(clock,inside.cursor);
  }else{
   clock=t+item.mins;
   stay+=item.mins;
   prev=s;
   inside=['iconsiam','paragon','centralworld','mbk','songwat'].includes(s.id)?{id:s.id,cursor:t}:null;
  }
  if(s.id==='makkha'&&d===1&&!done&&t>1245)warnings.push('預計遲過 20:45 先到 Makkha。若已約 21:00，請先聯絡分店。');
  if(s.id==='paragon'&&t>=1200&&!done)warnings.push('到暹羅時間較夜，考慮留喺酒店附近食晚飯。');
  seen++;
  return {...row,t,conflict,leg,nested,gap,depart:t-(leg?.mins||0),delay};
 });
 if(seen&&prev?.id!=='shama'){
  lastReturn=legTo(hotelSpot());clock+=lastReturn.mins;
  if(d===4)clock+=20;
 }
 if(d===4&&leave!=null&&seen&&clock>leave)warnings.unshift('行程比建議離店時間遲 '+formatted(clock-leave)+'。預計 '+fmt(clock)+' 先可以出發，請提早或刪減行程。');
 if(d===3&&leave!=null&&leave<0)warnings.unshift('回程要喺今晚 '+fmt(1440+leave)+' 離開酒店去機場，請預先取行李。');
 if(clock>=1440&&d!==4)warnings.push('預計跨日先返到酒店，記得核對交通。');
 const next=rows.find(r=>!r.skip&&!r.done);
 return {rows,stay,travel,finish:clock,firstLeave,lastReturn,warning:[...warnings,...warningsByTime].join(' '),next,seen};
}
function nextPin(d){
 const id=timetable(d).next?.s.id;
 return id&&coord(id)?id:centreId();
}
function openAround(){
 if(gps&&center==='gps'){go('near');return}
 goNear(nextPin(state.day));
}
function goToday(){
 editMode=false;state.day=tripDate();persist();go('day');
}
const goBtn=(act,body,n='',cls='go-link',label='')=>`<button type="button" data-go="${act}" data-n="${esc(n)}" class="${cls}" ${label?'aria-label="'+esc(label)+'"':''}>${body}</button>`;
const goLink=(href,body,cls='go-link')=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="${cls}">${body}</a>`;
function wxStrip(){
 const current=bangkokTime().day;
 return `<div class="travel-dates" aria-label="行程日期">${forecast.map(([lo,hi,label,rain],i)=>`<button data-act="day" data-val="${i}" aria-pressed="${i===state.day}" aria-label="${dayText(i)} ${label} ${lo} 至 ${hi} 度">
 <span><b>${16+i}/12</b><small>${current===i?'今日':'週'+weekdays[i]}</small></span>
 <span class="mini-weather">${symbol(rain,/雲|陰/.test(label))}<span><strong>${hi}°</strong><small>${label}</small></span></span>
 </button>`).join('')}</div>`;
}
function wxBrief(d){
 const [lo,hi,label,rain,p]=forecast[d],outdoor=state.days[d].some(i=>['topkart','lumphini','chatuchak','benjakitti'].includes(i.id)&&!i.status);
 const tip=rain?(outdoor?'戶外行程帶遮，出發前再睇天氣。':'帶摺遮，預多啲轉車時間。'):hi>=33?'日間熱，帶水同薄外套。':'出門前睇穿搭建議。';
 return `<button class="weather-brief" data-city="weather">${symbol(rain,/雲|陰/.test(label))}<span><b>${label} · ${lo}–${hi}°C${p!=null?' · 降雨 '+p+'%':''}</b><span>${tip}</span><small>${wxSource()}</small></span><strong>天氣及穿搭</strong></button>`;
}
const airportName=id=>id==='BKK'?'Suvarnabhumi Airport, Bangkok':id==='DMK'?'Don Mueang International Airport, Bangkok':'';
const flightPending=d=>d===0&&hotelArrival()==null||d===4&&hotelLeave()==null;
function flightBar(d){
 if(d!==0&&d!==4||d===0&&state.days[d].length&&state.days[d].every(i=>i.status==='done'||i.status==='skip'))return '';
 const value=d===0?hotelArrival():hotelLeave(),port=(d===0?prefs.inPort:prefs.outPort)||'機場待定';
 const line=value==null?(d===0?'未填落機時間 · 到埗時間暫定':'未填起飛時間 · 離店時間待定'):(port+' · '+(d===0?'預計 '+fmt(value)+' 到酒店':'建議 '+fmt(value)+' 離開酒店'));
 return goBtn('flight',icon('plane')+'<span>'+esc(line)+'</span><b>'+(value==null?'填航班':'睇交通')+'</b>',d,'airline');
}
function flightDetails(d){
 show(`<section class="modal-content"><h2 id="dialogTitle">${d===0?'機場去酒店':'酒店去機場'}</h2>${flightBlock(d)}${textBtn('settings','更改航班或預留時間','','btn wide')}</section>`,'airport');
 const box=modal.querySelector('.tf-flight details');if(box)box.open=true;
}
function travelNote(d,r){
 const i=r.item;
 if(i.id==='shama'&&i.note===tripDays[4].plan[2][2])return '返酒店取行李，再去機場。';
 if(customHotel()&&i.id==='paragon'&&i.note===tripDays[0].plan[1][2])return '傍晚逛街、買手信同食晚餐。';
 return i.note||r.s.loc||r.s.area||'';
}
const activeCountdown=(d,r)=>{
 const now=bangkokTime();
 if(d===0&&hotelArrival()==null)return r?.fixed==null?'示例時間':'落機待定';
 if(d!==now.day)return d>now.day?'預覽行程':'行程回顧';
 if(!r)return '今日行程';
 const diff=r.depart-now.mins;
 if(diff>120)return '今日行程';
 if(diff>0)return formatted(diff)+'後出發';
 if(diff===0)return '預計而家出發';
 if(now.mins<r.t)return '預計途中';
 if(now.mins<r.t+r.item.mins)return '預定停留時段';
 return '待確認進度';
};
function updateTravelClock(){
 const now=bangkokTime();
 document.querySelectorAll('.bkkTime').forEach(e=>e.textContent=fmt(now.mins));
 const tag=$('#goWhen');
 if(tag&&view==='day')tag.textContent=activeCountdown(state.day,timetable(state.day).next);
}
function stopPicture(s,cls){
 if(!s.id||s.event||s.id==='shama'&&customHotel())return `<span class="${cls} alt-art">${icon(cats[s.cat]||'pin')}</span>`;
 return `<img class="${cls}" src="${photo(s)}" alt="">`;
}
function upNext(d,plan){
 const r=plan.next;
 if(!r){
  const airport=d===4&&airportName(prefs.outPort);
  return `<div class="now-card settled"><h2>${plan.rows.length?'呢日嘅安排已經處理好':'自由安排'}</h2><p>${plan.rows.length?'可以隨時喺行程表復原，或者再加一站。':'揀心水地點，或者由原定行程開始。'}</p>
  <div class="go-cluster">${airport?goLink(directions(null,{map:airport}),'導航去 '+prefs.outPort,'btn'):goBtn('hotel',icon('bed')+' 返酒店','','btn')}${action('browse',d,icon('plus')+' 加景點','btn secondary')}${!plan.rows.length?action('guide',d,'原定行程','go-link'):''}</div></div>`;
 }
 const {s,n,t,leg,depart,nested}=r;
 const timing=leg?fmt(depart)+' 出發 · 約 '+fmt(t)+' 到':(r.fixed!=null&&!r.conflict?'':'約 ')+fmt(t)+(nested?' 場內活動':d===0&&s.id==='shama'?' 抵達酒店':' 開始');
 const guide=leg?leg.desc+' · 約 '+leg.mins+' 分鐘':nested?'同場活動，已計入逗留時間':d===0&&s.id==='shama'?'先寄存行李或辦理入住':travelNote(d,r);

 return `<section class="now-card">
 <div class="now-body"><div class="now-copy"><div class="now-label"><b>下一站</b><span id="goWhen">${activeCountdown(d,r)}</span></div>
 <h2>${esc(s.name)}</h2><strong class="plan-time">${esc(timing)}</strong></div>
 ${stopPicture(s,'focus-photo')}</div>
 <div class="howto">${icon(leg?'route':'pin')}<span>${esc(guide||s.name)}</span></div>
 <div class="go-cluster">${goLink(directions(null,s,leg?.mode),icon('dir')+' 由我位置導航','btn drive')}${goBtn('done',icon('check')+' 完成',n,'btn secondary')}${goBtn('options',icon('dots'),n,'opts','更多選項，包括延遲或略過')}</div>
 </section>`;
}
function marketChecklist(){
 return `<section class="jj-stops" aria-label="恰圖恰購物清單"><strong>恰圖恰 · 建議行法</strong>
 ${marketStops.map(([key,what,where],i)=>`<label><input type="checkbox" data-jj="${key}" ${prefs.jjStops?.[key]?'checked':''}><span><b>${i+1}. ${what}</b><span>${where}</span></span></label>`).join('')}
 <small>${marketSource}</small></section>`;
}
function rowDetails(d,r,current=false){
 const {n,s,skip,done:visited,t,leg,conflict,fixed}=r,closed=visited||skip,desc=travelNote(d,r);
 const noticeText=scheduleHint(s,d);
 const stateText=skip?'已略過':visited?'已完成':current?'下一站':'';
 const when=skip?'略過':d===0&&visited&&!r.item.time?'已去':fmt(t);
 return `<li class="go-row ${current?'active':''} ${closed?'closed':''}" data-day="${d}" data-pos="${n}">
 ${!closed&&leg?`<div class="go-leg">${icon('route')}<span>${esc(leg.desc)} · 約 ${leg.mins} 分鐘</span>${goLink(directions(leg.from,leg.to,leg.mode),'路線')}</div>`:''}
 <div class="go-line">
 <time>${when}<small>${stateText||(r.nested?'同場':r.delay?'已延遲':fixed!=null?'自訂':'預計')}</small></time>
 ${stopPicture(s,'go-thumb')}
 ${goBtn('details',`<strong>${esc(s.name)}</strong><span>${compact(r.item.mins)}${!closed&&s.area?' · '+esc(s.area):''}</span>`,n,'spot-name')}
 ${closed?goBtn('restore','復原',n):goBtn('options',icon('dots'),n,'opts','管理'+s.name)}</div>
 ${conflict&&!closed?`<p class="conflict-label">原訂 ${fmt(fixed)}，預計最快 ${fmt(t)} 到。</p>`:''}
 ${s.id==='chatuchak'&&!closed?marketChecklist():''}
 ${!closed&&(desc||noticeText)?`<p class="line-note">${esc([desc,noticeText].filter(Boolean).join(' '))}</p>`:''}
 </li>`;
}

const gapIdeas={paragon:['brainwake'],maevaree:['hands','commons','dsports'],tofu:['goang','platinum','rink'],aurasol:['thaihub','bigc','flour','muji'],iconsiam:['emsphere','onebkk','benjasiri']};
function gapChoice(d,row){
 if(row.gap<40||row.done||row.skip)return '';
 const arr=(gapIdeas[row.s.id]||[]).filter(id=>!exists(id,d));
 if(!arr.length)return '';
 return goBtn('gap',icon('clock')+'<span>空檔 '+formatted(row.gap)+'</span><b>睇順路加站</b>',row.n,'gap-btn');
}
function compactTimeline(d,plan){
 const last=plan.lastReturn,first=plan.rows.find(r=>!r.skip);
 if(!plan.rows.length)return `<p class="fine">未有行程，可手動加入活動。</p>`;
 const startLine=d!==0&&first?.leg?`<div class="line-hotel">${icon('bed')}${fmt(plan.firstLeave)} 由酒店出發</div>`:'';
 const finishLine=last&&!(d===0&&!plan.next)?`<div class="go-leg">${icon('route')}<span>${esc(last.desc)} · 約 ${last.mins} 分鐘</span>${goLink(directions(last.from,last.to,last.mode),'路線')}</div><div class="line-hotel end">${icon('bed')}約 ${fmt(plan.finish)} ${d===4?'返酒店取好行李（另預 20 分鐘）':'返到酒店'}</div>`:'';
 return `${startLine}<ol class="go-list">${plan.rows.map(r=>(!r.skip&&!r.done&&gapChoice(d,r)?'<li>'+gapChoice(d,r)+'</li>':'')+rowDetails(d,r,r===plan.next)).join('')}</ol>${finishLine}`;
}
function displayName(d){
 const a=state.days[d].filter(i=>i.status!=='skip');
 return !a.length?'自由安排':tripDays[d].plan.some(([id])=>id!=='shama'&&a.some(i=>i.id===id))?tripDays[d].title:'自訂行程';
}

const planPanels=[
 ['到埗日回顧','兩餐美食廣場同蟹肉炒飯已經試過。水門夜市行過，之後集中去未試過嘅餐廳。'],
 ['ICONSIAM 手信樓層、晚餐同按摩','MBK 嘅 Google 留言讚交通方便、貨品多，亦有人話推銷進取。三聘市場嘅批發價視乎數量，有店要買十件以上。先問單價，唔使為折扣買多。'],
 ['四站路線、集合時間同落雨後備','先行 centralwOrld 同食午飯。試完護膚品，14:10 離開 Platinum POP，預 20 分鐘行到 TopKart。大包手信留返玩車後先買，唔使拎住周圍行。'],
 ['恰圖恰檔位、古著同午飯','約定 12:10 喺 MRT Kamphaeng Phet 2 號出口地面集合，再過紅樓。先行古著舖，上 6 樓食午飯。下晝自由活動。'],
 ['返程取行李與最後補貨','EmSphere 嘅 IG 留言有提到個別貨品價高。只補缺貨，唔預設有旅客折扣。要先核對回程機場、起飛時間同七人連行李嘅車位。']
];
const mallPlan=[
 ['15:35','B1','B106 Pet Safari · 狗狗小食','petsafari'],
 ['15:55','G 層','Dear Tummy · 密封小包泰國零食','tummy'],
 ['16:25','4 樓','ICONCRAFT · 搵 Siamaya 朱古力','iconsiam'],
 ['17:00','6 樓','After You · 果乾同鹹蛋麵包脆粒','iconsiam'],
 ['17:35','G 層','River Park 集合，17:45 離開','iconsiam'],
 ['18:00','晚餐','ตุ้ย 泰式燒烤火鍋 · เจริญนคร 16','tui'],
 ['20:45','7 樓','Makkha Ploenchit 報到 · 未預約','makkha']
];
const giftGroups={
 1:[['MBK · 先睇尺碼',[[810,'3 樓 D 區 · 大象褲','กางเกงช้าง'],[811,'G 層 Tops · 一口包味薯片','Lay’s เมี่ยงคำ']]],
 ['ICONSIAM · 由下行上去',[[812,'B1 · Pet Safari 白番薯狗零食','DOGSTER PLAY · FDWP40'],[818,'G 層 · 小指蕉脆片','กล้วยเล็บมือนางอบกรอบ'],[816,'4 樓 · ICONCRAFT 朱古力','Siamaya Thailand Collection'],[817,'4 樓 · S&P 金絲蛋黃脆','ฝอยทองกรอบ'],[813,'6 樓 · After You 甜辣鹽番石榴乾'],[814,'6 樓 · After You 辣鹽菠蘿乾'],[815,'6 樓 · After You 鹹蛋麵包脆粒']]]],
 2:[['centralwOrld · 4 樓 I 區',[[109,'MUJI · 揀泰式零食，睇產地同限期']]],
 ['TOFU · Platinum POP 1 樓',[[122,'Soffell 防蚊液','ยากันยุง'],[123,'鼻通','ยาดม']]],
 ['Big C Ratchadamri · 2 樓',bigCGifts]]
};
function dailyGifts(d,plan){
 const groups=giftGroups[d];if(!groups)return '';
 const all=groups.flatMap(g=>g[1]);
 const list=groups.map(([name,rows])=>`<h4>${name}</h4>${rows.map(([num,label,thai,url])=>`<div class="gift-row"><label><input type="checkbox" data-gift="${num}" ${done(num)?'checked':''}><span><b>${label}</b>${thai?'<small>'+thai+'</small>':''}</span></label>${url?external(url,'睇包裝'):''}</div>`).join('')}`).join('');
 const note=d===1?'買齊先上 6 樓，17:35 喺 G 層 River Park 集合。':'12:45 喺 centralwOrld 集合，玩完車先去 Big C 買大包裝。';
 const dinner=plan.rows.find(r=>r.s.id==='tui'&&!r.skip),spa=plan.rows.find(r=>r.s.id==='makkha'&&!r.skip);
 const evening=d!==1?'':`<div class="night-links">${dinner?external(dinnerMap,fmt(dinner.t)+' 必食 · ตุ้ย 燒烤'):''}${spa?external(massageMap,fmt(spa.t)+' Makkha 報到'):''}</div>${spa&&!spa.done?'<p>建議 21:00 按摩 · 七人未預約　<a href="tel:+66652694447">打去問位</a></p>':''}`;
 return `<section class="gift-list">${evening}<details><summary>${d===1?'大象褲、狗狗小食同特色零食':'MUJI、TOFU 同 Big C 手信'} <span data-count aria-live="polite">${all.filter(([n])=>done(n)).length} / ${all.length}</span></summary>
 <p>${note} 清單同購物頁共用，剔選只儲喺呢部機。貨品以分店現貨為準。</p>${list}</details></section>`;
}
function planInfo(d){
 const day=tripDays[d], [heading,review]=planPanels[d];
 const preview=timetable(d,baseDay(d));
 const custom=state.days[d].some(i=>i.status==='skip')||state.days[d].map(i=>i.id).join()!==day.plan.map(i=>i[0]).join();
 const sub=d===1?'<ul>'+mallPlan.map(([time,where,line,id])=>'<li><b>'+time+' · '+where+'</b> '+action('detail',id,line)+'</li>').join('')+'</ul>':'';
 const route=preview.rows.map(r=>external(mapURL(r.s),(d?fmt(r.t)+' ':'')+esc(r.s.name))).join(' · ');
 const option=(d>0&&routeOptions(d).length)?goBtn('swapRoute','預覽替代路線',d,'go-link'):'';
 return '<section class="takeout"><div class="links17"><a href="breakfast.html">早餐外賣</a>'+textBtn('tab','手信清單','shops')+'<a href="reviews.html?v=18-four">旅客評價</a><a href="Bangkok-17-20-Plan.pdf?v=18-four" target="_blank" rel="noopener">行程 PDF</a></div>'+
 '<details><summary>'+heading+'</summary><div class="fold17"><strong>'+(custom?'你嘅安排已保留，以下係新版建議':'原定路線 · 撳地名開地圖')+'</strong><p>'+route+'</p>'+sub+'<p>'+review+'</p>'+
 day.notes.map(([h,t])=>'<p><strong>'+esc(h)+'</strong>　'+esc(t)+'</p>').join('')+'<div class="refs17">'+day.links.map(([l,u])=>external(u,l)).join('')+'</div></div></details>'+
 (option||d===2||d===4?'<div class="swap17">'+(d===2?'TopKart 普通場即場排隊':d===4?'確定航班先安排出街':'')+option+'</div>':'')+'</section>';
}
// Preview alternatives before applying. Do not change a traveller's notes or completed stops.
function routeOptions(d){
 const current=state.days[d],same=JSON.stringify(current)===JSON.stringify(baseDay(d));
 const options=[];
 const omit=(id,title,why)=>{if(current.some(i=>i.id===id&&!i.status&&!i.time))options.push({id,title,why,items:structuredClone(current.filter(i=>i.id!==id))})};
 if(!same&&[1,2,3].includes(d)&&baseDay(d).map(i=>i.id).join()!==current.map(i=>i.id).join()){
  const prior=d===2?[...excursion,...previousFriday]:d===3?previousSaturday:[];
  const original=obj=>!obj.status&&!obj.time&&!obj.delay&&prior.some(i=>i.id===obj.id&&i.note===obj.note&&i.mins===obj.mins);
  const proposed=baseDay(d).map(row=>current.find(i=>i.id===row.id&&!original(i))||row);
  for(const obj of current)if(!proposed.includes(obj)&&!original(obj))proposed.push(obj);
  options.push({id:'shopping',items:proposed,title:d===2?'預覽四站路線':d===3?'預覽市集同紅樓路線':'預覽手信路線',why:'保留自訂備註同已完成嘅站。套用前請核對次序同時間。'});
 }
 if(d===1)omit('sampeng','MBK 直去嵩越路','11:45 後先離開 MBK，就留多啲時間喺嵩越路食午餐。');
 if(d===2){
  if(current.some(i=>i.id==='tofu')&&current.some(i=>i.id==='bigc'))omit('topkart','由 TOFU 直去 Big C','落雨停場或排隊太耐，就先買手信。');
  if(same){
   const items=[['herehai',85,'食蝦同蟹奄列，留意輪候時間。'],['hands',25,'開門先去，順路買斑蘭咖央包。'],['maevaree',35,'分一份芒果糯米飯。'],['benjakitti',150,'食晏、休息，天氣好先行湖邊。']].map(([id,mins,note])=>({id,mins,note,time:''}));
   const tail=[structuredClone(previousFriday[1]),{...previousFriday[2],mins:150,note:'MUJI 同晚飯，21:20 離開。'}];
   const scenic=[...structuredClone(excursion.slice(0,3)),{...previousFriday[1]}, {...previousFriday[2],mins:150,note:'MUJI、下午茶同晚飯，21:20 離開。'}];
   options.push({id:'damnoensky',title:'包車後備 · 水上市場與飛機咖啡廳',why:'有包車先揀。去水上市場、飛機咖啡廳同倫披尼公園。16:50 Central Park，18:50 centralwOrld。',items:scenic});
   options.push({id:'herehai',title:'唔包車 · 市區美食與公園',why:'Ekkamai 食海鮮，Thong Lo 買芒果糯米飯，下午行 Benjakitti，之後去 Central Park 同 centralwOrld。',items:[...items,...tail]});
  }
  omit('damnoen','直接去飛機咖啡廳','水上市場早上較熱鬧，遲出門可以跳過。');
  omit('aurasol','晚飯後直接返酒店','未預約按摩就早啲休息。');
 }
 if(d===3&&same)options.push({id:'catchup',items:structuredClone(previousSaturday),title:'星期五未玩車或未買齊先揀',why:'紅樓後補去 TopKart、TOFU 同 Big C。週末冇平日學生優惠，唔需要嘅站可以略過。'});
 if(d===3)omit('bigc','手信已齊 · 買完藥妝返酒店','唔使再去一次 Big C，返酒店附近食飯。');
 if(d===3)omit('topkart','紅樓直去 TOFU','落雨或者等位太耐，可略過賽車。');
 if(d===4){
  if(same)options.push({id:'thongsmith',title:'改去 Central Embassy 食船麵',why:'確認唔趕時間先去，兩個市區站合併成一餐。',items:[{id:'thongsmith',mins:60,note:'5 樓 ThongSmith，按實際開門時間調整。',time:''},structuredClone(current.at(-1))]});
  omit('emsphere','食完榮泰即返酒店','手信已買齊，預早取行李。');
 }
 return options;
}

function dayScreen(){
 const d=state.day,plan=timetable(d),now=bangkokTime().day;
 const extraGo=inTrip(now)&&d!==now?goBtn('today','返今日','','go-link'):'';
 const stats=(d===0?'原定估算 · ':'')+plan.seen+' 站 · 逗留 '+formatted(plan.stay)+' · 交通約 '+formatted(plan.travel);
 const issues=plan.warning?`<p role="alert" class="warn">${esc(plan.warning)}</p>`:'';
 return `<div id="climate">${wxStrip()}</div>
 <div class="trip-title"><div><h2>${esc(displayName(d))}</h2><span class="today-tag">${now===d?'今日 · ':''}第 ${d+1} 日</span></div>
 <div class="trip-settings">${extraGo}${navBtn('all',icon('calendar')+' 五日總覽')}${textBtn('settings',icon('plane')+' 航班與酒店')}</div></div>
 <div class="day-layout"><section class="walk">
 ${upNext(d,plan)}${dailyGifts(d,plan)}${planInfo(d)}
 ${flightBar(d)}${issues}
 <div id="wxBrief">${wxBrief(d)}</div>
 <div class="go-shortcuts">${goBtn('badWeather',icon('rain')+' 落雨備案',d)}${textBtn('ask',icon('locate')+' 搵附近')}${textBtn('mapJump',icon('map')+' 行程地圖','','go-link mobile-map')}${textBtn('pack',icon('bag')+' 執行李','','go-link pack-link')}</div>
 <section class="sheet walking-sheet" id="orderPanel">
 <div class="line-top"><h3>${editMode?'編輯行程':'全日安排'}</h3><div>${action('browse',d,icon('plus')+' 加景點','go-link')}${goBtn('editMode',icon(editMode?'check':'edit')+(editMode?' 完成編輯':' 編輯'),'','soft')}</div></div>
 <div class="fine">${stats}</div>
 ${editMode?list(d):compactTimeline(d,plan)}
 <div class="day-options">${action('guide',d,icon('book')+' 路線貼士','go-link')}${goBtn('fInfo',icon('plane')+' 機場交通',d)}${textBtn('pack',icon('bag')+' 執行李','','go-link narrow-pack')}</div>
 ${custom(d)}
 <p class="fine short-info">曼谷當地時間。交通及到達時間屬估算，未計排隊或即時路況。</p>
 </section>
 </section>
 <section class="sheet mapper" id="dailyMap">${mapSide(d)}</section></div>`;
}
function menuFor(n){
 const d=state.day,p=timetable(d),r=p.rows[n];
 if(!r)return;
 const {s,done,skip,fixed}=r;
 show(`<section class="modal-content walk-modal"><div class="eyebrow">${dayText(d)}${r.t!=null?'　'+fmt(r.t):''}</div><h2 id="dialogTitle">${esc(s.name)}</h2>
 <p>${esc(travelNote(d,r))}</p>
 <div class="walk-actions">
 ${goLink(directions(null,s,r.leg?.mode),icon('dir')+' 由我位置導航','btn')}
 ${done||skip?goBtn('restore','復原呢一站',n,'btn secondary'):goBtn('done',icon('check')+' 已完成',n,'btn secondary')}
 ${!skip&&!done?(fixed==null?goBtn('delay',icon('clock')+' 遲 30 分鐘',n,'sheet-act'):goBtn('edit',icon('clock')+' 改自訂時間',n,'sheet-act'))+goBtn('skip','略過呢一站',n,'sheet-act'):''}
 ${r.delay&&!done&&!skip?goBtn('onTime','取消延遲 '+formatted(r.delay),n,'sheet-act'):''}
 ${coord(s.id)?textBtn('near',icon('pin')+' 搵附近',s.id,'sheet-act'):''}
 ${s.id?goBtn('details',icon('info')+' 地點詳情',n,'sheet-act'):''}
 ${goBtn('edit',icon('edit')+' 改行程',n,'sheet-act')}
 </div></section>`,'stopMenu');
}
function changeItems(label,change){
 const old=structuredClone(state.days),d=state.day;
 change(state.days[d]);
 focusDay=-1;closeDialog();persist();render();notify(label,()=>{focusDay=-1;restore(old)});
}
function makeStop(id){
 const s=index.get(id);
 return {id,mins:s.mins,note:'',time:''};
}
function gapOptions(d,n){
 const row=timetable(d).rows[n];
 return (gapIdeas[row.s.id]||[]).filter(k=>!exists(k,d)).map(id=>{
  const a=structuredClone(state.days[d]);
  a.splice(n,0,makeStop(id));
  return {items:a,title:pin(id).name,id,why:dayPick(id,d)?.[1]||pin(id).area,
   note:'加入後預計 '+fmt(timetable(d,a).rows[n+1].t)+' 到 '+row.s.name};
 });
}
function rainyOptions(d){
 const original=state.days[d],options=[];
 const find=id=>original.findIndex(i=>i.id===id&&!i.status&&!i.time);
 const swap=(a,b,title,why)=>{
  const pos=find(a),to=find(b);
  if(pos<0||to<0||pos+1!==to)return;
  const items=structuredClone(original);
  [items[pos],items[to]]=[items[to],items[pos]];
  options.push({items,title,why,id:b});
 };
 const insert=(after,id,why)=>{
  const pos=find(after);
  if(pos<0||exists(id,d))return;
  const items=structuredClone(original);items.splice(pos+1,0,makeStop(id));
  options.push({items,title:'加 '+pin(id).name,why,id});
 };
 const replace=(before,id,why)=>{
  const pos=find(before);if(pos<0||exists(id,d))return;
  const items=structuredClone(original);items.splice(pos,1,makeStop(id));
  options.push({items,title:pin(before).name+' 改去 '+pin(id).name,why,id});
 };
 if(d===1||d===2||d===4)options.push(...routeOptions(d).filter(o=>!['aurasol','herehai','damnoensky','shopping'].includes(o.id)));
 insert('paragon','nextopia','留喺商場 5 樓，活動時間計入逛街時段。');
 insert('herehai','dsports','去對面 DONKI Mall 室內打波，過馬路要帶遮。');
 insert('herehai','commons','去通羅坐低嘆杯咖啡。');
 swap('topkart','tofu','先買藥妝，再睇賽道情況','出發前向 TopKart 確認賽道有冇開。');
 replace('topkart','platinum','留喺水門室內逛街，取消呢日賽車。');
 swap('lumphini','rung','先食榮泰，再決定行唔行公園','食完仲落雨，可喺行程表略過公園。');
 insert('iconsiam','wednesday','留喺 ICONSIAM M 層，包含喺原本嘅商場時間內。');
 if(d===4&&!customHotel())replace('thongsmith','brainwake','留喺酒店食嘢，減少出門同返酒店嘅時間。');
 insert('thongsmith','openhouse','食完船麵去同場 6 樓坐低，記得睇離店時間。');
 return options;
}
function compareChoices(arr,title,lead){
 const d=state.day,base=timetable(d);
 proposal={arr,d,snap:JSON.stringify(state.days[d])};
 const cards=arr.map(({items,title,why,note,id},k)=>{
  const p=timetable(d,items),delta=p.travel-base.travel,shift=p.finish-base.finish;
  const conflict=p.rows.some(r=>r.conflict&&!r.done);
  const timeline=p.rows.filter(r=>!r.skip).map(r=>`<span class="${r.s.id===id?'new-choice':''}"><b>${fmt(r.t)}</b> ${esc(r.s.name)}</span>`).join('');
  return `<article class="variant"><h3>${esc(title)}</h3><p>${esc(why)}</p><div class="try-route">${timeline}</div><b>交通${delta===0?'不變':(delta>0?'多 ':'少 ')+formatted(Math.abs(delta))} · ${shift===0?'完結時間不變':(shift>0?'遲 ':'早 ')+formatted(Math.abs(shift))+' 完結'}</b>
  ${note?'<p>'+esc(note)+'</p>':''}${p.warning?'<p class="warn">'+esc(p.warning)+'</p>':''}
  ${conflict||d===4&&hotelLeave()!=null&&p.finish>hotelLeave()?'<p>會撞時間，請先調整安排。</p>':goBtn('apply',arr.length>1?'用呢個安排':'確認更改',k,'btn wide')}</article>`;
 }).join('');
 show(`<section class="modal-content walk-modal"><div class="eyebrow">${dayText(d)} · 更改預覽</div><h2 id="dialogTitle">${title}</h2><p>${esc(lead)}</p>${cards||'<p class="warn">暫時冇適合直接調動嘅行程。保留已完成、已略過同有自訂時間嘅站。</p>'}${action('browse',d,'繼續揀其他景點','btn secondary wide')}${action('close','','保留原有安排','go-link wide')}</section>`,'proposal');
}
const shamaEn='12 Sukhumvit Soi 4, Khlong Toei, Bangkok 10110, Thailand';
const shamaTh='ชามา สุขุมวิท กรุงเทพฯ\n12 ซอยสุขุมวิท 4 ถนนสุขุมวิท คลองเตย กรุงเทพฯ 10110';
function hotelCard(){
 const h=hotelSpot(),known=tfKnownHotel();
 show(`<section class="modal-content walk-modal"><div class="eyebrow">${icon('bed')} 返酒店 · 畀司機睇</div>
 <h2 id="dialogTitle">${esc(h.name)}</h2>
 ${known?`<div class="driver" lang="th">${esc(shamaTh)}</div><p class="en-address" lang="en">${shamaEn}</p><p>曼谷莎瑪素坤逸服務式公寓 · ${external('https://th.shama.com/sukhumvit/dine','酒店官網')}</p>`:'<p>'+esc(h.loc)+'</p>'}
 ${goLink(directions(null,h),icon('dir')+' 由現時位置返酒店','btn wide')}
 ${goBtn('copyHotel',icon('copy')+' 複製酒店地址','','btn secondary wide')}
 <div class="day-options">${textBtn('near','酒店附近','shama')}${textBtn('settings','航班與酒店')}</div></section>`,'hotel');
}
function openAirports(){
 show(`<section class="modal-content"><h2 id="dialogTitle">機場交通</h2>${flightBlock(0)}${flightBlock(4)}${textBtn('settings','航班與酒店','','btn wide')}</section>`,'airport');
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-go]');if(!b)return;
 const n=Number(b.dataset.n),d=state.day,i=state.days[d][n];
 switch(b.dataset.go){
  case 'hotel':hotelCard();break;
  case 'copyHotel':{
   const text=customHotel()?hotelSpot().name:hotelSpot().name+'\n'+shamaEn+'\n'+shamaTh;
   try{await navigator.clipboard.writeText(text);notify('已複製酒店地址')}
   catch{const box=document.createElement('textarea');box.value=text;modal.querySelector('section').append(box);box.select();notify('已選取地址，可以直接複製。')}
   break;
  }
  case 'today':goToday();break;
  case 'flight':if(flightPending(d))travelSettings();else flightDetails(d);break;
  case 'fInfo':if(d===0||d===4)flightDetails(d);else openAirports();break;
  case 'editMode':editMode=!editMode;render();$('#orderPanel').scrollIntoView({block:'start'});break;
  case 'edit':editor(d,n);break;
  case 'options':menuFor(n);break;
  case 'details':if(i?.id)choose(activity(i),d);else editor(d,n);break;
  case 'done':case 'skip':case 'restore':{
   const status={done:'done',skip:'skip',restore:''}[b.dataset.go];
   changeItems((status==='done'?'已完成 ':status?'已略過 ':'已復原 ')+activity(i).name,rows=>rows[n].status=status);
   break;
  }
  case 'delay':case 'onTime':{
   if(i.time){editor(d,n);break}
   const items=structuredClone(state.days[d]);items[n].delay=b.dataset.go==='delay'?(i.delay||0)+30:0;
   compareChoices([{items,title:activity(i).name,why:'已設定嘅預約及航班時間會保持不變。',id:i.id}],b.dataset.go==='delay'?'遲 30 分鐘':'取消延遲','睇清楚預計時間，再決定點改。');break;
  }
  case 'swapRoute':compareChoices(routeOptions(d),'替代路線','先睇新時間表。撳確認先會改行程。');break;
  case 'badWeather':compareChoices(rainyOptions(d),'落雨備案','只會更改你揀嘅方案。時間屬估算，出發前請確認開放安排。');break;
  case 'gap':compareChoices(gapOptions(d,n),'空檔去邊好？','已預留前後兩段交通。等位時間未計，亦可以留返空檔休息。');break;
  case 'apply':{
   if(!proposal||proposal.d!==d||proposal.snap!==JSON.stringify(state.days[d])){closeDialog();notify('行程有改動，請重新揀一次。');break}
   const selected=proposal.arr[n];
   changeItems('已更新 '+shortDate(d)+' 行程',()=>{state.days[d]=selected.items});
   proposal=null;break;
  }
 }
});
function openDateLink(){
 const match=location.hash.match(/^#day-(16|17|18|19|20)$/);
 if(match)state.day=Number(match[1])-16;
 return !!match;
}
function bootTrip(){
 const today=bangkokTime().day;
 if(inTrip(today)&&state.openDay!==today){
  state.day=today;state.openDay=today;persist();
 }
 openDateLink();render();updateTravelClock();
 window.addEventListener('hashchange',()=>{if(openDateLink())go('day')});
 setInterval(updateTravelClock,30000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTravelClock()});
 if(!portable&&Date.now()<Date.parse('2026-12-21T00:00:00+07:00'))refreshForecast();
}
bootTrip();

})();
