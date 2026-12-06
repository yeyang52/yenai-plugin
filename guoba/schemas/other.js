export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "通用配置"
  },
  {
    field: "other.autoMaegeCfg",
    label: "自动合并默认配置",
    bottomHelpMessage: "加载配置时，将默认配置中新加的字段补入用户配置。",
    component: "Switch"
  },
  {
    field: "other.githubAssetsImg",
    label: "GitHub 链接预览",
    bottomHelpMessage: "收到可识别的 GitHub 链接时，自动发送预览图。",
    component: "Switch"
  },
  {
    field: "other.renderScale",
    label: "图片渲染缩放比例",
    component: "InputNumber",
    componentProps: { min: 50, max: 200 },
    bottomHelpMessage: "范围 50–200，100 为基准。比例越高，生成的图片越大，占用的资源也越多。"
  }

]
