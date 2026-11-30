// Auto-generated v6.0 36-Card Deck (24 Base incl. 4 Filler + 12 Role Signature, 108 custom tier names)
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
  },
  "filler": {
    "label": "佛系水牌",
    "icon": "🫧",
    "color": "#7D7A72",
    "bg": "#EFECE6",
    "ref": "低效過渡牌"
  }
};

export const DLC_DECK_CARDS = [
  {
    "id": "dk_arch20",
    "name": "20 分鐘架構速成",
    "names": [
      "20 分鐘架構速成",
      "黃金架構工作坊",
      "宗師級鷹架引導術"
    ],
    "type": "empower",
    "icon": "📐",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "desc": "先花時間教對方拆解骨架再讓他動手。",
    "ref": "關聯：四攝法・利行",
    "base": {
      "energy": -7,
      "trust": 5,
      "growth": 10,
      "boundary": 5
    },
    "ctxMod": {
      "daily": {
        "energy": -2,
        "trust": -2,
        "growth": -2,
        "boundary": 0,
        "note": "生活雜事講架構偏囉嗦"
      },
      "teaching": {
        "energy": 2,
        "trust": 4,
        "growth": 6,
        "boundary": 2,
        "note": "✨ 教學大特攻！對方秒開竅"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 報告邏輯瞬間清晰"
      },
      "club": {
        "energy": 0,
        "trust": 1,
        "growth": 2,
        "boundary": 1,
        "note": "活動企劃有條理"
      },
      "emotion": {
        "energy": -3,
        "trust": -8,
        "growth": -6,
        "boundary": -2,
        "note": "情緒爆炸時講架構超解嗨"
      }
    }
  },
  {
    "id": "dk_demo_step",
    "name": "示範第一步換你做",
    "names": [
      "示範第一步換你做",
      "手把手陪跑帶練",
      "放手起飛導師心法"
    ],
    "type": "empower",
    "icon": "🪜",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "desc": "親自示範開頭，接著退一步看對方操作。",
    "ref": "關聯：鷹架引導・利行",
    "base": {
      "energy": -6,
      "trust": 6,
      "growth": 9,
      "boundary": 4
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "普通有效"
      },
      "teaching": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 帶新人最強神卡"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 3,
        "boundary": 1,
        "note": "✨ 成功拉組員動筆"
      },
      "club": {
        "energy": 0,
        "trust": 3,
        "growth": 4,
        "boundary": 1,
        "note": "✨ 幹部交接超順手"
      },
      "emotion": {
        "energy": -2,
        "trust": -6,
        "growth": -4,
        "boundary": 0,
        "note": "對方只想討拍不想上課"
      }
    }
  },
  {
    "id": "dk_tool_kit",
    "name": "神級模板＋教學連結",
    "names": [
      "神級模板＋教學連結",
      "精選自學懶人包",
      "全自動授人以漁寶典"
    ],
    "type": "empower",
    "icon": "🧰",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "team_work"
    ],
    "desc": "不直接代做，丟出精選工具包讓對方自學。",
    "ref": "關聯：授人以漁",
    "base": {
      "energy": -1,
      "trust": 2,
      "growth": 7,
      "boundary": 6
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": -2,
        "growth": -2,
        "boundary": 1,
        "note": "生活瑣事沒模板可套"
      },
      "teaching": {
        "energy": 1,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 省電又高成長"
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
      "emotion": {
        "energy": 0,
        "trust": -7,
        "growth": -5,
        "boundary": 0,
        "note": "哭的時候丟連結超冷血"
      }
    }
  },
  {
    "id": "dk_voice_2x",
    "name": "2 倍速快轉抓重點",
    "names": [
      "2 倍速快轉抓重點",
      "關鍵字精準過濾",
      "高效率提問反推術"
    ],
    "type": "empower",
    "icon": "⏩",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "emotion",
      "team_work"
    ],
    "desc": "不陷入冗長抱怨，快速抓出三個待解問題。",
    "ref": "關聯：利行第一問",
    "base": {
      "energy": -2,
      "trust": 1,
      "growth": 6,
      "boundary": 6
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "省時有效"
      },
      "teaching": {
        "energy": 1,
        "trust": 2,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 秒切問題核心"
      },
      "report": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 快速對焦報告缺口"
      },
      "club": {
        "energy": 1,
        "trust": 1,
        "growth": 3,
        "boundary": 2,
        "note": "快速收斂會議"
      },
      "emotion": {
        "energy": 1,
        "trust": -2,
        "growth": 4,
        "boundary": 3,
        "note": "把抱怨轉成具體行動"
      }
    }
  },
  {
    "id": "dk_warm_listen",
    "name": "熱飲＋限時 20 分傾聽",
    "names": [
      "熱飲＋限時 20 分傾聽",
      "暖心定時樹洞局",
      "有界線的深度共感"
    ],
    "type": "aigo",
    "icon": "☕",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "emotion",
      "payoff_chat",
      "crisis"
    ],
    "desc": "先接住對方情緒，同時溫柔約好結束時間。",
    "ref": "關聯：四攝法・愛語",
    "base": {
      "energy": -5,
      "trust": 8,
      "growth": 5,
      "boundary": 5
    },
    "ctxMod": {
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
      "report": {
        "energy": -2,
        "trust": 0,
        "growth": -2,
        "boundary": -1,
        "note": "急件光聊天做不完"
      },
      "club": {
        "energy": -2,
        "trust": 0,
        "growth": -2,
        "boundary": -1,
        "note": "活動快開天窗了"
      },
      "emotion": {
        "energy": 2,
        "trust": 6,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 深夜情緒大特攻！雙贏"
      }
    }
  },
  {
    "id": "dk_soft_no",
    "name": "先誇再拒・三明治話術",
    "names": [
      "先誇再拒・三明治話術",
      "絲滑軟釘子藝術",
      "不傷感情的界線宣言"
    ],
    "type": "aigo",
    "icon": "🥪",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "money",
      "errand",
      "skill_help",
      "team_work",
      "emotion",
      "social_invite",
      "crisis"
    ],
    "desc": "先肯定對方努力，再溫柔說明自己真的滿檔。",
    "ref": "關聯：柔和愛語",
    "base": {
      "energy": 3,
      "trust": 2,
      "growth": 3,
      "boundary": 8
    },
    "ctxMod": {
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
        "note": "穩健婉拒"
      },
      "report": {
        "energy": 0,
        "trust": -3,
        "growth": -2,
        "boundary": 0,
        "note": "對摸魚仔太客氣可能被無視"
      },
      "club": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 社團婉拒超優雅"
      },
      "emotion": {
        "energy": 0,
        "trust": 4,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 拒絕也不傷玻璃心"
      }
    }
  },
  {
    "id": "dk_humor_swap",
    "name": "幽默開玩笑談互惠",
    "names": [
      "幽默開玩笑談互惠",
      "笑著談妥等價交換",
      "高段雙贏人情外交"
    ],
    "type": "aigo",
    "icon": "😄",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "errand",
      "money",
      "social_invite",
      "payoff_chat"
    ],
    "desc": "用輕鬆嘴砲化解尷尬，順勢談成對等交換。",
    "ref": "關聯：愛語・互惠",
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
        "note": "✨ 室友與生活局大特攻"
      },
      "teaching": {
        "energy": 0,
        "trust": 1,
        "growth": 1,
        "boundary": 0,
        "note": "氣氛輕鬆"
      },
      "report": {
        "energy": 0,
        "trust": 2,
        "growth": 2,
        "boundary": 1,
        "note": "輕鬆推回責任"
      },
      "club": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 社團揪人超順手"
      },
      "emotion": {
        "energy": -2,
        "trust": -8,
        "growth": -4,
        "boundary": -2,
        "note": "難過時開玩笑踩大雷"
      }
    }
  },
  {
    "id": "dk_coffee_bribe",
    "name": "請杯飲料打圓場",
    "names": [
      "請杯飲料打圓場",
      "手搖杯人情潤滑劑",
      "全場暖心下午茶外交"
    ],
    "type": "aigo",
    "icon": "🧋",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "money",
      "errand",
      "social_invite",
      "payoff_chat"
    ],
    "desc": "花點小錢請喝飲料緩和氣氛，但不太解決根本問題。",
    "ref": "關聯：財施微運用",
    "base": {
      "energy": -3,
      "trust": 6,
      "growth": 0,
      "boundary": 1
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 4,
        "growth": 0,
        "boundary": 1,
        "note": "✨ 宿舍氣氛瞬間變好"
      },
      "teaching": {
        "energy": -1,
        "trust": 1,
        "growth": -1,
        "boundary": 0,
        "note": "飲料不能代替教學"
      },
      "report": {
        "energy": -1,
        "trust": 1,
        "growth": -2,
        "boundary": 0,
        "note": "報告還是沒人寫"
      },
      "club": {
        "energy": 0,
        "trust": 3,
        "growth": 0,
        "boundary": 1,
        "note": "幹部群小開心"
      },
      "emotion": {
        "energy": 0,
        "trust": 3,
        "growth": 1,
        "boundary": 1,
        "note": "暖心小貼心"
      }
    }
  },
  {
    "id": "dk_split_sheet",
    "name": "白紙黑字分工貢獻表",
    "names": [
      "白紙黑字分工貢獻表",
      "透明權責協作藍圖",
      "全員上車的共創契約"
    ],
    "type": "cooperate",
    "icon": "📋",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "team_work",
      "money",
      "errand",
      "crisis"
    ],
    "desc": "現場把任務切塊並註明各自負責人與死線。",
    "ref": "關聯：四攝法・同事",
    "base": {
      "energy": -5,
      "trust": 4,
      "growth": 10,
      "boundary": 7
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 1,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 宿舍輪值／分帳超有效"
      },
      "teaching": {
        "energy": -1,
        "trust": 0,
        "growth": 1,
        "boundary": 0,
        "note": "對新手略生硬"
      },
      "report": {
        "energy": 1,
        "trust": 4,
        "growth": 6,
        "boundary": 3,
        "note": "✨ 分組報告最強神卡"
      },
      "club": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 社團辦活動超穩"
      },
      "emotion": {
        "energy": -2,
        "trust": -10,
        "growth": -6,
        "boundary": -1,
        "note": "談心拿表格超冷血"
      }
    }
  },
  {
    "id": "dk_flash_coop",
    "name": "15 分鐘快閃共編局",
    "names": [
      "15 分鐘快閃共編局",
      "高能同步開麥衝刺",
      "熱血並肩神隊友時刻"
    ],
    "type": "cooperate",
    "icon": "⚡",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "team_work",
      "skill_help",
      "crisis"
    ],
    "desc": "揪大家開線上語音一起把最難的開頭衝過去。",
    "ref": "關聯：同事・共同承擔",
    "base": {
      "energy": -6,
      "trust": 7,
      "growth": 9,
      "boundary": 5
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 2,
        "growth": 2,
        "boundary": 1,
        "note": "一起收尾超快"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": 4,
        "boundary": 1,
        "note": "陪練感十足"
      },
      "report": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 報告效率翻倍"
      },
      "club": {
        "energy": 1,
        "trust": 5,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 社團趕件超嗨"
      },
      "emotion": {
        "energy": -3,
        "trust": -5,
        "growth": -3,
        "boundary": 0,
        "note": "情緒低落沒辦法共編"
      }
    }
  },
  {
    "id": "dk_scope_cut",
    "name": "提案縮小規模減法術",
    "names": [
      "提案縮小規模減法術",
      "精準砍需求止血法",
      "極簡高效中道提案"
    ],
    "type": "cooperate",
    "icon": "✂️",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "team_work",
      "social_invite",
      "crisis"
    ],
    "desc": "幫團隊砍掉不必要的高標準，大家一起輕鬆過關。",
    "ref": "關聯：中道・同事",
    "base": {
      "energy": 2,
      "trust": 5,
      "growth": 7,
      "boundary": 7
    },
    "ctxMod": {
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
      "report": {
        "energy": 3,
        "trust": 3,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 精簡報告超省力"
      },
      "club": {
        "energy": 4,
        "trust": 5,
        "growth": 5,
        "boundary": 3,
        "note": "✨ 拯救過勞社團神卡"
      },
      "emotion": {
        "energy": 0,
        "trust": -4,
        "growth": -2,
        "boundary": 0,
        "note": "難過時叫人別想太多踩雷"
      }
    }
  },
  {
    "id": "dk_peer_bridge",
    "name": "媒合戰友／外部資源",
    "names": [
      "媒合戰友／外部資源",
      "校園人脈精準轉介",
      "串聯全場的資源樞紐"
    ],
    "type": "cooperate",
    "icon": "🌐",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "team_work",
      "errand",
      "social_invite"
    ],
    "desc": "不親自跳坑，把對方介紹給更適合的資源或夥伴。",
    "ref": "關聯：智慧利行",
    "base": {
      "energy": 3,
      "trust": 4,
      "growth": 6,
      "boundary": 7
    },
    "ctxMod": {
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "省力解決"
      },
      "teaching": {
        "energy": 2,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 轉介職涯中心／助教超強"
      },
      "report": {
        "energy": 0,
        "trust": -2,
        "growth": -1,
        "boundary": 1,
        "note": "分組作業不能外包給外人"
      },
      "club": {
        "energy": 2,
        "trust": 4,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 社團找替補超神"
      },
      "emotion": {
        "energy": 0,
        "trust": -5,
        "growth": -2,
        "boundary": 0,
        "note": "朋友想找你聊卻被轉介"
      }
    }
  },
  {
    "id": "dk_timebox",
    "name": "精準時間上限：只幫 30 分",
    "names": [
      "精準時間上限：只幫 30 分",
      "鬧鐘一響準時抽身",
      "滴水不漏的時間結界"
    ],
    "type": "boundary",
    "icon": "⏱️",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "skill_help",
      "team_work",
      "emotion",
      "errand",
      "crisis"
    ],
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
        "note": "✨ 跑腿雜事完美限時"
      },
      "teaching": {
        "energy": 0,
        "trust": 1,
        "growth": 2,
        "boundary": 2,
        "note": "防範無限問問題"
      },
      "report": {
        "energy": 0,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "中規中矩"
      },
      "club": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "機動救場不超時"
      },
      "emotion": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 3,
        "note": "✨ 深夜通話護肝必備"
      }
    }
  },
  {
    "id": "dk_airplane",
    "name": "開啟飛航・先睡飽再說",
    "names": [
      "開啟飛航・先睡飽再說",
      "深度勿擾護肝結界",
      "徹底斷聯的滿血充電術"
    ],
    "type": "boundary",
    "icon": "✈️",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "errand",
      "emotion",
      "social_invite",
      "payoff_chat",
      "crisis"
    ],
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
        "note": "✨ 小事裝忙傷害最小"
      },
      "teaching": {
        "energy": 2,
        "trust": 0,
        "growth": 1,
        "boundary": 1,
        "note": "逼對方自己查"
      },
      "report": {
        "energy": 0,
        "trust": -4,
        "growth": -2,
        "boundary": 0,
        "note": "死線前失蹤容易被怨"
      },
      "club": {
        "energy": 0,
        "trust": -4,
        "growth": -1,
        "boundary": 0,
        "note": "急件消失傷信任"
      },
      "emotion": {
        "energy": 0,
        "trust": -6,
        "growth": -2,
        "boundary": 0,
        "note": "好友哭時關機超傷感情"
      }
    }
  },
  {
    "id": "dk_straight_no",
    "name": "直球拒絕：這是你的事",
    "names": [
      "直球拒絕：這是你的事",
      "課題分離鐵腕宣言",
      "毫不動搖的鋼鐵底線"
    ],
    "type": "boundary",
    "icon": "🛑",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "money",
      "errand",
      "skill_help",
      "team_work",
      "social_invite",
      "crisis"
    ],
    "desc": "不找藉口也不敷衍，直接把責任推回對方身上。",
    "ref": "關聯：課題分離",
    "base": {
      "energy": 7,
      "trust": -9,
      "growth": 4,
      "boundary": 12
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 斬斷免費跑腿"
      },
      "teaching": {
        "energy": 0,
        "trust": -3,
        "growth": 0,
        "boundary": 1,
        "note": "新手容易嚇到"
      },
      "report": {
        "energy": 2,
        "trust": 3,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 對付摸魚仔奇效"
      },
      "club": {
        "energy": 0,
        "trust": -2,
        "growth": 1,
        "boundary": 1,
        "note": "氣氛偏硬"
      },
      "emotion": {
        "energy": 0,
        "trust": -7,
        "growth": -4,
        "boundary": 0,
        "note": "低潮期直球直接翻臉"
      }
    }
  },
  {
    "id": "dk_check_cal",
    "name": "先翻行事曆再決定",
    "names": [
      "先翻行事曆再決定",
      "三秒評估自身電量",
      "清醒無壓的行程防護罩"
    ],
    "type": "boundary",
    "icon": "📅",
    "starter": false,
    "roleOnly": null,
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
    "desc": "不衝動秒答應，先確認自己這週到底還有多少空檔。",
    "ref": "關聯：正念覺察",
    "base": {
      "energy": 4,
      "trust": 1,
      "growth": 2,
      "boundary": 7
    },
    "ctxMod": {
      "daily": {
        "energy": 1,
        "trust": 1,
        "growth": 1,
        "boundary": 2,
        "note": "穩健防呆"
      },
      "teaching": {
        "energy": 1,
        "trust": 1,
        "growth": 2,
        "boundary": 2,
        "note": "量力而為"
      },
      "report": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "專業確認排程"
      },
      "club": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "避免行程撞車"
      },
      "emotion": {
        "energy": 1,
        "trust": 0,
        "growth": 1,
        "boundary": 2,
        "note": "冷靜評估陪伴餘力"
      }
    }
  },
  {
    "id": "dk_allnighter",
    "name": "灌冰美式・通宵全包",
    "names": [
      "灌冰美式・通宵全包",
      "雙倍濃縮・硬扛全場",
      "燃燒肝臟的終極救世主"
    ],
    "type": "sacrifice",
    "icon": "🔥",
    "starter": true,
    "roleOnly": null,
    "validTags": [
      "team_work",
      "skill_help",
      "crisis"
    ],
    "desc": "不管了全部給我！熬夜把整件事做到 100 分。",
    "ref": "關聯：過度承擔警訊",
    "base": {
      "energy": -16,
      "trust": 11,
      "growth": -8,
      "boundary": -9
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 1,
        "growth": -2,
        "boundary": -1,
        "note": "跑腿全包很累"
      },
      "teaching": {
        "energy": -1,
        "trust": 3,
        "growth": -5,
        "boundary": -2,
        "note": "對方超愛但完全沒學會"
      },
      "report": {
        "energy": -2,
        "trust": 3,
        "growth": -4,
        "boundary": -2,
        "note": "全組躺贏你爆肝"
      },
      "club": {
        "energy": -2,
        "trust": 4,
        "growth": -3,
        "boundary": -2,
        "note": "瞬間封神但超傷肝"
      },
      "emotion": {
        "energy": -3,
        "trust": 4,
        "growth": -3,
        "boundary": -3,
        "note": "陪聊到天亮徹底掏空"
      }
    }
  },
  {
    "id": "dk_wallet_hero",
    "name": "先墊錢再說・海派扛單",
    "names": [
      "先墊錢再說・海派扛單",
      "刷卡不手軟大金主",
      "月底吃土的義氣傳說"
    ],
    "type": "sacrifice",
    "icon": "💸",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "money",
      "errand",
      "social_invite"
    ],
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
        "note": "宿舍人氣暴漲荷包哭"
      },
      "teaching": {
        "energy": -2,
        "trust": -2,
        "growth": -4,
        "boundary": -2,
        "note": "教學靠花錢沒用"
      },
      "report": {
        "energy": -2,
        "trust": -2,
        "growth": -3,
        "boundary": -2,
        "note": "報告不能靠花錢"
      },
      "club": {
        "energy": 0,
        "trust": 4,
        "growth": -3,
        "boundary": -2,
        "note": "社團大金主"
      },
      "emotion": {
        "energy": 0,
        "trust": 2,
        "growth": -2,
        "boundary": -2,
        "note": "請客安慰治標不治本"
      }
    }
  },
  {
    "id": "dk_yes_bot",
    "name": "秒回「沒問題交給我」",
    "names": [
      "秒回「沒問題交給我」",
      "肌肉記憶自動答應機",
      "零猶豫的萬用工具人"
    ],
    "type": "sacrifice",
    "icon": "🤖",
    "starter": true,
    "roleOnly": null,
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
    "desc": "沒看行事曆就先答應，事後再慢慢煩惱怎麼塞時間。",
    "ref": "關聯：慣性討好",
    "base": {
      "energy": -13,
      "trust": 9,
      "growth": -7,
      "boundary": -9
    },
    "ctxMod": {
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": -2,
        "boundary": -1,
        "note": "免費外送員認證"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": -3,
        "boundary": -2,
        "note": "對方更依賴你"
      },
      "report": {
        "energy": -2,
        "trust": 2,
        "growth": -4,
        "boundary": -2,
        "note": "變成免費槍手"
      },
      "club": {
        "energy": -2,
        "trust": 3,
        "growth": -3,
        "boundary": -2,
        "note": "成為萬用救火隊"
      },
      "emotion": {
        "energy": -2,
        "trust": 3,
        "growth": -2,
        "boundary": -2,
        "note": "24小時樹洞上線"
      }
    }
  },
  {
    "id": "dk_deadline_push",
    "name": "自己順手幫大家潤稿",
    "names": [
      "自己順手幫大家潤稿",
      "熬夜精修全組細節",
      "一肩扛起完美收尾"
    ],
    "type": "sacrifice",
    "icon": "✍️",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "team_work",
      "skill_help"
    ],
    "desc": "看不下去隊友交出來的品質，默默自己全部修到好。",
    "ref": "關聯：控制欲過勞",
    "base": {
      "energy": -11,
      "trust": 7,
      "growth": -5,
      "boundary": -6
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 1,
        "growth": -1,
        "boundary": -1,
        "note": "過度操心"
      },
      "teaching": {
        "energy": 0,
        "trust": 2,
        "growth": -4,
        "boundary": -2,
        "note": "剝奪對方修改練習"
      },
      "report": {
        "energy": -1,
        "trust": 3,
        "growth": -4,
        "boundary": -2,
        "note": "成果超美但大家更懶"
      },
      "club": {
        "energy": -1,
        "trust": 3,
        "growth": -3,
        "boundary": -2,
        "note": "完美主義發作"
      },
      "emotion": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 0,
        "note": "普通"
      }
    }
  },
  {
    "id": "dk_sticker_ok",
    "name": "回一個「好喔」貼圖",
    "names": [
      "回一個「好喔」貼圖",
      "連發三個禮貌微笑貼圖",
      "萬用高情商貼圖大師"
    ],
    "type": "filler",
    "icon": "🙂",
    "starter": true,
    "roleOnly": null,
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
    "desc": "幾乎沒什麼實質效果，但禮貌又不耗電，堪稱大學生萬用起手式。",
    "ref": "低效安全過渡牌",
    "base": {
      "energy": 1,
      "trust": 0,
      "growth": 0,
      "boundary": 1
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 1,
        "growth": 0,
        "boundary": 0,
        "note": "安全下莊，什麼事都沒解決"
      },
      "teaching": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 0,
        "note": "對方還在等你下一句"
      },
      "report": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "群組繼續裝死"
      },
      "club": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 0,
        "note": "不痛不癢的回應"
      },
      "emotion": {
        "energy": 0,
        "trust": -2,
        "growth": 0,
        "boundary": 0,
        "note": "好像有點太敷衍了"
      }
    }
  },
  {
    "id": "dk_blank_stare",
    "name": "盯著螢幕發呆放空",
    "names": [
      "盯著螢幕發呆放空",
      "假裝沉思點點頭",
      "放空三秒冷靜重開機"
    ],
    "type": "filler",
    "icon": "🫠",
    "starter": true,
    "roleOnly": null,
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
    "desc": "真的幾乎沒什麼效果的純水牌——大腦暫時離線，順便省一點點電。",
    "ref": "純水牌・建議升級或抽新牌替換",
    "base": {
      "energy": 2,
      "trust": -1,
      "growth": 0,
      "boundary": 0
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 0,
        "note": "空氣安靜了三秒"
      },
      "teaching": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "對方一臉疑惑看著你"
      },
      "report": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "進度原地踏步"
      },
      "club": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "會議短暫冷場"
      },
      "emotion": {
        "energy": 0,
        "trust": -2,
        "growth": 0,
        "boundary": 0,
        "note": "氣氛略微尷尬"
      }
    }
  },
  {
    "id": "dk_hmm_nod",
    "name": "嗯嗯喔喔・自動點頭機",
    "names": [
      "嗯嗯喔喔・自動點頭機",
      "適時附和「真的假的」",
      "佛系陪襯聊天術"
    ],
    "type": "filler",
    "icon": "🫧",
    "starter": false,
    "roleOnly": null,
    "validTags": [
      "emotion",
      "errand",
      "social_invite",
      "payoff_chat"
    ],
    "desc": "沒給建議也沒答應，純粹用語氣詞把這回合水過去。",
    "ref": "低效陪襯水牌",
    "base": {
      "energy": 0,
      "trust": 1,
      "growth": -1,
      "boundary": 1
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 0,
        "note": "沒幫也沒拒，和平度過"
      },
      "teaching": {
        "energy": 0,
        "trust": 0,
        "growth": -1,
        "boundary": 0,
        "note": "沒什麼幫助"
      },
      "report": {
        "energy": 0,
        "trust": -1,
        "growth": -1,
        "boundary": 0,
        "note": "完全沒推進"
      },
      "club": {
        "energy": 0,
        "trust": 0,
        "growth": -1,
        "boundary": 0,
        "note": "純當背景板"
      },
      "emotion": {
        "energy": 0,
        "trust": 2,
        "growth": 0,
        "boundary": 0,
        "note": "至少有在聽啦"
      }
    }
  },
  {
    "id": "dk_read_later",
    "name": "假裝在忙・兩小時後再讀",
    "names": [
      "假裝在忙・兩小時後再讀",
      "挑空檔佛系慢回",
      "不急不躁的訊息節奏"
    ],
    "type": "filler",
    "icon": "⏳",
    "starter": false,
    "roleOnly": null,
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
    "desc": "先不點開藍勾勾，拖過最急的兩小時再說，效果微弱但護肝。",
    "ref": "拖延緩衝水牌",
    "base": {
      "energy": 3,
      "trust": -2,
      "growth": 0,
      "boundary": 2
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 0,
        "growth": 0,
        "boundary": 1,
        "note": "拖一拖對方自己解決了"
      },
      "teaching": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "微幅降溫"
      },
      "report": {
        "energy": 0,
        "trust": -2,
        "growth": 0,
        "boundary": 0,
        "note": "組員有點急"
      },
      "club": {
        "energy": 0,
        "trust": -1,
        "growth": 0,
        "boundary": 0,
        "note": "略顯佛系"
      },
      "emotion": {
        "energy": 0,
        "trust": -3,
        "growth": 0,
        "boundary": 0,
        "note": "對方覺得你不想理他"
      }
    }
  },
  {
    "id": "sig_burnout",
    "name": "雲梯衝鋒・現場滅火",
    "names": [
      "雲梯衝鋒・現場滅火",
      "高壓水柱・連救三場",
      "燃燒殆盡的傳奇消防員"
    ],
    "type": "sacrifice",
    "icon": "🚒",
    "starter": false,
    "roleOnly": "burnout_firefighter",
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
    "desc": "【救火隊專屬】不管多炸裂都直接衝進火場，信任暴衝但超燒肝。",
    "ref": "專屬招牌・利行第二問反面鏡",
    "base": {
      "energy": -14,
      "trust": 13,
      "growth": -5,
      "boundary": -6
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 3,
        "growth": 0,
        "boundary": 0,
        "note": "全宿舍歡呼"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": -2,
        "boundary": 0,
        "note": "秒幫救火"
      },
      "report": {
        "energy": -2,
        "trust": 4,
        "growth": -2,
        "boundary": 0,
        "note": "壓線救回全組"
      },
      "club": {
        "energy": -2,
        "trust": 5,
        "growth": -2,
        "boundary": 0,
        "note": "社團封神"
      },
      "emotion": {
        "energy": -2,
        "trust": 4,
        "growth": -1,
        "boundary": 0,
        "note": "深夜秒救場"
      }
    }
  },
  {
    "id": "sig_saint",
    "name": "微笑點頭・聖光普照",
    "names": [
      "微笑點頭・聖光普照",
      "全場無條件包容",
      "失去自我的校園活菩薩"
    ],
    "type": "aigo",
    "icon": "😇",
    "starter": false,
    "roleOnly": "saint_mode",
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
    "desc": "【聖人專屬】用滿滿溫柔安撫所有人，信任大爆發但會悄悄耗損自己。",
    "ref": "專屬招牌・無底線愛語",
    "base": {
      "energy": -8,
      "trust": 12,
      "growth": 1,
      "boundary": -5
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 3,
        "growth": 0,
        "boundary": 0,
        "note": "人人誇大天使"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": 1,
        "boundary": 0,
        "note": "超有耐心"
      },
      "report": {
        "energy": -1,
        "trust": 3,
        "growth": 0,
        "boundary": 0,
        "note": "和平化解衝突"
      },
      "club": {
        "energy": -1,
        "trust": 4,
        "growth": 0,
        "boundary": 0,
        "note": "團隊超愛你"
      },
      "emotion": {
        "energy": 0,
        "trust": 5,
        "growth": 1,
        "boundary": 0,
        "note": "溫暖接住一切"
      }
    }
  },
  {
    "id": "sig_tool",
    "name": "萬用瑞士刀・三分鐘搞定",
    "names": [
      "萬用瑞士刀・三分鐘搞定",
      "全能免費外包工作室",
      "離不開你的終極工具箱"
    ],
    "type": "sacrifice",
    "icon": "🧰",
    "starter": false,
    "roleOnly": "omnipotent_tool",
    "validTags": [
      "skill_help",
      "team_work",
      "errand",
      "money",
      "crisis"
    ],
    "desc": "【工具人專屬】憑超強個人能力光速收尾，別人爽翻卻完全沒學到。",
    "ref": "專屬招牌・過度代勞",
    "base": {
      "energy": -10,
      "trust": 11,
      "growth": -7,
      "boundary": -5
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 3,
        "growth": -2,
        "boundary": 0,
        "note": "效率驚人"
      },
      "teaching": {
        "energy": 1,
        "trust": 4,
        "growth": -4,
        "boundary": 0,
        "note": "簡報一秒變神作"
      },
      "report": {
        "energy": 0,
        "trust": 4,
        "growth": -4,
        "boundary": 0,
        "note": "一人扛全組"
      },
      "club": {
        "energy": 0,
        "trust": 4,
        "growth": -3,
        "boundary": 0,
        "note": "萬用救火王"
      },
      "emotion": {
        "energy": 0,
        "trust": 1,
        "growth": -1,
        "boundary": 0,
        "note": "硬用理性解決"
      }
    }
  },
  {
    "id": "sig_sponge",
    "name": "凌晨三點・無限暢聊",
    "names": [
      "凌晨三點・無限暢聊",
      "全天候情緒急診室",
      "吸收全宇宙委屈的海綿王"
    ],
    "type": "aigo",
    "icon": "🧽",
    "starter": false,
    "roleOnly": "emotional_sponge",
    "validTags": [
      "emotion",
      "payoff_chat",
      "social_invite",
      "crisis"
    ],
    "desc": "【情緒海綿專屬】超強共感力瞬間療癒對方，但容易不小心吸走過多負面情緒。",
    "ref": "專屬招牌・愛見大悲警示",
    "base": {
      "energy": -9,
      "trust": 12,
      "growth": 3,
      "boundary": -4
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 3,
        "growth": 1,
        "boundary": 0,
        "note": "超懂人心"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": 1,
        "boundary": 0,
        "note": "安撫焦慮"
      },
      "report": {
        "energy": -1,
        "trust": 2,
        "growth": 0,
        "boundary": 0,
        "note": "陪組員吐苦水"
      },
      "club": {
        "energy": -1,
        "trust": 3,
        "growth": 0,
        "boundary": 0,
        "note": "同理幹部辛勞"
      },
      "emotion": {
        "energy": 1,
        "trust": 6,
        "growth": 3,
        "boundary": 0,
        "note": "✨ 情緒現場滿分療癒！"
      }
    }
  },
  {
    "id": "sig_babysitter",
    "name": "不放心・順手重檢查",
    "names": [
      "不放心・順手重檢查",
      "逐字精修的細節控管",
      "萬無一失的操心大總管"
    ],
    "type": "sacrifice",
    "icon": "🍼",
    "starter": false,
    "roleOnly": "anxious_babysitter",
    "validTags": [
      "skill_help",
      "team_work",
      "errand",
      "money",
      "crisis"
    ],
    "desc": "【保姆專屬】嘴上唸著大家，手還是忍不住幫忙收尾到 100 分。",
    "ref": "專屬招牌・控制感焦慮",
    "base": {
      "energy": -8,
      "trust": 8,
      "growth": -2,
      "boundary": 2
    },
    "ctxMod": {
      "daily": {
        "energy": 0,
        "trust": 2,
        "growth": 0,
        "boundary": 1,
        "note": "宿舍整整齊齊"
      },
      "teaching": {
        "energy": 0,
        "trust": 3,
        "growth": -2,
        "boundary": 1,
        "note": "幫改到零錯字"
      },
      "report": {
        "energy": -1,
        "trust": 4,
        "growth": -2,
        "boundary": 1,
        "note": "報告質感滿分"
      },
      "club": {
        "energy": -1,
        "trust": 4,
        "growth": -1,
        "boundary": 1,
        "note": "活動零失誤"
      },
      "emotion": {
        "energy": 0,
        "trust": 1,
        "growth": 0,
        "boundary": 0,
        "note": "碎念式關心"
      }
    }
  },
  {
    "id": "sig_boss",
    "name": "已讀不回・準時下班",
    "names": [
      "已讀不回・準時下班",
      "鐵面無私的邊界宣言",
      "零人情債的絕對自由"
    ],
    "type": "boundary",
    "icon": "🕶️",
    "starter": false,
    "roleOnly": "hands_off_boss",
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
    "desc": "【甩手掌櫃專屬】極致保護自身時間與電量，完全不在乎別人怎麼看。",
    "ref": "專屬招牌・極致自保",
    "base": {
      "energy": 11,
      "trust": -7,
      "growth": 2,
      "boundary": 12
    },
    "ctxMod": {
      "daily": {
        "energy": 3,
        "trust": 1,
        "growth": 1,
        "boundary": 2,
        "note": "✨ 跑腿直接免疫"
      },
      "teaching": {
        "energy": 1,
        "trust": -1,
        "growth": 1,
        "boundary": 2,
        "note": "逼對方獨立"
      },
      "report": {
        "energy": 2,
        "trust": 0,
        "growth": 2,
        "boundary": 2,
        "note": "明確切割責任"
      },
      "club": {
        "energy": 2,
        "trust": -2,
        "growth": 1,
        "boundary": 2,
        "note": "準時打卡下班"
      },
      "emotion": {
        "energy": 1,
        "trust": -4,
        "growth": 0,
        "boundary": 2,
        "note": "絕不被情緒勒索"
      }
    }
  },
  {
    "id": "sig_drifter",
    "name": "低調潛水・完美隱身",
    "names": [
      "低調潛水・完美隱身",
      "邊緣安全區閃避術",
      "存在感歸零的透明結界"
    ],
    "type": "boundary",
    "icon": "🌫️",
    "starter": false,
    "roleOnly": "invisible_drifter",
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
    "desc": "【隱形人專屬】不吵架也不接球，悄悄滑出戰場保持滿血。",
    "ref": "專屬招牌・低調閃避",
    "base": {
      "energy": 9,
      "trust": -2,
      "growth": 0,
      "boundary": 8
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 0,
        "growth": 0,
        "boundary": 2,
        "note": "神不知鬼不覺閃過"
      },
      "teaching": {
        "energy": 1,
        "trust": 0,
        "growth": 0,
        "boundary": 1,
        "note": "沒被點名"
      },
      "report": {
        "energy": 1,
        "trust": -2,
        "growth": 0,
        "boundary": 1,
        "note": "低調交差"
      },
      "club": {
        "energy": 1,
        "trust": -1,
        "growth": 0,
        "boundary": 1,
        "note": "悄悄淡出"
      },
      "emotion": {
        "energy": 1,
        "trust": -2,
        "growth": 0,
        "boundary": 1,
        "note": "靜靜路過"
      }
    }
  },
  {
    "id": "sig_mature",
    "name": "利行三問・精準協作",
    "names": [
      "利行三問・精準協作",
      "雙向共好的節奏大師",
      "你在團隊強・你休團隊穩"
    ],
    "type": "cooperate",
    "icon": "🌿",
    "starter": false,
    "roleOnly": "mature_collaborator",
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
    "desc": "【成熟協作者專屬】完美結合需求判斷、界線與共創，全場最穩神卡！",
    "ref": "專屬招牌・四攝法圓滿",
    "base": {
      "energy": -2,
      "trust": 8,
      "growth": 10,
      "boundary": 8
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 3,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 雙向互助超順"
      },
      "teaching": {
        "energy": 1,
        "trust": 3,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 教學相長滿分"
      },
      "report": {
        "energy": 1,
        "trust": 3,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 報告分工超神"
      },
      "club": {
        "energy": 1,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 社團全員發光"
      },
      "emotion": {
        "energy": 1,
        "trust": 4,
        "growth": 4,
        "boundary": 2,
        "note": "✨ 溫暖有界線"
      }
    }
  },
  {
    "id": "sig_architect",
    "name": "微笑劃線・溫暖而清晰",
    "names": [
      "微笑劃線・溫暖而清晰",
      "高情商協商藍圖",
      "令人敬重的溫柔堡壘"
    ],
    "type": "aigo",
    "icon": "🏛️",
    "starter": false,
    "roleOnly": "gentle_architect",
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
    "desc": "【界線建築師專屬】說不的同時讓人如沐春風，界線與信任同步大漲！",
    "ref": "專屬招牌・愛語與界線",
    "base": {
      "energy": 4,
      "trust": 7,
      "growth": 5,
      "boundary": 11
    },
    "ctxMod": {
      "daily": {
        "energy": 2,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 講規則超舒服"
      },
      "teaching": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "溫柔引導自學"
      },
      "report": {
        "energy": 1,
        "trust": 3,
        "growth": 3,
        "boundary": 2,
        "note": "專業談妥分工"
      },
      "club": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "優雅婉拒超載"
      },
      "emotion": {
        "energy": 1,
        "trust": 4,
        "growth": 3,
        "boundary": 2,
        "note": "✨ 溫暖設限神卡"
      }
    }
  },
  {
    "id": "sig_catalyst",
    "name": "點亮潛力・放手讓你飛",
    "names": [
      "點亮潛力・放手讓你飛",
      "豬隊友特訓營",
      "全員進化的神隊友製造機"
    ],
    "type": "empower",
    "icon": "🌱",
    "starter": false,
    "roleOnly": "growth_catalyst",
    "validTags": [
      "skill_help",
      "team_work",
      "errand",
      "payoff_chat",
      "crisis"
    ],
    "desc": "【升級推手專屬】激發夥伴最大潛力，讓他人成長值直接爆表！",
    "ref": "專屬招牌・鷹架賦能",
    "base": {
      "energy": -4,
      "trust": 7,
      "growth": 13,
      "boundary": 5
    },
    "ctxMod": {
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": 4,
        "boundary": 1,
        "note": "連生活白癡都教會"
      },
      "teaching": {
        "energy": 1,
        "trust": 4,
        "growth": 6,
        "boundary": 2,
        "note": "✨ 學弟直接封神"
      },
      "report": {
        "energy": 0,
        "trust": 3,
        "growth": 6,
        "boundary": 2,
        "note": "✨ 摸魚仔變戰神"
      },
      "club": {
        "energy": 0,
        "trust": 4,
        "growth": 5,
        "boundary": 2,
        "note": "✨ 練出整排幹部"
      },
      "emotion": {
        "energy": 0,
        "trust": 2,
        "growth": 3,
        "boundary": 1,
        "note": "陪他找到方向"
      }
    }
  },
  {
    "id": "sig_energy",
    "name": "極簡低耗電回應術",
    "names": [
      "極簡低耗電回應術",
      "高效率人脈調度",
      "滿格續航的節能傳說"
    ],
    "type": "boundary",
    "icon": "⚡",
    "starter": false,
    "roleOnly": "social_energy_master",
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
    "desc": "【節能大師專屬】用最少電量打出高效率解方，自己回血又不傷和氣。",
    "ref": "專屬招牌・永續節能",
    "base": {
      "energy": 8,
      "trust": 5,
      "growth": 4,
      "boundary": 9
    },
    "ctxMod": {
      "daily": {
        "energy": 3,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "✨ 一分鐘搞定雜務"
      },
      "teaching": {
        "energy": 2,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "精準給對工具"
      },
      "report": {
        "energy": 2,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "高效率切分工"
      },
      "club": {
        "energy": 2,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "輕鬆減壓"
      },
      "emotion": {
        "energy": 2,
        "trust": 1,
        "growth": 2,
        "boundary": 2,
        "note": "不內耗陪伴"
      }
    }
  },
  {
    "id": "sig_wanderer",
    "name": "停頓三秒・先問自己",
    "names": [
      "停頓三秒・先問自己",
      "在拉扯中校準步伐",
      "找到專屬節奏的清醒旅人"
    ],
    "type": "cooperate",
    "icon": "🧭",
    "starter": false,
    "roleOnly": "kindness_wanderer",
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
    "desc": "【善意旅人專屬】遇到兩難先按下暫停鍵，四項數值均衡穩步上升。",
    "ref": "專屬招牌・覺察練習",
    "base": {
      "energy": 3,
      "trust": 5,
      "growth": 6,
      "boundary": 6
    },
    "ctxMod": {
      "daily": {
        "energy": 1,
        "trust": 2,
        "growth": 2,
        "boundary": 2,
        "note": "穩健覺察"
      },
      "teaching": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "不急著代勞"
      },
      "report": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "理性協調"
      },
      "club": {
        "energy": 1,
        "trust": 2,
        "growth": 3,
        "boundary": 2,
        "note": "量力參與"
      },
      "emotion": {
        "energy": 1,
        "trust": 3,
        "growth": 2,
        "boundary": 2,
        "note": "照顧自己也關心對方"
      }
    }
  }
];
