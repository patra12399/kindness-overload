// v6.2 隨機幽默 Debuff（短回合／常態）＋ 0-1 搞笑無效回應池（本體與 DLC 1 專用）
export const RANDOM_DEBUFFS = [
  {
    id: "db_no_caffeine",
    icon: "☕",
    name: "咖啡因失效",
    duration: 2,
    desc: "早八買到無糖微冰卻像白開水，每回合額外掉 2 點精力。",
    apply(fx, choiceType) {
      fx.energy -= 2;
      return "☕ 咖啡因失效（精力 -2）";
    }
  },
  {
    id: "db_read_anxiety",
    icon: "📱",
    name: "已讀焦慮發作",
    duration: 2,
    desc: "拒絕或閃躲後狂盯聊天室看對方有沒有在打字，信任額外 -2。",
    apply(fx, choiceType) {
      if (choiceType === "refuse" || choiceType === "extreme_refuse" || choiceType === "deflect") {
        fx.trust -= 2;
        return "📱 已讀焦慮（信任 -2）";
      }
      return null;
    }
  },
  {
    id: "db_wet_shoes",
    icon: "🌧️",
    name: "梅雨季鞋子全濕",
    duration: 2,
    desc: "走一步咕嘰一聲超阿雜！硬扛或幫忙代勞額外 -3 精力。",
    apply(fx, choiceType) {
      if (choiceType === "overhelp" || choiceType === "extreme_overhelp") {
        fx.energy -= 3;
        return "🌧️ 鞋子全濕（精力 -3）";
      }
      return null;
    }
  },
  {
    id: "db_low_battery",
    icon: "🔋",
    name: "手機剩 5% 電",
    duration: 3,
    desc: "講到一半一直到處找插座，引導對方成長效果微微 -1。",
    apply(fx, choiceType) {
      if (choiceType === "empower" || choiceType === "conditional") {
        fx.growth -= 1;
        return "🔋 手機快沒電（成長 -1）";
      }
      return null;
    }
  },
  {
    id: "db_too_full",
    icon: "🍜",
    name: "宵夜吃太撐",
    duration: 2,
    desc: "飽到懶得動彈：代勞額外 -2 精力，但拒絕時莫名硬氣（界線 +1）。",
    apply(fx, choiceType) {
      if (choiceType === "overhelp" || choiceType === "extreme_overhelp") {
        fx.energy -= 2;
        return "🍜 吃太撐硬扛（精力 -2）";
      }
      if (choiceType === "refuse" || choiceType === "deflect") {
        fx.boundary += 1;
        return "🍜 飽到超淡定（界線 +1）";
      }
      return null;
    }
  },
  {
    id: "db_midterm_fog",
    icon: "😵",
    name: "期中腦霧症候群",
    duration: -1, // 常態持續至本週結束
    desc: "【常態】大腦記憶體剩 10%：每回合界線 -1，但直白到反而加 1 點信任。",
    apply(fx, choiceType) {
      fx.boundary -= 1;
      fx.trust += 1;
      return "😵 期中腦霧（界線 -1・信任 +1）";
    }
  },
  {
    id: "db_one_earbud",
    icon: "🎧",
    name: "降噪耳機壞一邊",
    duration: -1, // 常態持續至本週結束
    desc: "【常態】一半安靜一半吵：拒絕時比較不內疚（界線 +1），代勞多掉 1 點精力。",
    apply(fx, choiceType) {
      if (choiceType === "refuse" || choiceType === "deflect") {
        fx.boundary += 1;
        return "🎧 半邊降噪（界線 +1）";
      }
      if (choiceType === "overhelp" || choiceType === "extreme_overhelp") {
        fx.energy -= 1;
        return "🎧 耳機干擾（精力 -1）";
      }
      return null;
    }
  }
];

