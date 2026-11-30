export const SPECIAL_EVENTS = [
  {
    "id": "ev_forced_blackout",
    "kind": "forced_only",
    "tone": "unlucky",
    "icon": "😵‍💫",
    "title": "特殊狀況：腦袋過熱瞬間當機！",
    "desc": "這幾天實在太操，你眼前一黑完全無法理性思考複雜方案——本關所有常規選項失效，只能靠本能從下方特殊選項硬選！",
    "forcedChoices": [
      {
        "text": "【強制本能 A】大腦放棄思考，憑反射動作回了一句：「好啦好啦都給我弄…」",
        "type": "extreme_overhelp",
        "isSpecial": "forced",
        "fx": {
          "energy": -16,
          "trust": 10,
          "growth": -8,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 1,
        "short": "講完三秒你就清醒後悔了，但訊息已經收不回來。",
        "long": "人在最累的時候最容易答應不該答應的事。"
      },
      {
        "text": "【強制本能 B】直接把手機反蓋桌面、原地趴下開擺：「今天誰找我都不管了！」",
        "type": "extreme_refuse",
        "isSpecial": "forced",
        "fx": {
          "energy": 10,
          "trust": -10,
          "growth": -2,
          "boundary": 8
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "你強制關機補血，但對方完全不知道你為什麼突然消失。",
        "long": "身體終於喘口氣，只是人際關係得花時間善後。"
      }
    ]
  },
  {
    "id": "ev_forced_phone_1pct",
    "kind": "forced_only",
    "tone": "unlucky",
    "icon": "🪫",
    "title": "特殊狀況：手機只剩 1% 電量即將關機！",
    "desc": "螢幕已經變暗準備跳轉圈圈，來不及打長文解釋或協商——常規選項全部鎖定，只能發出一句 6 字以內的極短回覆！",
    "forcedChoices": [
      {
        "text": "【極短回覆 A】「好，我來處理」",
        "type": "overhelp",
        "isSpecial": "forced",
        "fx": {
          "energy": -13,
          "trust": 8,
          "growth": -6,
          "boundary": -7
        },
        "dep": 1,
        "emoDrain": 0,
        "short": "秒回完手機瞬間黑屏，你默默背上整件事。",
        "long": "沒時間談條件，對方直接當你全權接手。"
      },
      {
        "text": "【極短回覆 B】「電量1%晚點談」",
        "type": "conditional",
        "isSpecial": "forced",
        "fx": {
          "energy": 2,
          "trust": 2,
          "growth": 4,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "成功爭取到緩衝時間，回家充電後再從容處理。",
        "long": "延遲回應有時反而是最好的防呆機制。"
      },
      {
        "text": "【極短回覆 C】「沒空，自己弄」",
        "type": "extreme_refuse",
        "isSpecial": "forced",
        "fx": {
          "energy": 5,
          "trust": -9,
          "growth": 2,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "語氣超硬但確實零負擔，手機隨即關機。",
        "long": "沒有表情符號的短句殺傷力極大，對方看得心一涼。"
      }
    ]
  },
  {
    "id": "ev_forced_crowd_watch",
    "kind": "forced_only",
    "tone": "unlucky",
    "icon": "👀",
    "title": "特殊狀況：全班／幹部都在旁邊盯著看！",
    "desc": "剛好在公開場合被當面點名，完全沒辦法已讀不回或偷偷閃避——常規選項失效，只能當場從公開選項表態！",
    "forcedChoices": [
      {
        "text": "【公開表態 A】顧全現場面子，笑著拍胸脯說：「小事啦我全包！」",
        "type": "extreme_overhelp",
        "isSpecial": "forced",
        "fx": {
          "energy": -15,
          "trust": 11,
          "growth": -8,
          "boundary": -10
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "全場響起掌聲誇你大氣，你內心瘋狂尖叫。",
        "long": "在眾人面前立下的承諾，事後想反悔難上加難。"
      },
      {
        "text": "【公開表態 B】深吸一口氣公開提議：「我可以帶頭，但現場抽兩個人一起分工！」",
        "type": "empower",
        "isSpecial": "forced",
        "fx": {
          "energy": -7,
          "trust": 6,
          "growth": 10,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "現場氣氛微震一下，但馬上有人舉手說「好我跟你一起」。",
        "long": "把壓力攤在陽光下共同承擔，反而是最帥的破局！"
      }
    ]
  },
  {
    "id": "ev_forced_deadline_10m",
    "kind": "forced_only",
    "tone": "unlucky",
    "icon": "⏰",
    "title": "特殊狀況：死線只剩 10 分鐘突襲！",
    "desc": "根本沒時間慢慢教學或傳連結了，系統再十分鐘就關閉——所有常規選項關閉，只能執行緊急危機處理！",
    "forcedChoices": [
      {
        "text": "【緊急處置 A】腎上腺素全開，雙手狂敲鍵盤自己硬扛到壓線送出！",
        "type": "overhelp",
        "isSpecial": "forced",
        "fx": {
          "energy": -15,
          "trust": 8,
          "growth": -7,
          "boundary": -8
        },
        "dep": 2,
        "emoDrain": 0,
        "short": "在最後 12 秒壓線送出成功，手都在發抖。",
        "long": "雖然救了急，但對方學到『拖到最後一刻你還是會救』。"
      },
      {
        "text": "【緊急處置 B】立刻喊停切半：「你填前半我填後半，先求有再求好，五分鐘後合併！」",
        "type": "empower",
        "isSpecial": "forced",
        "fx": {
          "energy": -8,
          "trust": 6,
          "growth": 9,
          "boundary": 7
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "兩人雙開協作瘋狂打字，居然壓線生出超完整版本！",
        "long": "危機時刻逼出對方的潛能，一起扛的感覺意外很熱血。"
      }
    ]
  },
  {
    "id": "ev_forced_lucky_mentor",
    "kind": "forced_only",
    "tone": "lucky",
    "icon": "🌈",
    "title": "特殊奇遇：天降神級貴人現場解圍！",
    "desc": "你正頭痛不知道怎麼辦，平常超罩的學霸助教剛好路過聽到，主動跳出來幫你們開了超神綠燈——本關直接觸發專屬幸運選項！",
    "forcedChoices": [
      {
        "text": "【🌟 天降神助攻】順水推舟把助教拉進來：「太巧了！我們一起聽助教五分鐘速解！」",
        "type": "empower",
        "isSpecial": "lucky",
        "fx": {
          "energy": 4,
          "trust": 8,
          "growth": 10,
          "boundary": 6
        },
        "dep": -1,
        "emoDrain": 0,
        "short": "五分鐘解決原本要耗兩小時的爛攤子，全場歡呼！",
        "long": "善用身邊的專業資源，不硬扛反而大家都贏。"
      },
      {
        "text": "【🌟 順勢抽身】把對方交給助教指導，自己趁機去買杯飲料喘口氣！",
        "type": "conditional",
        "isSpecial": "lucky",
        "fx": {
          "energy": 10,
          "trust": 4,
          "growth": 6,
          "boundary": 8
        },
        "dep": 0,
        "emoDrain": 0,
        "short": "對方學到真本事，你也白賺半小時悠閒放空！",
        "long": "把對的人媒合給對的資源，是最省電的高段幫忙。"
      }
    ]
  },
  {
    "id": "ev_pop_quiz",
    "kind": "lock_choice",
    "tone": "unlucky",
    "icon": "📝",
    "title": "突發插曲：教授突襲點名加小考！",
    "desc": "現場突然超緊張，你少了一條退路——本關隨機封印 1 個選項！"
  },
  {
    "id": "ev_dorm_wifi",
    "kind": "lock_choice",
    "tone": "unlucky",
    "icon": "📡",
    "title": "突發插曲：宿網集體斷線只剩 4G 一格！",
    "desc": "訊號卡到懷疑人生，本關隨機鎖定 1 個選項無法點擊！"
  },
  {
    "id": "ev_hot_bento",
    "kind": "lock_choice",
    "tone": "unlucky",
    "icon": "🍱",
    "title": "突發插曲：雙手提滿燙手便當與雨傘！",
    "desc": "只能單手大拇指滑螢幕，本關隨機封印 1 個選項！"
  },
  {
    "id": "ev_rain",
    "kind": "stat_debuff",
    "tone": "unlucky",
    "icon": "🌧️",
    "title": "倒楣突發：校門午後暴雨沒帶傘！",
    "desc": "衝回宿舍鞋子全濕心情阿雜，還沒開始講話電量就先掉一格。",
    "fx": {
      "energy": -7,
      "trust": 0,
      "growth": 0,
      "boundary": -2
    }
  },
  {
    "id": "ev_drama",
    "kind": "stat_debuff",
    "tone": "unlucky",
    "icon": "💥",
    "title": "倒楣突發：系群突然 99+ 未讀炎上！",
    "desc": "明明不關你的事但手機震不停，滑完吵架紀錄精神直接耗損。",
    "fx": {
      "energy": -6,
      "trust": -2,
      "growth": 0,
      "boundary": -3
    }
  },
  {
    "id": "ev_free_tea",
    "kind": "stat_buff",
    "tone": "lucky",
    "icon": "🧋",
    "title": "小確幸突發：路過社辦撿到多買的無糖綠！",
    "desc": "學姊買一送一塞給你一杯冰涼好茶，喝完瞬間回神！",
    "fx": {
      "energy": 9,
      "trust": 2,
      "growth": 0,
      "boundary": 0
    }
  },
  {
    "id": "ev_early_out",
    "kind": "stat_buff",
    "tone": "lucky",
    "icon": "🎉",
    "title": "小確幸突發：教授宣布提早 30 分鐘下課！",
    "desc": "天上掉下來的黃金半小時，腦袋清醒、心情超舒暢！",
    "fx": {
      "energy": 8,
      "trust": 0,
      "growth": 0,
      "boundary": 3
    }
  },
  {
    "id": "ev_bonus_tpl",
    "kind": "bonus_choice",
    "tone": "lucky",
    "icon": "💎",
    "title": "靈光一閃：想起雲端藏著神級範本！",
    "desc": "本關額外解鎖 1 個【幸運隱藏選項】！",
    "bonusChoice": {
      "text": "【💎 幸運亂入】直接把雲端神級範本開權限給對方：「照這骨架填，三十分鐘收工！」",
      "type": "conditional",
      "isSpecial": "lucky",
      "fx": {
        "energy": 2,
        "trust": 7,
        "growth": 8,
        "boundary": 6
      },
      "dep": 0,
      "emoDrain": 0,
      "short": "幾乎沒花你什麼力氣，對方卻覺得你專業又大方。",
      "long": "給工具永遠比自己下海代工更省電！"
    }
  },
  {
    "id": "ev_bonus_cat",
    "kind": "bonus_choice",
    "tone": "lucky",
    "icon": "🐱",
    "title": "小確幸助攻：轉角校貓跑來蹭你們！",
    "desc": "緊張氣氛瞬間融化，本關解鎖 1 個【溫馨破冰選項】！",
    "bonusChoice": {
      "text": "【🐱 幸運亂入】邊嚕貓邊笑著講開：「我們一人扛一半，弄完去吃點心啦！」",
      "type": "empower",
      "isSpecial": "lucky",
      "fx": {
        "energy": 1,
        "trust": 9,
        "growth": 8,
        "boundary": 5
      },
      "dep": -1,
      "emoDrain": 0,
      "short": "在貓咪魔力下對方超爽快答應分工，零尷尬！",
      "long": "輕鬆的氣氛讓界線溝通事半功倍。"
    }
  },
  {
    "id": "ev_bonus_snap",
    "kind": "bonus_choice",
    "tone": "unlucky",
    "icon": "💢",
    "title": "熬夜斷線：忍耐值歸零的直球衝動！",
    "desc": "心底湧起一股超想翻桌的衝動，本關額外出現 1 個【極端爆走選項】！",
    "bonusChoice": {
      "text": "【💢 爆走亂入】直接開嗆：「大家都大學生了，自己的鍋別一直往我頭上丟行不行！」",
      "type": "extreme_refuse",
      "isSpecial": "cursed",
      "fx": {
        "energy": 7,
        "trust": -13,
        "growth": 3,
        "boundary": 12
      },
      "dep": -2,
      "emoDrain": 0,
      "short": "全場瞬間安靜三秒，你爽到不行，但氣氛直接跌到零下。",
      "long": "一口氣清空依賴債，卻也點燃了極端人際連鎖的引信。"
    }
  },
  {
    "id": "ev_bonus_overpromise",
    "kind": "bonus_choice",
    "tone": "unlucky",
    "icon": "🤡",
    "title": "社恐嘴快：緊張時自動開啟全包模式！",
    "desc": "大腦還沒跟上，嘴巴已經準備開空頭支票——本關出現 1 個【極端嘴快陷阱】！",
    "bonusChoice": {
      "text": "【🤡 陷阱亂入】脫口而出：「小事啦全包在我身上，連下週那份我都順便幫你弄！」",
      "type": "extreme_overhelp",
      "isSpecial": "cursed",
      "fx": {
        "energy": -17,
        "trust": 12,
        "growth": -9,
        "boundary": -11
      },
      "dep": 3,
      "emoDrain": 1,
      "short": "對方感動到快抱住你，講完一秒你只想穿越回去摀住自己的嘴。",
      "long": "嘴巴一時爽，週末直接觸發極端依賴雪崩。"
    }
  }
];
