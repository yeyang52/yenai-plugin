export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "搜图配置"
  },
  {
    field: "picSearch.isMasterUse",
    label: "仅主人可搜图",
    bottomHelpMessage: "开启后，仅 Yunzai 配置中的主人账号可使用搜图。",
    component: "Switch"
  },
  {
    field: "picSearch.limit",
    label: "每日搜图上限",
    bottomHelpMessage: "按用户计次；设为 0 不限制。",
    component: "InputNumber"
  },
  {
    field: "picSearch.allowPM",
    label: "允许私聊搜图",
    bottomHelpMessage: "关闭后，搜图命令仅在群聊可用。",
    component: "Switch"
  },
  {
    field: "picSearch.hideImg",
    label: "隐藏搜图结果缩略图",
    bottomHelpMessage: "开启后，搜图结果不附带缩略图，仍保留文字信息。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "Ascii2D 搜图"
  },
  {
    field: "picSearch.ascii2dUsePuppeteer",
    label: "使用浏览器请求 Ascii2D",
    bottomHelpMessage: "开启后通过 Puppeteer 访问 Ascii2D；关闭后使用普通网络请求。",
    component: "Switch"
  },
  {
    field: "picSearch.cfTLSVersion",
    label: "Ascii2D 请求的 TLS 版本",
    bottomHelpMessage: "用于插件访问 Ascii2D 官方站点时的请求兼容设置。通常保留现有值即可。",
    component: "Input"
  },
  {
    field: "picSearch.ascii2dResultMaxQuantity",
    label: "Ascii2D 每类结果上限",
    bottomHelpMessage: "分别限制色彩搜索和特征搜索返回的条数。",
    component: "InputNumber"
  },
  {
    field: "picSearch.Ascii2dHost",
    label: "Ascii2D 服务地址",
    bottomHelpMessage: "填写用于 Ascii2D 搜图的完整服务地址。修改后重启生效。",
    component: "Input"
  },
  {
    component: "Divider",
    label: "SauceNAO 搜图"
  },
  {
    field: "picSearch.useAscii2dWhenLowAcc",
    label: "相似度低时用 Ascii2D 补搜",
    bottomHelpMessage: "SauceNAO 的最高相似度低于下方阈值时，追加 Ascii2D 搜索结果。",
    component: "Switch"
  },
  {
    field: "picSearch.useAscii2dWhenFailed",
    label: "搜索失败时改用 Ascii2D",
    bottomHelpMessage: "SauceNAO 请求失败或未返回结果时，尝试用 Ascii2D 搜索。",
    component: "Switch"
  },
  {
    field: "picSearch.SauceNAOApiKey",
    label: "SauceNAO API 密钥",
    bottomHelpMessage: "在 https://saucenao.com/user.php?page=search-api 获取个人密钥。留空时使用公共额度，请勿分享密钥。",
    component: "Input"
  },
  {
    field: "picSearch.SauceNAOMinSim",
    label: "SauceNAO 相似度阈值",
    bottomHelpMessage: "单位：%。最高相似度低于此值时，才会触发低相似度补搜（需开启对应选项）。",
    component: "InputNumber"
  },
  {
    field: "picSearch.hideImgWhenSaucenaoNSFW",
    label: "SauceNAO 缩略图过滤",
    bottomHelpMessage: "按 SauceNAO 的内容分级决定是否显示缩略图，不影响文字结果。",
    component: "Select",
    componentProps: {
      options: [
        { label: "不过滤", value: 0 },
        { label: "隐藏明确为 NSFW 的缩略图", value: 1 },
        { label: "另隐藏可能为 NSFW 的缩略图", value: 2 },
        { label: "仅显示明确为非 NSFW 的缩略图", value: 3 }
      ],
      placeholder: "选择缩略图过滤级别"
    }
  },
  {
    component: "Divider",
    label: "WhatAnime 搜番"
  },
  {
    field: "picSearch.hideImgWhenWhatanimeR18",
    label: "隐藏 R18 作品封面",
    bottomHelpMessage: "搜番结果被标记为 R18 时不发送封面，仍显示作品信息。",
    component: "Switch"
  },
  {
    field: "picSearch.whatanimeSendVideo",
    label: "发送搜番预览视频",
    bottomHelpMessage: "为非 R18 的搜番结果附上预览片段。",
    component: "Switch"
  }
]
