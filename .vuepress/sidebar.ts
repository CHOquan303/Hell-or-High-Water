import {SidebarConfig4Multiple} from "vuepress/config";

import roadmapSideBar from "./sidebars/roadmapSideBar";
// @ts-ignore
export default {
    "/学习路线/": roadmapSideBar,
    // 首页及各板块的固定导航侧边栏
    "/": [
        {
            title: "板块导航",
            collapsable: false,
            children: [
                "/前言",
                "/学习路线/",
                "/保研之路",
                "/考研之旅",
                "/竞赛指南",
                "/政策",
                "/自学之路",
                "/导航",
                "/编程分享",
            ],
        },
    ],
} as SidebarConfig4Multiple;
