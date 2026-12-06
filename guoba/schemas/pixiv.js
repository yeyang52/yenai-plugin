export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "Pixiv 配置"
  },
  {
    field: "pixiv.pixivDirectConnection",
    label: "Pixiv 图片直连",
    bottomHelpMessage: "使用 Pixiv 官方图片地址。开启前请确认机器人能访问图片服务器。",
    component: "Switch"
  },
  {
    field: "pixiv.allowPM",
    label: "允许私聊使用 Pixiv",
    bottomHelpMessage: "关闭后，Pixiv 命令仅在群聊可用。",
    component: "Switch"
  },
  {
    field: "pixiv.refresh_token",
    label: "Pixiv 登录刷新令牌",
    bottomHelpMessage: "填入后使用 Pixiv 账号访问官方 API；留空则不登录。请勿分享令牌。",
    component: "Input"
  },
  {
    field: "pixiv.pixivImageProxy",
    label: "Pixiv 图片反代域名",
    bottomHelpMessage: "关闭图片直连后使用。只填域名，不加 https:// 或路径。",
    component: "Input"
  },
  {
    field: "pixiv.limit",
    label: "Pixiv 每日使用上限",
    bottomHelpMessage: "按用户计次；设为 0 不限制。",
    component: "InputNumber"
  },
  {
    field: "pixiv.language",
    label: "Pixiv 结果语言",
    bottomHelpMessage: "填写语言代码，如 zh-cn。此设置会影响作品标签的翻译。",
    component: "Input"
  }
]
