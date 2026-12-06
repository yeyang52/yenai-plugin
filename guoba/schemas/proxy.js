export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "代理配置"
  },
  {
    field: "proxy.switchProxy",
    label: "默认使用代理",
    bottomHelpMessage: "插件支持代理的请求默认走代理；下方规则优先于此开关。",
    component: "Switch"
  },
  {
    field: "proxy.proxyAddress",
    label: "代理服务器地址",
    bottomHelpMessage: "填写包含协议和端口的代理地址，例如 http://127.0.0.1:7890。",
    component: "Input"
  },
  {
    field: "proxy.blacklist",
    label: "直连规则（黑名单）",
    component: "GTags",
    bottomHelpMessage: "匹配的请求不走代理；若同时匹配代理规则，仍走代理。",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "输入要直连的地址规则。* 匹配任意长度的字符，? 匹配单个字符。",
        placeholder: "例如 *.example.com",
        okText: "添加直连规则",
        rules: [ { required: true, message: "请输入地址规则" } ]
      }
    }
  },
  {
    field: "proxy.whitelist",
    label: "代理规则（白名单）",
    component: "GTags",
    bottomHelpMessage: "匹配的请求始终走代理，即使关闭了默认代理。",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "输入要走代理的地址规则。* 匹配任意长度的字符，? 匹配单个字符。",
        placeholder: "例如 *.example.com",
        okText: "添加代理规则",
        rules: [ { required: true, message: "请输入地址规则" } ]
      }
    }
  }

]
