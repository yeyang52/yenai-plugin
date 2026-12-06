export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "通知配置"
  },
  {
    component: "Divider",
    label: "默认消息通知"
  },
  {
    field: "notice.default.privateMessage",
    label: "转发好友私聊消息",
    bottomHelpMessage: "将机器人收到的好友私聊转发给主人。主人可引用通知回复。",
    component: "Switch"
  },
  {
    field: "notice.default.groupMessage",
    label: "转发群聊消息",
    helpMessage: "只需关注个别群时，建议关闭此项，在下方按群开启。",
    bottomHelpMessage: "默认将机器人收到的群聊消息转发给主人。",
    component: "Switch"
  },
  {
    field: "notice.default.grouptemporaryMessage",
    label: "转发群临时会话消息",
    bottomHelpMessage: "将机器人通过群临时会话收到的私聊消息转发给主人。",
    component: "Switch"
  },
  {
    field: "notice.default.groupRecall",
    label: "转发群聊撤回内容",
    bottomHelpMessage: "收到群聊撤回事件后，将仍在缓存中的原消息转发给主人。",
    component: "Switch"
  },
  {
    field: "notice.default.PrivateRecall",
    label: "转发好友私聊撤回内容",
    bottomHelpMessage: "收到好友私聊撤回事件后，将仍在缓存中的原消息转发给主人。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "申请与邀请"
  },
  {
    field: "notice.default.friendRequest",
    label: "好友申请通知",
    helpMessage: "关闭 Yunzai 自动同意好友申请后，可引用通知回复「同意」或「拒绝」。",
    bottomHelpMessage: "机器人收到好友申请时通知主人。",
    component: "Switch"
  },
  {
    field: "notice.default.addGroupApplication",
    label: "加群申请通知",
    helpMessage: "发给主人，不影响「群管理」中发送到申请群的通知。",
    bottomHelpMessage: "有人申请加入机器人所在的群时通知主人。",
    component: "Switch"
  },
  {
    field: "notice.default.groupInviteRequest",
    label: "机器人入群邀请通知",
    helpMessage: "将 Yunzai 自动退群设为 0 后，可引用通知回复「同意」或「拒绝」。",
    bottomHelpMessage: "机器人收到入群邀请时通知主人。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "好友与群聊变动"
  },
  {
    field: "notice.default.groupAdminChange",
    label: "群管理员变动",
    bottomHelpMessage: "机器人或群成员被设为管理员、被取消管理员时通知主人。",
    component: "Switch"
  },
  {
    field: "notice.default.friendNumberChange",
    label: "好友增减",
    bottomHelpMessage: "机器人新增或失去好友时通知主人。",
    component: "Switch"
  },
  {
    field: "notice.default.groupNumberChange",
    label: "机器人所在群聊变动",
    bottomHelpMessage: "群聊转让、解散，或机器人入群、退群、被移出时通知主人。主动退群通知还需开启「群成员变动」。",
    component: "Switch"
  },
  {
    field: "notice.default.groupMemberNumberChange",
    label: "群成员变动",
    bottomHelpMessage: "成员入群、主动退群或被移出时通知主人。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "机器人群权限变动"
  },
  {
    field: "notice.default.botBeenBanned",
    label: "机器人禁言变动",
    bottomHelpMessage: "机器人在群里被禁言或解除禁言时通知主人。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "通知接收与缓存"
  },
  {
    field: "notice.default.notificationsAll",
    label: "通知所有主人",
    bottomHelpMessage: "开启后，通知会发给配置中的所有主人账号。",
    component: "Switch"
  },
  {
    field: "notice.default.msgSaveDeltime",
    label: "撤回通知的原消息缓存时长",
    helpMessage: "仅在相应的撤回通知开启时缓存原消息。",
    bottomHelpMessage: "单位：秒。原消息缓存过期后，不会发送该条撤回通知。",
    component: "InputNumber"
  },
  getGroupAlone({ field: "notice.groupAlone", label: "按群覆盖默认通知" }),
  {
    field: "notice.botAlone",
    label: "按机器人覆盖默认通知",
    bottomHelpMessage: "只覆盖该机器人对应的通知设置。",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [
        {
          field: "bot_id",
          label: "机器人账号 ID",
          component: "Input",
          required: true
        },
        {
          field: "privateMessage",
          label: "转发好友私聊消息",
          component: "Switch"
        },
        {
          field: "PrivateRecall",
          label: "转发好友私聊撤回内容",
          component: "Switch"
        },
        {
          field: "friendRequest",
          label: "好友申请通知",
          component: "Switch"
        },
        {
          field: "friendNumberChange",
          label: "好友增减",
          component: "Switch"
        },
        {
          field: "groupInviteRequest",
          label: "机器人入群邀请通知",
          component: "Switch"
        }
      ]
    }
  },
  getGroupAlone({
    field: "notice.botAndGroupAlone",
    label: "按机器人和群覆盖通知",
    schemas: [
      {
        field: "bot_id",
        label: "机器人账号 ID",
        component: "Input",
        required: true
      }
    ]
  })
]
function getGroupAlone({ field, label, schemas = [] }) {
  return {
    field,
    label,
    bottomHelpMessage: field === "notice.groupAlone"
      ? "按群号覆盖默认设置，适用于该群内的机器人。"
      : "只影响指定机器人在该群的通知，优先于按群和按机器人的设置。",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [
        ...schemas,
        {
          field: "group_id",
          label: "群号",
          component: "Input",
          required: true
        },
        {
          field: "groupMessage",
          label: "转发群聊消息",
          component: "Switch"
        },
        {
          field: "grouptemporaryMessage",
          label: "转发群临时会话消息",
          component: "Switch"
        },
        {
          field: "groupRecall",
          label: "转发群聊撤回内容",
          component: "Switch"
        },
        {
          field: "groupAdminChange",
          label: "群管理员变动",
          component: "Switch"
        },
        {
          field: "groupNumberChange",
          label: "机器人所在群聊变动",
          component: "Switch"
        },
        {
          field: "groupMemberNumberChange",
          label: "群成员变动",
          component: "Switch"
        },
        {
          field: "addGroupApplication",
          label: "加群申请通知",
          component: "Switch"
        },
        {
          field: "botBeenBanned",
          label: "机器人禁言变动",
          component: "Switch"
        }
      ]
    }
  }
}
