import fs from "fs"
import si from "systeminformation"

const networkOptions = [ { label: "自动选择系统默认网卡", value: "" } ]
try {
  for (const { iface, ip4, ip6 } of await si.networkInterfaces()) {
    const ip = ip4 || ip6
    networkOptions.push({ label: ip ? `${iface} (${ip})` : iface, value: iface })
  }
} catch (err) {
  logger.warn("[椰奶状态] 无法列出监控网卡", err)
}

export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "状态配置"
  },
  {
    field: "state.defaultState",
    label: "将椰奶设为默认状态",
    bottomHelpMessage: "开启后用「#状态」查看椰奶状态；关闭后请使用「#椰奶状态」。",
    component: "Switch"
  },
  {
    field: "state.noPro",
    label: "停用状态 Pro",
    bottomHelpMessage: "开启后不再响应状态 Pro 命令，普通状态不受影响。",
    component: "Switch"
  },
  {
    field: "state.avatarDownloader",
    label: "由插件下载机器人头像",
    bottomHelpMessage: "开启后由插件获取头像，可使用「代理配置」；关闭后由渲染页面直接加载。",
    component: "Switch"
  },
  {
    field: "state.showFastFetch",
    label: "Fastfetch 系统信息卡",
    bottomHelpMessage: "需安装 Fastfetch。按系统自动显示时，Windows 仅在状态 Pro 显示，其他系统在两种状态中均显示。",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "仅状态 Pro 显示", value: "pro" },
        { label: "按系统自动显示", value: "default" }
      ]
    }
  },
  {
    field: "state.showRedisInfo",
    label: "Redis 信息卡",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "仅状态 Pro 显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.hideIdleDiskIo",
    label: "隐藏空闲时的磁盘读写速率",
    bottomHelpMessage: "总读取和总写入速率均为 0 时隐藏速率栏，磁盘容量仍会显示。",
    component: "Switch"
  },
  {
    field: "state.systemResources",
    label: "系统资源卡片",
    bottomHelpMessage: "请选择列表中的资源项。无法读取 GPU 使用率时，不显示 GPU 卡片。",
    component: "Select",
    componentProps: {
      allowClear: true,
      mode: "tags",
      options: [
        { value: "CPU" },
        { value: "RAM" },
        { value: "GPU" },
        { value: "SWAP" },
        { value: "Node" }
      ]
    }
  },
  {
    component: "Divider",
    label: "站点连通性测试"
  },
  {
    field: "state.psTestSites.show",
    label: "站点测试结果显示范围",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "仅状态 Pro 显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.psTestSites.timeout",
    label: "单个站点的超时上限",
    bottomHelpMessage: "单位：毫秒。超过此时长未收到响应时，标记为超时。",
    component: "InputNumber"
  },
  {
    field: "state.psTestSites.list",
    label: "待测试的站点",
    bottomHelpMessage: "状态页显示各站点的 HTTP 状态码和请求耗时。",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [
        {
          field: "name",
          label: "站点显示名称",
          bottomHelpMessage: "此名称会显示在状态页。",
          component: "Input",
          required: true
        },
        {
          field: "url",
          label: "站点测试地址",
          bottomHelpMessage: "填写带有 http:// 或 https:// 的完整地址。",
          component: "Input",
          required: true
        },
        {
          field: "useProxy",
          label: "通过代理测试",
          bottomHelpMessage: "开启后使用「代理配置」中的服务器；关闭后直连此站点。",
          component: "Switch"
        }
      ]
    }
  },
  {
    component: "Divider",
    label: "后台监控"
  },
  {
    field: "state.monitor.open",
    label: "启用后台采样",
    bottomHelpMessage: "定时采集 CPU、内存、磁盘读写和网卡速率。此组设置修改后需重启。",
    component: "Switch"
  },
  {
    field: "state.monitor.networkInterface",
    label: "监控网卡",
    bottomHelpMessage: "选择承载实际流量的网卡；所选网卡不可用时改用系统默认网卡。",
    component: "Select",
    componentProps: { options: networkOptions }
  },
  {
    field: "state.monitor.getDataInterval",
    label: "监控采样间隔",
    bottomHelpMessage: "单位：毫秒，最短 500 毫秒。间隔越短，采样越频繁。",
    component: "InputNumber"
  },
  {
    field: "state.monitor.saveDataNumber",
    label: "每条曲线保留的采样点数",
    bottomHelpMessage: "超出上限时移除最早的采样点。",
    component: "InputNumber"
  },
  {
    field: "state.monitor.openRedisSaveData",
    label: "将监控历史保存到 Redis",
    bottomHelpMessage: "重启时可恢复未过期的曲线数据；历史从最后一次成功写入起保留 12 小时。",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "进程占用"
  },
  {
    field: "state.processLoad.show",
    label: "进程占用显示范围",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "仅状态 Pro 显示", value: "pro" },
        { label: "始终显示", value: true },
        { label: "不显示", value: false }
      ]
    }
  },
  {
    field: "state.processLoad.list",
    label: "额外显示的进程",
    bottomHelpMessage: "指定要在排行榜之外显示的进程。",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "输入进程名或命令以精确匹配。以 $ 开头的内容会按 JavaScript 求值，请仅填写可信表达式。",
        placeholder: "例如 node",
        okText: "添加进程",
        rules: [ { required: true, message: "请输入进程名或命令" } ]
      }
    }
  },
  {
    field: "state.processLoad.filterList",
    label: "不显示的进程",
    bottomHelpMessage: "按进程名精确排除，同时影响排行榜和额外显示列表。",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "输入要排除的完整进程名。",
        placeholder: "例如 System Idle Process",
        okText: "添加排除项",
        rules: [ { required: true, message: "请输入要排除的进程名" } ]
      }
    }
  },
  {
    field: "state.processLoad.showCmd",
    label: "用启动命令代替进程名",
    bottomHelpMessage: "启动命令可能包含路径或敏感参数，公开状态图前请留意。",
    component: "Switch"
  },
  {
    field: "state.processLoad.showMax.show",
    label: "显示进程占用排行榜",
    bottomHelpMessage: "按下方设置列出 CPU 或内存占用最高的进程。关闭后仍可显示指定进程。",
    component: "Switch"
  },
  {
    field: "state.processLoad.showMax.showNum",
    label: "排行榜显示条数",
    bottomHelpMessage: "仅限制排行榜，不包含额外指定的进程。",
    component: "InputNumber"
  },
  {
    field: "state.processLoad.showMax.order",
    label: "排行榜排序依据",
    bottomHelpMessage: "同时按 CPU 和内存排行时，条数为奇数则 CPU 多显示一条。",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "CPU 占用", value: "cpu" },
        { label: "内存占用", value: "mem" },
        { label: "CPU 和内存各取一部分", value: "cpu_mem" }
      ]
    }
  },
  {
    component: "Divider",
    label: "监控趋势图"
  },
  {
    field: "state.chartsCfg.show",
    label: "趋势图显示范围",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "仅状态 Pro 显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.chartsCfg.color",
    label: "趋势图折线颜色",
    bottomHelpMessage: "按顺序填写折线颜色，例如 #2ec7c9。",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true
    }
  },
  {
    component: "Divider",
    label: "状态图外观"
  },
  {
    field: "state.style.startColumn",
    label: "按内容高度自动分列",
    bottomHelpMessage: "状态图过高时自动分列，最多 4 列；关闭后始终使用单列。",
    component: "Switch"
  },
  {
    field: "state.style.backdrop",
    label: "远程背景图地址",
    bottomHelpMessage: "填写可返回图片的完整地址。留空或加载失败时使用本地背景图。",
    component: "Input"
  },
  {
    field: "state.style.backdropDefault",
    label: "本地背景图",
    bottomHelpMessage: "从插件的 resources/state/img/bg 目录选择图片，供远程背景图未设置或加载失败时使用。",
    component: "Select",
    componentProps: {
      options: [
        { label: "随机选择本地图片", value: "random" },
        ...getBackdropDirectory()
      ]
    }
  },
  {
    field: "state.style.progressBarColor.high",
    label: "高占用进度条颜色",
    bottomHelpMessage: "资源或磁盘使用率达到 90% 时使用。",
    component: "GColorPicker"
  },
  {
    field: "state.style.progressBarColor.medium",
    label: "中等占用进度条颜色",
    bottomHelpMessage: "使用率低于 90% 时，资源从 80% 起、磁盘从 70% 起使用此颜色。",
    component: "GColorPicker"
  },
  {
    field: "state.style.progressBarColor.low",
    label: "正常占用进度条颜色",
    component: "GTags",
    bottomHelpMessage: "可填写多种颜色，资源和磁盘进度条分别按展示顺序循环取色。",
    componentProps: {
      allowAdd: true,
      allowDel: true
    }
  },
  {
    field: "state.style.redisInfoValColor",
    label: "Redis 信息卡数值颜色",
    component: "GColorPicker"
  }
]
function getBackdropDirectory() {
  const Bg_Path = "./plugins/yenai-plugin/resources/state/img/bg"
  return fs.readdirSync(Bg_Path).map(i => ({ label: i, value: i }))
}
