# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

「鱼皮的编程宝典」静态文档站，基于 **VuePress 1.9.10**（不是 VuePress 2.x），内容是面向程序员的中文学习路线与知识百科，线上地址 https://codefather.cn 。作者是「程序员鱼皮」。

## 常用命令

```bash
# 本地开发服务器（热更新）
npm run docs:dev

# 构建生产静态站点
npm run docs:build
```

- `docs:dev` = `vuepress dev .`，从项目根目录启动。
- `docs:build` 在 Windows 上通过 `set NODE_OPTIONS=--openssl-legacy-provider --max_old_space_size=8192` 构建。`--openssl-legacy-provider` 是必须的：VuePress 1.x 底层的旧版 webpack 在 Node 17+ 会因 OpenSSL 3 报 `ERR_OSSL_EVP_UNSUPPORTED`。`--max_old_space_size=8192` 用于避免大站点构建时内存溢出。
- 该脚本用的是 cmd 的 `set` 语法，在 bash/PowerShell 中直接 `vuepress build .` 会缺省这两个变量，需手动设置环境变量。

## 架构

### 配置拆分（`.vuepress/`）
主配置在 `.vuepress/config.ts`，通过 import 拆分到多个模块，改配置优先找这些文件：

- `config.ts` — 站点元信息、SEO/分析插件、markdown 规则、`themeConfig` 汇总。
- `navbar.ts` — 顶部导航。
- `sidebar.ts` — 侧边栏路由映射（按路径前缀匹配）。
- `footer.ts` — 底部友链与备案信息。
- `extraSideBar.ts` — 页面右侧的悬浮二维码边栏（公众号/星球/交流群等）。
- `sidebars/roadmapSideBar.ts` — `/学习路线/` 目录专用的侧边栏条目。

### 关键配置点
- `permalink: "/:slug"`：每个 markdown 文件的 URL 由其文件名 slug 决定。
- `extraWatchFiles: [".vuepress/*.ts", ".vuepress/sidebars/*.ts"]`：改这些 TS 配置会触发热更新，无需重启。
- `README.md` 的 frontmatter 是 `permalink: /`，即首页；其正文列出了站点各板块的入口链接。
- 侧边栏的 `resolveItem`/`resolvePage` 等逻辑是从默认主题复制改写而来，位于 `.vuepress/theme/util/index.js`。

### 自定义主题（`.vuepress/theme/`）
主题继承默认主题：`.vuepress/theme/index.js` 仅一句 `extend: '@vuepress/theme-default'`。它覆盖了若干组件（`Navbar`、`NavLinks`、`DropdownLink`、`Page`、`Footer`、`ExtraSidebar` 等），核心定制是 `ExtraSidebar.vue` 实现的「右侧悬浮边栏」，配合 `extraSideBar.ts` 的二维码配置。新增/修改默认主题行为时，在 `.vuepress/theme/components/` 下覆盖同名组件即可。

### 内容组织
正文是根目录与子目录下的中文 markdown 文件。目前实际有内容的是 `学习路线/`（Java、前端、C++、Python、SQL、计算机基础、数据结构与算法、Git&GitHub、Linux、设计模式），README 中列出的其它板块（自学之路、编程分享、项目实战等）是占位链接，对应目录尚未创建。

## 注意

- 内容文件名含空格和中文字符（如 `Java学习路线 by 程序员鱼皮.md`）。`sidebars/roadmapSideBar.ts` 里引用这些条目时写的是**带 `.md` 后缀的完整文件名**（非 VuePress 常规的无后缀相对路径），新增路线文档时要同步在这里登记才能出现在侧边栏。
- 站点含多个 SEO/统计插件（Google Analytics、百度统计与百度自动推送、sitemap、seo、feed、tags、code-copy、img-lazy、medium-zoom），改动 `config.ts` 的 `head` 或 `plugins` 时注意别误删这些集成。
