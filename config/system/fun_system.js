/** 涩涩帮助 */
export const helpCfg = {
  title: "椰奶娱乐帮助",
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
    group: "Pixiv",
    artwork: "image",
    list: [
      {
        icon: 1,
        title: "#无内鬼 #setu",
        desc: "随机获取图片"
      },
      {
        icon: 2,
        title: "#椰奶tag <关键词*3>",
        desc: "按标签搜索图片"
      },
      {
        icon: 3,
        title: "#来(n)张好康的",
        desc: "从国内镜像站获取图片"
      },
      {
        icon: 4,
        title: "#pximg(pro)?",
        desc: "随机获取图片"
      },
      {
        icon: 5,
        title: "#查看热门tag"
      },
      {
        icon: 6,
        title: "#Pid搜图 <pid>",
        desc: "查看作品详情"
      },
      {
        title: "#tag(pro)搜图 <关键词>",
        desc: "不带 pro 使用国内镜像站",
        icon: 7
      },
      {
        title: "#Uid搜图 <uid或画师名>",
        desc: "按画师搜索作品",
        icon: 8
      },
      {
        title: "#相关作品 <Pid>",
        desc: "查找相似作品",
        icon: 9
      },
      {
        title: "#看看<类型>榜",
        desc: "查看 Pixiv 排行榜",
        icon: 10
      },
      {
        title: "#来(n)?张推荐图",
        desc: "需要先登录 Pixiv",
        icon: 19
      },
      {
        title: "#pixiv登录信息",
        desc: "需要先登录 Pixiv",
        icon: 19
      }
    ]
  },
  {
    group: "哔咔",
    artwork: "book",
    list: [
      {
        icon: 7,
        title: "#哔咔搜索<关键词>"
      },
      {
        icon: 13,
        title: "#哔咔id<id>(第n页)?(第n话)?",
        desc: "查看作品详情"
      },
      {
        icon: 9,
        title: "#哔咔类别列表",
        desc: "查看可用类别"
      }, {
        icon: 20,
        title: "#哔咔看<1~20>",
        desc: "翻阅搜索结果"
      },
      {
        icon: 13,
        title: "#哔咔下一页"
      },
      {
        icon: 15,
        title: "#哔咔下一话"
      }
    ]
  },
  {
    group: "其他",
    artwork: "sparkle",
    list: [
      {
        icon: 15,
        title: "#coser"
      }, {
        title: "#acg刻晴",
        icon: 9
      }
    ]
  }
]

export const isSys = true
