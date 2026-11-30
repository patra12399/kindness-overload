export const DLC_ROLES = [
  {
    "id": "burnout_firefighter",
    "title": "燃盡系救火隊",
    "emoji": "🚒",
    "badge": "過勞特攻",
    "traits": "只要有人喊救命就三秒衝上火線，極度不擅長拒絕，經常犧牲睡眠硬扛全場。",
    "playTip": "多選「無底線代勞／硬扛」，把精力燒到見底（≤25）並衝高大家對你的信任！",
    "target": {
      "energy": 14,
      "trust": 90,
      "growth": 10,
      "boundary": 10
    },
    "preferredChoices": [
      "extreme_overhelp",
      "overhelp"
    ],
    "dlc2": {
      "buffType": "sacrifice",
      "buffDesc": "【熱血硬扛】卡信任 +5、執行效率爆棚",
      "debuffType": "boundary",
      "debuffDesc": "【硬派設限】卡觸發強烈內疚：精力額外 -5、界線減半",
      "sealedType": null,
      "sealedDesc": "無封印流派，但精力低於 35 時硬扛卡信任再 +4"
    }
  },
  {
    "id": "saint_mode",
    "title": "聖人模式",
    "emoji": "😇",
    "badge": "高人氣・零生活",
    "traits": "溫柔體貼、人緣滿分，超怕讓任何人失望，習慣委屈自己成全所有人。",
    "playTip": "衝高信任（≥75）、壓低界線（≤35）與精力（25~45），但小心別真的歸零倒下！",
    "target": {
      "energy": 32,
      "trust": 86,
      "growth": 25,
      "boundary": 25
    },
    "preferredChoices": [
      "overhelp",
      "extreme_overhelp"
    ],
    "dlc2": {
      "buffType": "aigo",
      "buffDesc": "【溫柔話術】卡信任 +5、精力消耗 -2",
      "debuffType": "boundary",
      "debuffDesc": "【硬派設限】卡語氣抖到破功：反效果信任 -6",
      "sealedType": "boundary",
      "sealedDesc": "封印 1 張最硬的設限卡（說不出狠話！）"
    }
  },
  {
    "id": "omnipotent_tool",
    "title": "全能工具人",
    "emoji": "🧰",
    "badge": "依賴製造機",
    "traits": "能力超強但習慣全包代做，讓大家都超依賴你卻沒人學會自己動手。",
    "playTip": "大量代勞累積「依賴債」，維持中高信任、壓低他人成長（≤25）！",
    "target": {
      "energy": 36,
      "trust": 76,
      "growth": 14,
      "boundary": 22
    },
    "preferredChoices": [
      "overhelp",
      "extreme_overhelp"
    ],
    "dlc2": {
      "buffType": "sacrifice",
      "buffDesc": "【熱血硬扛】卡精力消耗減輕 4 點、信任 +3",
      "debuffType": "cooperate",
      "debuffDesc": "【分工共創】卡忍不住插手接管：成長減半、精力 -3",
      "sealedType": "cooperate",
      "sealedDesc": "封印 1 張分工共創卡（覺得自己做最快！）"
    }
  },
  {
    "id": "emotional_sponge",
    "title": "深夜情緒海綿",
    "emoji": "🧽",
    "badge": "共感過載",
    "traits": "高同理心、超會傾聽，朋友低潮時總是全盤接收負面情緒導致自己內耗。",
    "playTip": "遇到情緒與人際困境時全力承接陪伴，維持高信任與偏低界線（≤45）！",
    "target": {
      "energy": 42,
      "trust": 82,
      "growth": 32,
      "boundary": 34
    },
    "preferredChoices": [
      "overhelp",
      "extreme_overhelp",
      "empower"
    ],
    "dlc2": {
      "buffType": "aigo",
      "buffDesc": "【溫柔話術】卡在情緒情境信任 +6、成長 +3",
      "debuffType": "boundary",
      "debuffDesc": "【硬派設限】卡讓自己超焦慮：精力額外 -4",
      "sealedType": null,
      "sealedDesc": "無封印，但所有【溫柔話術】卡效果全面強化"
    }
  },
  {
    "id": "anxious_babysitter",
    "title": "焦慮系保姆",
    "emoji": "🍼",
    "badge": "事必躬親",
    "traits": "嘴上喊累但放心不下，一半時間想設界線、一半時間還是忍不住接手收尾。",
    "playTip": "交替使用「代勞」與「講條件／設限」，讓精力落在中間（40~60）、他人成長偏低（≤38）！",
    "target": {
      "energy": 48,
      "trust": 68,
      "growth": 28,
      "boundary": 38
    },
    "preferredChoices": [
      "overhelp",
      "conditional"
    ],
    "dlc2": {
      "buffType": "sacrifice",
      "buffDesc": "【熱血硬扛】卡額外增加界線 +3（控制感安心）",
      "debuffType": "empower",
      "debuffDesc": "【帶練賦能】卡嫌對方太慢：精力額外 -4",
      "sealedType": null,
      "sealedDesc": "無封印，適合在硬扛與條件之間微調"
    }
  },
  {
    "id": "hands_off_boss",
    "title": "甩手掌櫃",
    "emoji": "🕶️",
    "badge": "高界線・低連結",
    "traits": "極度重視個人時間與效率，拒絕乾脆俐落，完全不在乎被說冷漠難相處。",
    "playTip": "果斷拒絕與直球開嗆！把精力保在 80+、界線 70+，信任壓低到 35 以下！",
    "target": {
      "energy": 88,
      "trust": 20,
      "growth": 32,
      "boundary": 80
    },
    "preferredChoices": [
      "refuse",
      "extreme_refuse"
    ],
    "dlc2": {
      "buffType": "boundary",
      "buffDesc": "【硬派設限】卡精力額外 +4、界線 +5",
      "debuffType": "aigo",
      "debuffDesc": "【溫柔話術】卡（愛語過低！）顯得虛偽尷尬：反效果信任 -6！",
      "sealedType": "sacrifice",
      "sealedDesc": "封印 1 張熱血硬扛卡（絕不當免費工具人！）"
    }
  },
  {
    "id": "invisible_drifter",
    "title": "校園隱形人",
    "emoji": "🌫️",
    "badge": "低調閃避",
    "traits": "不愛惹事也不想得罪人，習慣丟連結、轉介或低調裝忙安全下莊。",
    "playTip": "多選「丟工具／轉介／溫和閃避」，保住高精力（70+）、中低信任（35~52）與低成長！",
    "target": {
      "energy": 78,
      "trust": 44,
      "growth": 30,
      "boundary": 62
    },
    "preferredChoices": [
      "deflect",
      "refuse"
    ],
    "dlc2": {
      "buffType": "boundary",
      "buffDesc": "【硬派設限】卡低調省電：精力額外 +3、減少信任扣損 3 點",
      "debuffType": "cooperate",
      "debuffDesc": "【分工共創】卡社恐發作：精力額外 -5",
      "sealedType": "sacrifice",
      "sealedDesc": "封印 1 張熱血硬扛卡（絕不出頭！）"
    }
  },
  {
    "id": "mature_collaborator",
    "title": "成熟協作者",
    "emoji": "🌿",
    "badge": "滿分神隊友",
    "traits": "能看穿真實需求、守住健康界線，並帶著室友與組員一起成長的滿分神隊友。",
    "playTip": "精準運用「帶練共作」與「公平條件」，四維全面衝高（精55+、信72+、成70+、界60+）！",
    "target": {
      "energy": 68,
      "trust": 84,
      "growth": 82,
      "boundary": 72
    },
    "preferredChoices": [
      "empower",
      "conditional"
    ],
    "dlc2": {
      "buffType": "cooperate",
      "buffDesc": "【分工共創】卡成長 +4、信任 +3",
      "debuffType": "sacrifice",
      "debuffDesc": "【熱血硬扛】卡違背原則：精力消耗額外 -5",
      "sealedType": null,
      "sealedDesc": "均衡型角色，善用共創與帶練發揮最大威力"
    }
  },
  {
    "id": "gentle_architect",
    "title": "溫柔的界線建築師",
    "emoji": "🏛️",
    "badge": "清醒又溫暖",
    "traits": "超會用溫柔又清晰的語氣講條件說不，讓人被拒絕了還是很敬重你。",
    "playTip": "多選「講條件／等價交換」與「溫和帶練」，衝高界線（70+）同時保住精力與不錯的信任！",
    "target": {
      "energy": 68,
      "trust": 68,
      "growth": 56,
      "boundary": 78
    },
    "preferredChoices": [
      "conditional",
      "empower",
      "deflect"
    ],
    "dlc2": {
      "buffType": "aigo",
      "buffDesc": "【溫柔話術】卡額外增加界線 +5、信任 +3",
      "debuffType": "sacrifice",
      "debuffDesc": "【熱血硬扛】卡界線崩塌：界線額外 -5",
      "sealedType": null,
      "sealedDesc": "話術與設限雙修，進可攻退可守"
    }
  },
  {
    "id": "growth_catalyst",
    "title": "隊友升級推手",
    "emoji": "🌱",
    "badge": "鷹架導師",
    "traits": "最有耐心的教練型夥伴，寧願自己多花點時間帶練，也要把雷隊友練成神隊友。",
    "playTip": "瘋狂選擇「帶練教導／一起做」，把他人成長衝到極致（75+），精力稍微消耗也沒關係！",
    "target": {
      "energy": 56,
      "trust": 80,
      "growth": 88,
      "boundary": 62
    },
    "preferredChoices": [
      "empower"
    ],
    "dlc2": {
      "buffType": "empower",
      "buffDesc": "【帶練賦能】卡成長 +6、信任 +2",
      "debuffType": "boundary",
      "debuffDesc": "【硬派設限】卡覺得沒幫到對方：成長 -3",
      "sealedType": "sacrifice",
      "sealedDesc": "封印 1 張熱血硬扛卡（堅持不代勞！）"
    }
  },
  {
    "id": "social_energy_master",
    "title": "社交節能大師",
    "emoji": "⚡",
    "badge": "高效率續航",
    "traits": "精準控管自身電量，擅長用最小力氣（給工具、立規則）維持健康人脈。",
    "playTip": "善用「講條件」與「丟工具轉介」，維持高精力（72+）、中上信任與界線！",
    "target": {
      "energy": 78,
      "trust": 62,
      "growth": 48,
      "boundary": 68
    },
    "preferredChoices": [
      "conditional",
      "deflect"
    ],
    "dlc2": {
      "buffType": "boundary",
      "buffDesc": "【硬派設限】卡全面節能：精力額外 +4",
      "debuffType": "sacrifice",
      "debuffDesc": "【熱血硬扛】卡嚴重超頻：精力額外 -6",
      "sealedType": null,
      "sealedDesc": "低耗電續航專家，最怕被捲入無底線硬扛"
    }
  },
  {
    "id": "kindness_wanderer",
    "title": "摸索邊界的善意旅人",
    "emoji": "🧭",
    "badge": "真實搖擺派",
    "traits": "最貼近真實大學生的狀態：偶爾心軟幫忙、偶爾果斷拒絕，在拉扯中摸索節奏。",
    "playTip": "不要走任何單一極端！混合選擇代勞、帶練與拒絕，讓四項數值維持在中間平衡帶（45~65）！",
    "target": {
      "energy": 56,
      "trust": 58,
      "growth": 48,
      "boundary": 52
    },
    "preferredChoices": [
      "overhelp",
      "empower",
      "conditional",
      "deflect",
      "refuse"
    ],
    "dlc2": {
      "buffType": "cooperate",
      "buffDesc": "【分工共創】卡穩定均衡：全數值額外 +2",
      "debuffType": null,
      "debuffDesc": "無特別反效果（最靈活的萬用探索者）",
      "sealedType": null,
      "sealedDesc": "無封印流派，任何牌組都能自由嘗試"
    }
  }
];
