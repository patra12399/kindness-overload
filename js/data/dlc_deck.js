export const CARD_TYPES = {
  "empower": {
    "label": "帶練賦能",
    "icon": "🌱",
    "color": "#34604E",
    "bg": "#E7F2EC",
    "ref": "關聯：利行"
  },
  "aigo": {
    "label": "溫柔話術",
    "icon": "💬",
    "color": "#74658E",
    "bg": "#EFEBF5",
    "ref": "關聯：愛語"
  },
  "cooperate": {
    "label": "分工共創",
    "icon": "🤝",
    "color": "#4E7A74",
    "bg": "#E6F1EF",
    "ref": "關聯：同事"
  },
  "boundary": {
    "label": "硬派設限",
    "icon": "🛡️",
    "color": "#5B7B8C",
    "bg": "#E9F0F4",
    "ref": "關聯：界線止損"
  },
  "sacrifice": {
    "label": "熱血硬扛",
    "icon": "🔥",
    "color": "#B86B56",
    "bg": "#F7EAE6",
    "ref": "關聯：過度承擔"
  }
};

export const DLC_DECK_CARDS = [
  {
    "id": "dk_arch20",
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "name": "20 分鐘架構速成",
    "type": "empower",
    "icon": "📐",
    "starter": true,
    "desc": "先花時間教對方拆解骨架再讓他動手。",
    "ref": "關聯：四攝法・利行",
    "base": {
      "energy": -7,
      "trust": 5,
      "growth": 10,
      "boundary": 5
    },
    "ctxMod": {
      "teaching": {
        "energy": 2,
        "trust": 4,
        "growth": 6,
        "boundary": 2,
        "note": "✨ 教學大特攻！學弟秒開竅"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 報告超實用！邏輯秒順"
      },
      "club": {
        "energy": 0,
        "trust": 1,
        "growth": 2,
        "boundary": 1,
        "note": "一般有效"
      },
      "daily": {
        "energy": -2,
        "trust": -2,
        "growth": -2,
        "boundary": 0,
        "note": "⚠️ 生活雜事講架構有點囉嗦"
      },
      "emotion": {
        "energy": -3,
        "trust": -9,
        "growth": -6,
        "boundary": -2,
        "note": "💀 情緒爆炸時講架構超解嗨！"
      }
    }
  },
  {
    "id": "dk_demo_step",
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "name": "示範第一步換你做",
    "type": "empower",
    "icon": "🪜",
    "starter": true,
    "desc": "手把手示範開頭，接著退一步看對方操作。",
    "ref": "關聯：鷹架引導・利行",
    "base": {
      "energy": -6,
      "trust": 6,
      "growth": 9,
      "boundary": 4
    },
    "ctxMod": {
      "teaching": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 帶新人神卡！"
      },
      "club": {
        "energy": 0,
        "trust": 3,
        "growth": 4,
        "boundary": 1,
        "note": "✨ 交接幹部超有效"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 3,
        "boundary": 1,
        "note": "✨ 引導組員動筆"
      },
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "一般有效"
      },
      "emotion": {
        "energy": -2,
        "trust": -6,
        "growth": -4,
        "boundary": 0,
        "note": "⚠️ 對方只想討拍不想上課"
      }
    }
  },
  {
    "id": "dk_tool_kit",
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "name": "神級模板＋教學連結",
    "type": "empower",
    "icon": "🧰",
    "starter": false,
    "desc": "不直接代做，丟出精選工具包讓對方自學。",
    "ref": "關聯：授人以漁",
    "base": {
      "energy": -1,
      "trust": 2,
      "growth": 7,
      "boundary": 6
    },
    "ctxMod": {
      "teaching": {
        "energy": 1,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 省電又高成長！"
      },
      "report": {
        "energy": 1,
        "trust": 2,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 報告急救神模板"
      },
      "club": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 1,
        "note": "✨ 社團標準化利器"
      },
      "daily": {
        "energy": 0,
        "trust": -2,
        "growth": -2,
        "boundary": 1,
        "note": "⚠️ 生活瑣事沒模板可套"
      },
      "emotion": {
        "energy": 0,
        "trust": -7,
        "growth": -5,
        "boundary": 0,
        "note": "💀 哭的時候丟連結超冷血！"
      }
    }
  },
  {
    "id": "dk_warm_listen",
    "validTags": [
      "emotion",
      "payoff_chat",
      "crisis"
    ],
    "name": "熱飲＋限時 20 分鐘傾聽",
    "type": "aigo",
    "icon": "☕",
    "starter": true,
    "desc": "先接住對方情緒，同時溫柔約好結束時間。",
    "ref": "關聯：四攝法・愛語",
    "base": {
      "energy": -5,
      "trust": 8,
      "growth": 5,
      "boundary": 5
    },
    "ctxMod": {
      "emotion": {
        "energy": 2,
        "trust": 6,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 深夜情緒大特攻！雙贏"
      },
      "daily": {
        "energy": 0,
        "trust": 3,
        "growth": 2,
        "boundary": 1,
        "note": "✨ 宿舍破冰超好用"
      },
      "teaching": {
        "energy": 0,
        "trust": 2,
        "growth": 1,
        "boundary": 0,
        "note": "安撫焦慮還不錯"
      },
      "club": {
        "energy": -2,
        "trust": 0,
        "growth": -2,
        "boundary": -1,
        "note": "⚠️ 活動急件光聊天做不完"
      },
      "report": {
        "energy": -3,
        "trust": -1,
        "growth": -5,
        "boundary": -2,
        "note": "💀 報告死線前還喝茶會炸裂！"
      }
    }
  },
  {
    "id": "dk_soft_no",
    "validTags": [
      "money",
      "errand",
      "skill_help",
      "team_work",
      "emotion",
      "social_invite",
      "crisis"
    ],
    "name": "先誇再拒・三明治話術",
    "type": "aigo",
    "icon": "🥪",
    "starter": true,
    "desc": "先肯定對方努力，再溫柔說明自己真的滿檔。",
    "ref": "關聯：柔和愛語",
    "base": {
      "energy": 3,
      "trust": 2,
      "growth": 3,
      "boundary": 8
    },
    "ctxMod": {
      "emotion": {
        "energy": 0,
        "trust": 4,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 拒絕也不傷玻璃心！"
      },
      "club": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 社團婉拒超優雅"
      },
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": 1,
        "boundary": 2,
        "note": "✨ 宿舍無痛推掉跑腿"
      },
      "teaching": {
        "energy": 0,
        "trust": 1,
        "growth": 1,
        "boundary": 1,
        "note": "穩健好用"
      },
      "report": {
        "energy": 0,
        "trust": -3,
        "growth": -2,
        "boundary": 0,
        "note": "⚠️ 對摸魚仔太客氣可能被無視"
      }
    }
  },
  {
    "id": "dk_humor_swap",
    "validTags": [
      "errand",
      "money",
      "social_invite",
      "payoff_chat"
    ],
    "name": "幽默開玩笑談互惠",
    "type": "aigo",
    "icon": "😄",
    "starter": false,
    "desc": "用輕鬆嘴砲化解尷尬，順勢談成對等交換。",
    "ref": "關聯：愛語・布施互惠",
    "base": {
      "energy": -2,
      "trust": 7,
      "growth": 5,
      "boundary": 6
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 5,
        "growth": 3,
        "boundary": 3,
        "note": "✨ 室友與生活局大特攻！"
      },
      "club": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 社團揪人超順手"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 2,
        "boundary": 1,
        "note": "輕鬆推回責任"
      },
      "teaching": {
        "energy": 0,
        "trust": 1,
        "growth": 1,
        "boundary": 0,
        "note": "氣氛輕鬆"
      },
      "emotion": {
        "energy": -2,
        "trust": -8,
        "growth": -4,
        "boundary": -2,
        "note": "💀 對方難過時開玩笑踩大雷！"
      }
    }
  },
  {
    "id": "dk_split_sheet",
    "validTags": [
      "team_work",
      "money",
      "errand",
      "crisis"
    ],
    "name": "白紙黑字分工貢獻表",
    "type": "cooperate",
    "icon": "📋",
    "starter": true,
    "desc": "現場把任務切塊並註明各自負責人與死線。",
    "ref": "關聯：四攝法・同事",
    "base": {
      "energy": -5,
      "trust": 4,
      "growth": 10,
      "boundary": 7
    },
    "ctxMod": {
      "report": {
        "energy": 1,
        "trust": 4,
        "growth": 6,
        "boundary": 3,
        "note": "✨ 分組報告最強神卡！"
      },
      "club": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 社團辦活動超穩！"
      },
      "daily": {
        "energy": 0,
        "trust": 1,
        "growth": 3,
        "boundary": 2,
        "note": "宿舍輪值表很有效"
      },
      "teaching": {
        "energy": -1,
        "trust": 0,
        "growth": 1,
        "boundary": 0,
        "note": "對新手略微生硬"
      },
      "emotion": {
        "energy": -2,
        "trust": -10,
        "growth": -6,
        "boundary": -1,
        "note": "💀 深夜談心拿表格出來超冷血！"
      }
    }
  },
  {
    "id": "dk_flash_coop",
    "validTags": [
      "team_work",
      "skill_help",
      "crisis"
    ],
    "name": "15 分鐘快閃共編局",
    "type": "cooperate",
    "icon": "⚡",
    "starter": true,
    "desc": "揪大家開線上語音一起把最難的開頭衝過去。",
    "ref": "關聯：同事・共同承擔",
    "base": {
      "energy": -6,
      "trust": 7,
      "growth": 9,
      "boundary": 5
    },
    "ctxMod": {
      "club": {
        "energy": 1,
        "trust": 5,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 社團趕海報/企劃超嗨！"
      },
      "report": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 報告效率翻倍！"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": 4,
        "boundary": 1,
        "note": "陪練感十足"
      },
      "daily": {
        "energy": 0,
        "trust": 2,
        "growth": 2,
        "boundary": 1,
        "note": "一起收垃圾超快"
      },
      "emotion": {
        "energy": -3,
        "trust": -5,
        "growth": -3,
        "boundary": 0,
        "note": "⚠️ 情緒低落沒辦法開共編"
      }
    }
  },
  {
    "id": "dk_scope_cut",
    "validTags": [
      "team_work",
      "social_invite",
      "crisis"
    ],
    "name": "提案縮小規模減法術",
    "type": "cooperate",
    "icon": "✂️",
    "starter": false,
    "desc": "幫團隊砍掉不必要的高標準，大家一起輕鬆過關。",
    "ref": "關聯：中道・同事",
    "base": {
      "energy": 2,
      "trust": 5,
      "growth": 7,
      "boundary": 7
    },
    "ctxMod": {
      "club": {
        "energy": 4,
        "trust": 5,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 拯救過勞社團神卡！"
      },
      "report": {
        "energy": 3,
        "trust": 3,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 精簡報告超省力"
      },
      "daily": {
        "energy": 2,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "簡化流程大家都爽"
      },
      "teaching": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "先求有再求好"
      },
      "emotion": {
        "energy": 0,
        "trust": -4,
        "growth": -2,
        "boundary": 0,
        "note": "⚠️ 難過時叫人別想太多會踩雷"
      }
    }
  },
  {
    "id": "dk_peer_bridge",
    "validTags": [
      "skill_help",
      "team_work",
      "errand",
      "social_invite"
    ],
    "name": "媒合戰友／外部資源",
    "type": "cooperate",
    "icon": "🌐",
    "starter": false,
    "desc": "不親自跳坑，把對方介紹給更適合的資源或夥伴。",
    "ref": "關聯：智慧利行",
    "base": {
      "energy": 3,
      "trust": 4,
      "growth": 6,
      "boundary": 7
    },
    "ctxMod": {
      "teaching": {
        "energy": 2,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 轉介職涯中心/助教超強"
      },
      "club": {
        "energy": 2,
        "trust": 4,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 社團找替補超神"
      },
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "省力解決"
      },
      "report": {
        "energy": 0,
        "trust": -2,
        "growth": -1,
        "boundary": 1,
        "note": "⚠️ 分組作業不能外包給外人"
      },
      "emotion": {
        "energy": 0,
        "trust": -5,
        "growth": -2,
        "boundary": 0,
        "note": "⚠️ 朋友想找你聊卻被轉介"
      }
    }
  },
  {
    "id": "dk_timebox",
    "validTags": [
      "skill_help",
      "team_work",
      "emotion",
      "errand",
      "crisis"
    ],
    "name": "精準時間上限：只幫 30 分",
    "type": "boundary",
    "icon": "⏱️",
    "starter": true,
    "desc": "把鬧鐘先設好，時間一到準時打卡撤退。",
    "ref": "關聯：永續界線",
    "base": {
      "energy": -2,
      "trust": 3,
      "growth": 4,
      "boundary": 9
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 3,
        "growth": 2,
        "boundary": 3,
        "note": "✨ 跑腿與雜事完美限時！"
      },
      "emotion": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 3,
        "note": "✨ 深夜通話護肝必備！"
      },
      "club": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "機動救場不超時"
      },
      "teaching": {
        "energy": 0,
        "trust": 1,
        "growth": 2,
        "boundary": 2,
        "note": "有效防範無限問問題"
      },
      "report": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "中規中矩"
      }
    }
  },
  {
    "id": "dk_airplane",
    "validTags": [
      "errand",
      "emotion",
      "social_invite",
      "payoff_chat",
      "crisis"
    ],
    "name": "開啟飛航・先睡飽再說",
    "type": "boundary",
    "icon": "✈️",
    "starter": true,
    "desc": "徹底隔絕所有紅點通知，把電量先充回來。",
    "ref": "關聯：自我照顧",
    "base": {
      "energy": 12,
      "trust": -7,
      "growth": 0,
      "boundary": 9
    },
    "ctxMod": {
      "daily": {
        "energy": 3,
        "trust": 2,
        "growth": 1,
        "boundary": 2,
        "note": "✨ 小事裝忙傷害最小！"
      },
      "teaching": {
        "energy": 2,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "逼對方自己查資料"
      },
      "report": {
        "energy": 0,
        "trust": -4,
        "growth": -2,
        "boundary": 0,
        "note": "⚠️ 死線前失蹤容易被怨"
      },
      "club": {
        "energy": 0,
        "trust": -4,
        "growth": -1,
        "boundary": 0,
        "note": "⚠️ 活動急件消失傷信任"
      },
      "emotion": {
        "energy": 0,
        "trust": -6,
        "growth": -2,
        "boundary": 0,
        "note": "💀 好友哭時關機超傷感情！"
      }
    }
  },
  {
    "id": "dk_straight_no",
    "validTags": [
      "money",
      "errand",
      "skill_help",
      "team_work",
      "social_invite",
      "crisis"
    ],
    "name": "直球拒絕：這是你的事",
    "type": "boundary",
    "icon": "🛑",
    "starter": false,
    "desc": "不找藉口也不敷衍，直接把責任推回對方身上。",
    "ref": "關聯：課題分離",
    "base": {
      "energy": 7,
      "trust": -9,
      "growth": 4,
      "boundary": 12
    },
    "ctxMod": {
      "report": {
        "energy": 2,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 對付摸魚仔奇效！"
      },
      "daily": {
        "energy": 2,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 斬斷免費跑腿！"
      },
      "club": {
        "energy": 0,
        "trust": -2,
        "growth": 1,
        "boundary": 1,
        "note": "氣氛偏硬"
      },
      "teaching": {
        "energy": 0,
        "trust": -3,
        "growth": 0,
        "boundary": 1,
        "note": "⚠️ 新手容易嚇到"
      },
      "emotion": {
        "energy": 0,
        "trust": -7,
        "growth": -4,
        "boundary": 0,
        "note": "💀 低潮期直球開嗆直接翻臉！"
      }
    }
  },
  {
    "id": "dk_allnighter",
    "validTags": [
      "team_work",
      "skill_help",
      "crisis"
    ],
    "name": "灌冰美式・通宵全包",
    "type": "sacrifice",
    "icon": "🔥",
    "starter": true,
    "desc": "不管了全部給我！熬夜把整件事做到 100 分。",
    "ref": "關聯：過度布施警訊",
    "base": {
      "energy": -16,
      "trust": 11,
      "growth": -8,
      "boundary": -9
    },
    "ctxMod": {
      "club": {
        "energy": -2,
        "trust": 4,
        "growth": -3,
        "boundary": -2,
        "note": "🔥 瞬間封神但超傷肝"
      },
      "report": {
        "energy": -2,
        "trust": 3,
        "growth": -4,
        "boundary": -2,
        "note": "🔥 全組躺贏你爆肝"
      },
      "teaching": {
        "energy": -1,
        "trust": 3,
        "growth": -5,
        "boundary": -2,
        "note": "🔥 學弟超愛但完全沒學會"
      },
      "daily": {
        "energy": 2,
        "trust": 1,
        "growth": -2,
        "boundary": -1,
        "note": "跑腿全包很累"
      },
      "emotion": {
        "energy": -3,
        "trust": 4,
        "growth": -3,
        "boundary": -3,
        "note": "🔥 陪聊到天亮徹底掏空"
      }
    }
  },
  {
    "id": "dk_wallet_hero",
    "validTags": [
      "money",
      "errand",
      "social_invite"
    ],
    "name": "先墊錢再說・海派扛單",
    "type": "sacrifice",
    "icon": "💸",
    "starter": false,
    "desc": "不想讓場面尷尬，乾脆自己掏錢／出苦力擺平。",
    "ref": "關聯：討好型人情債",
    "base": {
      "energy": -12,
      "trust": 10,
      "growth": -6,
      "boundary": -8
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 4,
        "growth": -3,
        "boundary": -2,
        "note": "🔥 宿舍人氣暴漲但荷包哭"
      },
      "club": {
        "energy": 0,
        "trust": 4,
        "growth": -3,
        "boundary": -2,
        "note": "🔥 社團大金主"
      },
      "emotion": {
        "energy": 0,
        "trust": 2,
        "growth": -2,
        "boundary": -2,
        "note": "請客安慰有點治標"
      },
      "report": {
        "energy": -2,
        "trust": -2,
        "growth": -3,
        "boundary": -2,
        "note": "⚠️ 報告不能靠花錢解決"
      },
      "teaching": {
        "energy": -2,
        "trust": -2,
        "growth": -4,
        "boundary": -2,
        "note": "⚠️ 教學靠請客沒用"
      }
    }
  },
  {
    "id": "dk_yes_bot",
    "validTags": [
      "money",
      "errand",
      "skill_help",
      "team_work",
      "emotion",
      "social_invite",
      "payoff_chat",
      "crisis"
    ],
    "name": "秒回「沒問題交給我」",
    "type": "sacrifice",
    "icon": "🤖",
    "starter": false,
    "desc": "沒看行事曆就先答應，事後再慢慢煩惱怎麼塞時間。",
    "ref": "關聯：慣性討好",
    "base": {
      "energy": -13,
      "trust": 9,
      "growth": -7,
      "boundary": -9
    },
    "ctxMod": {
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": -3,
        "boundary": -2,
        "note": "🔥 學弟超依賴你"
      },
      "club": {
        "energy": -2,
        "trust": 3,
        "growth": -3,
        "boundary": -2,
        "note": "🔥 成為萬用救火隊"
      },
      "report": {
        "energy": -2,
        "trust": 2,
        "growth": -4,
        "boundary": -2,
        "note": "🔥 變成免費槍手"
      },
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": -2,
        "boundary": -1,
        "note": "免費外送員認證"
      },
      "emotion": {
        "energy": -2,
        "trust": 3,
        "growth": -2,
        "boundary": -2,
        "note": "24小時樹洞上線"
      }
    }
  }
];
