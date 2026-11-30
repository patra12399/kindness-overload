// Auto-generated v6.0 120-Scene Pool (60 Shared + 60 NPC-Exclusive, incl. 18 Extreme Early-End)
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
  },
  {
    "id": "s1_shared_extension",
    "slot": 1,
    "day": "週一 14:30",
    "tag": "借物人情",
    "category": "daily",
    "sceneTag": "errand",
    "title": "「借一下筆電充電器，晚上還你」",
    "desc": "下午通識課剛開始，{npc}看著 5% 電量的筆電湊過來：「救命我忘記帶充電器，你的先借我撐到晚上回宿舍還你行不行？」但你傍晚自己也要去咖啡廳趕報告。",
    "choices": [
      {
        "text": "「拿去用整天沒關係！我傍晚改去系辦借桌上型電腦慢慢打就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 10,
          "growth": -8,
          "boundary": -10
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}感動到不行，你傍晚跑去系辦發現電腦全被佔滿。",
        "long": "犧牲自己核心工具換一句謝謝，超容易內耗。"
      },
      {
        "text": "心軟把充電器借出去，自己傍晚把螢幕調最暗省電硬撐",
        "type": "overhelp",
        "fx": {
          "energy": -10,
          "trust": 7,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}順利撐完下午，你的筆電晚上寫到一半直接關機。",
        "long": "為了方便別人讓自己陷入危機。"
      },
      {
        "text": "「這節課我們坐一起輪流充，下課前你充到 60% 應該夠撐到回宿舍！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 8,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩人輪流插著充完這堂課，下課各自都有電可用！",
        "long": "聰明共享資源，誰都不用吃虧。"
      },
      {
        "text": "「我四點半要用，借你充這兩小時，四點二十鬧鐘響我來收喔」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 6,
          "growth": 7,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爽快答應，四點二十準時歸還，乾淨俐落。",
        "long": "講好歸還鬧鐘，借東西零壓力。"
      },
      {
        "text": "「借你充到下課沒問題，但下課你要幫我買一杯無糖綠當電費喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 6,
          "growth": 5,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}大笑成交，下課雙手奉上飲料加充電器。",
        "long": "用幽默小條件建立互惠感。"
      },
      {
        "text": "「我傍晚要趕報告真的不能借，教室後門服務台憑學生證可以借公用充電器」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 0,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}立刻去服務台借到一顆，省下彼此麻煩。",
        "long": "指路正確資源最省電。"
      },
      {
        "text": "「我等一下要用沒辦法借喔，拍謝！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}摸摸鼻子去問別排同學，你安心保住電力。",
        "long": "簡短俐落不內耗。"
      },
      {
        "text": "「每次出門都不帶充電器，當大家都是你的行動插座喔？自己想辦法！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}當場臉超僵收起筆電，旁邊同學全轉頭看你。",
        "long": "拒絕其實不用順手羞辱對方。"
      }
    ]
  },
  {
    "id": "s2_shared_bbq_carry",
    "slot": 2,
    "day": "週二 17:40",
    "tag": "體力支援",
    "category": "club",
    "sceneTag": "errand",
    "title": "系烤大採買，沒人開車全叫你扛",
    "desc": "週五系上要烤肉，{npc}在大賣場門口傳訊：「原本說要開車載食材的學長臨時放鳥！你機車腳踏板最大，可以跑三趟幫忙把六大箱飲料和烤肉架載回社辦嗎？」",
    "choices": [
      {
        "text": "「別擔心全交給我！我現在立刻來回跑四趟載到社辦擺好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -20,
          "trust": 11,
          "growth": -9,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你騎到腰快斷掉，社辦大家吹著冷氣喊你超罩。",
        "long": "無條件接下整個團隊的後勤黑洞。"
      },
      {
        "text": "嘆口氣幫忙跑兩趟把最重的飲料箱載回去",
        "type": "overhelp",
        "fx": {
          "energy": -13,
          "trust": 8,
          "growth": -5,
          "boundary": -7
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "手臂痠痛兩天，但食材總算順利到位。",
        "long": "幫了大忙，但也默默透支了體力。"
      },
      {
        "text": "「一個人跑三趟太危險！我們在系群喊三台機車一起分擔，一人一趟十分鐘收工！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "馬上揪到三台車組成車隊，十幾分鐘輕鬆搞定！",
        "long": "把一人硬扛轉成團隊分工，安全又熱血。"
      },
      {
        "text": "「直接叫一台小貨車或計程車平分車資，一人多出 30 塊省下兩小時！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 7,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "大家一算一人只要 30 元全場叫好，零人受傷！",
        "long": "用小預算買回全體的時間與安全，超聰明。"
      },
      {
        "text": "「我只能順路載一箱烤肉架，剩下五箱要另外找兩個人一起分喔」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}立刻去拉另外兩台車，大家公平分攤。",
        "long": "只接合理份量，逼出團隊合作。"
      },
      {
        "text": "「我機車最近避震壞了載不了重物耶，建議直接改叫賣場外送送到校門口！」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 1,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "賣場外送免運直接送到校門口，完全沒人需要搬！",
        "long": "善用外部服務解套。"
      },
      {
        "text": "「我今天下課超累沒辦法跑三趟喔，你們再另找人手吧」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}急得像熱鍋上的螞蟻，但你保住了腰跟晚餐時間。",
        "long": "保護自己但語氣稍微冷淡。"
      },
      {
        "text": "「原本說要開車的放鳥關我屁事？不會自己叫計程車嗎別來煩我！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組瞬間結冰，{npc}已讀不回直接自己扛。",
        "long": "火氣太大傷了整體氣氛。"
      }
    ]
  },
  {
    "id": "s2_shared_late_meet",
    "slot": 2,
    "day": "週二 09:20",
    "tag": "開會遲到",
    "category": "report",
    "sceneTag": "team_work",
    "title": "約好九點開會，{npc}九點半才剛醒",
    "desc": "分組約好早九在圖書館討論，你準時到場乾等半小時，{npc}才傳來訊息：「靠我剛醒！你們先幫我把我的部分一起討論完寫好，我等一下買早餐過去請客補償！」",
    "choices": [
      {
        "text": "「沒關係你慢慢睡！我們幫你把進度跟簡報全部先寫好，不用破費啦！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -17,
          "trust": 10,
          "growth": -10,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "{npc}安心睡到中午，下次開會直接不設鬧鐘。",
        "long": "無底線包庇遲到，只會養出永久躺平隊友。"
      },
      {
        "text": "幫他把最難的架構先擬好，等他十點來再照著填",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 6,
          "growth": -6,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "進度勉強沒卡住，但你心裡越寫越悶。",
        "long": "短期效率換來長期不公平。"
      },
      {
        "text": "「我們先開線語音讓你邊刷牙邊聽 15 分鐘，你的段落留白等你到場自己補完！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 5,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}邊刷牙邊對齊方向，十點乖乖到場把段落補齊。",
        "long": "不代工也不乾等，把人拉回參與軌道。"
      },
      {
        "text": "「先幫你列三個待補題目貼雲端，我們十點準時散會，你中午前補完貼上來！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 4,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你沒浪費時間等人，{npc}也知道得自己負責。",
        "long": "把遲到成本留給遲到的人承擔。"
      },
      {
        "text": "「我們只等你到九點四十，沒到就照剩餘組員決議直接指派你負責最硬的數據整理喔」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 2,
          "growth": 7,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}看到「最硬數據整理」五分鐘內飛奔到場！",
        "long": "清楚的後果機制比念他一小時還有效。"
      },
      {
        "text": "「沒事啦你先來再說，我剛好趁現在念一下別科的書」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 2,
          "growth": -2,
          "boundary": 3
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你不生氣也不催，但討論效率拖慢了一整小時。",
        "long": "表面和平但團隊進度被拖累。"
      },
      {
        "text": "「大家時間都很寶貴，今天流會改約週四，遲到的人負責先交初稿」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -6,
          "growth": 3,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "全組瞬間嚴肅起來，沒人敢再隨便放鳥。",
        "long": "立下鐵律，但氣氛稍微緊繃。"
      },
      {
        "text": "「約九點九點半才醒，這種態度別跟我們同組了直接去跟老師講！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -15,
          "growth": 1,
          "boundary": 10
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}爆氣回嗆「遲到一次而已至於嗎」，整組直接吵翻。",
        "long": "一次失誤直接核爆，後面報告更難收尾。"
      }
    ]
  },
  {
    "id": "s3_shared_ipad_notes",
    "slot": 3,
    "day": "週三 13:10",
    "tag": "設備出借",
    "category": "teaching",
    "sceneTag": "skill_help",
    "title": "借平板抄重點，順便要你教操作",
    "desc": "{npc}看你用平板做超美筆記，興奮湊過來：「借我玩一下你的平板好不好？順便花一節課教我怎麼做這種美美的電子手寫筆記，我也想買一台！」但這節課老師講的是期末必考題。",
    "choices": [
      {
        "text": "「好啊平板給你玩！這節課我不聽了，從頭到尾手把手教你寫一套！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 10,
          "growth": -6,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}玩得超開心，但你整堂必考重點一個字都沒聽到。",
        "long": "為了討好別人把自己的核心課程直接放生。"
      },
      {
        "text": "邊分心聽課邊把平板遞給他試寫，結果自己漏抄一半筆記",
        "type": "overhelp",
        "fx": {
          "energy": -10,
          "trust": 7,
          "growth": -3,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "{npc}很滿足，你下課得另外找人補抄今天重點。",
        "long": "兩頭兼顧反而兩頭落空。"
      },
      {
        "text": "「這堂老師講必考題！下課後我花 10 分鐘示範三個最實用功能給你試寫！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 7,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩人都專心上完必考課，下課十分鐘教學又快又有效！",
        "long": "先顧好當下核心，再給出高品質短教學。"
      },
      {
        "text": "「我下課傳我的筆記介面截圖＋兩個免費 App 教學影片給你，比這堂邊聽邊摸清楚！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 6,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}覺得超貼心，專心回去聽課了。",
        "long": "把對的學習資源放進對的時間。"
      },
      {
        "text": "「下課借你試寫 15 分鐘，交換條件是這節課你要幫我盯黑板有沒有漏抄重點！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 6,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}超認真幫你盯板書，下課開心試用平板。",
        "long": "互相成就的聰明交換。"
      },
      {
        "text": "「我這台快沒電了而且老師在看，下課去 YouTube 搜平板筆記教學超多喔」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點點頭收回手，你安穩聽完整堂課。",
        "long": "無痛防打擾。"
      },
      {
        "text": "「上課不要聊天，我要專心聽這堂必考題喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 1,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}尷尬閉嘴坐好，你拿到滿分筆記。",
        "long": "效率滿分但稍微有點嚴肅。"
      },
      {
        "text": "「自己的平板自己去買來研究，上課吵死了別打擾我讀書！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}瞬間臉垮掉整個下午不敢跟你講話。",
        "long": "其實一句「下課再聊」就能解決的事不用開火。"
      }
    ]
  },
  {
    "id": "s3_shared_wallet_forgot",
    "slot": 3,
    "day": "週三 18:40",
    "tag": "金錢代墊",
    "category": "daily",
    "sceneTag": "money",
    "title": "校外聚餐結帳，{npc}才發現沒帶錢包",
    "desc": "剛跟一群人吃完校外拉麵準備結帳，{npc}摸遍口袋臉一白：「完蛋我錢包跟手機行動支付都沒開，你可以先幫我墊這 380 元嗎？我回宿舍一定馬上轉你！」但你記得他上次欠的 150 元到現在還沒還。",
    "choices": [
      {
        "text": "「小錢啦不用還！連上次那 150 一起算我請客，朋友計較什麼！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -12,
          "trust": 10,
          "growth": -8,
          "boundary": -11
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}樂歪了直呼你是大金主，你月底生活費直接吃緊。",
        "long": "用花錢免去催帳尷尬，反而養成對方隨手忘帶錢。"
      },
      {
        "text": "「沒問題啦先幫你刷！」笑笑墊了 380，卻不好意思提上次那 150",
        "type": "overhelp",
        "fx": {
          "energy": -8,
          "trust": 7,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "帳結完了，但你心裡默默記著總共被欠 530 元。",
        "long": "不敢講出口的小債只會越滾越大。"
      },
      {
        "text": "「我先幫你墊，不過現在直接打開分帳小工具連上次 150 一起記進去，回宿舍一次轉清喔！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 8,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}拍額頭說「天啊上次我真的忘了！」，回宿舍五分鐘內全額轉清！",
        "long": "透明記帳一次結清，既救急又沒糊塗帳。"
      },
      {
        "text": "「我先幫你墊 380，交換條件是這週五換你請我吃一頓同價位的拉麵直接抵銷！」",
        "type": "empower",
        "fx": {
          "energy": -3,
          "trust": 7,
          "growth": 6,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}大笑說「這招超讚絕不會忘！週五見！」。",
        "long": "用具體約定取代遙遙無期的轉帳。"
      },
      {
        "text": "「可以幫你墊，但門口就有 ATM，吃完我們順路去領一下現結最省事！」",
        "type": "conditional",
        "fx": {
          "energy": -2,
          "trust": 3,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "走兩步路領完現金立刻兩清，零呆帳！",
        "long": "現場結清完全免去後續催債內耗。"
      },
      {
        "text": "「我今天現金剛好只夠付我自己的耶，問看看隔壁桌誰有開行動支付？」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "旁邊另一位同學順手幫他刷了，你全身而退。",
        "long": "無痛脫身不當固定提款機。"
      },
      {
        "text": "「上次 150 你還沒還我，這次我沒辦法再幫你墊喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -7,
          "growth": 3,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "櫃台前氣氛瞬間凝結，{npc}臉超紅趕緊找別人借。",
        "long": "講的是事實，但在櫃台當眾講稍微有點社死。"
      },
      {
        "text": "「每次吃飯就裝沒帶錢包，你是專程來蹭飯的嗎？自己留著洗碗吧！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -15,
          "growth": 0,
          "boundary": 10
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "全桌同學瞬間傻眼，{npc}氣到發抖當場跟別桌借錢甩在你桌上。",
        "long": "當眾翻臉直接把友情燒成灰。"
      }
    ]
  },
  {
    "id": "s4_shared_suit_loan",
    "slot": 4,
    "day": "週四 11:00",
    "tag": "貴重物品",
    "category": "daily",
    "sceneTag": "errand",
    "title": "明天實習面試，拜託借你最貴的西裝外套",
    "desc": "{npc}突然敲你：「我明天早上臨時收到大公司實習面試通知，但我根本沒買正裝！你那件超挺的西裝外套可以借我穿一天嗎？我會超小心的！」那件外套是你存打工錢買的，而且後天你自己也要拍證件照。",
    "choices": [
      {
        "text": "「整套西裝加襯衫皮鞋全拿去穿！我後天拍照再隨便穿 T 恤就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -14,
          "trust": 11,
          "growth": -6,
          "boundary": -11
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "{npc}感動到快哭，你後天只能臨時花錢再去租別套。",
        "long": "把自己的重要需求全讓位，太委屈自己了。"
      },
      {
        "text": "心裡超怕被弄髒，但看他面試很急還是把最貴的外套借出去",
        "type": "overhelp",
        "fx": {
          "energy": -9,
          "trust": 7,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "一整天你都在擔心外套會不會沾到醬油，超焦慮。",
        "long": "勉強出借只會讓自己提心吊膽。"
      },
      {
        "text": "「我那件後天要拍照不能冒險，但我陪你花 20 分鐘去學校職涯中心或二手店挑一件超划算的正裝！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "居然用三百塊挖到超合身正裝，{npc}從此有自己的面試戰袍！",
        "long": "幫他真正解決長期需求，比借一天強太多。"
      },
      {
        "text": "「職涯中心有免費學生正裝租借！我幫你把預約連結跟穿搭檢查表傳給你！」",
        "type": "empower",
        "fx": {
          "energy": -2,
          "trust": 6,
          "growth": 8,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}秒約到免費西裝，驚呼原來學校有這福利！",
        "long": "對接正確資源，零風險又大幫忙。"
      },
      {
        "text": "「借你可以，但要講好明天下午五點前乾洗完或確認無污漬歸還，我後天一早要拍照！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}鄭重保證並準時完好歸還，皆大歡喜。",
        "long": "借貴重物先把責任講清楚最安心。"
      },
      {
        "text": "「我那件剛好拿去送洗了這兩天拿不到耶，快去問問系辦能不能借！」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": 0,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "無痛避開尷尬，雙方毫無摩擦。",
        "long": "安全下莊。"
      },
      {
        "text": "「那件很貴我平常不外借喔，面試加油！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}愣了一下說「好拍謝打擾了」，轉去問別人。",
        "long": "清楚守住物權底線。"
      },
      {
        "text": "「那件外套三千多塊弄髒你賠得起嗎？要面試不會自己提早買喔！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}面紅耳赤直接轉身走掉，緊張到面試差點失常。",
        "long": "拒絕不必順手刺傷對方自尊。"
      }
    ]
  },
  {
    "id": "s4_shared_moving_dorm",
    "slot": 4,
    "day": "週四 15:20",
    "tag": "週末大搬家",
    "category": "daily",
    "sceneTag": "errand",
    "title": "週末搬租屋處，{npc}揪你當免費搬家工",
    "desc": "{npc}笑嘻嘻勾你肩：「我週六要搬去校外新租屋處，五樓沒電梯！搬家公司好貴喔，你力氣最大，週末早上九點來幫我扛書桌跟十箱書好不好？搬完請吃便當！」",
    "choices": [
      {
        "text": "「小事！我週六整天留給你，從打包、搬上五樓到組裝家具我全包！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -21,
          "trust": 11,
          "growth": -8,
          "boundary": -11
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你搬到星期天起不來床，貼了六片痠痛貼布。",
        "long": "拿整週體力換一個便當，嚴重超載！"
      },
      {
        "text": "答應去搬半天，結果現場箱子還沒打包好硬生生搬到傍晚",
        "type": "overhelp",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -5,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "腰快斷了，週末原本要寫的報告全面延誤。",
        "long": "沒有先設好時間與條件就被拖整天。"
      },
      {
        "text": "「五樓沒電梯兩個人搬會往生！我們一起揪四個人分工，每人只搬 90 分鐘最安全！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 8,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "五個人接力搬不到一小時半全數搞定，還超歡樂！",
        "long": "把苦力活變成安全有效的團隊合作。"
      },
      {
        "text": "「我教你用自助搬家平台找小貨車含司機搬運，大家分攤比看復健科便宜多了！」",
        "type": "empower",
        "fx": {
          "energy": -2,
          "trust": 6,
          "growth": 8,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}一查發現只要幾百塊，立刻下訂省下所有人的腰！",
        "long": "用聰明方法取代燃燒體力。"
      },
      {
        "text": "「我週六只能支援 10:00 到 11:30，而且前提是你前晚要先把全部箱子封好喔！」",
        "type": "conditional",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": 7,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}乖乖前晚打包完畢，你準時搬完一個半小時撤退。",
        "long": "設好前提與時間上限，幫忙最健康。"
      },
      {
        "text": "「我週六剛好要回家幫家裡忙真的走不開耶，搬家加油喔！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 2,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "輕鬆避開五樓地獄，不傷感情。",
        "long": "萬用脫身術。"
      },
      {
        "text": "「五樓沒電梯太傷腰了我沒辦法幫忙搬喔，建議直接請搬家公司」",
        "type": "refuse",
        "fx": {
          "energy": 3,
          "trust": -5,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}摸摸鼻子說「好吧我查查搬家公司」。",
        "long": "務實直白，保護身體第一。"
      },
      {
        "text": "「為了省幾百塊搬家費拿朋友的腰去賭喔？要搬自己扛啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 5,
          "trust": -14,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}臉超臭回「不幫就算了講話幹嘛這麼難聽」。",
        "long": "講太衝把交情直接搬空了。"
      }
    ]
  },
  {
    "id": "s5_shared_ig_tag",
    "slot": 5,
    "day": "週五 12:15",
    "tag": "社群人情",
    "category": "club",
    "sceneTag": "social_invite",
    "title": "被硬 tag 轉發活動抽獎限動",
    "desc": "{npc}為了幫友社衝互動率，沒先問你就直接在公開限動 tag 你的帳號寫：「快跟 @你 一起來參加超棒講座，轉發抽大獎！」接著私訊你：「拜託快按轉發幫我衝觸及率！」",
    "choices": [
      {
        "text": "立刻轉發三則外加幫他寫長篇推薦文，還私訊十個好友叫他們一起轉",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -12,
          "trust": 9,
          "growth": -6,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "觸及率暴衝，但你把自己的個人版面變成免費廣告牆。",
        "long": "毫無界線配合宣傳，以後人人拿你當人肉看板。"
      },
      {
        "text": "雖然不太想發廣告，但看在面子上還是默默按了轉發",
        "type": "overhelp",
        "fx": {
          "energy": -6,
          "trust": 6,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "限動發出去後心裡一直覺得怪怪的。",
        "long": "不好意思拒絕的結果就是委屈自己的空間。"
      },
      {
        "text": "「我個人帳號不太發廣告，但我幫你把貼文設計一句超吸睛標題，這樣自然觸及率高三倍！」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 7,
          "growth": 8,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}照著改完文案竟然真的爆紅，還超感謝你的建議！",
        "long": "幫對方找到真正有效的解法，不消耗自己版面。"
      },
      {
        "text": "「下次 tag 我前先問一下喔！我這次幫你留一則留言衝演算法，但不轉發限動囉」",
        "type": "empower",
        "fx": {
          "energy": -2,
          "trust": 5,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}連忙道歉說下次一定先問，也超感謝你的留言助攻。",
        "long": "溫和立下數位邊界，同時給出替代支持。"
      },
      {
        "text": "「我只轉發摯友限動幫你問問看，公開版面我有在整理作品集不方便放廣告喔」",
        "type": "conditional",
        "fx": {
          "energy": -2,
          "trust": 4,
          "growth": 5,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}完全理解並道謝，雙方都舒服。",
        "long": "清楚說明個人原則。"
      },
      {
        "text": "按一顆愛心已讀不轉發，過兩天再說「哎呀限動過期沒看到」",
        "type": "deflect",
        "fx": {
          "energy": 1,
          "trust": -1,
          "growth": 1,
          "boundary": 5
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低調閃過，零衝突零壓力。",
        "long": "佛系防廣告妙招。"
      },
      {
        "text": "「不好意思我不幫轉發宣傳文喔，下次別直接 tag 我」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}尷尬收回標記，以後絕不敢未經同意亂標你。",
        "long": "立下清晰數位規範。"
      },
      {
        "text": "直接截圖嗆他：「沒經過同意亂 tag 當我是你的免費公關喔？退追了掰！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -15,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}直接社死在螢幕前，兩人正式斷交。",
        "long": "殺雞用牛刀，把小誤會燒成大火災。"
      }
    ]
  },
  {
    "id": "s5_shared_group_lottery",
    "slot": 5,
    "day": "週五 14:20",
    "tag": "分組人情",
    "category": "report",
    "sceneTag": "team_work",
    "title": "通識分組滿員，{npc}拜託你擠進來",
    "desc": "這門通識課規定每組最多四人，你們組已經找好四位神隊友。下課時{npc}孤單走過來：「我剛剛落單沒組了…你可以去求老師通融加我當第五人嗎？我什麼都可以配合！」",
    "choices": [
      {
        "text": "立刻衝去幫他跟老師軟磨硬泡，還承諾「第五人的報告份量我幫大家一起吸收」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -16,
          "trust": 10,
          "growth": -8,
          "boundary": -10
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "老師勉強點頭，但原本組員超傻眼、你工作量暴增。",
        "long": "沒問過組員就擅自兜底，反而製造更大矛盾。"
      },
      {
        "text": "不好意思拒絕，先答應幫他塞進來再自己去安撫其他組員",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "你夾在組員跟{npc}中間兩邊協調累翻天。",
        "long": "好心辦壞事的典型現場。"
      },
      {
        "text": "「老師規定四人滿額我沒辦法直接塞人，但我陪你花五分鐘去問另外兩個只有三人的組別！」",
        "type": "empower",
        "fx": {
          "energy": -5,
          "trust": 8,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "不到三分鐘就幫他媒合到超友善的三人組，{npc}超感動！",
        "long": "幫他找到真正合適的位置，不破壞原本團隊規則。"
      },
      {
        "text": "「我們組滿了，但我幫你舉手請老師把現場所有落單同學現場配對，順便借你我們的參考架構！」",
        "type": "empower",
        "fx": {
          "energy": -4,
          "trust": 7,
          "growth": 9,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "老師馬上現場幫落單同學組好新隊伍，大家都有歸屬！",
        "long": "用制度解法照顧所有人。"
      },
      {
        "text": "「我先問過另外三位組員跟老師意願，如果大家都同意、而且你願意認領上台報告再加喔」",
        "type": "conditional",
        "fx": {
          "energy": -4,
          "trust": 5,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "尊重全體共識又先講清楚分工，專業無可挑剔。",
        "long": "團隊決策交給團隊一起決定。"
      },
      {
        "text": "「這堂老師對人數超嚴的啦，你快趁下課去講台找老師幫你安排最快」",
        "type": "deflect",
        "fx": {
          "energy": 0,
          "trust": 0,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}跑去講台馬上被老師分進別組，零負擔。",
        "long": "把問題交回老師處理最自然。"
      },
      {
        "text": "「我們已經滿四人了沒辦法加喔，拍謝！」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -5,
          "growth": 1,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}點點頭自己去問別組，你保住原本神隊友陣容。",
        "long": "直接但合理。"
      },
      {
        "text": "「誰叫你自己不提早找組員，現在滿了才來裝可憐，別來拖累我們組！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -15,
          "growth": -1,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}眼眶瞬間泛紅轉身離開，連你原本組員都覺得你太兇。",
        "long": "拒絕不需要踩在別人的焦慮上。"
      }
    ]
  },
  {
    "id": "s6_shared_format_boom",
    "slot": 6,
    "day": "週六 20:30",
    "tag": "排版災難",
    "category": "report",
    "sceneTag": "team_work",
    "title": "交稿前三小時，Word 排版全跑掉",
    "desc": "期末書面報告晚上十二點截止，{npc}把所有人檔案合併後整個頁碼、圖表跟目錄全炸開！他在群組發哀嚎：「我用 Mac 轉檔整個跑版救命啊！你電腦最穩，可以幫我重排這 30 頁嗎？」",
    "choices": [
      {
        "text": "「檔案給我！」直接取消晚餐跟休息，自己一個人逐頁重調 30 頁到午夜",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 10,
          "growth": -8,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "報告美到像出版社印的，但你肩膀僵硬到快抽筋。",
        "long": "又一次把團隊的技術債全攬回自己身上。"
      },
      {
        "text": "硬著頭皮幫他修完前 20 頁，留最後 10 頁給他收尾",
        "type": "overhelp",
        "fx": {
          "energy": -12,
          "trust": 7,
          "growth": -4,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "順利趕上截止線，但整個週六晚上全泡湯。",
        "long": "短期救急但還是耗掉大把時間。"
      },
      {
        "text": "「別用 Word 合併了！馬上開 Google Docs 共編，四個人一人認領 7 頁，二十分鐘一起修完！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "四個人同時在線上調版面，二十五分鐘完美匯出 PDF！",
        "long": "用對協作工具＋分工，把三小時地獄變半小時爽局。"
      },
      {
        "text": "「我螢幕分享 5 分鐘教你用『樣式與分頁符號』一鍵修復，修完我們一起檢查目錄！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 7,
          "growth": 11,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}驚呼「原來有這鍵！以前都白忙了！」，以後再也不會跑版！",
        "long": "教會關鍵一招，幫對方省下未來四年青春。"
      },
      {
        "text": "「我可以幫你救目錄跟圖表，但這 30 頁的內文字體跟行距要你先全部統一清乾淨再傳我！」",
        "type": "conditional",
        "fx": {
          "energy": -5,
          "trust": 5,
          "growth": 7,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}火速清完格式，你花十五分鐘就完美收尾。",
        "long": "合理切分粗工與精修。"
      },
      {
        "text": "「直接轉成 PDF 貼上雲端看哪幾頁跑掉，丟給格式修復教學文照著按三步就好了」",
        "type": "deflect",
        "fx": {
          "energy": -1,
          "trust": 0,
          "growth": 4,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}自己照教學修好八成，勉強準時交稿。",
        "long": "零耗電過關。"
      },
      {
        "text": "「我今天排程滿了沒空重排 30 頁，誰合併跑掉的誰想辦法修喔」",
        "type": "refuse",
        "fx": {
          "energy": 2,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "群組一陣緊張，{npc}自己熬夜硬修完。",
        "long": "權責分明但氣氛偏冷。"
      },
      {
        "text": "「連轉個檔都能搞炸，合併前都不會先備份喔？這鍋你自己背！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 4,
          "trust": -15,
          "growth": 0,
          "boundary": 9
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "{npc}直接回嗆「我好心幫忙合併還被你罵，不幹了！」，全組差點交白卷。",
        "long": "緊急時刻互相指責是最糟的解方。"
      }
    ]
  },
  {
    "id": "ex_azhe_01",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 22:10",
    "tag": "⭐ 專屬劇情・宿舍開黑",
    "category": "daily",
    "sceneTag": "errand",
    "title": "阿哲排位晉級賽缺一，硬拉你上線",
    "desc": "阿哲拍你椅背喊：「就差一場上大師！我隊友斷線了，快開電腦陪我打這把！」你剛打算洗洗睡。",
    "choices": [
      {
        "text": "「上號！陪你打到凌晨三點上大師為止！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我陪你打這一場 25 分鐘，打完不管輸贏我準時睡覺喔！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「陪你打這把可以，但明天早八鬧鐘換你叫我加買早餐！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「打個破遊戲吵整晚，不會自己排路人喔煩死了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_02",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 12:30",
    "tag": "⭐ 專屬劇情・網購包裹",
    "category": "daily",
    "sceneTag": "errand",
    "title": "阿哲五大箱網購全寄到宿舍收發室",
    "desc": "阿哲在系館上課傳訊：「我買的泡麵跟衛生紙到貨了，收發室說四點前沒領會退件！你沒課幫我搬回四樓好不好？」",
    "choices": [
      {
        "text": "「包在我身上！我分五趟幫你全扛上四樓拆箱歸位！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我先幫你跟收發室講延到五點，下課我們兩人一起搬上樓！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我幫你領最輕那兩箱，重箱等你下課自己扛！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「自己買五箱還叫別人搬，退件活該啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_03",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 23:15",
    "tag": "⭐ 專屬劇情・宵夜誘惑",
    "category": "daily",
    "sceneTag": "money",
    "title": "阿哲揪叫深夜外送卻湊不到免運",
    "desc": "阿哲滑著外送喊：「還差 180 元免運耶！你幫我湊一下順便用你的會員免運刷卡好不好？錢我下週領零用錢再給！」",
    "choices": [
      {
        "text": "「免運我刷！想吃什麼全點，這頓宵夜全算我請客！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我們合點一份共享點心，現在立刻轉帳結清就不怕忘記！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「借你會員下單可以，但你要現場把上次欠的飲料錢一起結！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「沒錢還半夜一直點外送，少來蹭我免運！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_04",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 16:00",
    "tag": "⭐ 專屬劇情・機車借騎",
    "category": "daily",
    "sceneTag": "errand",
    "title": "阿哲想借你的機車載聯誼學妹",
    "desc": "阿哲一臉燦笑：「我車剛好爆胎，今晚聯誼聚餐借我騎你的車好不好？保證加滿油還你！」",
    "choices": [
      {
        "text": "「鑰匙拿去！我順便幫你把安全帽擦亮再借你兩千塊吃飯！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「機車保險只保我本人出事很麻煩，但我幫你查好校門口租車行超便宜！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我不外借機車喔，但我可以順路載你去捷運站！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「自己車不顧好還要借別人的車把妹，門都沒有！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_05",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 11:20",
    "tag": "⭐ 專屬劇情・宿舍檢查",
    "category": "daily",
    "sceneTag": "errand",
    "title": "宿委突擊內務檢查，阿哲書桌像戰場",
    "desc": "宿舍公告下午一點內務檢查沒過會記點，阿哲早上出門忘記收，桌上一堆空手搖杯跟臭襪子，急密你：「幫我塞進衣櫃救救我！」",
    "choices": [
      {
        "text": "「放心我幫你整區洗杯子拖地摺衣服清到像飯店！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我先幫你把空杯掃進垃圾袋防蟲，剩下衣服等你回來自己收，下週公共區換你掃！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我只幫你把桌上明顯垃圾清掉，衣櫃跟床位你自己負責！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「髒得像垃圾場被記點剛好而已，誰幫你收誰倒楣！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_06",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 14:15",
    "tag": "⭐ 專屬劇情・打工求救",
    "category": "daily",
    "sceneTag": "errand",
    "title": "阿哲飲料店外送機車半路拋錨",
    "desc": "阿哲打來滿頭大汗：「我送二十杯飲料半路拋錨在巷口，店家催爆了！可以騎車來幫我接駁送去系館嗎？」",
    "choices": [
      {
        "text": "「定位發來！我幫你把飲料送完再陪你推車去修車行到晚上！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我馬上騎去幫你載飲料先交差，你同時叫車行來拖車，分工最快！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我幫你把這二十杯載去系館，但修車你自己處理喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「車壞了就自己叫道路救援跟店長賠罪，我週末要休息！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_07",
    "exclusiveNpcId": "azhe",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 21:00",
    "tag": "⭐ 專屬劇情・深夜談心",
    "category": "emotion",
    "sceneTag": "payoff_chat",
    "title": "阿哲難得認真問你大學畢業想幹嘛",
    "desc": "阿哲關掉遊戲螢幕難得正經：「欸看你平常這麼罩，其實我滿羨慕你知道自己在忙什麼的，我好像一直都在混日子…」",
    "choices": [
      {
        "text": "「別怕！我今晚幫你寫一份完整四年職涯規劃表，以後每天我盯你念書！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「你其實超講義氣又好聊！下週我們一起去聽一場職涯講座聊聊看？」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「不用急著想四年，我們先約好下週一起完成一件小目標試試！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「整天打電動現在才來假裝感性喔？省省吧！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_08",
    "exclusiveNpcId": "azhe",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 23:50",
    "tag": "💥 極端專屬・寢室跳電爆肝",
    "category": "daily",
    "sceneTag": "crisis",
    "title": "💥 宿舍跳電＋期中雙炸：阿哲求你全扛",
    "desc": "週五深夜寢室突然跳電，阿哲的電腦沒存檔作業全毀，他崩潰喊：「明天早上交不出我會被二一！你筆電還有電，幫我重寫一份吧！」你自己也還有兩份報告沒交。",
    "choices": [
      {
        "text": "「筆電給你用、你去睡，我點手電筒通宵幫你重寫完再寫我自己的！」（⚠️ 極限過勞警告）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "burnout_firefighter"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「快去 24 小時超商找插座！我們一人負責一半，你口述架構我幫你抓重點！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我借你筆電 40 分鐘救草稿，時間到換我趕我自己的！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「平常不存檔活該被二一，別來拖我下水！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_azhe_09",
    "exclusiveNpcId": "azhe",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 19:00",
    "tag": "💥 極端專屬・宿舍押金危機",
    "category": "daily",
    "sceneTag": "money",
    "title": "💥 房東扣押金三萬，阿哲把牆弄壞卻裝死",
    "desc": "退租前檢查，阿哲貼海報扯掉整片油漆，房東喊要扣全寢押金六千元。阿哲尷尬笑說：「反正大家平分一人也才一千五嘛…」",
    "choices": [
      {
        "text": "「沒關係啦大家住一場，這六千元我全額自己貼，別傷了室友和氣！」（⚠️ 極端聖人透支）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "saint_mode"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「這塊是你貼海報扯掉的！我陪你去五金行買補土一起刷回去，兩百塊搞定！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「油漆修補費你出大頭，我出人力幫你一起粉刷善後！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「你自己弄壞還敢叫大家平分？滾去跟房東講清楚，從此絕交！」（⚠️ 極端決裂警告）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_azhe_10",
    "exclusiveNpcId": "azhe",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 17:00",
    "tag": "💥 極端專屬・全寢大掃除攤牌",
    "category": "daily",
    "sceneTag": "crisis",
    "title": "💥 退宿總清算：三名室友全跑光留你一人",
    "desc": "週日退宿檢查倒數兩小時，阿哲跟另外兩位室友居然先搭車回家了，只留訊息：「拜託最罩的你幫忙掃一下，過關請吃大餐！」",
    "choices": [
      {
        "text": "「算了反正我最能幹…」一個人刷廁所拖地扛垃圾到虛脫倒地！（⚠️ 過勞倒下提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "burnout_firefighter"
      },
      {
        "text": "心軟幫阿哲扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「立刻打視訊給他們三選一：現在叫清潔阿姨大家平分費用，不然我只掃我這區！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我只把我的床位清乾淨拍照存證，公共區叫清潔外包費用四人平分！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "直接拍未掃照片傳給舍監註明三人先落跑，並把三人全封鎖！（⚠️ 徹底翻臉提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_01",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 15:00",
    "tag": "⭐ 專屬劇情・直屬家聚",
    "category": "daily",
    "sceneTag": "social_invite",
    "title": "小宇緊張問直屬家聚要穿什麼講什麼",
    "desc": "大一小宇第一次參加家聚，緊張傳訊：「學長／姊我好怕冷場被學長姐討厭，你可以先幫我想十個話題，家聚全程坐我旁邊幫我接話嗎？」",
    "choices": [
      {
        "text": "「沒問題我幫你寫好逐字腳本，整場只要有人問你我都搶先幫你答！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「放輕鬆！我教你三個萬用提問，開場我幫你破冰十分鐘，後面你一定越聊越順！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我坐你旁邊幫你開場前二十分鐘，後面換你自己跟學長姐認識！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「吃個飯而已也在那邊焦慮，不敢講就別去啊！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_02",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 11:00",
    "tag": "⭐ 專屬劇情・筆記焦慮",
    "category": "teaching",
    "sceneTag": "skill_help",
    "title": "小宇抄筆記追不上教授語速快哭了",
    "desc": "上完必修大課，小宇舉著只寫三行的空白紙快哭出來：「教授講超快我完全跟不上，你可以每堂課下課都把你的筆記完整抄一份給我嗎？」",
    "choices": [
      {
        "text": "「別哭！這學期每堂課我都幫你多整理一份彩色重點講義！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「上課別逐字抄！我花 10 分鐘教你『關鍵字＋錄音時間軸』抄法，下堂課馬上見效！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這週借你對照我的架構，下週換你拍你的筆記給我幫你看哪裡能精簡！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「聽不懂就錄音回家自己聽啊，別一直想靠別人筆記！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_03",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 16:30",
    "tag": "⭐ 專屬劇情・社團面試",
    "category": "teaching",
    "sceneTag": "skill_help",
    "title": "小宇想進熱門社團，拜託你代寫自傳",
    "desc": "小宇拿著報名表猶豫：「這個社團超競爭，我文筆好爛怕被刷掉，你可以直接幫我寫一份超厲害的自我介紹嗎？」",
    "choices": [
      {
        "text": "「表格給我，我幫你從頭包裝寫到保證錄取！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「你講三個你最熱血的經歷給我聽，我幫你抓出亮點，你自己寫出來才最真誠！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「你先寫 300 字草稿給我，我只幫你修開頭跟結尾兩句！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「連自我介紹都要別人代寫，進去了也是雷包吧！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_04",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 10:15",
    "tag": "⭐ 專屬劇情・買二手書",
    "category": "daily",
    "sceneTag": "money",
    "title": "小宇差點被網路賣家騙買天價舊版課本",
    "desc": "小宇把連結傳給你：「這本二手原文書賣 1,500 好貴喔，可是我不敢跟賣家殺價，你可以幫我跟他談價順便幫我面交嗎？」",
    "choices": [
      {
        "text": "「別買這本貴的！我直接幫你去比價網殺價面交再幫你搬回宿舍！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「這本新版才 1,200！我教你兩句禮貌議價話術，順便給你系上二手書社團連結！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我幫你查好合理行情價，私訊跟面交你自己去練習一次！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「不會自己比價喔？被當盤子剛好學一次教訓！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_05",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 14:00",
    "tag": "⭐ 專屬劇情・程式報錯",
    "category": "teaching",
    "sceneTag": "skill_help",
    "title": "小宇作業出現紅字 Bug 僵在電腦前",
    "desc": "通識資訊課實作，小宇盯著螢幕一行紅字不敢動滑鼠：「我是不是把電腦弄壞了？學長／姊快幫我把整段程式重寫好！」",
    "choices": [
      {
        "text": "「滑鼠給我，我直接幫你把整份作業從頭寫到跑過測試！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「別怕電腦不會爆炸！我帶你念這行紅字翻譯，找出少打的分號你自己改改看！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我幫你圈出錯在哪三行，你查完解法改好再叫我看！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「那行英文寫得清清楚楚都不會看喔？自己 Google 啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_06",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 19:20",
    "tag": "⭐ 專屬劇情・室友摩擦",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "小宇跟室友作息不合卻不敢開口",
    "desc": "小宇悶悶不樂找你吃晚餐：「我室友每天凌晨兩點還在開大燈講電話，但我好怕講了會吵架…你可以幫我傳訊息去跟他說嗎？」",
    "choices": [
      {
        "text": "「把他的聯絡方式給我，我直接去幫你跟他談判搞定！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我幫你代講他反而會覺得尷尬！我陪你一起擬一句超溫和的訊息，你親自傳給他！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我們先模擬演練兩分鐘怎麼溫柔開口，明天你自己跟他聊！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「你自己室友不敢講關我什麼事？怕吵就自己搬出去啊！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_07",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 13:00",
    "tag": "⭐ 專屬劇情・回饋卡片",
    "category": "teaching",
    "sceneTag": "payoff_chat",
    "title": "小宇親手寫了一張感謝小卡給你",
    "desc": "小宇害羞遞來一張畫滿塗鴉的卡片：「謝謝你這週一直很有耐心！我第一次覺得大學沒有想像中那麼可怕了！」",
    "choices": [
      {
        "text": "「哇好感動！以後大學四年不管什麼大小事都直接丟給我罩！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「超可愛的卡片！你這週真的進步超快，下次換你當神隊友罩我喔！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「收下了謝謝！保持這個節奏，你很快就能帶下一屆學弟妹了！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「不用搞這些啦，以後自己獨立一點少問問題就是最好的回報。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_08",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 10:00",
    "tag": "💥 極端專屬・上台前五分崩潰",
    "category": "teaching",
    "sceneTag": "crisis",
    "title": "💥 專題決賽前 5 分鐘，小宇在後台哭到講不出話",
    "desc": "全系專題競賽只剩五分鐘上台，小宇突然換氣過度發抖：「我忘光所有台詞了…拜託你直接替我上台講全部，不然我會當場昏倒！」",
    "choices": [
      {
        "text": "「稿子給我！你坐台下休息，全部 15 分鐘我一個人硬扛到底！」（⚠️ 徹底剝奪成長・工具人提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "omnipotent_tool"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「深呼吸三口！我陪你一起站上台，前兩頁我開頭暖場，第三頁你拿小抄接力！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我先幫你頂最難的數據頁，你只講最後兩分鐘結論就好！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「爛泥扶不上牆，現在臨陣退縮搞砸全組，以後別再出現在我面前！」（⚠️ 傷人決裂提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_09",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 22:00",
    "tag": "💥 極端專屬・小宇想直接休學",
    "category": "emotion",
    "sceneTag": "crisis",
    "title": "💥 期中考爆掉，小宇深夜傳訊說想辦休學",
    "desc": "小宇考完期中徹底崩潰：「我考了全班倒數第三，我是不是根本不適合念大學？我明天就去辦休學算了…」",
    "choices": [
      {
        "text": "「千萬別休學！從今天起我每天陪你念書到半夜兩點，所有作業我陪你盯到歐趴！」（⚠️ 過度承接提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "emotional_sponge"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「先別在半夜做重大決定！今晚先睡飽，明天中午我帶你去校內諮商跟學輔中心一起看怎麼補救！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這科本來就大魔王，我們明天花 30 分鐘分析錯題，找出原因再決定！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「考一次倒數就喊休學也太草莓了吧，要休快去休。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaoyu_10",
    "exclusiveNpcId": "xiaoyu",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 15:00",
    "tag": "💥 極端專屬・小宇奇蹟逆襲",
    "category": "teaching",
    "sceneTag": "crisis",
    "title": "💥 期末模擬評圖：小宇獨立交出全場最猛作品！",
    "desc": "你這週帶練的小宇竟然在週日模擬評圖拿下全場最高評價！老師當眾誇讚他進步神速，小宇轉頭把功勞全推給你：「都是靠你啦！」",
    "choices": [
      {
        "text": "「哪有啦其實核心架構都是我幫的，下次有大案子還是我來主導比較穩！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫小宇扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「這全是你自己熬夜練習拚出來的！恭喜出師，我們現在是平等的神隊友啦！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「超替你開心！把這套心得分享給其他同學，大家一起升級！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「行了別客套，反正以後別再這麼依賴我就好。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_01",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 16:00",
    "tag": "⭐ 專屬劇情・點子王摸魚",
    "category": "report",
    "sceneTag": "team_work",
    "title": "承翰丟出超神企劃點子，但叫你寫正文",
    "desc": "開會時承翰五分鐘就想出全班最有梗的報告主題，接著往後一靠笑說：「核心創意我搞定了，剩下 3000 字書面資料就交給細心的你啦！」",
    "choices": [
      {
        "text": "「這點子超神！沒問題，3000 字書面跟圖表我全幫你寫出來！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「點子超猛！既然你最懂這個梗，核心論述 1500 字你寫才夠味，我負責補數據！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「點子過關，但全組每人固定寫 800 字才算有貢獻度喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「光出一張嘴誰不會？不寫字就別掛名字！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_02",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 20:00",
    "tag": "⭐ 專屬劇情・死線前失蹤",
    "category": "report",
    "sceneTag": "team_work",
    "title": "承翰已讀群組兩天，突然發吃火鍋限動",
    "desc": "明晚報告截止，承翰在群組已讀不回兩天，結果你滑 IG 看到他正在發吃麻辣鍋的限動寫「人生就是要及時行樂」。",
    "choices": [
      {
        "text": "算了不想吵架，默默打開電腦把他的部分一起補寫完",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "直接回覆限動笑說：「吃飽記得上線！明早十點前我們線上對稿，你那段等你神發揮！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "在群組標記他：「明午十二點截稿，沒貼上來我們就照實填分工表交囉！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "直接截圖他吃火鍋的限動貼到大群公審：「吃很爽嘛組員？」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_03",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 14:00",
    "tag": "⭐ 專屬劇情・簡報救場",
    "category": "report",
    "sceneTag": "team_work",
    "title": "承翰交出只有標題的「極簡風」簡報",
    "desc": "承翰自信滿滿上傳他的簡報段落：「走蘋果極簡風！」你點開一看——六頁裡面每頁只有五個字，完全沒數據也沒圖表。",
    "choices": [
      {
        "text": "「好啦我幫你把六頁的數據、圖表跟講稿全部補齊！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「視覺概念超帥！但老師會問數據，我們花 15 分鐘一人補三頁關鍵圖表上去！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「版型我留著，今晚八點前每頁至少補上兩條實證數據再交！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「這叫擺爛不是極簡風！重做不然滾出這組！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_04",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 17:30",
    "tag": "⭐ 專屬劇情・口才救火",
    "category": "report",
    "sceneTag": "team_work",
    "title": "承翰提議交換分工：他全講、你全寫",
    "desc": "承翰突然提議：「我最會嘴砲上台，你最會寫報告，乾脆書面全給你寫，上台我幫你全包！」但這次書面佔 70%、上台只佔 30%。",
    "choices": [
      {
        "text": "「好啊我很怕上台，書面 100% 交給我熬夜寫！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「書面佔七成太失衡啦！書面我們對半寫，上台你當主講我當 Q&A 救援最剛好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「可以讓你主講，但你要先負責整理完全部參考資料跟初稿大綱！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「想拿 30% 換我做 70% 當我是盤子喔？滾！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_05",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 13:00",
    "tag": "⭐ 專屬劇情・跨組抄近路",
    "category": "report",
    "sceneTag": "team_work",
    "title": "承翰拿來去年學長姐的舊報告說直接改名",
    "desc": "承翰神秘兮兮傳來一份舊檔：「我跟學長要到去年滿分報告，我們改幾個字直接交省超多時間！」",
    "choices": [
      {
        "text": "怕他不高興又怕被抓，只好自己熬夜從零重寫整份新的掩護大家",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「直接改字會被比對系統抓爆！我們只參考它的章節邏輯，內容全換今年新案例一起寫！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「舊檔可以當參考，但這份報告必須 100% 原創，每人認領一章今天動工！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「你想被記大過自己去交，我立刻去跟教授舉報你抄襲！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_06",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 16:00",
    "tag": "⭐ 專屬劇情・意外超罩",
    "category": "report",
    "sceneTag": "payoff_chat",
    "title": "承翰終於認真起來，做出了超炫互動圖表",
    "desc": "在你的明確死線壓力下，承翰熬了一晚竟然做出超酷的動態圖表，得意傳給你：「怎樣，認真起來還是有點東西吧？」",
    "choices": [
      {
        "text": "「超猛！那剩下結尾跟校對全部交給我來包辦回報你！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「太神了吧！你根本隱藏版王牌，下週上台這段交給你秀全場！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「有料！照這水準我們穩拿 A+，謝謝神隊友！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「早就該認真做了，平常在那邊拖拖拉拉煩死了。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_07",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 21:30",
    "tag": "⭐ 專屬劇情・實習內推",
    "category": "daily",
    "sceneTag": "social_invite",
    "title": "承翰問你要不要一起組隊投黑客松",
    "desc": "承翰難得主動密你：「跟你合作完覺得你超穩！下個月有個獎金五萬的黑客松，要不要跟我組隊拚一次？」",
    "choices": [
      {
        "text": "「衝啊！企劃書、簡報跟簡報檔我全部先扛起來寫！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「有興趣！但這次開局先簽好『絕不死線前失蹤條款』我們就衝！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「聽起來很讚，我先確認下月期中排程跟明確分工再回覆你！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「跟你同組太累了，我可不想黑客松又幫你擦屁股！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_chenghan_08",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 22:00",
    "tag": "💥 極端專屬・抄襲比對紅燈",
    "category": "report",
    "sceneTag": "crisis",
    "title": "💥 交稿前兩小時：承翰的段落抄襲率 88%！",
    "desc": "上傳系統前跑比對，承翰負責的那半份報告竟然直接照抄維基百科、相似度 88%！若交出去全組零分，但承翰手機已經關機聯絡不上。",
    "choices": [
      {
        "text": "「完蛋了！」腎上腺素狂飆兩小時硬寫 2500 字幫他全數洗白，自己直接虛脫！（⚠️ 極端硬扛提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "burnout_firefighter"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「立刻緊急通知另外兩位組員開語音，三人各重寫 500 字救場，並如實回報分工狀況！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「立刻寄信向老師誠實說明組內突發狀況請求延交 12 小時，明天當面找承翰補寫！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「不管了直接把他的抄襲段落標紅字連同原檔交給老師，讓他自己被當！」（⚠️ 核爆切割提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_chenghan_09",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 11:00",
    "tag": "💥 極端專屬・互評分數攤牌",
    "category": "report",
    "sceneTag": "crisis",
    "title": "💥 期末組內互評表：承翰私訊求你幫他打滿分",
    "desc": "老師發出匿名組內貢獻度互評表，承翰私訊你：「兄弟／姊妹幫個忙，互評給我打 100 分好不好？這科沒過我會延畢，拜託啦！」",
    "choices": [
      {
        "text": "「好啦誰叫我們同組，我幫你打滿分還順便幫你寫超長好評！」（⚠️ 縱容躺平・工具人提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "omnipotent_tool"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我沒辦法違背良心打 100，但我會照你實際參與的創意與最後補交如實給及格分！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「互評是照分工紀錄打的，這份我會客觀填寫，你把最後上台講好就能拉高個人分！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「憑什麼給你打滿分？我直接給你打 0 分再寫千字檢舉信！」（⚠️ 極端報復提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_chenghan_10",
    "exclusiveNpcId": "chenghan",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 19:00",
    "tag": "💥 極端專屬・奇蹟合作突破",
    "category": "report",
    "sceneTag": "crisis",
    "title": "💥 專案入選校級特優，承翰公開致謝你",
    "desc": "你們這組的報告意外入選全校特優發表！承翰在班群公開標記你：「如果沒遇到你逼我長大，我這學期大概又在摸魚了，真的服了！」",
    "choices": [
      {
        "text": "「客氣了啦！下週發表會的加強版簡報我通宵幫大家全部重做！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫承翰扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「是你自己願意跳下來一起衝的！下週發表會我們一起帥氣上場！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這就是神隊友的威力！慶功宴記得你請飲料喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「少來這套，下次同組別再讓我催就謝天謝地了。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_01",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 19:30",
    "tag": "⭐ 專屬劇情・完美主義排練",
    "category": "club",
    "sceneTag": "team_work",
    "title": "怡君要求活動彩排到晚上十一點",
    "desc": "才週一，怡君為了下週講座已經排了三小時彩排，晚上九點半大家累翻了，她還喊：「燈光節奏差兩秒不行！大家再重走五遍！」",
    "choices": [
      {
        "text": "「大家累了先回去！我留下來陪你重走十遍調燈光到半夜！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「現在狀態已經有 90 分了！我們針對最卡的開場順最後一次，十點準時收工大家明天才有力氣！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我只能陪排到十點整，剩下兩秒誤差其實觀眾根本看不出來！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「一個小社課搞得像金馬獎，你神經病啊我不排了！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_02",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 12:15",
    "tag": "⭐ 專屬劇情・臨時加碼",
    "category": "club",
    "sceneTag": "team_work",
    "title": "怡君靈光一閃想多印 200 份精美手冊",
    "desc": "活動前三天，怡君興奮跑來：「我突然想到如果多做一本 16 頁精美活動手冊一定超有質感！你排版最快，今晚能幫我生出來嗎？」",
    "choices": [
      {
        "text": "「這點子超棒！我今晚不睡覺幫你生出 16 頁雜誌級手冊！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「手冊超有心，但三天會累死全體！我們改成一張高質感 QR Code 數位導覽卡，兩小時收工還環保！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「16 頁真的來不及，我可以幫你做 1 頁雙面流程單！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「三天前才在那邊亂加需求，要印你自己熬夜畫啦！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_03",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 18:00",
    "tag": "⭐ 專屬劇情・幹部出走",
    "category": "club",
    "sceneTag": "team_work",
    "title": "兩位大一幹部嫌太操想退社，怡君超自責",
    "desc": "剛有兩位大一幹部私訊說課業太重想退出，怡君紅著眼眶問你：「是不是我要求太高把大家逼跑了？那他們的工作我全部自己接好了…」",
    "choices": [
      {
        "text": "「別自責！他們的工作我全部幫你接起來做，你專心當副社長就好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「他們只是時間爆掉不是討厭你！我們把工作量減半，約他們吃個飯聊聊有沒有輕鬆一點的參與方式？」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「不用全部自己吞！我們順勢把非必要環節砍掉，剛好減輕全員負擔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「本來就是你把社團搞得像血汗工廠，人家當然跑啊！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_04",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 21:00",
    "tag": "⭐ 專屬劇情・深夜核對清單",
    "category": "club",
    "sceneTag": "emotion",
    "title": "怡君焦慮到失眠，半夜拉你對 50 項細節",
    "desc": "晚上九點多怡君傳來一份 50 項細項清單，緊張說：「我總覺得明天會漏掉什麼，你可以開視訊陪我逐條核對兩個小時嗎？」",
    "choices": [
      {
        "text": "「當然好！我們對到凌晨一點，連備用電池型號都一起檢查！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我們挑出最關鍵的前 5 項『沒做到會開天窗』的核對 15 分鐘就好，剩下小事現場隨機應變！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我陪你對 20 分鐘核心項目，九點半一到你也要跟我一起關電腦睡覺！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「五十項清單你自己看就好，我有自己的生活沒空陪你焦慮！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_05",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 15:30",
    "tag": "⭐ 專屬劇情・講師突襲改題",
    "category": "club",
    "sceneTag": "team_work",
    "title": "校外講師臨時更換主題，宣傳文案全重寫",
    "desc": "講師突然來信說想換個更貼近時事的主題，怡君慌張找你：「海報跟文案全要重改，可是美宣在考試，怎麼辦？」",
    "choices": [
      {
        "text": "「別慌！新版海報、文案跟全部宣傳圖我今晚一手全重做！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「不用重畫整張海報！我幫你改主標題文字，你請文書改貼文文案，三十分鐘無痛更新！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我幫你改好文字版公告圖，其餘宣傳交給各幹部轉發！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「講師亂改就叫他照舊講啊，我才不幫他擦屁股！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_06",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 10:30",
    "tag": "⭐ 專屬劇情・場佈人力不足",
    "category": "club",
    "sceneTag": "errand",
    "title": "週六早上場佈，只有你跟怡君準時到",
    "desc": "表定十點半場佈，十點四十現場只有你跟怡君兩個人，還有五十張椅子跟布條要掛。",
    "choices": [
      {
        "text": "「你先去休息！五十張椅子跟布條我一個人全部搬完掛好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「先在群組喊還沒到的人買飲料順便加快腳步，我們兩個先掛布條，最重的椅子等大家到一起搬！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我們先把不用出力的簽到桌弄好，搬椅子留給遲到組來扛！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「其他人都不來那我也回家睡覺了，掰掰！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_07",
    "exclusiveNpcId": "yijun",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 18:00",
    "tag": "⭐ 專屬劇情・放慢腳步",
    "category": "club",
    "sceneTag": "payoff_chat",
    "title": "怡君第一次沒加班，約你去喝豆花",
    "desc": "活動順利收尾後，怡君笑著遞給你一碗豆花：「以前我都覺得沒做到 100 分就是失敗，這週跟你合作才發現 85 分加上大家開心，原來更棒！」",
    "choices": [
      {
        "text": "「你辛苦了！以後下學期全部活動我都繼續幫你扛到底！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「對吧！留一點喘息空間，社團才能走得長長久久，乾杯！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「你超棒的！下週記得幫自己排一天完全不碰社團的放空日喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「早跟你說別那麼愛操心了吧，聽我的就對了。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_yijun_08",
    "exclusiveNpcId": "yijun",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 18:30",
    "tag": "💥 極端專屬・成發前夕全爆",
    "category": "club",
    "sceneTag": "crisis",
    "title": "💥 大型成發前夜：音響、場地與經費同時出包！",
    "desc": "社團年度大活動前夕，廠商送錯音響、總務算錯帳、怡君直接壓力破表蹲在社辦門口大哭：「完蛋了全部毀了…我真的撐不住了…」",
    "choices": [
      {
        "text": "「你回家睡覺！廠商談判、重算帳目跟熬夜場佈我一個人全部扛下來！」（⚠️ 超載過勞提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "burnout_firefighter"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「先喝口水！立刻召開 15 分鐘緊急幹部會議，分三組同步搶修：你聯絡廠商、我帶總務平帳、公關調備用音響！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「立刻啟動簡化 B 方案：不插電溫馨場，砍掉複雜設備，大家反而更放鬆！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「早就說這活動規模太大硬要辦，現在爛攤子你自己收，我退社了！」（⚠️ 極端退社提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_yijun_09",
    "exclusiveNpcId": "yijun",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 20:00",
    "tag": "💥 極端專屬・推選下屆社長",
    "category": "club",
    "sceneTag": "crisis",
    "title": "💥 幹部會議突襲：全場一致拱你接下屆社長",
    "desc": "慶功會上怡君跟所有幹部突然起立鼓掌，把社長印章推到你面前：「你這週實在太罩了！下屆社長非你莫屬，不要推辭喔！」",
    "choices": [
      {
        "text": "「既然大家這麼信任我…好吧就算我實習課業爆滿我還是硬接下來！」（⚠️ 失去生活・聖人提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "saint_mode"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「謝謝大家肯定！但我建議改成『雙社長／委員會輪值制』，我願意當其中一位一起分擔！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我下學期重心在課業無法當社長，但我可以當活動顧問陪新社長度過前三個月！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「少在那邊道德綁架找替死鬼！誰愛當誰當，別想套牢我！」（⚠️ 場面核爆提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_yijun_10",
    "exclusiveNpcId": "yijun",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 14:00",
    "tag": "💥 極端專屬・神隊友奇蹟成發",
    "category": "club",
    "sceneTag": "crisis",
    "title": "💥 活動爆滿大成功！全體幹部把你拋向空中",
    "desc": "你推動的分工減法策略大獲全勝，活動不但零失誤還成為全校口碑王，沒半個人過勞！怡君感動說：「這是我大學最棒的回憶！」",
    "choices": [
      {
        "text": "「太棒了！那我現在順手幫大家把下學期十場活動企劃書全部寫好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫怡君扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「是全體一起參與才這麼精彩！大家擊掌，今晚好好大吃慶祝！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「超讚的同事體驗！下次換大一幹部當總召發光發熱！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「好啦成功就好，記得別再一直找我開會喔。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_01",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 20:00",
    "tag": "⭐ 專屬劇情・限動焦慮",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "筱涵發了限動沒被曖昧對象看，超焦慮",
    "desc": "筱涵連續傳五張截圖：「他剛剛明明在線上卻沒點我的限動！他是不是討厭我了？你可以幫我分析一下他到底在想什麼嗎？」",
    "choices": [
      {
        "text": "「手機拿來！我幫你把過去三個月聊天紀錄從頭逐字分析到半夜！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「演算法常把限動往後排啦！我們聊 15 分鐘轉移注意力，別盯著已讀名單折磨自己！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我陪你猜 10 分鐘就好，十點一到我們各自去追劇放過手機！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「沒看個限動就在那邊小劇場，你是沒別的事做喔？」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_02",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 17:00",
    "tag": "⭐ 專屬劇情・逛街陪挑",
    "category": "emotion",
    "sceneTag": "social_invite",
    "title": "筱涵約你臨時去百貨陪挑約會衣服",
    "desc": "下課突然下雨，筱涵拉住你：「明天要跟心儀對象吃飯，我挑衣服有選擇障礙，陪我搭車去市區逛三小時好不好？」但你今晚有小考要念。",
    "choices": [
      {
        "text": "「走！小考明天早上再臨時抱佛腳，今晚陪你逛到百貨打烊！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我今晚要準備小考出不去，但你拍三套穿搭照傳我，我花十分鐘幫你做專業評比！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我陪你逛學校附近一小時幫你挑完，七點準時回房念書！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「明天要小考還叫我陪你逛三小時街，太自私了吧！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_03",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 12:10",
    "tag": "⭐ 專屬劇情・友誼吃醋",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "筱涵看到你跟別人吃飯有點小失落",
    "desc": "你今天跟報告組員一起吃午餐，筱涵傳訊語氣酸酸的：「你這週都跟新組員在一起，好像都不太找我吃飯了喔…」",
    "choices": [
      {
        "text": "「對不起！我明天起取消所有組員聚餐，每天三餐都固定陪你吃！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「哈哈這週趕報告啦！我當然還是最愛跟你吃飯，週五中午約一波我請飲料！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這週在忙分組，等週五交完稿我們好好吃頓飯聊個夠！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「我跟誰吃飯還要跟你報備喔？控制欲太強了吧！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_04",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 18:30",
    "tag": "⭐ 專屬劇情・社團受委屈",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "筱涵覺得自己付出很多卻沒被感謝",
    "desc": "筱涵紅著眼睛找你：「我熬夜幫社團做道具，結果大家只誇上台的人完全沒提到我，我覺得自己好透明…」",
    "choices": [
      {
        "text": "「太過分了！我現在直接衝去社團群組幫你罵爆他們！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「你超用心我都有看到！先吃口甜點消消氣，下次我們一起提醒大家在結尾感謝幕後團隊！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「先抱一個！以後挑自己真的開心的份量幫忙就好，才不會這麼委屈！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「做道具本來就是幕後工作，愛計較就不要做啊！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_05",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 11:00",
    "tag": "⭐ 專屬劇情・報告意見不合",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "筱涵跟組員意見不合怕起衝突",
    "desc": "筱涵私訊求救：「組員想做的題目超爛但我不敢反對，怕說出來大家會尷尬，我是不是乾脆全部順著他們就好？」",
    "choices": [
      {
        "text": "「別煩惱！我幫你寫一份完美提案直接幫你私訊給你們組員說服他們！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「提出好點子不是吵架！我教你用『原本的想法很棒，如果加上這點會更強』去提！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我們花十分鐘幫你整理三個客觀優點，你帶著數據去跟組員討論最有說服力！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「連自己意見都不敢講，被當空氣也是剛好而已。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_06",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 14:30",
    "tag": "⭐ 專屬劇情・咖啡廳療癒",
    "category": "emotion",
    "sceneTag": "payoff_chat",
    "title": "筱涵買了你最愛的可麗露感謝你",
    "desc": "週末午後筱涵笑著拿甜點找你：「謝謝你這週每次都會聽我講完，又會溫柔拉住我不讓我亂想！跟你當朋友真的超幸運！」",
    "choices": [
      {
        "text": "「隨時歡迎！以後不管凌晨三點還是五點，只要你想聊我永遠秒接！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「太貼心了吧！健康的友情就是要互相接住又彼此尊重，乾杯！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「謝謝！看到你越來越穩我也超開心，週末好好享受甜點！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「甜點我收下了，不過下次半夜真的別再打給我了喔。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_07",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 22:00",
    "tag": "⭐ 專屬劇情・失眠互助",
    "category": "emotion",
    "sceneTag": "emotion",
    "title": "筱涵週六晚上又開始為下週考試焦慮",
    "desc": "晚上十點筱涵傳訊：「想到下週期中考就胃痛睡不著，你可以陪我語音念書到半夜兩點嗎？」",
    "choices": [
      {
        "text": "「開麥！我陪你通宵念到早上五點絕不掛電話！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我們開 45 分鐘靜音讀書番茄鐘，十一點準時互道晚安睡覺，睡飽考更好！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我陪你開麥衝一小時到十一點，時間到準時下線喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「自己睡不著別拉別人一起熬夜好不好，關靜音了掰！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_xiaohan_08",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 02:40",
    "tag": "💥 極端專屬・凌晨三點大崩潰",
    "category": "emotion",
    "sceneTag": "crisis",
    "title": "💥 凌晨 02:40：筱涵失戀崩潰喊著要衝去海邊吹風",
    "desc": "凌晨兩點四十手機狂震，筱涵在電話那頭哭到喘不過氣：「我真的受不了了，我現在想自己騎車衝去海邊吹風…只有你懂我，你可以現在出來陪我嗎？」",
    "choices": [
      {
        "text": "「別動我馬上衝出門！」徹夜陪她吹風到天亮，自己隔天重感冒加期末考缺考！（⚠️ 徹底透支・情緒海綿提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "emotional_sponge"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「半夜騎車太危險了先別出門！我先講電話穩住你 20 分鐘，同時聯絡她同寢室友一起照顧，明天一早陪你去諮商！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「你在宿舍樓下等我 15 分鐘，我拿熱飲陪你坐半小時確認你安全回房！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「凌晨三點發什麼瘋？要吹風自己去，我掛電話睡覺了！」（⚠️ 冷血斷聯提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_xiaohan_09",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 17:00",
    "tag": "💥 極端專屬・友情終極考驗",
    "category": "emotion",
    "sceneTag": "crisis",
    "title": "💥 筱涵當面質問：「你是不是覺得我很煩？」",
    "desc": "這週幾次互動後，筱涵紅著眼眶堵在教室門口問你：「你實話告訴我，你每次說忙、說只聊二十分鐘，是不是其實覺得我很煩、想跟我絕交？」",
    "choices": [
      {
        "text": "「絕對沒有！對不起都是我不好，以後我絕不設時間上限，你說什麼我都全盤配合！」（⚠️ 界線徹底崩潰・聖人提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "saint_mode"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我超重視你，設時間上限是因為我想把友情走得長久，不是討厭你！我希望我們都能輕鬆做自己。」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我很在乎你，但我也有自己的電量極限；講清楚界線，我才能每次都真心陪你！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「對，你真的超級煩，整天情緒勒索誰受得了？就這樣吧掰！」（⚠️ 友情徹底核爆提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_xiaohan_10",
    "exclusiveNpcId": "xiaohan",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 16:00",
    "tag": "💥 極端專屬・暖心雙向成長",
    "category": "emotion",
    "sceneTag": "crisis",
    "title": "💥 筱涵學會自我安撫，反過來照顧疲憊的你！",
    "desc": "週日下午你正累到趴桌，筱涵帶著熱湯與筆記靜靜坐在你旁邊笑說：「這週換我接住你！我學會先整理好自己情緒再找你聊了，現在換你休息！」",
    "choices": [
      {
        "text": "「不用照顧我啦，你有什麼煩惱還是趕快全部倒給我沒關係！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 2,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫筱涵扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「太感動了吧！這才是雙向奔赴的神仙友情，謝謝你！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「喝完這碗湯直接滿血！我們真的都變成熟了！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「喔謝謝，不過我習慣一個人靜一靜，你先回吧。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_01",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 1,
    "day": "週一 17:30",
    "tag": "⭐ 專屬劇情・系隊湊人數",
    "category": "club",
    "sceneTag": "errand",
    "title": "家豪拉你臨時幫系隊友誼賽湊先發",
    "desc": "學長家豪拍你肩大笑：「我們系隊今晚友誼賽差一個人就棄權了！你平常有在運動，下來幫學長湊個場，打完請你喝運動飲料！」你今晚原本要去自習室。",
    "choices": [
      {
        "text": "「沒問題學長！不只今晚，這學期全部練球跟比賽我都免費支援！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我幫你撐上半場 30 分鐘救急，中場換學弟上我就去念書，這樣兩邊都顧到！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「幫你打這場可以，但下週實習履歷你要幫我免費健檢半小時喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「我又不是系隊的，缺人就棄權啊拉路人湊數幹嘛！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_02",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 2,
    "day": "週二 21:00",
    "tag": "⭐ 專屬劇情・海派請客",
    "category": "daily",
    "sceneTag": "money",
    "title": "家豪熱炒局點太多，最後叫大家平分",
    "desc": "家豪豪爽揪了一桌熱炒，狂點一堆貴菜喊「大家盡量吃！」，結果結帳時一人要攤 650 元，遠超你這週的餐費預算。",
    "choices": [
      {
        "text": "「學長太辛苦了！這桌零頭跟飲料錢全部算我多出五百！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「學長這桌超豐盛！不過我這月預算緊，下次揪團我們先訂每人 300 上限大家更常跟！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這次我照平分付，但沒吃完的菜我要打包帶回宿舍當明天午餐！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「自己亂點一堆貴菜還敢叫大家平分？我只付我吃的那兩口！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_03",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 3,
    "day": "週三 13:00",
    "tag": "⭐ 專屬劇情・打工救火",
    "category": "daily",
    "sceneTag": "errand",
    "title": "家豪介紹的打工臨時爆單叫你提早兩小時上工",
    "desc": "家豪幫你介紹的餐廳突然接了 50 人大團，家豪急敲你：「店長快炸了，你下午那堂通識能請假提早兩小時來救火嗎？算挺學長一次！」",
    "choices": [
      {
        "text": "「立刻翹課衝過去！今晚我一路幫店裡洗碗收尾到半夜！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「這堂通識點名超嚴不能翹，但我下課立刻衝過去幫你們收最硬的晚餐尖峰！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我可以提早一小時到，但要照勞基法算加班時薪喔學長！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「工作歸工作，叫我翹課去當廉價勞工門都沒有！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_04",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 4,
    "day": "週四 16:40",
    "tag": "⭐ 專屬劇情・人脈牽線",
    "category": "teaching",
    "sceneTag": "skill_help",
    "title": "家豪想拉你免費幫他朋友的店拍宣傳短片",
    "desc": "家豪勾你肩說：「我高中麻吉開了間咖啡廳，你剪片超強，幫他免費拍一支 Reels 宣傳好不好？順便幫你拓展人脈！」",
    "choices": [
      {
        "text": "「自己人客氣什麼！我這週幫他免費拍三支加後製特效！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我很樂意合作！既然是學長朋友，我給一個超甜友情報價＋咖啡抵用券，雙方都專業！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我可以免費給他 15 分鐘腳本企劃建議，實際拍攝剪輯就照接案價談！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「又是拿『人脈』當藉口白嫖專業？這種免費仔我不接！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_05",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 5,
    "day": "週五 12:20",
    "tag": "⭐ 專屬劇情・機車環島揪團",
    "category": "daily",
    "sceneTag": "social_invite",
    "title": "家豪臨時揪週末衝合歡山看日出",
    "desc": "週五中午家豪興奮喊：「天氣超好！今晚半夜出發騎車衝武嶺看日出，少你一個不夠熱血啦！」但你週末有兩份死線報告。",
    "choices": [
      {
        "text": "「衝了啦人生才幾次青春！報告大不了遲交扣分，今晚奉陪到底！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「太熱血了吧！可惜我這週死線爆炸，等下週考完我主動當主辦揪大家衝一波！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「這次先 Pass 顧死線，你們出發前我幫你們查好保暖跟路況！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「半夜騎山路又冷又累，我又沒瘋才不去！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_06",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 15:00",
    "tag": "⭐ 專屬劇情・社團借車",
    "category": "club",
    "sceneTag": "errand",
    "title": "家豪請你幫忙騎車載大箱海報跨校區送件",
    "desc": "家豪傳訊：「我現在卡在實習面試走不開，可以幫我把社辦那箱海報送到對面校區嗎？大概來回四十分鐘！」",
    "choices": [
      {
        "text": "「沒問題！我幫你送完海報順便幫你把現場場佈也一起弄好！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「我現在剛好也要出門，幫你送到校門口警衛室請對方來領，兩邊都省半小時！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「幫你跑這趟沒問題，下週面試心得要請我喝咖啡分享喔！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「自己的事不會自己提早處理喔？我週末不是你的快遞員！」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_07",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": false,
    "slot": 6,
    "day": "週六 20:30",
    "tag": "⭐ 專屬劇情・學長回饋",
    "category": "daily",
    "sceneTag": "payoff_chat",
    "title": "家豪真的把超讚的實習內推名額留給你",
    "desc": "家豪笑著丟來一封內推表單：「這週看你做事既有義氣又超有原則，公司主管請我推薦靠譜的學弟妹，我第一個就想到你！」",
    "choices": [
      {
        "text": "「學長太神了！為了報答你，下學期系隊所有雜務我全包了！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -18,
          "trust": 12,
          "growth": -9,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -11,
          "trust": 7,
          "growth": -5,
          "boundary": -6
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「太感謝學長！有來有往的合作真的最爽快，拿到面試我請你吃大餐！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 8,
          "growth": 10,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 7,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「超感動！我一定好好準備履歷，不辜負學長推薦！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 5,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -6,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「謝謝啦，不過這是憑我實力拿的，以後別拿這個當人情債喔。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 8,
          "trust": -16,
          "growth": -2,
          "boundary": 11
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  },
  {
    "id": "ex_jiahao_08",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": true,
    "slot": 5,
    "day": "週五 19:00",
    "tag": "💥 極端專屬・雙重人情撞車",
    "category": "daily",
    "sceneTag": "crisis",
    "title": "💥 餐廳爆單＋系隊決賽同時炸裂，家豪求你兩邊硬扛！",
    "desc": "週五晚上，餐廳員工集體腸胃炎爆單，同時系隊決賽缺人，家豪急瘋了打來：「兄弟／姊妹救我！幫我先去系隊打完馬上衝來餐廳洗碗到打烊，今天沒你我會被兩邊電爆！」",
    "choices": [
      {
        "text": "「學長挺到底！」先衝球場狂跑再衝餐廳洗碗到凌晨兩點，隔天直接累倒掛急診！（⚠️ 兩頭燒過勞提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "burnout_firefighter"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「兩邊全扛我們兩個都會倒！你去餐廳顧正職，我幫你在系群急徵兩個系隊替補，各自守好一邊！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「我只幫你頂餐廳最硬的兩小時尖峰，系隊那邊直接誠實跟對手改期！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「兩邊出包都是你自己排程爛，憑什麼要我當超人？從此兩不相欠！」（⚠️ 義氣破滅提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_jiahao_09",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": true,
    "slot": 6,
    "day": "週六 18:30",
    "tag": "💥 極端專屬・高價器材摔壞",
    "category": "club",
    "sceneTag": "money",
    "title": "💥 家豪借你的相機拍活動摔裂鏡頭，卻說「兄弟別算太細」",
    "desc": "家豪幫系上拍活動時不小心摔裂了你的鏡頭保護鏡跟遮光罩（維修約三千元），他拍你肩尷尬笑說：「哎呀為公事犧牲的，改天請你吃頓好的別計較啦！」",
    "choices": [
      {
        "text": "「沒事啦學長，三千塊我自己出錢修就好，千萬別放在心上！」（⚠️ 委屈吞忍・聖人提前結局）",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！（⚠️ 身心徹底超載，觸發提前結局！）",
        "long": "過度犧牲的雪球正式滾到最高點。",
        "earlyEnd": "saint_mode"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「學長這筆三千對學生真的太痛了！既然是拍活動摔的，我們一起拿單據跟系學會申請器材補助，不足的我們再平分！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「兄弟歸兄弟，維修帳還是要算清楚喔！我先送修拿估價單，我們照合理比例分攤！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「拿『為公事』當藉口不賠錢？不賠我就直接貼校版公審你！」（⚠️ 徹底撕破臉提前結局）",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！（⚠️ 關係徹底核爆，觸發提前結局！）",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。",
        "earlyEnd": "hands_off_boss"
      }
    ]
  },
  {
    "id": "ex_jiahao_10",
    "exclusiveNpcId": "jiahao",
    "npcExtreme": true,
    "slot": 7,
    "day": "週日 18:00",
    "tag": "💥 極端專屬・江湖義氣雙贏",
    "category": "daily",
    "sceneTag": "crisis",
    "title": "💥 畢業前夕，家豪在慶功宴把最罩人脈全介紹給你",
    "desc": "家豪舉杯對整桌學長姐大力稱讚你：「這學弟／妹最難得的是講義氣又有底線，不會盲目當工具人，出社會絕對是大將！」",
    "choices": [
      {
        "text": "「謝謝學長！以後在座各位學長姐有免費雜務都可以直接找我！」",
        "type": "extreme_overhelp",
        "fx": {
          "energy": -29,
          "trust": 19,
          "growth": -14,
          "boundary": -16
        },
        "dep": 3,
        "emoDrain": 0,
        "short": "你把全部代價一口氣吞下來，現場瞬間炸出驚人反差！",
        "long": "過度犧牲的雪球正式滾到最高點。"
      },
      {
        "text": "心軟幫家豪扛下大半麻煩，自己咬牙加班消化",
        "type": "overhelp",
        "fx": {
          "energy": -18,
          "trust": 11,
          "growth": -8,
          "boundary": -9
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "對方大鬆一口氣，你的電量條肉眼可見掉了一大格。",
        "long": "短期看起來超夠義氣，長期隱隱埋下負擔。"
      },
      {
        "text": "「謝謝學長提攜！跟大家學習超多，以後互相照應一起變強！」",
        "type": "empower",
        "fx": {
          "energy": -7,
          "trust": 13,
          "growth": 16,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "雖然當下多花點力氣溝通，但對方竟然被你點醒、一起動起來了！",
        "long": "這才是最考驗默契的成熟協作。"
      },
      {
        "text": "「先停十秒深呼吸！把這件事切兩半，你扛你擅長的、我補我能撐的！」",
        "type": "empower",
        "fx": {
          "energy": -6,
          "trust": 11,
          "growth": 14,
          "boundary": 11
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "拆成兩半後壓力瞬間減半，兩人配合得超順手。",
        "long": "把單向消耗扭轉成雙向共創。"
      },
      {
        "text": "「乾杯！有界線的義氣才能走最遠！」",
        "type": "conditional",
        "fx": {
          "energy": -3,
          "trust": 8,
          "growth": 9,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "把條件跟上限講清楚後，雙方反而都不必猜忌。",
        "long": "清晰的界線讓善意走得更遠。"
      },
      {
        "text": "「我現在手上也有急件，先丟個好用工具／管道給你自救一下！」",
        "type": "deflect",
        "fx": {
          "energy": 2,
          "trust": -1,
          "growth": 3,
          "boundary": 6
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "低耗電安全過關，對方摸索一下也找到解法。",
        "long": "不硬扛也不起衝突。"
      },
      {
        "text": "「這超出我的負荷了，這次我真的幫不了，你自己處理喔」",
        "type": "refuse",
        "fx": {
          "energy": 4,
          "trust": -9,
          "growth": 2,
          "boundary": 13
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "你果斷保住自己的電量，但對方一時有點錯愕。",
        "long": "界線守住了，關係微幅降溫。"
      },
      {
        "text": "「謝啦，不過我不太習慣應酬，先吃飽閃人囉。」",
        "type": "extreme_refuse",
        "fx": {
          "energy": 13,
          "trust": -26,
          "growth": -2,
          "boundary": 18
        },
        "dep": -2,
        "emoDrain": 0,
        "short": "你火力全開直接翻臉切割，現場空氣直接降到絕對零度！",
        "long": "極端反彈雖然痛快，但這段關係幾乎宣告終結。"
      }
    ]
  }
];
