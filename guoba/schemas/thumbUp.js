export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "点赞配置"
  },
  {
    field: "thumbUp.enable",
    label: "资料卡点赞",
    bottomHelpMessage: "关闭后，椰奶不再处理资料卡点赞命令。",
    component: "Switch"
  },
  {
    field: "thumbUp.closeTips",
    label: "功能关闭时的回复",
    bottomHelpMessage: "关闭点赞功能后，收到点赞命令时回复此内容；留空不回复。",
    component: "Input"
  },
  {
    field: "thumbUp.strangeThumbUp",
    label: "允许给非好友点赞",
    bottomHelpMessage: "开启后允许机器人尝试给非好友点赞，能否成功取决于账号和平台限制。",
    component: "Switch"
  },
  {
    field: "thumbUp.cloneAllThumbUp",
    label: "停用「#全部赞我」",
    bottomHelpMessage: "开启后，椰奶不再响应群聊中的「#全部赞我」。重启后生效。",
    component: "Switch"
  },
  {
    field: "thumbUp.successMsg",
    label: "点赞成功时的回复",
    bottomHelpMessage: "留空不回复。{{at}}：提及点赞对象；{{userId}}：对象账号，给自己点赞时为「你」；{{doType}}：「赞」或「超」；{{thumbUpNum}}：成功次数；{{img}}：头像生成图。{{noFriend:文字}} 当前仅对好友显示，内层变量使用单层花括号，如 {at}。",
    component: "Input"
  },
  {
    field: "thumbUp.failsMsg",
    label: "点赞失败时的回复",
    bottomHelpMessage: "留空不回复。支持 {{at}}（提及对象）、{{userId}}（对象账号或「你」）、{{doType}}（「赞」或「超」）和 {{img}}（头像生成图）。",
    component: "Input"
  },
  {
    field: "thumbUp.noFriendMsg",
    label: "不允许给非好友点赞时的回复",
    bottomHelpMessage: "留空不回复。支持 {{at}}、{{userId}} 和 {{doType}}。",
    component: "Input"
  },
  {
    field: "thumbUp.recall",
    label: "点赞回复撤回延时",
    bottomHelpMessage: "点赞成功或失败的回复在指定秒数后撤回；设为 0 不自动撤回。",
    component: "InputNumber"
  }
]
