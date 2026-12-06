export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "哔咔配置"
  },
  {
    field: "bika.allowPM",
    label: "允许私聊使用哔咔",
    bottomHelpMessage: "关闭后，哔咔命令仅在群聊可用。",
    component: "Switch"
  },
  {
    field: "bika.bikaDirectConnection",
    label: "哔咔图片直连",
    bottomHelpMessage: "使用哔咔官方图片地址。开启前请确认机器人能访问图片服务器。",
    component: "Switch"
  },
  {
    field: "bika.limit",
    label: "哔咔每日使用上限",
    bottomHelpMessage: "按用户计次；设为 0 不限制。",
    component: "InputNumber"
  },
  {
    field: "bika.bikaImageProxy",
    label: "哔咔图片反代域名",
    bottomHelpMessage: "关闭图片直连后使用。只填域名，不加 https:// 或路径。",
    component: "Input"
  },
  {
    field: "bika.imageQuality",
    label: "哔咔图片质量",
    bottomHelpMessage: "选择请求哔咔图片时使用的画质。",
    component: "Select",
    componentProps: {
      options: [
        { label: "低画质", value: "low" },
        { label: "中等画质", value: "medium" },
        { label: "高画质", value: "high" },
        { label: "原图", value: "original" }
      ],
      placeholder: "选择哔咔图片画质"
    }
  }
]
