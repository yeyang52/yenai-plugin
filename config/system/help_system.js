/*
* 此配置文件为系统使用，请勿修改，否则可能无法正常使用
*
* 如需自定义配置请复制修改上一级help_default.js
*
* */

export const helpCfg = {
  title: "椰奶帮助",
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
    group: "Bot相关",
    artwork: "bot",
    auth: "master",
    list: [
      {
        icon: 1,
        title: "#发好友 <QQ> <消息>",
        desc: "向指定好友发送消息"
      },
      {
        icon: 2,
        title: "#发群聊 <群号> <消息>",
        desc: "向指定群发送消息"
      },
      {
        icon: 3,
        title: "#改头像 <图片>"
      },
      {
        icon: 4,
        title: "#改状态 <状态> "
      },
      {
        icon: 5,
        title: "#改昵称 <昵称> "
      },
      {
        icon: 6,
        title: "#改签名 <签名> "
      },
      {
        title: "#改性别 <性别> ",
        icon: 7
      },
      {
        title: "#改群名片 <名片> ",
        desc: "设置 Bot 群名片",
        icon: 8
      },
      {
        title: "#改群昵称 <昵称>",
        desc: "修改群名称",
        icon: 9
      },
      {
        title: "#改群头像 <图片>",
        icon: 10
      },
      {
        title: "#删好友 <QQ> ",
        desc: "删除好友关系",
        icon: 11
      },
      {
        title: "#退群 <群号> ",
        desc: "退出指定群",
        icon: 12
      },
      {
        title: "#获取群列表",
        desc: "查看 Bot 所在群",
        icon: 13
      },
      {
        title: "#获取好友列表",
        desc: "查看 Bot 好友列表",
        icon: 14
      },
      {
        title: "#拉(黑|白) #取消拉(黑|白)",
        desc: "可回复或填写 QQ；加“群”限制群聊",
        icon: 13
      }
    ]
  },
  {
    group: "说说功能",
    artwork: "chat",
    auth: "master",
    list: [
      {
        title: "#取说说列表 <页数> ",
        desc: "分页查看 Bot 说说",
        icon: 15
      },
      {
        title: "#发说说 <内容> ",
        desc: "发布说说",
        icon: 16
      },
      {
        title: "#删说说 <序号>",
        desc: "先查看说说列表获取序号",
        icon: 17
      }
    ]
  },
  {
    group: "申请处理",
    artwork: "shield",
    auth: "master",
    list: [
      {
        title: "#同意|拒绝全部好友申请",
        icon: 6
      }, {
        title: "#查看好友申请",
        desc: "查看待处理好友申请",
        icon: 1
      },
      {
        title: "同意|拒绝好友申请 <QQ>",
        icon: 18
      },
      {
        title: "#查看群邀请",
        desc: "查看待处理群邀请",
        icon: 3
      }, {
        title: "#同意|拒绝全部群邀请",
        desc: "批量处理群邀请",
        icon: 15
      }, {
        title: "#同意|拒绝群邀请 <群号>",
        desc: "处理指定群邀请",
        icon: 7
      }, {
        title: "#查看全部请求",
        desc: "查看待处理请求",
        icon: 20
      }
    ]
  },
  {
    group: "QQ设置",
    artwork: "settings",
    auth: "master",
    list: [
      {
        title: "#开启|关闭戳一戳",
        desc: "控制戳一戳功能",
        icon: 5
      }, {
        title: "#(开启|关闭)好友添加",
        desc: "控制好友添加功能",
        icon: 7
      }, {
        title: "#更改好友申请方式[0123]",
        desc: "参数 0 查看用法",
        icon: 12
      }
    ]
  },
  {
    group: "娱乐功能",
    artwork: "gamepad",
    list: [
      {
        icon: 20,
        title: "#唱歌",
        desc: "随机播放歌曲"
      },
      {
        icon: 13,
        title: "#(全部)?赞我",
        desc: "为 Bot 点赞"
      },
      {
        icon: 15,
        title: "#支付宝到账<数字>",
        desc: "模拟支付宝到账提示"
      }, {
        icon: 17,
        title: "#翻译",
        desc: "翻译消息"
      }, {
        icon: 9,
        title: "#搜索菜单",
        desc: "调用搜索引擎查询"
      }, {
        icon: 1,
        title: "#桌游搜索<关键词>",
        desc: "按关键词搜索桌游"
      }, {
        icon: 19,
        title: "#桌游排行",
        desc: "查看桌游排行榜"
      }
    ]
  },
  {
    group: "搜图搜番",
    artwork: "image",
    list: [
      {
        title: "#搜图",
        desc: "使用 SauceNAO 搜索",
        icon: 10
      },
      {
        title: "#搜番",
        desc: "使用 WhatAnime 搜索",
        icon: 6
      },
      {
        title: "#(SauceNAO|sn)搜图",
        desc: "使用 SauceNAO 搜索",
        icon: 1
      },
      {
        title: "#(Ascii2D|ac)搜图",
        desc: "使用 Ascii2D 搜索",
        icon: 5
      },
      {
        title: "#设置SauceNAOApiKey<key>",
        desc: "配置 SauceNAO API Key",
        icon: 9
      }
    ]
  },
  {
    group: "其他",
    artwork: "sparkle",
    list: [
      {
        title: "#取直链",
        desc: "提取图片直链",
        icon: 5
      }, {
        title: "#取face",
        desc: "提取表情 ID",
        icon: 11
      }, {
        title: "#ocr",
        desc: "识别图片文字",
        icon: 3
      }, {
        title: "#(看|取)(群)?头像 <@QQ>",
        desc: "查看用户或群头像",
        icon: 16
      }, {
        title: "#设置日志等级 <参数>",
        desc: "调整日志输出等级",
        icon: 6
      }
    ]
  },
  {
    group: "设置，版本相关",
    artwork: "settings",
    auth: "master",
    list: [
      {
        icon: 8,
        title: "#椰奶设置",
        desc: "查看插件配置"
      },
      {
        icon: 1,
        title: "#椰奶(强制)更新",
        desc: "更新插件"
      },
      {
        icon: 15,
        title: "#椰奶版本",
        desc: "查看插件版本"
      },
      {
        icon: 12,
        title: "#椰奶更新日志",
        desc: "查看版本变更记录"
      }, {
        icon: 8,
        title: "#椰奶状态(pro)?",
        desc: "查看运行状态"
      }, {
        icon: 12,
        title: "#椰奶(启|禁)用全部通知",
        desc: "批量切换通知开关"
      }
    ]
  }
]

export const isSys = true
