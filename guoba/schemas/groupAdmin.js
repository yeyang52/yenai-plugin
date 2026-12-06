export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "群管理"
  },
  {
    field: "groupAdmin.whiteQQ",
    label: "群管白名单（QQ 号）",
    bottomHelpMessage: "白名单成员可跳过入群验证，并受部分群管规则保护。",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      valueFormatter: ((value) => Number.parseInt(value)).toString()
    }
  },
  {
    field: "groupAdmin.blackQQ",
    label: "群管黑名单（QQ 号）",
    bottomHelpMessage: "机器人有群管理权限时，会拒绝名单内账号的入群申请，并移除新入群的名单内账号。",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      valueFormatter: ((value) => Number.parseInt(value)).toString()
    }
  },
  {
    field: "groupAdmin.noBan",
    label: "自动解除白名单成员禁言",
    bottomHelpMessage: "机器人有群管理权限时生效；主人或机器人执行的禁言不自动解除。",
    component: "Switch"
  },
  {
    field: "groupAdmin.groupAddNotice.openGroup",
    label: "在群内发送加群申请通知",
    bottomHelpMessage: "选择接收通知的群。有人申请加入时，通知发到对应群聊。",
    component: "GSelectGroup"
  },
  {
    field: "groupAdmin.groupAddNotice.msg",
    label: "群内加群申请通知前缀",
    bottomHelpMessage: "显示在申请人信息之前。",
    component: "Input"
  },
  {
    field: "groupAdmin.recallMsgPer.bot",
    label: "撤回机器人消息的权限",
    bottomHelpMessage: "规定谁可以在群里引用机器人消息并发送「#撤回」。",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "所有群成员", value: "all" },
        { label: "群管理员", value: "admin" },
        { label: "群主", value: "owner" },
        { label: "机器人主人", value: "master" }
      ]
    }
  },
  {
    field: "groupAdmin.recallMsgPer.member",
    label: "撤回群成员消息的权限",
    bottomHelpMessage: "规定谁可以在群里引用成员消息并发送「#撤回」；实际撤回还取决于机器人的群权限。",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "所有群成员", value: "all" },
        { label: "群管理员", value: "admin" },
        { label: "群主", value: "owner" },
        { label: "机器人主人", value: "master" }
      ]
    }
  },
  {
    component: "Divider",
    label: "群投票管理"
  },
  {
    field: "groupAdmin.VoteBan",
    label: "允许发起禁言投票",
    component: "Switch"
  },
  {
    field: "groupAdmin.VoteKick",
    label: "允许发起移出群聊投票",
    component: "Switch"
  },
  {
    field: "groupAdmin.outTime",
    label: "投票时长",
    bottomHelpMessage: "从发起到自动结算的时长，单位：秒。",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.minNum",
    label: "最低支持票数",
    bottomHelpMessage: "自动结算时，支持票既要达到此值，也要多于反对票。",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.BanTime",
    label: "投票通过后的禁言时长",
    bottomHelpMessage: "单位：秒。仅用于禁言投票。",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.veto",
    label: "群管一票决定结果",
    bottomHelpMessage: "群主或管理员投支持票时立即执行；投反对票时立即取消。",
    component: "Switch"
  },
  {
    field: "groupAdmin.voteAdmin",
    label: "允许对群管理员发起投票",
    bottomHelpMessage: "机器人必须是群主。此项同时适用于禁言和移出群聊投票。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "新成员入群验证"
  },
  {
    field: "groupAdmin.groupVerify.openGroup",
    label: "启用入群验证的群",
    component: "GSelectGroup"
  },
  {
    field: "groupAdmin.groupVerify.SuccessMsgs",
    label: "验证通过回复",
    bottomHelpMessage: "优先使用该群的回复。群号填 0 可设置没有专属回复的群所用的默认文案。",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [
        {
          field: "groupId",
          label: "群号",
          bottomHelpMessage: "填 0 表示默认回复。",
          component: "Input",
          required: true
        },
        {
          field: "msg",
          label: "回复内容",
          bottomHelpMessage: "新成员通过验证后发送的消息。",
          component: "Input",
          required: true
        }
      ]
    }
  },
  {
    field: "groupAdmin.groupVerify.mode",
    label: "验证答案匹配方式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "整条消息等于答案", value: "精确" },
        { label: "消息包含答案", value: "模糊" }
      ]
    }
  },
  {
    field: "groupAdmin.groupVerify.times",
    label: "最多答题次数",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.groupVerify.remindAtLastMinute",
    label: "验证结束前一分钟提醒",
    bottomHelpMessage: "验证时限至少为 120 秒时才发送提醒。",
    component: "Switch"
  },
  {
    field: "groupAdmin.groupVerify.time",
    label: "入群验证时限",
    bottomHelpMessage: "单位：秒，建议至少 60 秒。",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.groupVerify.range.min",
    label: "随机算式取数下限",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.groupVerify.range.max",
    label: "随机算式取数上限",
    component: "InputNumber"
  },
  {
    field: "groupAdmin.groupVerify.DelayTime",
    label: "发送验证题前的等待时间",
    bottomHelpMessage: "检测到新成员入群后，等待指定秒数再发送验证题。",
    component: "InputNumber"
  }
]
