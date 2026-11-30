// v6.3 20 個隨機開局事件（每次開局四項初始數值皆不同，含「天崩開局」）
export const OPENING_EVENTS = [
  {
    id: "op_disaster",
    icon: "💥",
    title: "天崩開局",
    tier: "disaster",
    desc: "早八睡過頭、筆電更新卡 99%，一開手機還同時被三個群組標記救火！",
    stats: { energy: 62, trust: 30, growth: 18, boundary: 22 }
  },
  {
    id: "op_lucky_king",
    icon: "✨",
    title: "歐皇開局",
    tier: "lucky",
    desc: "選課全部第一志願中籤，買咖啡還抽中免費升級大杯，狀態好到發光！",
    stats: { energy: 100, trust: 58, growth: 35, boundary: 48 }
  },
  {
    id: "op_full_sleep",
    icon: "😴",
    title: "睡滿十一小時開局",
    tier: "lucky",
    desc: "難得週末自然醒沒設鬧鐘，頭腦清醒、脾氣溫和，電力條直接滿格。",
    stats: { energy: 100, trust: 45, growth: 25, boundary: 42 }
  },
  {
    id: "op_mvp",
    icon: "🏆",
    title: "校園神隊友開局",
    tier: "normal",
    desc: "上週幫社團救火爆紅，大家超信任你，但也更理所當然愛找你幫忙。",
    stats: { energy: 86, trust: 64, growth: 28, boundary: 26 }
  },
  {
    id: "op_boundary_podcast",
    icon: "🧱",
    title: "剛聽完拒絕指南開局",
    tier: "normal",
    desc: "昨晚連聽三集《學會說不》Podcast，今天決定先把自己顧好再說！",
    stats: { energy: 95, trust: 34, growth: 24, boundary: 56 }
  },
  {
    id: "op_top_notes",
    icon: "📚",
    title: "神級筆記開局",
    tier: "lucky",
    desc: "剛整理完一份超強期中筆記，同學紛紛來請教，帶人變強超有感。",
    stats: { energy: 84, trust: 50, growth: 44, boundary: 40 }
  },
  {
    id: "op_rainy_week",
    icon: "🌧️",
    title: "梅雨傘開花開局",
    tier: "tough",
    desc: "連續五天大雨外加傘骨開花，鞋子半濕心情微阿雜，精力先少一截。",
    stats: { energy: 78, trust: 44, growth: 24, boundary: 34 }
  },
  {
    id: "op_broke_end",
    icon: "💸",
    title: "月底吃土開局",
    tier: "normal",
    desc: "戶頭剩 387 元撐到發薪，提到代墊或請客你自動啟動極致防禦模式。",
    stats: { energy: 80, trust: 42, growth: 26, boundary: 46 }
  },
  {
    id: "op_allnighter_rank",
    icon: "🎮",
    title: "通宵排位開局",
    tier: "tough",
    desc: "昨晚陪室友連打五場排位賽，雖然黑眼圈超深，但革命情感瞬間升溫。",
    stats: { energy: 70, trust: 52, growth: 22, boundary: 32 }
  },
  {
    id: "op_boba_buff",
    icon: "🧋",
    title: "最後一杯珍奶開局",
    tier: "lucky",
    desc: "搶到巷口最後一杯手工粉圓鮮奶茶，甜度剛好，對世界容忍度微微上升。",
    stats: { energy: 92, trust: 48, growth: 26, boundary: 34 }
  },
  {
    id: "op_99_unread",
    icon: "📱",
    title: "群組 99+ 未讀開局",
    tier: "tough",
    desc: "一覺醒來四個報告群組同時炸出 99+ 訊息，還沒出門就先感受到壓力。",
    stats: { energy: 76, trust: 46, growth: 22, boundary: 28 }
  },
  {
    id: "op_calm_morning",
    icon: "🧘",
    title: "早起靜心開局",
    tier: "lucky",
    desc: "剛參加完早起靜心小聚，內心穩得像山，看事情清澈不急躁。",
    stats: { energy: 94, trust: 48, growth: 34, boundary: 46 }
  },
  {
    id: "op_campus_cat",
    icon: "🐱",
    title: "校貓翻肚開局",
    tier: "lucky",
    desc: "走去教室路上被超難親近的校貓主動翻肚討摸，整個人瞬間被療癒滿血。",
    stats: { energy: 96, trust: 50, growth: 28, boundary: 36 }
  },
  {
    id: "op_final_v9",
    icon: "💻",
    title: "檔名最終版_v9 開局",
    tier: "normal",
    desc: "昨晚剛被組員退稿三次，雖然有點累，但你終於學會怎麼跟人定規則了。",
    stats: { energy: 74, trust: 40, growth: 34, boundary: 42 }
  },
  {
    id: "op_snack_hero",
    icon: "🍗",
    title: "宵夜主購開局",
    tier: "normal",
    desc: "昨晚順手幫整層宿舍團購鹹酥雞，人緣暴漲，但大家以為你很有空。",
    stats: { energy: 82, trust: 58, growth: 26, boundary: 30 }
  },
  {
    id: "op_no_alarm",
    icon: "⏰",
    title: "壓線進教室開局",
    tier: "tough",
    desc: "鬧鐘沒響差十秒遲到，衝進教室還在喘，暫時沒多餘力氣管別人閒事。",
    stats: { energy: 72, trust: 38, growth: 24, boundary: 38 }
  },
  {
    id: "op_anc_stealth",
    icon: "🎧",
    title: "降噪隱身開局",
    tier: "normal",
    desc: "戴上全新降噪耳機開啟勿擾模式，世界很安靜，界線感直接拉高。",
    stats: { energy: 92, trust: 36, growth: 26, boundary: 52 }
  },
  {
    id: "op_club_captain",
    icon: "🔥",
    title: "熱血總召開局",
    tier: "normal",
    desc: "剛接下活動總召滿腔熱血，超想帶大家一起變強，小心別忘記留時間給自己。",
    stats: { energy: 86, trust: 56, growth: 38, boundary: 28 }
  },
  {
    id: "op_flaked_weekend",
    icon: "🧊",
    title: "剛被放鳥開局",
    tier: "normal",
    desc: "週末約好的朋友臨時放鳥，你現在對隨口拜託特別敏感，底線超硬。",
    stats: { energy: 84, trust: 32, growth: 24, boundary: 50 }
  },
  {
    id: "op_chill_week",
    icon: "🎲",
    title: "佛系隨緣開局",
    tier: "normal",
    desc: "這週沒小考也沒排班，抱著兵來將擋、水來土掩的平靜心情出發。",
    stats: { energy: 88, trust: 46, growth: 30, boundary: 38 }
  }
];
