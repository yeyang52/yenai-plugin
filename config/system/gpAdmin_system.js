/*
* 此配置文件为系统使用，请勿修改，否则可能无法正常使用
*
* 如需自定义配置请复制修改上一级help_default.js
*
* */

export const helpCfg = {
  title: "椰奶群管帮助",
  subTitle: "Yunzai-Bot & Yenai-Plugin",
  columnCount: 3,
  colWidth: 265,
  theme: "all",
  themeExclude: [ "default" ],
  style: {
    fontColor: "#ceb78b",
    descColor: "#eee",
    contBgColor: "rgba(6, 21, 31, .5)",
    contBgBlur: 3,
    headerBgColor: "rgba(6, 21, 31, .4)",
    rowBgColor1: "rgba(6, 21, 31, .2)",
    rowBgColor2: "rgba(6, 21, 31, .35)"
  }
}

export const helpList = [
  {
    group: "基础功能",
    artwork: "grid",
    list: [
      {
        icon: 1,
        title: "#禁言 <@QQ> <时间>"
      },
      {
        icon: 2,
        title: "#解禁 <@QQ>"
      },
      {
        icon: 3,
        title: "#全体禁言|解禁"
      },
      {
        icon: 16,
        title: "#发通知 <消息>",
        desc: "向全群发送通知"
      },
      {
        title: "#踢 <@QQ>",
        icon: 4
      }, {
        title: "#发群公告 <文字>",
        desc: "发布群公告",
        icon: 16
      }, {
        title: "#查群公告$",
        desc: "查看本群公告",
        icon: 3
      }, {
        title: "#删群公告 <序号>",
        desc: "先查看公告获取序号",
        icon: 4
      },
      {
        title: "#获取禁言列表",
        desc: "查看当前禁言成员",
        icon: 8
      },
      {
        title: "#解除全部禁言",
        desc: "解除本群成员禁言",
        icon: 6
      },
      {
        title: "#查看n月没发言的人",
        desc: "按周期筛选不活跃成员",
        icon: 15
      },
      {
        title: "#清理n天没发言的人",
        desc: "移出指定周期未发言成员",
        icon: 14
      },
      {
        title: "#查看从未发言的人",
        desc: "查看入群后未发言成员",
        icon: 1
      },
      {
        title: "#清理从未发言的人",
        desc: "移出入群后未发言成员",
        icon: 5
      },
      {
        title: "#查看不活跃排行榜",
        desc: "可追加数量限制",
        icon: 16
      },
      {
        title: "#查看最近入群情况",
        desc: "可追加数量限制",
        icon: 4
      },
      {
        title: "#查看加群申请",
        desc: "查看待处理入群申请",
        icon: 2
      },
      {
        title: "#同意|拒绝加群申请<QQ>",
        desc: "处理指定入群申请",
        icon: 19
      },
      {
        title: "#同意|拒绝全部加群申请",
        desc: "批量处理入群申请",
        icon: 3
      },
      {
        title: "#加|移精",
        desc: "回复目标消息操作",
        icon: 18
      },
      {
        title: "#我要自闭 <时间>",
        desc: "临时开启免打扰",
        icon: 20
      }
    ]
  }, {
    group: "字符",
    artwork: "chat",
    list: [
      {
        title: "#幸运字符列表",
        desc: "查看可用字符",
        icon: 16
      },
      {
        title: "#替换幸运字符+(id)",
        desc: "先查看列表获取 ID",
        icon: 3
      },
      {
        title: "#抽幸运字符",
        desc: "抽取幸运字符",
        icon: 4
      },
      {
        title: "#开启|关闭幸运字符",
        icon: 5
      }
    ]
  },
  {
    group: "定时禁言",
    artwork: "clock",
    list: [
      {
        title: "#定时(禁言|解禁)00:00",
        desc: "使用 Cron 表达式设定时间",
        icon: 12
      }, {
        title: "#定时禁言任务",
        desc: "查看已设定任务",
        icon: 10
      }, {
        title: "#取消定时(禁言|解禁)",
        desc: "取消定时禁言或解禁任务",
        icon: 3
      }
    ]
  },
  {
    group: "群信息",
    artwork: "people",
    list: [
      {
        icon: 2,
        title: "#群星级"
      }, {
        title: "#哪个叼毛是龙王",
        desc: "查询当前龙王",
        icon: 6
      }, {
        title: "#今日打卡",
        icon: 5
      }, {
        title: "#群数据(7天)?",
        desc: "查看群活跃统计",
        icon: 7
      }, {
        title: "#群发言榜单(7天)?",
        desc: "默认查看昨日数据",
        icon: 16
      }
    ]
  }, {
    group: "群投票",
    artwork: "chart",
    list: [
      {
        title: "#(启用|禁用)投票(禁言|踢人)",
        desc: "开启或关闭群员投票",
        icon: 4
      }, {
        title: "#投票(禁言|踢人)<@QQ>",
        desc: "发起禁言或踢人投票",
        icon: 6
      }, {
        title: "#(支持|反对)投票<@QQ>",
        desc: "为投票表态",
        icon: 12
      }, {
        title: "#投票设置超时时间<时间>",
        desc: "单位为秒",
        icon: 16
      }, {
        title: "#投票设置最低票数<数字>",
        desc: "设置投票通过所需票数",
        icon: 13
      }, {
        title: "#投票设置禁言时间<时间>",
        desc: "设置投票通过后的禁言时长",
        icon: 15
      }, {
        icon: 9,
        title: "#投票设置",
        desc: "设置投票参数"
      }
    ]
  }, {
    group: "其他",
    artwork: "sparkle",
    list: [
      {
        title: "#开启|关闭加群通知",
        desc: "在群内通知加群申请",
        icon: 2
      }, {
        title: "#群管(加|删)白 <@QQ>",
        desc: "将成员加入群管白名单",
        icon: 1
      }, {
        title: "#开启|关闭白名单解禁",
        desc: "自动解除白名单成员禁言",
        icon: 8
      }
    ]
  },
  {
    group: "进群验证",
    artwork: "shield",
    list: [
      {
        title: "#开启验证",
        desc: "开启本群验证",
        icon: 4
      },
      {
        title: "#关闭验证",
        desc: "关闭本群验证",
        icon: 15
      },
      {
        title: "#重新验证 <@群员>",
        desc: "重新发送入群验证",
        icon: 1
      }, {
        title: "#绕过验证 <@群员>",
        desc: "跳过本次验证",
        icon: 3
      },
      {
        title: "#切换验证模式",
        desc: "切换验证答案匹配方式",
        icon: 2
      },
      {
        title: "#设置验证超时时间+(s)",
        desc: "设置验证超时时长",
        icon: 17
      }
    ]
  }, {
    group: "违禁词",
    artwork: "shield",
    list: [
      {
        title: "#新增违禁词.*",
        icon: 7
      },
      {
        title: "#删除违禁词.*",
        icon: 3
      },
      {
        title: "#查看违禁词.*",
        icon: 9
      },
      {
        title: "#违禁词列表",
        icon: 17
      },
      {
        title: "#设置违禁词禁言时间400",
        icon: 11
      }
    ]
  }, {
    group: "Bot为群主可用",
    artwork: "bot",
    list: [
      {
        title: "#设置管理 <@QQ>",
        desc: "设置群管理员",
        icon: 8
      },
      {
        title: "#取消管理 <@QQ> ",
        icon: 9
      },
      {
        title: "#申请头衔 <头衔>",
        desc: "由成员自行设置",
        icon: 19
      },
      {
        title: "#修改头衔 <@QQ> <头衔>",
        desc: "为成员设置专属头衔",
        icon: 10
      },
      {
        title: "#(增加|减少|查看)头衔屏蔽词",
        desc: "管理头衔屏蔽词",
        icon: 2
      },
      {
        title: "#切换头衔屏蔽词匹配模式",
        desc: "切换屏蔽词匹配方式",
        icon: 13
      }
    ]
  }
]

export const isSys = true
