export const SCENES = [
  {
    "id": "s1_azhe_rollcall",
    "slot": 1,
    "day": "週一 08:05",
    "tag": "早八救火",
    "category": "daily",
    "title": "早八睡過頭：幫我喊個「有」啦",
    "desc": "早八必修剛打鐘，{npc}在 LINE 連發十個貼圖：「救命我昨晚打排位忘記設鬧鐘！點名幫我壓低聲音喊一聲有，順便幫我簽到啦，這科我已經缺兩次會直接涼去！」老師已經拿起點名表。",
    "choices": [
      {
        "text": "回他「包在我身上」，趁老師低頭時幫忙壓低聲音喊有再偷簽",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}秒回三個磕頭貼圖，你整節課心跳破百超怕被抓。",
        "long": "他覺得早八有你罩著，下週鬧鐘大概只會設更晚。"
      },
      {
        "text": "回「代簽抓到兩人一起當掉！我幫你佔後門位子，現在套外套衝過來還來得及」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 4,
          "growth": 7,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}二十分鐘後頂著鳥窩頭衝進教室，勉強補點成功。",
        "long": "他發現你不會幫他作弊，但真的有幫他留後路。"
      },
      {
        "text": "回「我可以幫你跟老師說你肚子痛晚十分鐘到，但明天早八換你叫我起床」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 5,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「成交！我馬上衝出門」，成功壓線進場。",
        "long": "講好條件又沒踩紅線，兩人默契升級。"
      },
      {
        "text": "丟給他請假系統連結：「直接線上請病假比較穩，老師今天點超嚴」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": -1,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}嘆口氣只好自己跑線上請假流程。",
        "long": "你零風險全身而退，他也沒辦法怪你。"
      },
      {
        "text": "裝死已讀不回，等下課再說「剛剛坐第一排手機開靜音沒看到」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": -1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你安穩上完早八，完全沒沾到任何麻煩。",
        "long": "{npc}被記曠課後臉超臭，回宿舍都不太講話。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s1_xiaoyu_ppt",
    "slot": 1,
    "day": "週一 10:20",
    "tag": "簡報急救",
    "category": "teaching",
    "title": "{npc}的純文字地獄簡報",
    "desc": "下課走廊上，{npc}抱著筆電快哭出來：「欸，我週三通識要上台，但我把字貼上去簡報超像長輩圖…你每次簡報都像設計系做的，可以幫我救一下嗎？」",
    "choices": [
      {
        "text": "「檔案丟雲端啦，我晚上沒事順手幫你重排，明天給你成品」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -7,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}感動到差點下跪，隔天拿著神級簡報超有面子。",
        "long": "但他完全沒動到滑鼠，下次有簡報第一時間還是找你。"
      },
      {
        "text": "「幫你排你下次還是不會，我中午花 20 分鐘教你三頁版型公式，剩下你自己套」",
        "type": "empower",
        "fx": {
          "energy": -10,
          "trust": 5,
          "growth": 9,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "中午少睡了半小時，進度也有點慢，但{npc}眼睛整個亮起來。",
        "long": "他抓到字體跟留白訣竅，開始能自己生出好看的簡報。"
      },
      {
        "text": "「你先把每頁字數砍到剩 30 字以內，今晚八點前傳來我才幫你調視覺」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 3,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}乖乖花一下午精簡文字，晚上你只花十分鐘就調完。",
        "long": "先讓對方付出努力再出手，省力又有成就感。"
      },
      {
        "text": "「這週我期中也快炸了，這三個免費模板網站超神，直接套上去就有 80 分」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}道謝後自己去研究模板，省下你大把時間。",
        "long": "他靠模板安全過關，只是跟你的交集停在表面。"
      },
      {
        "text": "「通識課老師其實沒在看排版啦，字大一點能唸完就好，不用太焦慮」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 0,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你兩句話打發掉麻煩，繼續滑手機休息。",
        "long": "{npc}雖然沒再問，但上台時還是緊張到不行。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s1_chenghan_notes",
    "slot": 1,
    "day": "週一 11:50",
    "tag": "期中共筆",
    "category": "report",
    "title": "「筆記全套傳我一下，謝啦」",
    "desc": "主科剛下課，平常上課都在滑手機的{npc}湊過來拍你肩：「欸我看你筆記超整齊！我前面都在放空，可以把你這學期的完整電子檔都傳我嗎？順便幫我標一下會考哪裡？」",
    "choices": [
      {
        "text": "「好啦都同組的」，把整份整理好的筆記寄過去還順手標了重點",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 6,
          "growth": -6,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}狂誇你是大善人，轉頭把檔案分給他整群麻吉。",
        "long": "考前大家直接把你當免費補習班講義供應商。"
      },
      {
        "text": "「我開一個共筆雲端，前面我整理好了，剩下三章你負責補完我們一起用」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 4,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}愣了一下，為了拿前面的筆記只好認命認領後面三章。",
        "long": "你們意外變成讀書搭檔，考前壓力直接少一半。"
      },
      {
        "text": "「前面筆記可以給你，但你要請一杯拿鐵加負責整理下週的考古題答案」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 3,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑說「算你精明，成交！」，隔天真的把考古題生出來。",
        "long": "把單向索取變成等價交換，誰都不吃虧。"
      },
      {
        "text": "「我自己寫得太亂別人看不懂啦，教授的簡報都放在教學平台，那邊比較全」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -2,
          "growth": 1,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}聽出軟釘子，摸摸鼻子說「好喔我再看平台」。",
        "long": "沒撕破臉也沒讓自己的心血被白嫖。"
      },
      {
        "text": "「不好意思喔，我筆記不外借，自己抄比較記得住」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}尷尬笑了兩聲「哈哈好啦」，轉身去問別人。",
        "long": "界線超硬沒人敢佔你便宜，但組內氣氛有點冷。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s1_yijun_poster",
    "slot": 1,
    "day": "週一 13:15",
    "tag": "社團急件",
    "category": "club",
    "title": "美宣臨時掛病號，今晚要發 IG！",
    "desc": "午休剛趴下，{npc}衝進教室：「完蛋！原本畫這週活動海報的美宣發高燒倒了，今晚八點就要發 IG 貼文，你之前用過 Canva，拜託幫我們救火撐一下！」",
    "choices": [
      {
        "text": "「別慌，文案丟過來！我下午空堂全拿來幫你們趕出一張超美的」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -6,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "海報準時上線被讚爆，幹部群把你捧成社團守護神。",
        "long": "社團從此不建備援機制，反正出事找你就對了。"
      },
      {
        "text": "「我先挑好 Canva 骨架排主標，你拉兩位幹部一起丟照片填文案，四十分鐘搞定」",
        "type": "empower",
        "fx": {
          "energy": -9,
          "trust": 6,
          "growth": 8,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "三個人開線上共編邊笑邊改，不到一小時就定稿。",
        "long": "大家發現原來自己也能改模板，不再只靠單一美宣。"
      },
      {
        "text": "「我可以幫你排主視覺，但只能給到五點，文案校對跟發文排程要你全權接手」",
        "type": "conditional",
        "fx": {
          "energy": -7,
          "trust": 5,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}火速答應，五點一到你準時交棒去吃飯。",
        "long": "劃清交付時間點，幫忙既有質感又不拖垮自己。"
      },
      {
        "text": "「我下午真的滿檔，要不要先用純色底配大字發限動預告，海報明天再補？」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": -2,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}猶豫三秒後接受了簡約版方案，結果點閱率意外不差。",
        "long": "原來不追求 100 分精美海報，活動照樣跑得動。"
      },
      {
        "text": "「我最近課業也炸了真的接不了，你們再找其他會美編的人吧」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}急到眼眶泛紅，只好自己熬夜硬學軟體。",
        "long": "你保住了午休跟下午進度，但幹部群氣氛瞬間降溫。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s1_xiaohan_lunch",
    "slot": 1,
    "day": "週一 12:20",
    "tag": "情緒突襲",
    "category": "emotion",
    "title": "剛要午休，好友在走廊紅了眼眶",
    "desc": "你下午一點有超硬的必修課，打算趴著補眠半小時。{npc}突然傳訊息：「我剛剛被助教當眾唸了一頓超想哭，你現在可以陪我去學餐角落坐一下嗎？」",
    "choices": [
      {
        "text": "「馬上到！」直接放棄午休，陪她聊到一點半連下午第一節都翹掉",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 9,
          "growth": -4,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 1,
        "short": "{npc}心情平復很多直說你是天使，但你下午進度大落後。",
        "long": "她習慣只要一受挫就期待你立刻放下所有事出現。"
      },
      {
        "text": "「拍拍！我一點有課，先陪你買杯熱飲聊 20 分鐘，放學我們再邊走邊講怎麼跟助教溝通」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 7,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "二十分鐘剛好接住情緒，你準時上課，她下午也穩住心情。",
        "long": "兼顧溫暖與自己的行程，還幫她把焦點拉回解法。"
      },
      {
        "text": "「我現在只有 15 分鐘空檔，我們直接講語音，講完我得趕去教室喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}快速宣洩完十五分鐘，掛電話前還叮嚀你上課加油。",
        "long": "先講明時間長度，雙方都不會有被敷衍的感覺。"
      },
      {
        "text": "「我下午有硬課要先睡一下，先傳個抱抱貼圖給你，晚上有空再聊！」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -3,
          "growth": 1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你補眠成功，{npc}回了一個「嗯好喔」就沒再傳訊息。",
        "long": "保護了體力，但沒接住她當下最脆弱的那一刻。"
      },
      {
        "text": "「助教本來就愛唸人啦，別放在心上，我要先去教室佔位子囉」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 0,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你輕鬆進教室吹冷氣，沒被負面情緒影響。",
        "long": "{npc}覺得你完全沒懂她的委屈，整個下午都不太理你。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "emotion"
  },
  {
    "id": "s2_azhe_dinner",
    "slot": 1,
    "day": "週一 18:10",
    "tag": "宿舍跑腿",
    "category": "daily",
    "title": "{npc}請你「順便」代買晚餐",
    "desc": "你換好鞋準備出門買晚餐，正在打遊戲的{npc}頭也沒回喊一聲：「欸你要去後門喔？順便幫我帶一份雞腿便當加巷口那家微糖綠，謝啦！」兩家店剛好一左一右要多繞十分鐘。",
    "choices": [
      {
        "text": "「沒問題啦！」多繞十分鐘幫他跑兩家店，還先幫他刷卡墊錢",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 7,
          "growth": -6,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}邊打團戰邊誇你超罩，然後就順理成章忘了馬上轉帳。",
        "long": "之後只要你一拿鑰匙，他就自然開啟語音點餐模式。"
      },
      {
        "text": "「兩家太遠啦！你要不要趁這場打完一起走出去買，順便透透氣？」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 5,
          "growth": 7,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}掙扎三秒還是套上拖鞋跟你出門，路上兩人聊超開心。",
        "long": "沒變成單向跑腿，還把晚餐變成室友散步局。"
      },
      {
        "text": "「我只買我正要去的那一家喔！三分鐘內傳品項跟先轉帳，明天換你幫我帶」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 5,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}秒轉帳並喊「成交！明天換我跑腿」。",
        "long": "宿舍建立公平互助規則，省時又舒服。"
      },
      {
        "text": "「我今天要去別條街不順路，你可以直接叫外送啦免運券快過期了」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}說聲「喔好吧」，自己點開外送 App。",
        "long": "輕鬆避開繞路麻煩，也沒起正面衝突。"
      },
      {
        "text": "「你自己有腳又沒受傷，打完這場自己去買啦」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}愣了一下笑說「好兇喔」，乖乖自己出門。",
        "long": "徹底杜絕跑腿請求，但房裡氣氛略微尷尬。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s2_xiaoyu_course",
    "slot": 1,
    "day": "週一 19:20",
    "tag": "選課求助",
    "category": "teaching",
    "title": "{npc}的選課系統大當機",
    "desc": "{npc}狂傳十張選課截圖：「欸，通識跟必選修規則我看得頭好痛！你可以直接幫我排一份涼又甜的課表嗎？我照你排的填志願就好！」",
    "choices": [
      {
        "text": "「截圖給我看，我花一小時直接幫你查完評價排好整張神仙課表！」",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 8,
          "growth": -7,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}把你當活菩薩膜拜，直接整張照抄送出。",
        "long": "加退選沒抽中時，他又整包丟回來問你怎麼救。"
      },
      {
        "text": "「我圈出三個查課重點步驟，你先自己排三個草案，明天我幫你一起避雷健檢」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 9,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}研究一晚交出初版，隔天聽完你分析馬上融會貫通。",
        "long": "他不只搞懂畢業學分，還順便教會了同寢室友。"
      },
      {
        "text": "「你先把系網畢業門檻表整理成三行重點傳我，我再跟你說哪幾個老師必選」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}自己查完規定後再來問，溝通效率直接翻倍。",
        "long": "先確認對方做過功課再給乾貨，超省力。"
      },
      {
        "text": "「校版有一篇超詳細的選課懶人包，我貼連結給你，照著看很快」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -1,
          "growth": 3,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回聲謝謝後自己去爬文，你省下整個晚上。",
        "long": "給資源不包辦，只是關係維持在點頭之交。"
      },
      {
        "text": "「選課這種事大家大一都亂選啦，踩過雷就會懂了，加油！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你兩秒回完繼續追劇，零負擔。",
        "long": "{npc}覺得你有點敷衍，後來選課踩到大雷不敢再問你。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s2_chenghan_powerbank",
    "slot": 2,
    "day": "週二 19:50",
    "tag": "物品借還",
    "category": "daily",
    "title": "有借無還慣犯來借行動電源",
    "desc": "討論完報告準備回家，{npc}亮出只剩 2% 的手機：「欸我行動電源忘在宿舍，你的先借我充到明天好不好？明天上課一定還你！」但你記得上次借他傘，過了三週才要回來。",
    "choices": [
      {
        "text": "怕被說小氣，還是直接把剛充飽的行動電源塞給他",
        "type": "overhelp",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}開心收下道謝，結果你明天出門得自己省電。",
        "long": "果然到週四都還沒還，你又得當討債人去私訊催。"
      },
      {
        "text": "「我們在走廊多坐 15 分鐘讓你充到 40% 夠撐回家，順便把明天分工表確認一下」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 5,
          "growth": 7,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}充飽電安心回家，還順便把明天報告進度對齊了。",
        "long": "既幫到燃眉之急，又完全沒把東西借出去。"
      },
      {
        "text": "「借你可以，但要押你的學生證或明天早八前直接放我桌上喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 2,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑說「這麼嚴格喔，好啦我設鬧鐘還你！」，隔天真的準時歸還。",
        "long": "開玩笑帶出底線，成功打破對方拖延習慣。"
      },
      {
        "text": "「我這顆明天一整天都要用，門口超商可以租借行動電源超方便」",
        "type": "deflect",
        "fx": {
          "energy": 0,
          "trust": -2,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點點頭走去超商租了一顆。",
        "long": "把問題引導到正確管道，零損失。"
      },
      {
        "text": "「上次借你傘過三週才還，行動電源我不敢借啦哈哈」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}瞬間臉紅尷尬笑兩聲，自己摸摸鼻子去想辦法。",
        "long": "超級直白解氣，但短期內他看到你會有點不自在。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s2_yijun_groupbuy",
    "slot": 2,
    "day": "週二 20:15",
    "tag": "代墊考驗",
    "category": "club",
    "title": "社團團購免運，沒人想當主購",
    "desc": "社團群組大家想團購校外人氣手工餅乾湊免運，十個人狂刷「+1」，但沒人想開單。{npc}突然標記你：「你最細心又有網銀，先幫大家下單代墊三千塊好不好？到貨再收錢！」",
    "choices": [
      {
        "text": "「好啦我來訂！」先刷自己的卡代墊三千多塊，等貨到再一個個收",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 7,
          "growth": -5,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "群組一片愛心貼圖，你月底生活費直接亮紅燈。",
        "long": "接下來整週你得像討債公司一樣私訊提醒大家轉帳。"
      },
      {
        "text": "「我開一個 Google 表單，大家填完品項＋先轉帳我再統一下單，你幫我核對金額？」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 6,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你跟{npc}分工核對，流程超順，帳目一毛不差。",
        "long": "建立透明制度又拉人一起顧帳，大家反而超佩服。"
      },
      {
        "text": "「我可以幫忙下單，但一律今晚十點前先匯款才算成立，沒匯就不訂喔」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 4,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "七個人準時轉帳，三個懶得轉的自己退出，完全沒呆帳。",
        "long": "規則講在前面，省去後續所有催帳內耗。"
      },
      {
        "text": "「我這個月生活費見底真的沒辦法墊，誰有信用卡回饋高的來開團？」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "安靜五分鐘後，另一位大二幹部跳出來接手開團。",
        "long": "原來你不舉手，世界上還是有人會出來處理。"
      },
      {
        "text": "「團購收錢太麻煩了我不跟也不開，大家自己買吧」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 0,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組瞬間冷場三秒，但你完全沒被捲進雜務。",
        "long": "保住了時間與荷包，只是顯得有點不合群。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "money"
  },
  {
    "id": "s2_xiaohan_trash",
    "slot": 2,
    "day": "週二 21:00",
    "tag": "交友地雷",
    "category": "emotion",
    "title": "好友要你幫她代回曖昧對象訊息",
    "desc": "{npc}抱著手機衝來找你：「救命！我曖昧對象剛剛回這句是什麼意思？我腦袋一片空白不敢回，你幫我想一句超會撩又不尷尬的回覆，直接幫我打字傳出去啦！」",
    "choices": [
      {
        "text": "「手機給我！」花一小時幫她逐句分析兼代打聊了二十回合",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 8,
          "growth": -6,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 1,
        "short": "對方回得很熱絡，{npc}崇拜地看著你喊軍師。",
        "long": "從此對方每傳一句她都截圖丟你，你變成她的免費戀愛代操。"
      },
      {
        "text": "「別慌！你先說你真實想表達什麼，我幫你修順兩句，最後你自己選一句按送出」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 6,
          "growth": 8,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}鼓起勇氣用自己的口氣送出訊息，對方秒回笑臉。",
        "long": "她發現用自己的樣子聊天反而最自然。"
      },
      {
        "text": "「我可以陪你腦力激盪 15 分鐘想三個選項，但按鈕一定要你自己按喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "十五分鐘搞定，沒佔用太多時間又陪到好友。",
        "long": "清楚區分「給建議」與「替她談戀愛」的界線。"
      },
      {
        "text": "「這種事照直覺回最快啦，想太多反而怪，隨便回個貼圖先！」",
        "type": "deflect",
        "fx": {
          "energy": 0,
          "trust": -2,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}猶豫一下還是自己亂回了一個貼圖。",
        "long": "你省下大量時間，但{npc}覺得你沒很認真聽。"
      },
      {
        "text": "「感情事我最不會看，你問別人比較準啦我要先去洗澡了」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 1,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時洗完澡吹頭髮，完全沒被捲入情感漩渦。",
        "long": "{npc}有點失落地收起手機，覺得你不太想理她。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "emotion"
  },
  {
    "id": "s3_chenghan_report",
    "slot": 2,
    "day": "週二 14:15",
    "tag": "分組報告",
    "category": "report",
    "title": "組員請你「稍微」順一下報告",
    "desc": "分組報告後天截止，{npc}把他的段落傳來：「我寫完了，但語氣好像怪怪的，你文筆最神，幫我順一下就好！」你點開一看——根本是直接複製貼上、前言不對後語的拼裝車。",
    "choices": [
      {
        "text": "看這樣交出去全組一定被當，嘆口氣直接熬夜幫他整段砍掉重寫",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 7,
          "growth": -8,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "報告瞬間變身範本級水準，{npc}爽喊「有你真好」。",
        "long": "他發現隨便交垃圾反正你會改，下份作業繼續擺爛。"
      },
      {
        "text": "在檔案標出三個邏輯斷點並給一段示範，約他今晚開麥 15 分鐘一起改完",
        "type": "empower",
        "fx": {
          "energy": -9,
          "trust": 5,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}一開始有點心虛，但對完架構後真的改出人話。",
        "long": "他終於搞懂報告要怎麼寫，對作業也有參與感了。"
      },
      {
        "text": "「這段複製貼上太明顯會被抓抄襲，我先幫你列三個小標，明早十點前請補完」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 2,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}意識到事情大條，乖乖連夜補寫出合格段落。",
        "long": "既給了台階與方向，也守住不代工的底線。"
      },
      {
        "text": "「我最近字數也還沒寫完，你先丟給文法檢查工具順過一遍再貼上來吧」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}用工具硬潤了一版，雖然平淡但勉強過關。",
        "long": "省下自己的時間，但整組分數可能只剩及格邊緣。"
      },
      {
        "text": "直接在群組回：「這品質沒辦法交，請按分工表重寫，不然封面我照實寫貢獻度」",
        "type": "refuse",
        "fx": {
          "energy": 1,
          "trust": -8,
          "growth": 3,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組瞬間結冰，{npc}臉色鐵青回了句「好我重寫」。",
        "long": "規則超硬朗，但接下來的合作氣氛降到冰點。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s3_xiaoyu_stage",
    "slot": 2,
    "day": "週二 15:20",
    "tag": "上台焦慮",
    "category": "teaching",
    "title": "{npc}明天要上台，緊張到手狂抖",
    "desc": "跨年級專題明天要報告，負責講第二段的{npc}突然臉色發白私訊你：「欸我剛剛試講一直結巴，我真的超怕在台上社死…你可以幫我一起把我的部分講完嗎？」",
    "choices": [
      {
        "text": "看他快哭出來心一軟：「沒關係啦全部我來講，你站在電腦旁幫我按下一頁就好」",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 8,
          "growth": -8,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}如釋重負，但你今晚得急背雙份講稿。",
        "long": "老師隔天發現分工失衡扣了個人分，{npc}依然怕上台。"
      },
      {
        "text": "「我陪你把講稿砍成三分鐘超好唸的版本，明天我站你旁邊當接球手，卡詞我立刻補位」",
        "type": "empower",
        "fx": {
          "energy": -9,
          "trust": 7,
          "growth": 10,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "彩排兩次後他穩了很多，隔天成功講完自己段落！",
        "long": "陪他跨出第一步，比替他上場更有力量。"
      },
      {
        "text": "「上台有算個人成績我不能代講，但你今晚唸三遍錄音傳我，我幫你抓哪裡會卡」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 5,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}錄了三版越來越順，隔天表現出乎意料地穩。",
        "long": "用非同步方式陪練，既幫到他又不佔你太多整塊時間。"
      },
      {
        "text": "「大家台下都在滑手機沒人在聽啦！印張小抄拿手上照唸就過了」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -1,
          "growth": 3,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}半信半疑準備了小抄，隔天快速唸完下台。",
        "long": "零消耗過關，雖然表現普通但也沒養成依賴。"
      },
      {
        "text": "「每個人都要講自己的部分，我自己的稿都背不完了沒辦法幫你喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「好對不起」，自己緊張到半夜睡不著。",
        "long": "你保護好自己的表現，但{npc}覺得孤立無援。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s3_azhe_scooter",
    "slot": 2,
    "day": "週二 16:05",
    "tag": "順路專車",
    "category": "daily",
    "title": "「順路載我一下」其實反方向",
    "desc": "下午剛下課你準備騎車去打工，{npc}突然從背後拍你：「欸你要出校門喔？順便載我去火車站拿包裹好不好，很近啦！」但火車站跟你打工的地方完全反方向，來回多十五分鐘。",
    "choices": [
      {
        "text": "「好啦上車！」想說室友一場，自己後面騎快一點應該趕得上",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}一路開心唱歌，你後面差點打工遲到被扣薪。",
        "long": "他以為你時間超彈性，之後只要出門就先問你有沒有空載。"
      },
      {
        "text": "「今天打工真的反方向會遲到，但我先載你到公車總站，那裡三分鐘一班車！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 5,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}說聲「夠義氣！」跳下車搭公車，你也準時打卡。",
        "long": "折衷方案照顧到彼此，誰都沒吃虧。"
      },
      {
        "text": "「我現在趕打工載不了，但你把取貨碼給我，我下班回程順路幫你領，飲料你請」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 6,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}歡呼「太神啦飲料隨你點！」，兩全其美。",
        "long": "換個對自己順手的時間點幫忙，還賺到一杯飲料。"
      },
      {
        "text": "「我今天車廂塞滿沒帶第二頂安全帽耶，你騎 UBike 過去十分鐘就到了」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點點頭走去借微笑單車。",
        "long": "超自然的無痛拒絕，完全不傷和氣。"
      },
      {
        "text": "「完全反方向而且我要打工，沒空喔先走了！」戴上安全帽直接催油門",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你提早十分鐘到打工地點悠閒喝水。",
        "long": "{npc}覺得你講話有點嗆，回宿舍稍微安靜。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s3_yijun_survey",
    "slot": 2,
    "day": "週二 16:40",
    "tag": "人情洗版",
    "category": "club",
    "title": "「幫我把活動問卷洗到十個群組！」",
    "desc": "{npc}焦急地傳來社團問卷連結：「我們這場講座報名人數還差 40 人，聽說你認識超多別系同學，可以幫我轉發到你們系群、宿舍群跟通識群，再私訊大家催一下嗎？」",
    "choices": [
      {
        "text": "「收到馬上轉！」一口氣幫她洗了七八個群組還逐一私訊拜託朋友",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 6,
          "growth": -5,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}超感謝你，但你在好幾個群組被同學已讀甚至靜音。",
        "long": "默默消耗掉自己在各群組的社交信用額度。"
      },
      {
        "text": "「洗群組容易被反感，我們一起把文案改成超有梗的三行限動，幹部各自發效果更好！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 6,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家改發有趣限動＋抽獎，一晚就衝出 35 個報名！",
        "long": "找出真正有效的方法，比盲目狂洗群組強太多。"
      },
      {
        "text": "「我自己先填完再發個人限動，但系群有版規不能發外社廣告喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 4,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}秒懂：「對吼差點害你違規，謝謝幫忙發限動！」",
        "long": "講清楚規則底線，對方完全能理解。"
      },
      {
        "text": "「我這幾個群組平常都沒人在看啦，貼校版 Dcard 曝光度高十倍」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": 0,
          "growth": 3,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}轉去校版發文，省下你當推銷員的尷尬。",
        "long": "給了更實用的替代管道，輕鬆脫身。"
      },
      {
        "text": "「我平常不在個人帳號發社團宣傳文喔，拍謝！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 0,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你保住了版面清淨與人情額度。",
        "long": "{npc}覺得你對社團招生有點冷漠。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "social_invite"
  },
  {
    "id": "s3_xiaohan_english",
    "slot": 3,
    "day": "週三 17:30",
    "tag": "跨科求救",
    "category": "teaching",
    "title": "八頁全英文論文翻譯 SOS",
    "desc": "{npc}傳來一份八頁全英文 PDF：「我們系這週要報英文期刊，我多益低空飛過完全看不懂，你英文超強，可以幫我翻成中文重點嗎？明天早上就要交！」",
    "choices": [
      {
        "text": "「丟過來吧！」硬著頭皮花兩小時幫她整篇看懂整理成中文大綱",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -7,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}感動到狂誇你是救命恩人，說改天要請吃早午餐。",
        "long": "她沒讀原文，隔天老師一問細節當場卡死，下次繼續找你翻。"
      },
      {
        "text": "「你先丟翻譯工具掃出大意、把看不懂的專有名詞螢光筆畫起來，晚上我們通話 15 分鐘對焦」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "她先自己啃過一遍，晚上討論超快就抓到論文核心！",
        "long": "她學會拆解英文文獻的方法，隔天上台對答如流。"
      },
      {
        "text": "「八頁我今晚真的翻不完，我只幫你翻最關鍵的摘要跟結論兩段，中間你自己跑工具」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 5,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "最難的頭尾搞定後，{npc}自己補完中間段落順利交差。",
        "long": "精准幫在刀口上，沒把自己整晚賠進去。"
      },
      {
        "text": "「現在 AI 摘要論文超強！我傳兩個免費好用工具給你，三分鐘就生出重點」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -1,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}試用後驚呼「原來這麼好用！」，省下彼此大把時間。",
        "long": "給工具超省力，也沒傷友情。"
      },
      {
        "text": "「八頁也太多了吧，我自己的作業都寫不完，你早點開始自己翻喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時吃晚餐追劇，毫無壓力。",
        "long": "{npc}覺得關鍵時刻被潑冷水，已讀沒再回。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s4_yijun_takeover",
    "slot": 3,
    "day": "週三 19:00",
    "tag": "社團總召",
    "category": "club",
    "title": "副社長炸裂，請你接手整個活動",
    "desc": "開完社課幹部會，{npc}揉著太陽穴快崩潰：「我下週系上大評圖真的要往生了，這場迎新講座的總召你可以全權接手嗎？場地、講師、報到表全部拜託你了！」全場幹部瞬間低頭看地板。",
    "choices": [
      {
        "text": "看沒人舉手氣氛超僵，深吸一口氣說「好啦我來接，大家不用擔心」",
        "type": "overhelp",
        "fx": {
          "energy": -17,
          "trust": 9,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "全場歡呼拍手散會，你一個人扛起三十項待辦清單。",
        "long": "所有幹部瞬間進入待機狀態，連印幾張紙都要問你。"
      },
      {
        "text": "「我可以扛總協調，但現在現場把場地、報到、講師拆給三個人認領，我只對接這三位」",
        "type": "empower",
        "fx": {
          "energy": -9,
          "trust": 7,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "花十分鐘現場分配完畢，原本低頭的大一幹部也舉手認領了！",
        "long": "活動順利推進，還順便練出三個能獨當一面的幹部。"
      },
      {
        "text": "「我這週課業也滿檔，只能接講師聯絡這一塊，場地跟報到要其他幹部一起扛」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 4,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家看到你先表態接一塊，另外兩位幹部也跟著接下剩下兩塊。",
        "long": "帶頭示範「各扛一段」，打破沒人敢舉手的僵局。"
      },
      {
        "text": "「既然大家都期中炸裂，要不要把活動規模縮小一半，改茶話會免借大場地？」",
        "type": "deflect",
        "fx": {
          "energy": -3,
          "trust": 1,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "全場眼睛一亮！精簡後工作量直接砍半，{npc}自己就能顧完。",
        "long": "有時候解決過勞的最好方法，其實是直接幫活動做減法。"
      },
      {
        "text": "「我這學期真的沒辦法接總召喔，你們另請高明或直接延期吧」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -8,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "會議室沉默十秒，{npc}只好含淚宣布活動先暫緩。",
        "long": "你完美保護了自己的肝，但社團核心群對你有點微詞。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s4_azhe_cleanup",
    "slot": 3,
    "day": "週三 21:10",
    "tag": "善後危機",
    "category": "daily",
    "title": "聚餐完滿桌殘局，{npc}直接躺平",
    "desc": "剛在交誼廳跟{npc}和幾個朋友吃完外送聚餐，大家聊完天陸續閃人，{npc}吃飽喝足直接回房躺床滑手機。桌上還留著七八個空餐盒、灑出來的飲料跟沒分類的垃圾。",
    "choices": [
      {
        "text": "不想破壞聚餐好氣氛，默默一個人花半小時分類擦桌提下樓丟",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 5,
          "growth": -7,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "交誼廳亮晶晶的，但你刷完桌子心裡莫名湧起一股悶氣。",
        "long": "大家習以為常，下次聚餐拍拍屁股走得更快。"
      },
      {
        "text": "探頭進房間笑喊：「各位還沒散場喔！三分鐘快閃收尾，誰先收完我請喝超商飲料！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}跟室友哀嚎兩聲馬上出來幫忙，五分鐘搞定收工！",
        "long": "用輕鬆語氣把善後變成共同習慣，沒人覺得被說教。"
      },
      {
        "text": "「我負責擦桌子跟分類紙盒，{npc}你等等把這袋提去地下室丟喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「沒問題交給我」，分工明確超快收完。",
        "long": "直接指派具體小任務，比乾等別人自動自發有效一百倍。"
      },
      {
        "text": "只把自己吃的那份餐盒收進垃圾袋，剩下的留紙條提醒大家明天起床收",
        "type": "deflect",
        "fx": {
          "energy": 0,
          "trust": -2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時回房休息，隔天早上交誼廳飄出一點點食物味。",
        "long": "守住了只清自己份的原則，但公共空間品質微降。"
      },
      {
        "text": "直接在群組拍滿桌垃圾照：「吃完不收下次別約交誼廳了喔」然後進房關門",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 2,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}尷尬地出來默默收完，但整個晚上寢室低氣壓。",
        "long": "威懾力滿點，只是把開心的聚餐收得有點僵。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s4_xiaoyu_budget",
    "slot": 3,
    "day": "週三 20:15",
    "tag": "行政卡關",
    "category": "teaching",
    "title": "剛接總務的{npc}，Excel 公式全炸",
    "desc": "剛當上{npc}抱著一疊揉皺的發票快哭出來：「課指組說週五沒交核銷表就不撥款，但我 Excel 公式全顯示 #REF!，欸可以幫我把這疊全重算嗎？」",
    "choices": [
      {
        "text": "「發票先放我這，我今晚熬夜幫你全部重新打完核平！」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -8,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}感動到語無倫次，你對發票對到凌晨兩點。",
        "long": "下個月核銷日一到，他還是不會公式，照樣抱發票來求救。"
      },
      {
        "text": "「我花 20 分鐘幫你修好表頭公式、示範打前三張，剩下你照填完我抽查兩張」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}邊做邊記筆記，一小時後興奮回報全部平帳！",
        "long": "他從此成為全社團最靠譜的總務，再也沒出過包。"
      },
      {
        "text": "「你先把發票依日期排好、金額先用計算機加總一次，明早我再幫你抓公式錯哪」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}乖乖整理好，隔天你只花五分鐘就幫他除錯完畢。",
        "long": "把雜務留給當事人，你只出手解決核心技術瓶頸。"
      },
      {
        "text": "「這公式其實問 AI 或查 YouTube 三分鐘就修好了，我丟教學關鍵字給你」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -1,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}自己查完教學修好表格，雖然花了兩小時但也過關。",
        "long": "零精力消耗，也逼出他自己找答案的能力。"
      },
      {
        "text": "「我對核銷規定也不熟怕幫倒忙，明天直接拿去課指組問承辦人最快」",
        "type": "refuse",
        "fx": {
          "energy": 1,
          "trust": -3,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}隔天跑了一趟課指組，十五分鐘就被承辦人教會。",
        "long": "把專業問題交回正確窗口，意外比自己硬扛還快。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s4_chenghan_sponsor",
    "slot": 3,
    "day": "週三 20:40",
    "tag": "企劃外包",
    "category": "report",
    "title": "公關企劃書想找你「掛名代寫」",
    "desc": "系上活動{npc}私訊你：「我們組員都不太會寫正式贊助企劃，你文筆最猛，幫我們寫一份三頁的企劃書好不好？到時候企劃人名字也會掛你，算幫系上一個忙！」",
    "choices": [
      {
        "text": "覺得掛名好像可以放履歷又不好推，答應幫他們從零寫完整份",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 7,
          "growth": -7,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "企劃書質感爆棚，但你自己的必修作業被迫壓線趕工。",
        "long": "公關組沒人熟悉內容，去跟店家談合作時一問三不知。"
      },
      {
        "text": "「我丟去年架構大綱給你，你們組先把合作方案填完，我再花十分鐘幫你們修開場白」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 5,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}帶著組員討論出內容，你微調完質感直接升級。",
        "long": "因為是他們自己寫的，去談贊助時超有說服力。"
      },
      {
        "text": "「我可以幫你潤稿，但前提是週五前要給我完整初稿，空白檔我就不接喔」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 3,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}摸摸鼻子回去把初稿生出來，沒把你當免費代筆。",
        "long": "先立好合作門檻，篩掉只想白嫖的伸手要求。"
      },
      {
        "text": "「我這週報告太多真的寫不動，把去年公關學姊的範本檔案傳給你直接改比較快」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": 0,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}拿到範本開心道謝，自己套改交差。",
        "long": "一分鐘解決請求，零負擔又不失禮貌。"
      },
      {
        "text": "「我對掛名沒興趣而且自己也很忙，企劃書還是公關組自己寫吧」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回了個尷尬貼圖，只好回去自己動筆。",
        "long": "乾脆俐落沒掉進畫大餅陷阱，但對方覺得你有點難聊。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s4_xiaohan_shift",
    "slot": 3,
    "day": "週三 21:30",
    "tag": "人情救場",
    "category": "emotion",
    "title": "友社交流會缺工讀，拜託你救場",
    "desc": "{npc}在隔壁社團辦的交流會明天登場，她急忙打來：「我們原本報名的三個機動組臨時放鳥，明天下午可以來幫我搬器材兼簽到嗎？不然我會被社長電爆！」明天下午你原本要補眠加寫作業。",
    "choices": [
      {
        "text": "聽她聲音快哭了，立刻答應犧牲整個下午四小時去當免費苦力",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 9,
          "growth": -5,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 1,
        "short": "活動順利結束{npc}超感動，但你累到晚上完全寫不動作業。",
        "long": "她發現只要語氣著急你就一定會來救火。"
      },
      {
        "text": "「我下午有死線但幫你撐開場前 50 分鐘搬器材，兩點準時撤退，剩下的我們現在一起在群組找替補！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "最重的器材搞定後，還真的在群組揪到兩位大一來接班。",
        "long": "量力而為又幫她解決根本缺人問題，雙贏！"
      },
      {
        "text": "「我只能幫你簽到一小時，而且交換條件是下週我們社課你要來幫我拍活動照！」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爽快喊「成交！我帶相機去拍爆！」，合作超愉快。",
        "long": "互惠交換讓人情不變質，誰都不委屈。"
      },
      {
        "text": "「我明天下午真的走不開，幫你轉發到系上打工群問看看有沒有人想賺餐盒跟時數」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": 1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "竟然真的有兩個學弟報名救場，你連出門都不用。",
        "long": "善用人脈媒合，沒把自己賠進去還幫了大忙。"
      },
      {
        "text": "「明天下午我要趕作業沒辦法去喔，你們早點跟社長報備減人手比較實際」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你舒舒服服睡完午覺寫完作業。",
        "long": "{npc}有點失落掛掉電話，覺得關鍵時刻靠不住。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s5_xiaohan_midnight",
    "slot": 3,
    "day": "週三 01:15",
    "tag": "深夜急電",
    "category": "emotion",
    "title": "凌晨一點十五分的哭腔語音",
    "desc": "你剛關燈準備睡覺（明天有早八），手機瘋狂震動。{npc}傳來帶著哭腔的語音：「你睡了嗎？我跟曖昧對象吵架了，心好亂睡不著，現在可以陪我講電話嗎？」",
    "choices": [
      {
        "text": "立刻爬起來回撥，陪她從一點半講到凌晨四點，徹底失眠",
        "type": "overhelp",
        "fx": {
          "energy": -17,
          "trust": 9,
          "growth": -5,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "{npc}終於哭累睡著，你隔天早八在教室直接眼神死。",
        "long": "她把你設為 24 小時免費心理諮商專線，半夜一難過就打。"
      },
      {
        "text": "「聽起來超難受！我明天早八，先陪你講 20 分鐘穩住心情，明天中午我買熱飲陪你慢慢聊」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 8,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "給了溫暖也守住睡眠底線，二十分鐘後她平靜許多。",
        "long": "隔天白天兩人理性把心結聊開，友情反而更穩固。"
      },
      {
        "text": "「我眼睛快閉上了，我們講 15 分鐘就各自去睡，明天早八下課再聽你講完好不好？」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}乖乖答應只講十五分鐘，你至少還睡滿六小時。",
        "long": "把界線講在前面，既照顧到朋友也沒讓自己報銷。"
      },
      {
        "text": "先傳一大段溫暖文字加貼圖：「我剛躺平明天早八，先給你大抱抱，醒來馬上回你！」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時入睡精神不錯，{npc}回了一句「好吧晚安」。",
        "long": "沒接電話雖然讓她小失落，但至少沒完全冷落。"
      },
      {
        "text": "直接開飛航模式裝睡著，隔天早上九點才回「拍謝昨晚秒睡，還好嗎？」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -7,
          "growth": 0,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你一覺到天亮滿血復活。",
        "long": "{npc}只回「沒事了」，心裡默默把你移出傾訴名單。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "emotion"
  },
  {
    "id": "s5_azhe_breakup",
    "slot": 4,
    "day": "週四 22:30",
    "tag": "失戀陪聊",
    "category": "emotion",
    "title": "{npc}剛分手，拉你去夜市逛整晚",
    "desc": "晚上十點半，剛跟女友分手的{npc}眼神放空地站你桌邊：「我待在房間快窒息了，陪我去夜市散步吃宵夜好不好？我需要有人聽我吐苦水一整晚。」但你明天早上有小考還沒念完。",
    "choices": [
      {
        "text": "合上課本：「走！今晚陪你聊到爽！」逛到凌晨一點半才回寢",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 9,
          "growth": -4,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 1,
        "short": "{npc}吐完苦水好多了，但你明天小考最後兩章全放推。",
        "long": "接下來三天他只要一 emo 就拉你出門，作息徹底崩掉。"
      },
      {
        "text": "「我明天早上有考，陪你去操場走三圈、聊半小時，考完週五晚上再陪你吃大餐！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "吹吹風走完三圈，{npc}心情穩了許多，還祝你明天歐趴。",
        "long": "真誠陪伴加上清楚停損點，兩個人都沒被拖垮。"
      },
      {
        "text": "「我先衝完這章 40 分鐘，等一下陪你在宿舍樓下買鹽酥雞聊半小時！」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "書念完了也陪到室友，時間管理大師就是你。",
        "long": "先顧好自己的核心任務再伸手，心裡最踏實。"
      },
      {
        "text": "「我明天要考真的出不去，耳機借你聽這個超好笑的 Podcast 轉移注意力啦」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}戴上耳機默默滑手機，你順利把書念完。",
        "long": "沒花什麼力氣，但也錯過一次深度交心的機會。"
      },
      {
        "text": "「我明天要考試沒空陪你逛街喔，你自己去走走吹吹風比較快」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你順利拿高分，但{npc}接下來兩天都不太跟你說話。",
        "long": "守住成績但語氣太硬，讓低潮中的室友有點受傷。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "emotion"
  },
  {
    "id": "s5_chenghan_resume",
    "slot": 4,
    "day": "週四 23:10",
    "tag": "焦慮求救",
    "category": "teaching",
    "title": "看到別人找到實習，{npc}半夜崩潰",
    "desc": "快睡前{npc}突然私訊你一長串：「看到大家都上大公司實習了，我履歷一片空白我是不是廢了？你之前寫的履歷超強，可以直接幫我把經歷重新包裝寫一份嗎？」",
    "choices": [
      {
        "text": "「別慌，把你做過的事唸一遍，我現在開電腦幫你整份寫到閃閃發亮！」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -8,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "履歷看起來超神，你幫他寫到半夜兩點半。",
        "long": "面試官一問履歷細節他完全答不出來，因為那根本非本人所寫。"
      },
      {
        "text": "「先深呼吸！我現在陪你列三個亮點骨幹，週末你自己寫完初稿我幫你模擬面試 15 分鐘」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}找到著力點焦慮減半，隔天真的開始認真寫初稿。",
        "long": "他自己盤點出優勢，面試時講得超有自信。"
      },
      {
        "text": "「你先照我丟給你的三個問題寫出 300 字草稿，寫完我才幫你潤字喔」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 4,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}乖乖動筆寫完，你只花十分鐘就幫他修出亮點。",
        "long": "對方先動手再幫忙，這才叫真正的協助。"
      },
      {
        "text": "「學校職涯中心有免費履歷健檢，那邊業師比我專業多了，快去預約！」",
        "type": "deflect",
        "fx": {
          "energy": 0,
          "trust": -1,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}半信半疑去預約，意外拿到超實用的專業回饋。",
        "long": "不硬扛超出自己範圍的事，幫他接上對的資源。"
      },
      {
        "text": "「現在才焦慮太晚了吧，平常多參加一點活動比較實在，我要先睡了」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 1,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時關燈睡覺，但{npc}看到這句整晚更焦慮。",
        "long": "講的是大實話，但在對方低潮時補刀真的超傷感情。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s5_yijun_vent",
    "slot": 4,
    "day": "週四 23:35",
    "tag": "抱怨循環",
    "category": "emotion",
    "title": "連續第五天聽她罵同一個雷幹部",
    "desc": "這已經是{npc}本週第五次傳二十條 60 秒語音給你，抱怨同一個不做事的幹部。前四次你給建議她都說「可是我不敢直接講啦」，今晚又從頭重罵一遍。",
    "choices": [
      {
        "text": "忍著疲憊把二十條語音全聽完，繼續跟著她一起罵一小時順她的毛",
        "type": "overhelp",
        "fx": {
          "energy": -13,
          "trust": 6,
          "growth": -7,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "{npc}罵完舒坦去睡了，你滿腦子負面情緒翻來覆去睡不著。",
        "long": "問題原地踏步，你正式升級為固定情緒垃圾桶。"
      },
      {
        "text": "「聽得出來你超氣！但重複氣好傷肝，我們花十分鐘一起寫一句不傷和氣的溝通訊息給他？」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 5,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}停頓五秒，竟然真的跟你一起擬好訊息送出了！",
        "long": "幫她把情緒轉成行動，直接打破五天抱怨循環。"
      },
      {
        "text": "「我今天腦袋已經過熱沒辦法聽 20 條語音，你打成三行重點明天中午我們討論怎麼解決」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 3,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}被迫濃縮成三行字，打完後反而自己理清了頭緒！",
        "long": "設下溝通格式上限，意外幫對方冷靜下來。"
      },
      {
        "text": "用 2 倍速快轉聽完，回一個「真的辛苦你了拍拍，早點睡喔」就關通知",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": 0,
          "growth": 0,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "花最少力氣敷衍過去，但明天大概還會有第六集。",
        "long": "短期省事，但根本沒改變互動模式。"
      },
      {
        "text": "「你都罵五天了又不去講，我真的聽膩了先睡囉掰掰」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -8,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手機瞬間安靜，世界一片和平。",
        "long": "{npc}瞬間玻璃心碎滿地，接下來一週對你超冷淡。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "sceneTag": "emotion"
  },
  {
    "id": "s5_xiaoyu_freework",
    "slot": 4,
    "day": "週四 22:00",
    "tag": "免費勞務",
    "category": "daily",
    "title": "{npc}幫系學會找你免費修 30 張照",
    "desc": "晚上十點，{npc}不好意思地傳來三十張活動照片：「欸，系學會叫我明天交精修照但我不會用 Lightroom…你拍照修圖最神了，可以幫我調亮去背一下嗎？之後請你吃宵夜！」",
    "choices": [
      {
        "text": "看學弟這麼焦慮，硬著頭皮熬夜把三十張全部精修調色完",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 8,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}狂讚你神仙下凡，但你隔天黑眼圈重到像熊貓。",
        "long": "系學會發現免費修圖超好用，下次活動直接傳五十張。"
      },
      {
        "text": "「我幫你修三張存成濾鏡預設檔，教你怎麼一鍵批次套用，剩下 27 張你十分鐘就能自己跑完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}試完一鍵套用驚呆了：「原來可以這樣！超神！」",
        "long": "教會批次工具，既幫到大忙又徹底斷絕無償代工。"
      },
      {
        "text": "「三十張我今晚修不完，你先挑出最關鍵的 5 張主照，我只幫你修這 5 張」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}精挑出 5 張最重要的照片，你二十分鐘輕鬆收工。",
        "long": "主動縮小協助範圍，在自己負荷內給出最大價值。"
      },
      {
        "text": "「我這週作業也炸了，推薦你用這個手機修圖 App 一鍵自動調光超快」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -1,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}用 App 十分鐘搞定交差，雖然不算頂尖但完全夠用。",
        "long": "給對工具省下大把青春，零壓力。"
      },
      {
        "text": "「我平常接案修圖一張要收錢的，免費修三十張真的沒辦法喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}連忙道歉「對不起我不知道行情」，立刻去問別人。",
        "long": "專業底線立得超穩，但直屬關係稍微降溫。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "skill_help"
  },
  {
    "id": "s6_xiaoyu_ppt_backlash",
    "slot": 4,
    "day": "週四 10:15",
    "tag": "連鎖・依賴反噬",
    "category": "teaching",
    "title": "「你上次做超快，這份再救一次！」",
    "desc": "才隔幾天，{npc}又抱著筆電笑嘻嘻衝過來：「欸！上次你幫我弄的簡報拿全班最高分！我下週還有一門課要報，空白檔我傳雲端了，再拜託神救援一次啦！」",
    "choices": [
      {
        "text": "心裡後悔但拉不下臉，硬著頭皮說「好啦這是最後一次喔」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 6,
          "growth": -9,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}歡呼跑走，你心裡超清楚「最後一次」根本是騙自己的。",
        "long": "你正式淪為他的專屬無薪美工外包。"
      },
      {
        "text": "「上次幫你做反而害你沒學到，這次你先照上次格式自己排五頁，排完我再幫你抓細節」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 4,
          "growth": 10,
          "boundary": 7
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}愣住一秒，摸摸頭說「好像也是，那我先自己試試看」。",
        "long": "你親手幫彼此止血，把單向依賴拉回正向成長。"
      },
      {
        "text": "「我只幫你改封面跟最後結論頁，中間內容你要自己做完傳來」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 3,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點頭答應，至少這次他得自己扛下七成工作。",
        "long": "逐步把責任還給當事人，減少反彈又能止損。"
      },
      {
        "text": "「上次我只是剛好有空，這週期中炸裂真的不行，你翻上次那份照抄排版啦」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -2,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}說聲好喔，打開你上次幫他做的檔案自己套字。",
        "long": "至少沒再賠進時間，逼他自己摸一次。"
      },
      {
        "text": "「以後別再叫我幫做簡報了，自己的作業自己弄啦！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 3,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}嚇了一跳默默收回筆電走掉。",
        "long": "徹底斬斷依賴鏈，但學弟大概一學期都不敢找你了。"
      },
      {
        "text": "「看你弄這麼痛苦我直接幫你全做好算了，連下次的範本我也順便幫你先建好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -11,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}崇拜到不行，你卻不知不覺把自己綁成終身免費代工。",
        "long": "完全剝奪對方練習機會，極端依賴連鎖即將啟動。"
      },
      {
        "text": "「我先做第一步示範給你看，第二步你做我旁邊看，確認會了後面交給你發揮！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": 11,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手把手帶過第一步後，{npc}突然開竅越做越順手！",
        "long": "標準的鷹架帶練，短期多花十分鐘換來長久省心。"
      },
      {
        "text": "「網路上教學一堆都不會自己查嗎？一直伸手很煩耶，自己想辦法啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}臉瞬間漲紅低頭道謝就閃人，場面超尷尬。",
        "long": "直球開嗆嚇跑了伸手黨，但也留下難纏的社交後座力。"
      }
    ],
    "requiresNpcDep": true,
    "chainHint": "因為你上半週直接幫{npc}代勞，他已經習慣把空白檔丟給你了",
    "sceneTag": "skill_help"
  },
  {
    "id": "s6_xiaoyu_ppt_payoff",
    "slot": 5,
    "day": "週五 10:15",
    "tag": "連鎖・成長回饋",
    "category": "teaching",
    "title": "{npc}帶著升級版簡報回來反饋你！",
    "desc": "{npc}超興奮地把筆電轉給你看：「欸你看！我用你上次教的方法自己做出超帥簡報，還順手整理了一套我們系通用的萬用模板，要分你一起用嗎？」",
    "choices": [
      {
        "text": "「太神了吧！你根本青出於藍，模板我收下，下次社團迎新簡報換你帶新人？」",
        "type": "empower",
        "fx": {
          "energy": 6,
          "trust": 8,
          "growth": 9,
          "boundary": 5
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}成就感爆棚，爽快答應下次幫忙帶其他學弟妹。",
        "long": "真正的雙向共好啟動：你的負擔變輕，團隊戰力升級！"
      },
      {
        "text": "「超強！走，今天換我請你喝飲料順便交流兩個進階排版小招」",
        "type": "conditional",
        "fx": {
          "energy": 2,
          "trust": 8,
          "growth": 6,
          "boundary": 4
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩個人像同儕一樣切磋，氣氛超輕鬆愉快。",
        "long": "從單向求助進化成互助夥伴關係。"
      },
      {
        "text": "「讚耶！那我順便幫你把這套模板再精修五個配色版本好了」",
        "type": "overhelp",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": -2,
          "boundary": -4
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}笑說不用那麼費工啦，但你還是忍不住手癢想弄到滿分。",
        "long": "有時候放不下完美主義，也是另一種善意過量喔。"
      },
      {
        "text": "「做得超棒！模板我先存雲端，我等等要趕課先閃囉！」",
        "type": "deflect",
        "fx": {
          "energy": 5,
          "trust": 3,
          "growth": 4,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你白賺一套好用模板又完全不花時間，超爽。",
        "long": "簡短肯定後各自忙碌，清爽無負擔。"
      },
      {
        "text": "「嗯還不錯啦，但我平常習慣用自己的模板，你自己留著用就好」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -4,
          "growth": 1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑容微微一僵，摸摸頭把筆電收起來。",
        "long": "雖然守住習慣，但不小心澆熄了一點學弟的熱情。"
      },
      {
        "text": "「太感動了！那我這週順便幫你把全部通識報告的簡報也都升級一遍！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 10,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}嚇到連忙說不用啦，但你還是忍不住幫到底。",
        "long": "對方已經獨立了，別又把責任搶回自己身上。"
      },
      {
        "text": "「超讚！把你的排版心得寫成三點小筆記貼系群，造福更多同學！」",
        "type": "empower",
        "fx": {
          "energy": 5,
          "trust": 8,
          "growth": 10,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}開心分享出去，全系都誇你們這組超有料。",
        "long": "讓正向成長擴散出去，大家都變強！"
      },
      {
        "text": "「喔不錯啦，反正你以後別再拿空白檔來煩我就好。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -12,
          "growth": -1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}臉上的笑容瞬間凍住，默默收起筆電走掉。",
        "long": "明明是開心回饋的時刻，一句冷言瞬間澆熄熱情。"
      }
    ],
    "requiresNpcGrowth": true,
    "chainHint": "因為你上半週願意花時間帶練，{npc}真的長出實力了！",
    "sceneTag": "payoff_chat"
  },
  {
    "id": "s6_chenghan_lab",
    "slot": 5,
    "day": "週五 13:40",
    "tag": "實驗危機",
    "category": "report",
    "title": "實驗數據按錯歸零，搭檔兩手一攤",
    "desc": "實作課做到一半，{npc}不小心按到重設鍵讓兩小時數據全消失。他抓抓頭乾笑：「慘了手殘…剩下的儀器你比較熟，全交給你重測，我在旁邊幫你加油兼紀錄啦！」",
    "choices": [
      {
        "text": "怕來不及下課，默默自己一個人重跑整組實驗加登錄數據",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 5,
          "growth": -8,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "你滿頭大汗壓線交卷，{npc}在旁邊滑完兩場手遊。",
        "long": "期末實作考他完全不會操作，整學期都靠你背。"
      },
      {
        "text": "「一起重測才來得及！我唸參數你操作儀器，我同步打表格，二十分鐘拚完」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 5,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}放下手機乖乖動手操作，這回一次成功還超有成就感。",
        "long": "兩個人都熟練儀器步驟，下堂課配合變超順。"
      },
      {
        "text": "「是你按掉的，這次重測你當主操作手，我只負責在旁邊幫你看有沒有按錯」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 1,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}臉色微僵，但理虧只好乖乖自己重測一遍。",
        "long": "把後果還給當事人，他這次真的記住步驟了。"
      },
      {
        "text": "「快下課了來不及重測，直接舉手問助教能不能用備份範本數據補算」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": 2,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "助教同意讓你們下週補測半小時，當場解除警報。",
        "long": "懂得向外求援找制度解法，不必硬拚。"
      },
      {
        "text": "「你按掉的你自己留校重測，我這組數據我先照舊截圖交給助教」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -8,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你準時背書包下課，留{npc}一個人在實驗室發呆。",
        "long": "保護了自己，但這段搭檔關係正式決裂。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s6_yijun_ta",
    "slot": 5,
    "day": "週五 11:30",
    "tag": "行政加碼",
    "category": "club",
    "title": "社團評鑑檔案缺人整理，{npc}來借將",
    "desc": "{npc}抱著一箱歷年社團資料跑來：「學校社團評鑑下週一截止，這些一百多張活動照片跟簽到表要全部掃描歸檔，你做事最細心，週末可以幫我扛一半嗎？」",
    "choices": [
      {
        "text": "「整箱給我吧，反正你最近評圖也很累，我週末全幫你掃完整理好」",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 8,
          "growth": -6,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}感動到快哭，你整個週末都在跟掃描機約會。",
        "long": "社團從此把所有枯燥文書都預設丟給你。"
      },
      {
        "text": "「我們週末約社辦辦一場『評鑑披薩趴』，揪五個幹部一起掃描歸檔，兩小時全收工！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 8,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊吃披薩邊分工掃描，不到兩小時搞定還超歡樂！",
        "long": "把苦差事變成團體共創，沒人需要獨自心累。"
      },
      {
        "text": "「我週末只能出 90 分鐘幫忙掃描，照片命名跟排版要其他人接力喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}立刻排好接力表，你時間一到準時打卡下班。",
        "long": "給出明確的時間上限，幫得有誠意又不超載。"
      },
      {
        "text": "「現在手機掃描 App 超快，我教你設共用資料夾，每個活動負責人自己拍五張上傳就好」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": 3,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家各花三分鐘上傳自己的那場活動，整箱資料瞬間數位化！",
        "long": "用流程優化取代苦力，全社團一起省電。"
      },
      {
        "text": "「我週末已經排滿行程了，評鑑檔案沒辦法幫忙喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 0,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}嘆口氣抱著箱子離開。",
        "long": "你完整保住了週末，只是稍微有點內疚感。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s6_azhe_dorm_noise",
    "slot": 5,
    "day": "週五 15:20",
    "tag": "生活磨合",
    "category": "daily",
    "title": "{npc}帶朋友來休息區打電動吵翻天",
    "desc": "週五下午你想在房間安靜補個眠，{npc}突然帶了兩個別寢朋友回來開語音打遊戲，笑聲跟鍵盤聲震天響，還順口問你：「欸不介意我們玩到六點吧？借用一下你的椅子喔！」",
    "choices": [
      {
        "text": "不好意思掃大家興，笑說「沒關係你們玩」，自己戴耳塞硬忍三小時",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 6,
          "growth": -5,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}跟朋友玩超嗨，你忍到頭痛欲裂完全沒休息到。",
        "long": "他以為你真的完全不介意，之後週末房裡變網咖。"
      },
      {
        "text": "「歡迎來玩！但我四點要補眠一小時，我們先約好玩到四點轉戰交誼廳好不好？」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 5,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爽快比讚，四點一到準時帶朋友撤去交誼廳。",
        "long": "顧全室友面子又守住自己的休息權，高段處理。"
      },
      {
        "text": "「椅子可以借，但音量幫我關小一點、不要開擴音，我現在要看書」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 3,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家立刻戴上耳機壓低音量，寢室恢復和平。",
        "long": "具體講出可接受的條件，比默默忍耐舒服多了。"
      },
      {
        "text": "拿著筆電默默轉戰系館自習室：「你們慢慢玩，我剛好要去圖書館」",
        "type": "deflect",
        "fx": {
          "energy": -3,
          "trust": 2,
          "growth": 0,
          "boundary": 4
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你換到安靜的地方休息，但心裡覺得自己好像被趕出房間。",
        "long": "短期避開衝突，但沒有解決宿舍空間共識。"
      },
      {
        "text": "「這是寢室又非網咖，要打團戰請去外面吵，我想睡覺」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}朋友瞬間尷尬收包閃人，{npc}臉色超難看。",
        "long": "房間立刻超安靜，但室友間空氣凝結了兩天。"
      },
      {
        "text": "「你們盡量玩到半夜沒關係！我還順便下去幫大家買飲料跟宵夜！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -17,
          "trust": 9,
          "growth": -7,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "大家歡呼封你為最佳主人，你累到半夜三點才能睡。",
        "long": "為了當好人把自己的休息空間徹底讓出。"
      },
      {
        "text": "「大家玩得超嗨耶！我們約好四點半前先降音量，晚上一起轉戰交誼廳續攤？」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 7,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家立刻配合戴上耳機，氣氛既歡樂又互相尊重。",
        "long": "用輕鬆方式立下空間公約，皆大歡喜。"
      },
      {
        "text": "「吵死了全部給我滾出去！這裡是讀書休息的地方又非網咖！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "現場空氣瞬間結冰，{npc}跟朋友臉色鐵青收包閃人。",
        "long": "空間立刻安靜，但這段交情直接裂成兩半。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s7_azhe_dinner_backlash",
    "slot": 5,
    "day": "週五 18:30",
    "tag": "連鎖・跑腿反噬",
    "category": "daily",
    "title": "宿舍點餐專線正式擴編？",
    "desc": "週五傍晚你剛拿起鑰匙要出門透氣，{npc}不但立刻報了兩家店的品項，還順口補一句：「對了隔壁阿明也說要一份鹽酥雞，上次你買超快，錢我們週末再一起算啦！」",
    "choices": [
      {
        "text": "嘴上說好心裡滴血，提著三大袋食物像熊貓外送員一樣走回宿舍",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 6,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "大家吃得超爽，你回到座位累到連飯都懶得吃。",
        "long": "你的熱心正式貶值成理所當然的免費服務。"
      },
      {
        "text": "笑著搖頭：「我今天只想買自己這份！下次代買一律先轉帳＋只限同家店，明天換你當外送長！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 4,
          "growth": 8,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}尷尬笑說「抱歉太順口了」，馬上自己開外送 App。",
        "long": "溫和把界線拉回來，成功止住無底洞。"
      },
      {
        "text": "「我可以幫你帶同一家的便當，但隔壁房跟別家店的真的提不動喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}立刻改口只點同一家，並當場先轉帳給你。",
        "long": "守住合理負荷，既沒撕破臉也沒被無限加碼。"
      },
      {
        "text": "「我今天其實要去跟朋友吃飯沒有要回宿舍喔，你們自己叫外送吧！」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 0,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "輕鬆閃過這次跑腿，只是下次出門可能還會被問。",
        "long": "善意白謊暫時解圍，但還沒真正立下規則。"
      },
      {
        "text": "「我又不是免費外送員，要吃自己出門買啦！」說完直接摔門出去",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -8,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "積壓一週的怨氣一次炸開，寢室瞬間鴉雀無聲。",
        "long": "從此再也沒人敢叫你跑腿，但室友關係出現裂痕。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "requiresNpcDep": true,
    "chainHint": "因為你上半週太好說話，{npc}已經把你當免費外送員了",
    "sceneTag": "errand"
  },
  {
    "id": "s7_azhe_dorm_payoff",
    "slot": 6,
    "day": "週六 18:30",
    "tag": "連鎖・正向互助",
    "category": "daily",
    "title": "回房驚喜：{npc}買了飲料等你！",
    "desc": "週五傍晚你忙完回到寢室，桌上擺著一杯你最愛的無糖四季春。{npc}笑說：「今天輪到我買晚餐跟倒垃圾，順手幫你帶了一杯！你上次訂的輪流規則超讚，大家都不累。」",
    "choices": [
      {
        "text": "「太感動了吧！這才是神仙室友，週末我們一起揪團玩桌遊放鬆？」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 8,
          "growth": 7,
          "boundary": 4
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "喝完茶整個回血，宿舍氣氛融洽到不行！",
        "long": "清楚的規則絕非冷漠，反而讓互助變得輕鬆長久。"
      },
      {
        "text": "「謝啦超貼心！飲料錢我現在轉給你，明天垃圾換我倒」",
        "type": "conditional",
        "fx": {
          "energy": 5,
          "trust": 6,
          "growth": 5,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雙方有來有往清清楚楚，相處零壓力。",
        "long": "健康的人際邊界讓善意雙向流動。"
      },
      {
        "text": "「哇你買飲料給我，那我順便幫你把這籃衣服拿去烘乾摺好回報你！」",
        "type": "overhelp",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": -3,
          "boundary": -5
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}笑說不用那麼客氣啦，但你還是習慣加倍還人情。",
        "long": "學著大方接受別人的善意，不必焦慮到加倍奉還喔。"
      },
      {
        "text": "「讚喔謝啦！」喝兩口就戴上耳機繼續忙自己的事",
        "type": "deflect",
        "fx": {
          "energy": 6,
          "trust": 2,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "安穩充電，簡單明快。",
        "long": "雖然有點省話，但也沒任何負擔。"
      },
      {
        "text": "「其實我最近戒茶了，但還是謝啦先放著」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -4,
          "growth": 0,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}微微尷尬笑了一聲「喔喔下次問你」。",
        "long": "誠實沒錯，但稍微澆了一點室友的心意。"
      },
      {
        "text": "「你買飲料給我我超不好意思！明天起整週三餐跟垃圾全包在我身上！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -15,
          "trust": 9,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}傻眼笑說「一杯茶而已不用賣身啦！」，你卻真的開始忙進忙出。",
        "long": "接受一點善意不必焦慮到加倍還債。"
      },
      {
        "text": "「讚啦這才是神隊友！那這週五我們一起合資買點心開個小慶功！」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 9,
          "growth": 8,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩人擊掌成交，相處起來輕鬆又有默契。",
        "long": "雙向流動的善意最讓人回血！"
      },
      {
        "text": "「不用買飲料給我啦，免得欠你人情以後又要幫你跑腿。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -13,
          "growth": -2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}尷尬愣在原地，把飲料默默拿回自己桌上。",
        "long": "過度防禦把別人的好意都推開了。"
      }
    ],
    "requiresNpcGrowth": true,
    "chainHint": "因為你上半週跟{npc}立好了公平互助規則",
    "sceneTag": "payoff_chat"
  },
  {
    "id": "s7_xiaohan_karaoke",
    "slot": 6,
    "day": "週六 20:00",
    "tag": "合群壓力",
    "category": "emotion",
    "title": "週五夜唱局：不來就不夠意思？",
    "desc": "你已經累了一整週只想早點躺平。{npc}拉了五個人在群組揪夜唱到早上六點，還特別標記你：「少你一個不嗨啦！上次你都有去，這次一定要陪大家唱通宵！」",
    "choices": [
      {
        "text": "怕掃大家興，拖著快散架的身體硬撐去夜唱到天亮",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 8,
          "growth": -3,
          "boundary": -9
        },
        "dep": 1,
        "emoDrain": 1,
        "short": "現場氣氛很嗨，但你坐沙發上整個人當機，週末全報銷。",
        "long": "為了合群透支體力，回來後反而更不想社交。"
      },
      {
        "text": "「我這週電量只剩 5% 撐不到天亮！今晚先在家補血，明天中午大家睡醒我請客約早午餐！」",
        "type": "empower",
        "fx": {
          "energy": 6,
          "trust": 5,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家笑說「保重肝臟」，真的改約隔天中午早午餐！",
        "long": "誠實說出體力極限並給替代方案，真朋友反而更體諒。"
      },
      {
        "text": "「我去唱前三小時到十一點半就先閃人睡覺，這樣既陪到大家又不爆肝！」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 6,
          "growth": 4,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "唱完最嗨的前三小時準時撤退，玩得開心又沒熬夜。",
        "long": "用時間上限化解全有或全無的社交兩難。"
      },
      {
        "text": "「我明天早上家裡有事真的不能熬夜，祝你們唱爆！」",
        "type": "deflect",
        "fx": {
          "energy": 5,
          "trust": 0,
          "growth": 1,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家回了幾個可惜貼圖，你舒舒服服洗熱水澡早睡。",
        "long": "標準萬用理由，輕鬆下莊零內耗。"
      },
      {
        "text": "直接把群組設靜音已讀不回，週六下午才假裝剛看到",
        "type": "refuse",
        "fx": {
          "energy": 6,
          "trust": -7,
          "growth": 0,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你睡了十小時滿血復活。",
        "long": "{npc}覺得你突然人間蒸發，下次揪團可能就略過你了。"
      },
      {
        "text": "「衝啊我奉陪到天亮！明天早八就算直接陣亡我也無所謂！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 10,
          "growth": -5,
          "boundary": -11
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "你硬撐到清晨六點，整個週末徹底報銷起不來床。",
        "long": "為了不掃興把身體壓榨到極限。"
      },
      {
        "text": "「今晚我先當乖寶寶充電，明天中午我揪大家吃早午餐聽你們分享夜唱八卦！」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 7,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家笑說超期待早午餐，沒人覺得掃興！",
        "long": "用替代方案保住友誼也保住肝臟。"
      },
      {
        "text": "「都幾歲了還在夜唱浪費時間，以後這種無聊局別再標我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": -1,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組瞬間死寂，沒人回話，之後揪團徹底略過你。",
        "long": "不想去其實不用批評大家的興趣。"
      }
    ],
    "sceneTag": "social_invite"
  },
  {
    "id": "s7_chenghan_shift",
    "slot": 6,
    "day": "週六 21:00",
    "tag": "代班慣犯",
    "category": "daily",
    "title": "打工搭檔第三次臨時甩班給你",
    "desc": "一起在校外打工的{npc}私訊你：「救命！我明天突然想跟朋友衝外縣市玩，幫我代明天的八小時早班好不好？店長超兇我不敢請假！」這已經是他這個月第三次臨時丟班給你。",
    "choices": [
      {
        "text": "看他拜託這麼多次心一軟，把原本排好的週末計畫全取消幫他代班",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 6,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}爽爽出遊發限動，你在店裡站整天腳快斷掉。",
        "long": "他發現只要喊救命你就會接，下個月照樣臨時放鳥。"
      },
      {
        "text": "「我明天真的沒空代，但我教你怎麼禮貌跟店長報備，你現在在排班大群問誰想多賺時數最快」",
        "type": "empower",
        "fx": {
          "energy": -2,
          "trust": 3,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}硬著頭皮在大群問，結果真的有缺錢工讀生秒接！",
        "long": "沒替他扛後果，反而逼他學會自己處理職場排班。"
      },
      {
        "text": "「我只能幫你代早上四小時，下午四小時你自己找人接，而且下週我的晚班換你代！」",
        "type": "conditional",
        "fx": {
          "energy": -7,
          "trust": 4,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}為了出門爽快答應交換班次，各取所需。",
        "long": "把無償救火變成對等換班，不再單方面吃虧。"
      },
      {
        "text": "「我明天要回家幫家人忙真的抽不開身，祝你順利找到人喔」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 2,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「好吧我再問別人」，你安全保住休假。",
        "long": "簡單明確的拒絕，不給對方討價還價的空間。"
      },
      {
        "text": "「這月都幫你代兩次了，想出去玩就自己提早排休，不要臨時丟鍋啦」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -7,
          "growth": 3,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回一句「好啦拍謝」，從此再也不敢隨便丟班給你。",
        "long": "底線超硬朗，但上班見面時氣氛有點尷尬。"
      },
      {
        "text": "「小事啦不用客氣！不只今天，這整週你沒空的話我都順便幫你一起搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}樂不可支直呼你大善人，你卻默默幫自己簽了賣身契。",
        "long": "無條件擴大承諾，很快就會迎來排山倒海的依賴反噬。"
      },
      {
        "text": "「我們乾脆訂個輪流表，今天我幫你撐，下週換你罩我，有來有往最爽快！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超公平馬上擊掌成交，氣氛超好。",
        "long": "把單向幫忙升級成雙向互助，人情最長久。"
      },
      {
        "text": "「我跟你很熟嗎？自己的生活瑣事別一直麻煩別人好不好，煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "{npc}整個傻眼回一句「有必要這麼兇嗎」，氣氛降至冰點。",
        "long": "雖然從此沒人敢再麻煩你，但人際裂痕立刻擴大。"
      }
    ],
    "sceneTag": "errand"
  },
  {
    "id": "s7_yijun_deficit",
    "slot": 6,
    "day": "週六 19:30",
    "tag": "預算超支",
    "category": "club",
    "title": "慶功宴點太多超支 1,800 元",
    "desc": "社團聚餐不小心超支 1,800 元，{npc}私下找你商量：「社費已經見底，跟大一追收怕嚇跑他們，我們幾個核心幹部先墊，聽說你打工存比較多要不要先貼一半？」",
    "choices": [
      {
        "text": "不想讓{npc}為難，默默掏出一張千元鈔說「這張算我的沒關係」",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 8,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}連聲道謝，你下週得連吃五天超商即期品。",
        "long": "社團沒學到預算控管，以後超支又期待有人兜底。"
      },
      {
        "text": "「帳目要公開透明！我們跟全體說明，幹部平分固定比例，剩下改由下次點心費微調回補」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 6,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "全體幹部一致認同透明處理，問題公平解決沒冤大頭。",
        "long": "一起承擔預算紀律，團隊成熟度大躍進。"
      },
      {
        "text": "「我可以跟大家一起平分幹部那份（每人 300），但沒辦法單獨貼一半喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 4,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點頭說「對不起剛太急了，那全部幹部平分最公平」。",
        "long": "不當冤大頭又展現團隊擔當，帥氣俐落。"
      },
      {
        "text": "「我這月房租剛繳完也很吃緊耶，還是直接跟課指組申請看看有沒有補助？」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家轉去查補助辦法，沒把壓力全壓在你身上。",
        "long": "巧妙把焦點從私人荷包拉回制度資源。"
      },
      {
        "text": "「超支本來就該當場全體 AA，我只付我吃的那份，多的我不管喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "現場氣氛一陣尷尬，最後只好真的全體平分。",
        "long": "荷包一毛沒少，但核心群覺得你有點太算計。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "sceneTag": "money"
  },
  {
    "id": "s8_chenghan_backlash",
    "slot": 6,
    "day": "週六 14:00",
    "tag": "連鎖・報告反噬",
    "category": "report",
    "title": "「延伸心得也全權拜託總編大人！」",
    "desc": "週六下午你正想耍廢，{npc}在報告群組丟了五句條列式筆記：「上次你改完我們拿全班最高分！這份延伸書面我把想法寫好了，老樣子麻煩總編大人幫我們擴寫排版喔！」",
    "choices": [
      {
        "text": "覺得自己寫比催他快十倍，嘆口氣又把整個週六下午賠進去",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 6,
          "growth": -10,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "組員在群組狂刷愛心，你徹底成為全組的免費槍手。",
        "long": "沒人真正參與思考，你的精力條正在狂閃紅燈。"
      },
      {
        "text": "「這次我只做最後統整校對，不代寫正文！每人負責 500 字明晚八點貼雲端，沒交就照實填貢獻度」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 3,
          "growth": 10,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}發現這回真的不能躺贏，摸摸鼻子開始查資料動筆。",
        "long": "雖然多花點溝通力氣，但終於把合作拉回正軌。"
      },
      {
        "text": "「你這五句太少了，我們現在開十分鐘語音你口述想法，你自己打成段落我再幫你順」",
        "type": "conditional",
        "fx": {
          "energy": -7,
          "trust": 4,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "十分鐘引導完，{npc}自己把八百字生出來了。",
        "long": "陪他起個頭但不替他寫，效率跟成長兼顧。"
      },
      {
        "text": "「我這週末有事沒空當總編喔，這份交給其他組員輪流當統整人吧」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -2,
          "growth": 3,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組安靜半小時後，另一位組員跳出來接手催稿。",
        "long": "果斷把總編帽子交出去，保住週六午後。"
      },
      {
        "text": "「上次幫你改完還想繼續白嫖？這份我只交我的段落，你們自己看著辦」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組直接吵起來，你關掉通知去喝咖啡。",
        "long": "你解脫了，但這組的信任也徹底碎裂。"
      },
      {
        "text": "「交給我吧！我今晚直接通宵把這塊加上周邊雜事全部做到 120 分，你們去睡就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家狂刷神隊友貼圖，你一個人硬扛到太陽升起。",
        "long": "極端包辦會讓團隊徹底失能，並引爆後續爛攤子雪崩。"
      },
      {
        "text": "「這件事一個人做太硬了，我們開個 15 分鐘快閃共編，每人認領一小塊當場衝完！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 10,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家邊聊天邊分工，出乎意料地超快推進一大截。",
        "long": "把重擔拆小讓所有人參與，合作反而變得有成就感。"
      },
      {
        "text": "「這種爛攤子愛找誰找誰，我只顧好我自己的份，再丟過來我就直接退群！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 1,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "群組徹底死寂，沒人敢再標記你，但團隊氣氛直接炸裂。",
        "long": "強硬開嗆雖然爽快，後面可能會面臨被孤立的連鎖反應。"
      }
    ],
    "requiresNpcDep": true,
    "chainHint": "因為你上半週把{npc}的報告全扛下來，他決定繼續躺贏",
    "sceneTag": "team_work"
  },
  {
    "id": "s8_chenghan_payoff",
    "slot": 7,
    "day": "週日 14:00",
    "tag": "連鎖・團隊升級",
    "category": "report",
    "title": "奇蹟發生：{npc}提早交出神級初稿！",
    "desc": "週六下午你點開雲端文件，驚呆了——{npc}竟然提早一天交出結構完整、數據齊全的報告，還留言：「照你上次給的檢核表自己順了兩遍，看看哪裡還能加強！」",
    "choices": [
      {
        "text": "「寫得超有料！我補兩張圖表就 100 分，這組根本開外掛！」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 8,
          "growth": 9,
          "boundary": 5
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "整份報告提早兩天定稿，整個週末直接空出來！",
        "long": "當每個人都真的參與，團隊協作原來可以這麼輕鬆。"
      },
      {
        "text": "「超讚！那最後封面跟簡報排版放手交給你們自由發揮，我完全信任！」",
        "type": "conditional",
        "fx": {
          "energy": 8,
          "trust": 6,
          "growth": 7,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}感受到被信任，做出來的排版比你預期還帥。",
        "long": "學會放手信任夥伴，才是成熟的協作。"
      },
      {
        "text": "「寫得不錯喔！但我還是習慣從頭到尾再幫大家精修一遍字距比較安心」",
        "type": "overhelp",
        "fx": {
          "energy": -8,
          "trust": 4,
          "growth": -3,
          "boundary": -5
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "成品變 101 分，但你又不小心把週六下午花在調格式。",
        "long": "有時候放不下細節控制欲，會讓自己白忙一場。"
      },
      {
        "text": "「收到，我看過沒問題，那我先去忙別科囉」",
        "type": "deflect",
        "fx": {
          "energy": 6,
          "trust": 2,
          "growth": 3,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "清爽俐落收工，完全不浪費時間。",
        "long": "公事公辦高效率，零內耗。"
      },
      {
        "text": "「還行啦，不過第二段數據來源記得自己補上，不然會被老師扣分」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -3,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「好我馬上補」，雖然專業但少了一點鼓勵。",
        "long": "挑出錯誤沒錯，但先誇一句再指正氣氛會更好。"
      },
      {
        "text": "「寫得太好了！為了感謝你，最後書面報告跟口頭簡報我直接通宵全包！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -17,
          "trust": 9,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}直說不用這麼拚，你卻忍不住把所有收尾全攬過來。",
        "long": "隊友都站起來了，學著安心交棒吧！"
      },
      {
        "text": "「這水準根本滿分！明天我們花十分鐘對一下上台串場，穩拿高分！」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 9,
          "growth": 9,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "合作順到像開外掛，整組氣氛超熱血。",
        "long": "真正的團隊默契就是越合作越省力！"
      },
      {
        "text": "「早就該這樣寫了，前幾天到底在拖什麼？下次別再這麼慢。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 3,
          "trust": -13,
          "growth": -2,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}原本興奮的表情瞬間垮掉，只回了一句「喔」。",
        "long": "在夥伴進步時澆冷水，最容易抹殺下次的動力。"
      }
    ],
    "requiresNpcGrowth": true,
    "chainHint": "因為你上半週沒有縱容摸魚，而是拉{npc}一起分工共作",
    "sceneTag": "payoff_chat"
  },
  {
    "id": "s8_xiaohan_backlash",
    "slot": 7,
    "day": "週日 15:30",
    "tag": "連鎖・情緒反噬",
    "category": "emotion",
    "title": "電影剛散場：15 通未接＋情緒勒索",
    "desc": "你週六下午只是看場電影關靜音兩小時，打開手機竟跳出 15 通未接來電跟滿屏訊息：「我剛剛心情超差，為什麼都不接？你上次還說隨時都在的，是不是覺得我很煩？」",
    "choices": [
      {
        "text": "瞬間超愧疚馬上道歉，取消晚上的個人聚餐直接衝去宿舍陪她",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 6,
          "growth": -8,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "她不生氣了，但你覺得自己好像被裝了 24 小時追蹤器。",
        "long": "這段友情正在悄悄滑向令人窒息的情緒共生。"
      },
      {
        "text": "「我剛看電影關靜音啦！我很在乎你，但我不可能 24 小時隨傳隨到，晚上七點聊 30 分鐘好嗎？」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 5,
          "growth": 9,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "她冷靜十分鐘後回傳：「拍謝我剛剛太焦慮了，七點見。」",
        "long": "溫柔打破不合理的全天候待命期待，救回健康友誼。"
      },
      {
        "text": "「剛在電影院沒辦法接喔，你先把發生的事打成文字，我晚上有空慢慢看完回你」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 3,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "她打完長文冷靜了不少，反而自己想通了一半。",
        "long": "把即時電話壓力轉成非同步文字，保護彼此空間。"
      },
      {
        "text": "「哎呀手機剛好沒電關機了啦，現在還好嗎？」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": 2,
          "growth": -2,
          "boundary": 3
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "暫時安撫住她，但沒講清楚界線，下次關靜音還是會重演。",
        "long": "避開了當下衝突，但問題只是延後爆發。"
      },
      {
        "text": "「我也有自己的生活，奪命連環叩我真的承受不起，先各自冷靜幾天吧」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -10,
          "growth": 2,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手機徹底安靜了，你大口呼吸到久違的自由空氣。",
        "long": "立刻止血保護自己，但這段友情進入冷凍期。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "requiresNpcDep": true,
    "chainHint": "因為你上半週無上限當她的 24 小時情緒急診室",
    "sceneTag": "emotion"
  },
  {
    "id": "s10_xiaohan_burnout",
    "slot": 7,
    "day": "週日 22:30",
    "tag": "終局・身心警訊",
    "category": "emotion",
    "title": "週日深夜的最後兩條求救訊息",
    "desc": "週日晚上十點半，你看著鏡子裡超疲憊的自己，手機又同時亮起——社團群組問明天簡報能不能幫忙最後修版，{npc}也私訊問能不能聽她講十分鐘心事。這是本週最後一個決定。",
    "choices": [
      {
        "text": "想說都撐一週了不差這最後一次，兩邊同時回「好沒問題」",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 7,
          "growth": -7,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "你撐到凌晨三點搞定一切，關掉螢幕那刻徹底掏空。",
        "long": "每個人都覺得你超神，卻沒人問你今天累不累。"
      },
      {
        "text": "誠實回覆兩邊：「這週我真的到極限了，今晚必須先睡飽；明天早上我們再一起看怎麼分工！」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 5,
          "growth": 8,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "出乎意料，兩邊都秒回「辛苦了快去睡！明天我自己先處理」。",
        "long": "原來世界不會因為你休息一晚就崩塌。"
      },
      {
        "text": "「我今晚只剩 15 分鐘電量，語音陪聊 10 分鐘、簡報只抓錯字不重排，十一點準時關機！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 6,
          "growth": 4,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "在自己設的鬧鐘內收尾，十一點準時躺平。",
        "long": "精準控制最後一格電量，不完美但夠聰明。"
      },
      {
        "text": "「剛洗完澡眼睛快張不開了，明天早八前我再幫你們瞄一眼喔晚安！」",
        "type": "deflect",
        "fx": {
          "energy": 6,
          "trust": 1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "溫和把非緊急請求延到明天，今晚好好補血。",
        "long": "學會不秒回非緊急訊息，是大學必修技能。"
      },
      {
        "text": "直接開啟飛航模式，把手機反蓋在桌上倒頭就睡",
        "type": "refuse",
        "fx": {
          "energy": 9,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "世界強制關機，你搶回屬於自己的安靜夜晚。",
        "long": "緊急止損救了身體，下週再慢慢練習怎麼開口設限。"
      },
      {
        "text": "「別擔心，我這週其他事全部先放掉，不管到半夜幾點我都陪你把這件事處理到好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}感動到快哭出來，但你自己的作息與課業直接全線崩盤。",
        "long": "這種無上限保證會把彼此拉進極端依賴的漩渦。"
      },
      {
        "text": "「我們先深呼吸停五分鐘，拿張紙把最急的一件事寫出來，只處理那一件就好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把情緒拆解成具體小步驟，{npc}瞬間沒那麼慌了。",
        "long": "幫對方從焦慮漩渦拉回現實行動，既暖心又有效。"
      },
      {
        "text": "「你每次都這樣情緒爆炸找我，我又不是你的免費諮商師，自己消化完再來找我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": 0,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "空氣瞬間凝結，{npc}眼眶一紅直接轉身離開。",
        "long": "講得太狠雖然立刻清靜，但極可能引爆人際結冰連鎖。"
      }
    ],
    "requiresNpcDep": true,
    "chainHint": "本週累積的多重透支，在週日深夜一次湧上來",
    "sceneTag": "emotion"
  },
  {
    "id": "s10_azhe_cocoa",
    "slot": 7,
    "day": "週日 21:45",
    "tag": "終局・深夜閒聊",
    "category": "daily",
    "title": "{npc}遞來的熱可可與終極拷問",
    "desc": "週日晚上寫完最後一份筆記，{npc}遞給你一杯熱可可隨口問：「欸我觀察你這週每天都在幫各種人解任務，下週期中考週只會更炸，你打算怎麼活下去？」",
    "choices": [
      {
        "text": "「朋友有難還是得挺吧，熬一下就過了，大不了多喝兩杯冰美式」",
        "type": "overhelp",
        "fx": {
          "energy": -9,
          "trust": 6,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}笑著搖頭說你真的太拼太好心了。",
        "long": "如果善意沒有續航力，很快就會變成自己的消耗。"
      },
      {
        "text": "「我決定先鎖死自己的讀書時段，剩下的餘力只用來教方法跟共學，絕不代勞！」",
        "type": "empower",
        "fx": {
          "energy": 6,
          "trust": 6,
          "growth": 8,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}比讚：「那我報名跟你一起去圖書館各自努力！」",
        "long": "清楚自己的界線與助人方式，善意才能長久。"
      },
      {
        "text": "「下週開始採預約制，想找我救火先拿一杯拿鐵來換，而且只限半小時！」",
        "type": "conditional",
        "fx": {
          "energy": 5,
          "trust": 5,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}大笑說「這商業模式有料，我先預約週三！」",
        "long": "幽默設定規則，輕鬆又有效。"
      },
      {
        "text": "「船到橋頭自然直啦，看下週誰先爆炸再說，先乾了這杯可可！」",
        "type": "deflect",
        "fx": {
          "energy": 4,
          "trust": 3,
          "growth": 1,
          "boundary": 3
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩人哈哈大笑碰杯，暫時把煩惱拋到腦後。",
        "long": "偶爾放輕鬆不錯，但下週還是得面對選擇題。"
      },
      {
        "text": "「下週我要徹底開啟防打擾隱身模式，誰密都不回，顧好歐趴最重要！」",
        "type": "refuse",
        "fx": {
          "energy": 8,
          "trust": -5,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你做好全面防禦準備，確保沒人能干擾讀書。",
        "long": "絕對安全，但也可能錯過互相打氣的溫暖。"
      },
      {
        "text": "「沒辦法啊大家需要我，下週期中週就算每天睡三小時我還是會全部幫到底！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -14,
          "trust": 8,
          "growth": -7,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}無奈搖頭說你真的太拼命了。",
        "long": "沒有續航力的熱心，很快會讓自己徹底燃盡。"
      },
      {
        "text": "「我打算開個『期中共學互助群』，大家各自念書、每天花 20 分鐘互相解題不代工！」",
        "type": "empower",
        "fx": {
          "energy": 6,
          "trust": 8,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}眼睛一亮：「超讚我第一個報名！這招有夠聰明！」",
        "long": "把單向救火升級成雙向共學，滿分收尾！"
      },
      {
        "text": "「下週誰再來煩我我就直接封鎖，反正大家平常也只想佔我便宜！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -13,
          "growth": -1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}喝可可的手停在半空，尷尬地回了一句「喔好喔…」。",
        "long": "過度累積的怨氣讓真心關心你的人也嚇到。"
      }
    ],
    "sceneTag": "payoff_chat"
  },
  {
    "id": "s10_chenghan_contest",
    "slot": 7,
    "day": "週日 22:00",
    "tag": "終局・新局邀請",
    "category": "report",
    "title": "全國商業競賽邀約：再跳一坑？",
    "desc": "週日晚上{npc}傳來一個含金量超高的全國競賽簡章：「我們缺一個最會整合簡報跟邏輯的人，大家都推你！不過下週就要交初賽企劃，你要不要加入我們一起衝？」",
    "choices": [
      {
        "text": "覺得被高度肯定超開心，沒看行事曆就秒回「好啊算我一個！」",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 8,
          "growth": -3,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}秒把你拉進群組，當晚立刻多出二十份待讀資料。",
        "long": "接下超出負荷的承諾，常讓自己跟團隊雙輸。"
      },
      {
        "text": "「聽起來很讚！但我先看明確分工表＋確認每週上限四小時，大家 OK 我就衝！」",
        "type": "empower",
        "fx": {
          "energy": 3,
          "trust": 6,
          "growth": 8,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}佩服你超專業，馬上拉出清楚分工表大家一起確認。",
        "long": "先談好規則再點頭，才是對團隊最負責任的態度。"
      },
      {
        "text": "「我這學期真的滿檔，但我推薦{npc}，他這週簡報功力大漲超適合！」",
        "type": "conditional",
        "fx": {
          "energy": 6,
          "trust": 5,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你守住了自己的生活，還順手把好舞台介紹給學弟。",
        "long": "成全別人不必親自上場，轉介也是高段幫忙！"
      },
      {
        "text": "「這比賽太硬了，讓我考慮兩天看這週期中進度再回覆你喔」",
        "type": "deflect",
        "fx": {
          "energy": 5,
          "trust": 2,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "給自己留了緩衝思考期，不衝動答應也不秒拒。",
        "long": "延遲決定是對抗『不好意思拒絕症候群』的好招。"
      },
      {
        "text": "「下週就要交也太趕了吧，這種爆肝局我不參喔祝你們得獎！」",
        "type": "refuse",
        "fx": {
          "energy": 7,
          "trust": -4,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回了個苦笑貼圖，你安心把簡章關掉。",
        "long": "果斷保護週末與睡眠，毫不猶豫。"
      },
      {
        "text": "「沒問題算我一個！初賽企劃書跟簡報我今晚通宵全部幫大家寫完！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 10,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}歡呼把你拉進群組，你的期中週瞬間變成地獄模式。",
        "long": "在掌聲中一口氣接下超載承諾，過勞警報大響。"
      },
      {
        "text": "「有興趣！我們先開 15 分鐘對焦每週投入上限跟分工，確認不會互雷就一起衝！」",
        "type": "empower",
        "fx": {
          "energy": 4,
          "trust": 8,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}大讚你超專業，馬上拉出清楚分工表。",
        "long": "先談規則再點頭，才是成熟協作者的風範。"
      },
      {
        "text": "「下週要交還敢來找人？你們自己平常不準備，別拉我下水好不好！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}瞬間臉色難看回了句「問一下而已幹嘛這麼嗆」。",
        "long": "拒絕機會不必順手把對方的熱情踩碎。"
      }
    ],
    "sceneTag": "team_work"
  },
  {
    "id": "s10_xiaoyu_midnight_msg",
    "slot": 7,
    "day": "週日 22:15",
    "tag": "終局・睡前選擇",
    "category": "teaching",
    "title": "睡前最後一滑：三條不緊急的未讀",
    "desc": "週日最後一個小時，LINE 還躺著{npc}跟另外兩位同學傳來的零碎請教訊息（都不是明天要交的急件）。你泡了一杯熱茶看著螢幕，決定怎麼結束這忙碌的一週。",
    "choices": [
      {
        "text": "怕大家等太久，忍著眼皮打架把三條訊息逐字詳盡回覆完才肯睡",
        "type": "overhelp",
        "fx": {
          "energy": -10,
          "trust": 7,
          "growth": -4,
          "boundary": -8
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "你清零了所有紅點，卻沒留給自己半小時放空。",
        "long": "習慣秒回別人的人，最容易忘記回覆自己的疲憊。"
      },
      {
        "text": "設好明天早上九點的待辦提醒，先放過自己，好好泡個熱水澡早睡",
        "type": "empower",
        "fx": {
          "energy": 8,
          "trust": 4,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "明天精神滿格時回一句，比今晚硬撐十句更有品質。",
        "long": "能走長遠的善意，永遠從先把自己的電充飽開始。"
      },
      {
        "text": "統一回一句「收到！這幾個問題明早十點我整理完一起回你們喔」然後關螢幕",
        "type": "conditional",
        "fx": {
          "energy": 5,
          "trust": 6,
          "growth": 4,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "對方安心知道你有看到，你也準時關機休息。",
        "long": "管理對方的等待預期，既體貼又護肝。"
      },
      {
        "text": "點開掃一眼確認不緊急，標成未讀留到明天搭公車時再慢慢回",
        "type": "deflect",
        "fx": {
          "energy": 6,
          "trust": 1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "不急不躁，把瑣事放進零碎時間處理。",
        "long": "輕鬆自在的生活節奏，零內耗。"
      },
      {
        "text": "全部設成靜音歸檔，心想「大家都大學生了自己查資料啦」倒頭就睡",
        "type": "refuse",
        "fx": {
          "energy": 7,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "心情異常平靜，徹底隔絕外界雜音。",
        "long": "遠離了一切麻煩，但門關太緊也少了人情味。"
      },
      {
        "text": "「不行不能讓大家等！」熬夜到凌晨兩點把三條訊息寫成三篇萬字教學回覆完",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 9,
          "growth": -6,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "你清零了所有紅點，但隔天起床頭痛欲裂。",
        "long": "習慣秒回所有人的人，往往最晚回覆自己的疲憊。"
      },
      {
        "text": "先群發一句「收到！不急的話明早九點我精神飽滿再仔細回你們，早點睡喔」",
        "type": "empower",
        "fx": {
          "energy": 7,
          "trust": 7,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家秒回晚安貼圖，你安心泡熱水澡準時入睡。",
        "long": "管理好彼此的期待，就是最舒服的界線。"
      },
      {
        "text": "直接回「半夜傳這些不急的東西超沒禮貌，以後十點後別密我！」然後開飛航",
        "type": "extreme_refuse",
        "fx": {
          "energy": 7,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手機徹底安靜了，但原本只是隨手請教的朋友嚇到不敢再找你。",
        "long": "設界線其實可以溫柔得多，不必直接引爆衝突。"
      }
    ],
    "sceneTag": "payoff_chat"
  },
  {
    "id": "x4_pleaser_avalanche",
    "slot": 4,
    "day": "週四 16:30",
    "tag": "🔥 極端連鎖・依賴雪崩",
    "category": "daily",
    "requiresExtreme": "pleaser",
    "chainHint": "你前幾天無底線全包的義氣傳遍整個圈子，現在三個請求同時砸過來！",
    "title": "「聽說你超罩！」三份爛攤子同時降臨",
    "desc": "因為你前幾天極端犧牲自己幫{npc}全扛，消息傳開後，{npc}居然把另外兩個朋友也拉進群組：「他們都說你效率超神！這三份雜事拜託一起救火一下，明天早上要！」",
    "choices": [
      {
        "text": "咬牙直接全吞：「沒問題我今晚通宵全幹完！」（徹底無視身體警訊）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -22,
          "trust": 12,
          "growth": -12,
          "boundary": -12
        },
        "dep": 3,
        "emoDrain": 1,
        "short": "群組把你當神明膜拜，你灌了三罐蠻牛手在發抖。",
        "long": "你正式踏入過勞深淵，後面每個請求只會越滾越大。"
      },
      {
        "text": "硬著頭皮幫{npc}扛最難的那份，剩下兩份叫他們自己弄",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 7,
          "growth": -6,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你累到眼皮打架，但至少沒全軍覆沒。",
        "long": "大家還是覺得只要黏著你就有糖吃。"
      },
      {
        "text": "立刻在群組踩煞車：「各位我這週已經爆表！現在立刻分三份，每人認領一份我只幫看大綱」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 4,
          "growth": 11,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "大家愣了三秒後認命領走各自份額，終於止血。",
        "long": "雖然比當初直接說不累，但成功把雪崩擋下來了。"
      },
      {
        "text": "拉{npc}私聊：「我上次幫你是救急，不是開免費工作室，這次你得帶頭把另外兩個人分好工」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 3,
          "growth": 10,
          "boundary": 10
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}不好意思地道歉，回群組把任務重新切開。",
        "long": "把責任交回始作俑者，才真正破解連鎖依賴。"
      },
      {
        "text": "開出硬條件：「我可以當 30 分鐘顧問，但今晚十點準時下線而且飲料你們請」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "三人立刻湊錢點飲料，三十分鐘速戰速決。",
        "long": "把無底線免費外包轉成有限度支援。"
      },
      {
        "text": "丟出三個雲端範本連結：「我現在真的沒空，這些檔案照著改兩小時就搞定了」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": -2,
          "growth": 3,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組安靜五分鐘，大家只好乖乖點連結自己做。",
        "long": "低耗電閃過雪崩，只是人情稍微降溫。"
      },
      {
        "text": "直接回覆：「我最近已經過勞，這三份我全部接不了喔拍謝」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -7,
          "growth": 2,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你保住了今晚的睡眠，群組一陣慌亂。",
        "long": "雖然大家有點傻眼，至少成功自救。"
      },
      {
        "text": "忍無可忍在群組直接開噴：「把我當免費工具人很爽嗎？自己滾去寫！」然後退群",
        "type": "extreme_refuse",
        "fx": {
          "energy": 7,
          "trust": -15,
          "growth": 2,
          "boundary": 11
        },
        "dep": -3,
        "emoDrain": 0,
        "short": "你爽到原地升天，但整個小圈圈直接大地震！",
        "long": "一刀切斷所有依賴債，但也引爆了人際大炎上。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x4_cold_blowback",
    "slot": 4,
    "day": "週四 16:30",
    "tag": "❄️ 極端連鎖・關係結冰",
    "category": "emotion",
    "requiresExtreme": "cold",
    "chainHint": "你前幾天極端開嗆的截圖在私下流傳，現在連合作都卡關了",
    "title": "群組空氣結冰：沒人敢跟你說話",
    "desc": "前幾天你對{npc}火力全開翻臉後，今天要推進共同事項時，你發現大家在群組只敢客套回「收到」「了解」，{npc}甚至私下傳訊：「你是不是其實很討厭跟我們一起做事？」",
    "choices": [
      {
        "text": "瞬間超內疚，立刻買全組飲料外加把剩下所有工作全攬下來賠罪",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 9,
          "growth": -8,
          "boundary": -11
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "氣氛確實暖回來了，但你從一個極端直接甩到另一個極端。",
        "long": "用過度補償換來的和好，下週又會開始委屈。"
      },
      {
        "text": "趕緊道歉並主動幫{npc}多扛一半任務想修補裂痕",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 7,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}接受了你的善意，但相處還是有一點小心翼翼。",
        "long": "修補了關係，但也花了不少額外精力。"
      },
      {
        "text": "坦率回覆：「抱歉那天我壓力炸掉口氣太衝！我還是重視大家，只是我們真的需要明確分工」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 9,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}鬆了一大口氣：「我就想說怎麼突然這麼兇，講開就好！」",
        "long": "為情緒道歉、為界線站穩，反而是最成熟的破冰。"
      },
      {
        "text": "約{npc}去超商喝杯熱飲聊 15 分鐘，把彼此踩到的地雷講清楚",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 10,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "面對面講開後誤會瞬間瓦解，兩人比之前還熟。",
        "long": "有溫度的溝通能修復大多數僵局。"
      },
      {
        "text": "「我沒有討厭大家，只是我習慣把時間跟責任講清楚，以後照表走就不會吵架」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 4,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點頭說「好我懂你的節奏了」，氣氛回穩。",
        "long": "不卑不亢重申規則，合作回歸專業。"
      },
      {
        "text": "回一個輕鬆貼圖：「哈哈沒有啦那天太累講話比較直，別往心裡去～」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 2,
          "growth": 1,
          "boundary": 4
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "表面上打了圓場，彼此裝作沒發生過。",
        "long": "暫時止血，但心裡的小疙瘩還在。"
      },
      {
        "text": "「沒必要想太多，把各自份內事情做好就好，不用聊天」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -7,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回了個句號就沒再說話，大家徹底公事公辦。",
        "long": "效率沒掉，但你明顯感覺自己被排除在朋友圈外。"
      },
      {
        "text": "直接回嗆：「玻璃心成這樣那以後別同組啊，我一個人做還比較快！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -16,
          "growth": -2,
          "boundary": 10
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "對話徹底死亡，你成為全系公認的孤狼傳說。",
        "long": "徹底無人打擾，但也關上了所有合作的門。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x5_pleaser_double_book",
    "slot": 5,
    "day": "週五 19:00",
    "tag": "🔥 極端連鎖・行程撞車",
    "category": "club",
    "requiresExtreme": "pleaser",
    "chainHint": "你答應太多人的結果：兩個死線在同一小時撞車了！",
    "title": "修羅場：兩個承諾在今晚同時爆炸",
    "desc": "因為你這週來者不拒，今晚七點居然同時撞上兩件事——{npc}急著等你交剛剛答應幫忙的東西，另一邊你自己超重要的期中進度也只剩兩小時！手機訊息瘋狂跳出。",
    "choices": [
      {
        "text": "放棄自己的期中進度，熬夜雙開先幫{npc}做到 100 分再說！",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -10,
          "boundary": -12
        },
        "dep": 3,
        "emoDrain": 1,
        "short": "{npc}誇你神隊友，但你自己的成績單直接亮起紅字警報。",
        "long": "拿自己的底線填別人的坑，過勞結局近在眼前。"
      },
      {
        "text": "硬撐著兩邊同時趕，吃止痛藥配濃茶拚到半夜三點",
        "type": "overhelp",
        "fx": {
          "energy": -16,
          "trust": 7,
          "growth": -5,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "勉強兩邊都交出去了，但隔天起床整個頭昏眼花。",
        "long": "身體正在發出嚴重抗議。"
      },
      {
        "text": "立刻坦白：「我高估自己負荷撞車了！我先交出目前這一半架構，剩下半小時你接手補完」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 3,
          "growth": 10,
          "boundary": 9
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}雖然驚訝，但看你真的快炸了立刻接手把後半段補完。",
        "long": "誠實承認極限並交棒，救了自己也救了對方。"
      },
      {
        "text": "「我撞車了救命！我們現在開 15 分鐘視訊我口述你打字，一起衝完！」",
        "type": "empower",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "兩個人手忙腳亂居然真的在死線前搞定了！",
        "long": "把一人硬扛拉回兩人並肩作戰。"
      },
      {
        "text": "「我自己的期中只剩兩小時，你的部分得延到明天中午，不行就先找別人接手喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 1,
          "growth": 6,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}衡量一下答應延到明天中午，你順利保住期中。",
        "long": "終於學會把核心底線排在前面。"
      },
      {
        "text": "把目前做到一半的草稿直接丟給{npc}：「我突然肚子超痛先去躺一下，剩下拜託你！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -3,
          "growth": 3,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "靠裝病逃出修羅場，但心裡有點心虛。",
        "long": "逃過一劫，但下次還是得學會一開始就拒絕。"
      },
      {
        "text": "「抱歉我忘記自己要考試，你那份我今天真的生不出來了」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -8,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}瞬間傻眼狂找備案，你專心救回自己的期中。",
        "long": "雖然信用扣分，但保住了學分。"
      },
      {
        "text": "直接關機拔網路線人間蒸發，管他誰炸裂先睡再說！",
        "type": "extreme_refuse",
        "fx": {
          "energy": 9,
          "trust": -15,
          "growth": -2,
          "boundary": 8
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你睡了個昏天暗地，隔天開機收到 30 條怒火訊息。",
        "long": "過度討好到最後的反彈，往往比一開始拒絕更傷人。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x5_cold_isolation",
    "slot": 5,
    "day": "週五 19:00",
    "tag": "❄️ 極端連鎖・孤島效應",
    "category": "daily",
    "requiresExtreme": "cold",
    "chainHint": "你這週拒絕得太徹底，輪到你自己卡關時沒人敢幫你",
    "title": "換你出包了：滑開名單卻不知道找誰",
    "desc": "週五晚上你的檔案突然損毀，急需一份上週課堂的關鍵資料。你滑開手機聯絡人，才發現這週你對{npc}和其他人都太硬太冷，現在想開口求助居然覺得超尷尬。",
    "choices": [
      {
        "text": "為了拉回人情，馬上私訊{npc}說「資料借我，下週你的報告我免費全幫你做！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 8,
          "growth": -7,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}驚訝地答應了，但你瞬間從孤狼變回工具人。",
        "long": "用極端讓利換取幫忙，關係依然不對等。"
      },
      {
        "text": "低聲下氣狂道歉加請客，只求{npc}把資料傳給你",
        "type": "overhelp",
        "fx": {
          "energy": -10,
          "trust": 6,
          "growth": -3,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "拿到資料了，但你覺得這段互動變得好卑微。",
        "long": "其實不用這麼委屈也能好好求助。"
      },
      {
        "text": "誠懇私訊{npc}：「前幾天我口氣太硬拍謝！我今天檔案炸了急需資料，可以請你喝飲料交換嗎？」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 9,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑回：「早這樣講不就好了！檔案拿去，飲料我喝無糖綠！」",
        "long": "大方認錯加對等互惠，一秒融化整週的冰山。"
      },
      {
        "text": "問{npc}願不願意明天一起去圖書館各自趕工、順便互相借資料對答案",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 8,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爽快答應，兩人重新建立健康的互助節奏。",
        "long": "原來求助也能是開啟合作的好契機。"
      },
      {
        "text": "「不好意思打擾，請問方便借一下上週資料嗎？我可以把這週整理好的重點換給你」",
        "type": "conditional",
        "fx": {
          "energy": -2,
          "trust": 5,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爽快完成交換，專業又有禮貌。",
        "long": "等價交換讓雙方都不尷尬。"
      },
      {
        "text": "拉不下臉找熟人，自己花兩小時去校版和雲端大海撈針找舊檔",
        "type": "deflect",
        "fx": {
          "energy": -7,
          "trust": 0,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "靠自己硬挖出一份堪用的資料，只是超耗時間。",
        "long": "完全不求人，但真的好累。"
      },
      {
        "text": "「算了不求人，少這份資料頂多被扣十分，自己硬寫！」",
        "type": "refuse",
        "fx": {
          "energy": -4,
          "trust": -3,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "保住了尊嚴，但成果比別人吃力很多。",
        "long": "過度自保有時會讓自己失去寶貴的互助網。"
      },
      {
        "text": "心想「反正大家都看我不順眼」，直接放棄這份作業去打電動",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -10,
          "growth": -4,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你徹底放飛自我，離群體越來越遠。",
        "long": "極端防禦最後常變成自我孤立。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x6_pleaser_guilt",
    "slot": 6,
    "day": "週六 15:00",
    "tag": "🔥 極端連鎖・情緒勒索",
    "category": "emotion",
    "requiresExtreme": "pleaser",
    "chainHint": "你習慣隨傳隨到，只要慢回一小時對方就覺得你變了",
    "title": "「你以前都會秒回的，現在怎麼變了？」",
    "desc": "週六下午你累到睡死兩小時沒看手機，醒來看到{npc}傳了十幾條訊息：「我急著找你討論卻一直不回！你前幾天還說隨時都能找你幫忙的，是不是其實在敷衍我？」",
    "choices": [
      {
        "text": "立刻瘋狂道歉，取消晚上所有休息直接衝去找{npc}陪到底！",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -19,
          "trust": 8,
          "growth": -10,
          "boundary": -12
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "{npc}氣消了，但你覺得自己像被裝了 24 小時定位器。",
        "long": "無底線討好只會換來越來越窒息的期待。"
      },
      {
        "text": "內疚地回說「對不起剛睡著」，立刻開語音陪聊一小時補償",
        "type": "overhelp",
        "fx": {
          "energy": -13,
          "trust": 6,
          "growth": -5,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "對方滿意了，但你整個週六下午直接蒸發。",
        "long": "每次道歉補償都在強化『你必須隨時待命』的錯覺。"
      },
      {
        "text": "「我剛累到睡死沒看手機！我很在意你，但我真的不可能 24 小時在線，我們約晚上七點聊 30 分鐘」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 6,
          "growth": 10,
          "boundary": 10
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}冷靜下來後回：「拍謝我剛剛太急了，你先休息，七點見！」",
        "long": "溫柔又清楚地重設規則，救回一段差點窒息的關係。"
      },
      {
        "text": "「拍謝剛補眠！急事的話你先條列三點打字，我醒來看到就能直接幫你抓重點」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 5,
          "growth": 8,
          "boundary": 8
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}照做打完三點，反而自己先冷靜下來想通一半。",
        "long": "教對方用有效率的方式溝通，兩人都省電。"
      },
      {
        "text": "「我週末下午固定開勿擾補眠喔，以後有事晚上八點前傳我都會統一回」",
        "type": "conditional",
        "fx": {
          "energy": -2,
          "trust": 3,
          "growth": 6,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「好喔我知道你作息了」，以後不再連環扣。",
        "long": "把自己的生活節奏公開透明，減少猜忌。"
      },
      {
        "text": "「哎呀手機剛好當機重開啦哈哈，怎麼了快說！」",
        "type": "deflect",
        "fx": {
          "energy": -2,
          "trust": 2,
          "growth": -2,
          "boundary": 3
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "打哈哈混過去了，但下週關靜音還會再來一次。",
        "long": "治標不治本，只是把問題往後推。"
      },
      {
        "text": "「我本來就沒義務秒回訊息，有急事請自己先處理」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -8,
          "growth": 2,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "手機瞬間安靜，你終於奪回自由。",
        "long": "界線立起來了，但語氣讓對方有點受傷。"
      },
      {
        "text": "直接回嗆：「控制欲這麼強我是你保姆嗎？以後別再密我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -16,
          "growth": 1,
          "boundary": 10
        },
        "dep": -3,
        "emoDrain": 0,
        "short": "世界瞬間清淨，但這段交情也宣告終結。",
        "long": "壓抑太久的大爆發，往往殺傷力最猛。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x6_cold_rumor",
    "slot": 6,
    "day": "週六 15:00",
    "tag": "❄️ 極端連鎖・冷漠標籤",
    "category": "club",
    "requiresExtreme": "cold",
    "chainHint": "你連續多次硬拒，大家開始把你歸類為「超難相處的雷組員」",
    "title": "分組名單出爐：居然沒人想找你一組",
    "desc": "下週新專題要自由分組，你發現平常熟悉的圈子已經悄悄組完隊了。{npc}有點尷尬地私訊你：「大家覺得你這週都超兇超難揪，怕找你會被拒絕，所以先跟別人組了…」",
    "choices": [
      {
        "text": "怕被孤立，馬上喊「加我一個！這次簡報跟報告我全包免費凱瑞！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 9,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "大家立刻把你拉進群組，但你直接把自己賣成奴工。",
        "long": "用自我犧牲買入場券，這筆交易超不划算。"
      },
      {
        "text": "主動說「沒關係我願意配合大家所有時間，讓我加入就好」",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 6,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "勉強擠進去了，但你在組裡完全沒有話語權。",
        "long": "為了合群丟掉底線，之後會很累。"
      },
      {
        "text": "「謝謝你老實跟我說！我這週太累講話太直，如果還缺人我超樂意一起分工，保證好溝通！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 9,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑說「其實大家只是怕踩你雷，講開就好！我們這組還差一人快進來！」",
        "long": "展現反思與合作意願，瞬間扭轉冰冷印象。"
      },
      {
        "text": "「了解！那我去跟其他落單同學組一隊，這學期我們兩組互相切磋加油！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 6,
          "growth": 8,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}佩服你的大器：「超帥！到時候互相分享資料喔！」",
        "long": "不糾結也不怨懟，大方開啟新局。"
      },
      {
        "text": "「我只是不愛無償代勞，只要分工清楚我超好配合的，下次有機會再同組！」",
        "type": "conditional",
        "fx": {
          "energy": -2,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「原來如此！下次一定先問你！」，誤會少了一大半。",
        "long": "清楚說明自己的合作準則，贏得尊重。"
      },
      {
        "text": "「哈哈沒事啦，我自己找別組就好，祝你們順利！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": 1,
          "growth": 2,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "客氣收尾，雙方保持禮貌距離。",
        "long": "沒撕破臉，但也沒拉近距離。"
      },
      {
        "text": "「也好，一個人一組省得被雷隊友拖累」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你去跟老師申請單人組，徹底耳根清淨。",
        "long": "自由滿分，但工作量得自己扛。"
      },
      {
        "text": "回嗆：「一群只想找工具人的就別裝了，我自己一組分數還比較高！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 6,
          "trust": -15,
          "growth": -2,
          "boundary": 10
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "全系徹底把你列入合作黑名單，成為傳奇孤島。",
        "long": "贏了嘴砲，輸掉整個大學人脈圈。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x7_pleaser_final_collapse",
    "slot": 7,
    "day": "週日 22:30",
    "tag": "🔥 極端終局・過勞臨界",
    "category": "emotion",
    "requiresExtreme": "pleaser",
    "chainHint": "整週無底線燃燒，週日深夜身體與手機同時發出最終警報",
    "title": "最終考驗：凌晨前夕的連環奪命請託",
    "desc": "週日晚上十點半，你看著鏡子裡超濃的黑眼圈，手機又同時炸出三個通知——{npc}問明天簡報能不能幫忙最後重排，另外兩人問能不能聽心事跟借筆記。這是本週最後一個決定。",
    "choices": [
      {
        "text": "「都撐一週了不差這最後一晚！」灌下咖啡三邊全接熬到天亮",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -22,
          "trust": 10,
          "growth": -10,
          "boundary": -12
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "你完成了所有人的願望，然後在早八教室門口直接倒下。",
        "long": "大家都愛你，只剩你自己沒人照顧。"
      },
      {
        "text": "硬撐著先幫{npc}改完簡報，其他兩邊簡短回覆",
        "type": "overhelp",
        "fx": {
          "energy": -14,
          "trust": 7,
          "growth": -5,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "撐到凌晨兩點才睡，整個人像被掏空。",
        "long": "還是沒能真正放過自己。"
      },
      {
        "text": "誠實發公告：「這週我真的到極限了今晚必須睡飽，明天早上我們再一起分工收尾！」",
        "type": "empower",
        "fx": {
          "energy": 9,
          "trust": 5,
          "growth": 9,
          "boundary": 10
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "神奇的是，三個人都秒回「辛苦了快去睡！明天我自己先弄！」。",
        "long": "原來世界根本不會因為你休息一晚就崩塌。"
      },
      {
        "text": "只回{npc}：「我只剩 15 分鐘，開語音教你三個必改點，剩下你自己調完早點睡！」",
        "type": "empower",
        "fx": {
          "energy": 2,
          "trust": 6,
          "growth": 9,
          "boundary": 8
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "{npc}迅速記下三個重點自己改完，還叮嚀你快去躺平。",
        "long": "在最後一刻成功把代勞轉回賦能！"
      },
      {
        "text": "統一回覆：「今晚十一點關機補眠，明早八點半前我再幫大家看 20 分鐘！」",
        "type": "conditional",
        "fx": {
          "energy": 6,
          "trust": 5,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "管理好大家的預期，安心洗熱水澡睡覺。",
        "long": "清楚的時間界線，讓所有人都有台階下。"
      },
      {
        "text": "「剛洗完澡眼睛快閉上了，明天醒來再說喔晚安～」",
        "type": "deflect",
        "fx": {
          "energy": 7,
          "trust": 1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "溫和把非緊急事項推到明天，成功補血。",
        "long": "學會不秒回，是大學生重要的護肝技能。"
      },
      {
        "text": "直接開啟飛航模式，把手機反蓋桌面倒頭大睡",
        "type": "refuse",
        "fx": {
          "energy": 10,
          "trust": -6,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "世界強制關機，你搶回屬於自己的夜晚。",
        "long": "緊急止損救了身體。"
      },
      {
        "text": "在三邊同時爆氣回：「我這週快被你們逼瘋了，全都自己看著辦！」然後關機",
        "type": "extreme_refuse",
        "fx": {
          "energy": 11,
          "trust": -15,
          "growth": 0,
          "boundary": 9
        },
        "dep": -3,
        "emoDrain": 0,
        "short": "積壓一整週的委屈徹底核爆，全場鴉雀無聲。",
        "long": "濫好人壓抑到極限的反撲，往往最難收拾。"
      }
    ],
    "sceneTag": "crisis"
  },
  {
    "id": "x7_cold_final_island",
    "slot": 7,
    "day": "週日 22:30",
    "tag": "❄️ 極端終局・寂靜週日",
    "category": "emotion",
    "requiresExtreme": "cold",
    "chainHint": "整週鐵腕設限與開嗆後，週日夜晚你的手機安靜得像沒訊號",
    "title": "最終考驗：寂靜無聲的週日深夜",
    "desc": "週日晚上十點半，你的行事曆乾乾淨淨、精力滿滿，但 LINE 一整天竟然零訊息。直到睡前，{npc}小心翼翼傳來一句：「下週期中週大家要去圖書館唸書，你有空一起來嗎…？（怕吵到你先問一下）」",
    "choices": [
      {
        "text": "突然怕孤單，秒回「好啊！你們不會的科目明天我全部從頭幫你們整理講義！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -15,
          "trust": 9,
          "growth": -7,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}驚喜萬分，但你又差點把自己逼回過度討好。",
        "long": "從極冷瞬間跳到極熱，小心又開始內耗。"
      },
      {
        "text": "回「好啊我請大家喝咖啡，這週我好像太兇了抱歉」",
        "type": "overhelp",
        "fx": {
          "energy": -7,
          "trust": 8,
          "growth": -2,
          "boundary": -5
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}開心回「不會啦明天見！」，氣氛回溫。",
        "long": "主動釋出善意破冰，稍微花點心力但值得。"
      },
      {
        "text": "「超想去的！這週我比較緊繃拍謝，明天一起去圖書館各自努力、休息時聊個天！」",
        "type": "empower",
        "fx": {
          "energy": 6,
          "trust": 10,
          "growth": 9,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}秒回三個歡呼貼圖：「太好了！明天九點圖書館門口見！」",
        "long": "有界線的陪伴＋真誠軟化，完美修復這週的距離。"
      },
      {
        "text": "「好啊！我只待上午三小時，中午一起吃個飯我就回房補眠！」",
        "type": "conditional",
        "fx": {
          "energy": 5,
          "trust": 7,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}笑說「這節奏超讚，明天見！」。",
        "long": "既走進人群，又穩穩守住自己的節能步調。"
      },
      {
        "text": "「謝啦，這週我先自己衝刺，考完週五我揪大家去吃火鍋慶祝！」",
        "type": "conditional",
        "fx": {
          "energy": 6,
          "trust": 6,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}開心回「一言為定喔！考完大吃一頓！」。",
        "long": "把社交排在最舒服的時機，雙贏。"
      },
      {
        "text": "「我看看明天起床精神怎樣再跟你說喔」",
        "type": "deflect",
        "fx": {
          "energy": 5,
          "trust": 0,
          "growth": 1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回了一句「好喔」，保持不遠不近的安全距離。",
        "long": "沒關死門，但也沒跨出那一步。"
      },
      {
        "text": "「不用了，我自己一個人念效率比較高，你們加油」",
        "type": "refuse",
        "fx": {
          "energy": 7,
          "trust": -6,
          "growth": 0,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}回「了解，祝歐趴」，手機再度回歸寂靜。",
        "long": "極致自律又安全，但也少了大學並肩作戰的溫度。"
      },
      {
        "text": "直接已讀不回順手把通知關掉：「獨來獨往才是最強的」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -12,
          "growth": -2,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你徹底享受一個人的清淨世界，與所有人保持零交集。",
        "long": "成為校園裡最神秘的獨行俠。"
      }
    ],
    "sceneTag": "crisis"
  }
];
