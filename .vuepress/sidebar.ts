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
    "/内容/学习路线/": roadmapSideBar,
    "/内容/前言/": qianyanSideBar,
    "/内容/保研之路/": baoyanSideBar,
    "/内容/考研之旅/": kaoyanSideBar,
    "/内容/竞赛指南/": jingsaiSideBar,
    "/内容/政策/": zhengceSideBar,
    "/内容/自学之路/": zixueSideBar,
    "/内容/导航/": daohangSideBar,
    "/内容/编程分享/": bianchengSideBar,
    // 首页及各板块的固定导航侧边栏
    "/": [
        {
            title: "板块导航",
            collapsable: false,
            children: [
                "/内容/前言/",
                "/内容/学习路线/",
                "/内容/保研之路/",
                "/内容/考研之旅/",
                "/内容/竞赛指南/",
                "/内容/政策/",
                "/内容/自学之路/",
                "/内容/导航/",
                "/内容/编程分享/",
            ],
        },
    ],
} as SidebarConfig4Multiple;
