import { postContents } from "./post-content"

// 博客文章数据
export interface Post {
  slug: string
  title: string
  year: number
  date: string
  excerpt: string
  content: string // 添加 content 属性
}

export const posts: Post[] = [
  {
    slug: "2022-lunzheng-youxiaoxing-fenxi",
    title: "2022年论证有效性分析真题分段分析",
    year: 2022,
    date: "2022-12-25",
    excerpt: "默默无闻、无私奉献虽然是人们尊崇的德行，但这种德行其实不可能成为社会的道德精神...",
    content: postContents["2022-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2021-lunzheng-youxiaoxing-fenxi",
    title: "2021年论证有效性分析真题分段分析",
    year: 2021,
    date: "2021-12-25",
    excerpt: '"常言道："耳听为虚，眼见为实。"其实，"眼所见者未必实"...',
    content: postContents["2021-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2020-lunzheng-youxiaoxing-fenxi",
    title: "2020年论证有效性分析真题分段分析",
    year: 2020,
    date: "2020-12-27",
    excerpt: "北京将联手张家口举办2022年冬季奥运会，中国南方一家公司决定在本地投资设立一家商业性的冰雪运动中心...",
    content: postContents["2020-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2019-lunzheng-youxiaoxing-fenxi",
    title: "2019年论证有效性分析真题分段分析",
    year: 2019,
    date: "2019-12-22",
    excerpt: "有人认为选择越多越快乐。其理由是：人的选择越多就越自由，其自主性就越高...",
    content: postContents["2019-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2018-lunzheng-youxiaoxing-fenxi",
    title: "2018年论证有效性分析真题分段分析",
    year: 2018,
    date: "2018-12-23",
    excerpt: "哈佛大学教授本杰明·史华慈在20世纪末指出，开始席卷一切的物质主义潮流将极大地冲击人类社会固有的价值观念...",
    content: postContents["2018-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2017-lunzheng-youxiaoxing-fenxi",
    title: "2017年论证有效性分析真题分段分析",
    year: 2017,
    date: "2017-12-24",
    excerpt: "如果我们把古代荀子、商鞅、韩非等人的主张归纳起来，可以得出如下一套理论...",
    content: postContents["2017-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2016-lunzheng-youxiaoxing-fenxi",
    title: "2016年论证有效性分析真题分段分析",
    year: 2016,
    date: "2016-12-25",
    excerpt: "现在人们常在谈论大学毕业生就业难的问题，其实大学生的就业并不难...",
    content: postContents["2016-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2015-lunzheng-youxiaoxing-fenxi",
    title: "2015年论证有效性分析真题分段分析",
    year: 2015,
    date: "2015-12-27",
    excerpt: "有一段时间，我国部分行业出现了生产过剩现象。一些经济学家对此忧心忡忡...",
    content: postContents["2015-lunzheng-youxiaoxing-fenxi"] || "",
  },
  {
    slug: "2014-lunzheng-youxiaoxing-fenxi",
    title: "2014年论证有效性分析真题分段分析",
    year: 2014,
    date: "2014-12-28",
    excerpt: "现代企业管理制度的设计要遵循的重要原则是权力的制衡与监督，只要有了制衡与监督，企业的成功就有了保证...",
    content: postContents["2014-lunzheng-youxiaoxing-fenxi"] || "",
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

export function getAllPosts(): Post[] {
  return posts.sort((a, b) => b.year - a.year)
}

export function getPostsByYear(): { year: number; posts: Post[] }[] {
  const grouped = posts.reduce(
    (acc, post) => {
      if (!acc[post.year]) {
        acc[post.year] = []
      }
      acc[post.year].push(post)
      return acc
    },
    {} as Record<number, Post[]>,
  )

  return Object.entries(grouped)
    .map(([year, posts]) => ({ year: Number.parseInt(year), posts }))
    .sort((a, b) => b.year - a.year)
}
