import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "monoheart电波站",
  DESCRIPTION: "这里是用于记录一些碎碎念和随笔的一个小站点",
  EMAIL: "dark9stars@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 100,
};

export const HOME: Metadata = {
  TITLE: "首页",
  DESCRIPTION: "这里是用于记录一些碎碎念和随笔的一个小站点",
};

export const BLOG: Metadata = {
  TITLE: "文章",
  DESCRIPTION: "全部碎碎念与随笔归档",
};

export const SOCIALS: Socials = [
  {
    NAME: "NeoDB",
    HREF: "https://neodb.social/users/monoheart/",
  },
  {
    NAME: "Bilibili",
    HREF: "https://space.bilibili.com/285869056",
  },
];