export const FUNNY_JOKES = [
  {
    text: "「先等等，我拿橡皮擦幫你擲筊問一下土地公」",
    type: "joke",
    fx: { energy: 1, trust: 0, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "橡皮擦掉在地上呈現聖杯，兩人沉默三秒後同時笑場，什麼事都沒解決。",
    long: "完美示範用荒謬化解尷尬，毫無實質進度但心情變好了。"
  },
  {
    text: "秒回一張「貓咪大喊救命」貼圖，然後假裝訊號斷掉",
    type: "joke",
    fx: { energy: 1, trust: -1, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "對方盯著那張尖叫貓咪看五秒，最後回你一個問號貼圖。",
    long: "貼圖很好笑，但問題還原封不動躺在聊天室裡。"
  },
  {
    text: "「這個嘛…」接著突然認真推薦巷口昨天吃的鹹酥雞",
    type: "joke",
    fx: { energy: 1, trust: 1, growth: 0, boundary: 0 },
    dep: 0, emoDrain: 0,
    short: "你們硬生生歪樓聊了十分鐘九層塔要加多少，完全忘記原本在講什麼。",
    long: "雖然沒幫上忙，但成功揪到下次宵夜口袋名單。"
  },
  {
    text: "假裝接到快遞電話，一邊比手畫腳一邊倒退離開現場",
    type: "joke",
    fx: { energy: 1, trust: -1, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "你的手機螢幕其實還停在桌面，對方一臉疑惑看著你倒退撞到門框。",
    long: "演技零分，但逃離現場的速度滿分。"
  },
  {
    text: "「好喔～」然後把手機反蓋在桌上開始數天花板有幾格",
    type: "joke",
    fx: { energy: 2, trust: -1, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "天花板總共有 24 格，而你成功省下了一整段內耗。",
    long: "佛系拖延大法，對世界沒有貢獻但對自己很溫柔。"
  },
  {
    text: "突然一臉正經反問：「你覺得明天早八會不會突然停課？」",
    type: "joke",
    fx: { energy: 1, trust: 0, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "對方愣住兩秒還真的去查氣象局，話題瞬間被你帶偏三公里。",
    long: "轉移焦點大師，可惜明天早八還是照常點名。"
  },
  {
    text: "回傳三個點「...」讓他自己腦補完剩下三百字",
    type: "joke",
    fx: { energy: 1, trust: -1, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "神祕感拉滿！對方以為你在生氣，其實你只是手指懶得打字。",
    long: "省電效率極高，副作用是對方內心小劇場演了三季。"
  },
  {
    text: "點頭如搗蒜說「超有道理」，其實剛剛大腦完全放空三秒",
    type: "joke",
    fx: { energy: 1, trust: 0, growth: 0, boundary: 0 },
    dep: 0, emoDrain: 0,
    short: "你演得超像認真傾聽，對方滿意地走了，你也完全沒記住任何承諾。",
    long: "零負擔社交自動駕駛模式啟動成功。"
  },
  {
    text: "「我先去買杯珍奶冷靜一下！」買完順便忘記這件事",
    type: "joke",
    fx: { energy: 2, trust: -1, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "微糖去冰喝下去超快樂，回到宿舍才想起剛剛好像有人找你。",
    long: "珍奶治百病，除了待辦事項。"
  },
  {
    text: "表情嚴肅地說「這件事水很深」，然後一句話都不再講",
    type: "joke",
    fx: { energy: 1, trust: 0, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "對方瞬間肅然起敬不敢再追問，覺得你一定看透了什麼大學潛規則。",
    long: "零成本裝懂天花板，什麼都沒做卻看起來超專業。"
  },
  {
    text: "順手幫他訊息按個「愛心」表情符號，心裡默念加油",
    type: "joke",
    fx: { energy: 1, trust: 0, growth: 0, boundary: 1 },
    dep: 0, emoDrain: 0,
    short: "已讀且給了情緒價值（一顆像素愛心），實質幫助趨近於零。",
    long: "現代大學生最禮貌的句點藝術。"
  },
  {
    text: "把手機轉過去給他看今天抽到的超商折價券",
    type: "joke",
    fx: { energy: 1, trust: 1, growth: 0, boundary: 0 },
    dep: 0, emoDrain: 0,
    short: "對方眼睛一亮問「這個可以買一送一嗎？」原本的麻煩事直接被放生。",
    long: "省錢情報永遠比正事更有吸引力。"
  }
];
