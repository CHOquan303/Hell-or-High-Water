import {SidebarConfig4Multiple} from "vuepress/config";

import roadmapSideBar from "./sidebars/roadmapSideBar";
import qianyanSideBar from "./sidebars/qianyanSideBar";
import baoyanSideBar from "./sidebars/baoyanSideBar";
import kaoyanSideBar from "./sidebars/kaoyanSideBar";
import jingsaiSideBar from "./sidebars/jingsaiSideBar";
import zhengceSideBar from "./sidebars/zhengceSideBar";
import zixueSideBar from "./sidebars/zixueSideBar";
import daohangSideBar from "./sidebars/daohangSideBar";
import bianchengSideBar from "./sidebars/bianchengSideBar";
// @ts-ignore
export default {
    "/学习路线/": roadmapSideBar,
    "/前言/": qianyanSideBar,
    "/保研之路/": baoyanSideBar,
    "/考研之旅/": kaoyanSideBar,
    "/竞赛指南/": jingsaiSideBar,
    "/政策/": zhengceSideBar,
    "/自学之路/": zixueSideBar,
    "/导航/": daohangSideBar,
    "/编程分享/": bianchengSideBar,
    // 首页及各板块的固定导航侧边栏
    "/": [
        {
            title: "板块导航",
            collapsable: false,
            children: [
                "/前言/",
                "/学习路线/",
                "/保研之路/",
                "/考研之旅/",
                "/竞赛指南/",
                "/政策/",
                "/自学之路/",
                "/导航/",
                "/编程分享/",
            ],
        },
    ],
} as SidebarConfig4Multiple;
