<template>
  <div
    class="theme-container"
    :class="pageClasses"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
    <Navbar
      v-if="shouldShowNavbar"
      @toggle-sidebar="toggleSidebar"
    />

    <div
      class="sidebar-mask"
      @click="toggleSidebar(false)"
    />

    <!-- 桌面端左边缘悬停感应区：鼠标移到这里自动滑出侧栏 -->
    <div
      v-if="shouldShowSidebar"
      class="sidebar-hover-zone"
      @mouseenter="onHoverZoneEnter"
    />

    <Sidebar
      :items="sidebarItems"
      @toggle-sidebar="toggleSidebar"
      @click.native="onSidebarClick"
      @mouseleave.native="onSidebarLeave"
    >
      <template #top>
        <slot name="sidebar-top" />
      </template>
      <template #bottom>
        <slot name="sidebar-bottom" />
      </template>
    </Sidebar>

    <Home v-if="$page.frontmatter.home" />

    <Page
      v-else
      :sidebar-items="sidebarItems"
      :page-sidebar-items="pageSidebarItems"
    >
      <template #top>
        <slot name="page-top" />

      </template>
      <template #bottom>
        <slot name="page-bottom" />
        <Footer />
      </template>
    </Page>

    <PageSidebar
       v-if="shouldShowPageSidebar"
       :page-sidebar-items="pageSidebarItems"
       :sidebar-items="sidebarItems"
    >
      <slot
        name="page-sidebar-top"
        #top
      />
      <slot
        name="page-sidebar-bottom"
        #bottom
      />
    </PageSidebar>
  </div>
</template>

<script>
import Home from '@theme/components/Home.vue'
import Navbar from '@theme/components/Navbar.vue'
import Page from '@theme/components/Page.vue'
import Sidebar from '@theme/components/Sidebar.vue'
import PageSidebar from '@theme/components/ExtraSidebar.vue'
import Footer from "@theme/components/Footer.vue";
import { resolveSidebarItems, resolveHeaders } from '../util'


export default {
  components: { Home, Page, Sidebar, Navbar, PageSidebar, Footer },

  data () {
    return {
      isSidebarOpen: false,
      // 'click' = 按钮/滑动手动打开（保持显示）；'hover' = 左边缘悬停打开（移开即收起）
      sidebarOpenBy: null
    }
  },

  computed: {
    shouldShowNavbar () {
      const { themeConfig } = this.$site
      const { frontmatter } = this.$page
      if (
        frontmatter.navbar === false
        || themeConfig.navbar === false) {
        return false
      }
      return (
        this.$title
        || themeConfig.logo
        || themeConfig.repo
        || themeConfig.nav
        || this.$themeLocaleConfig.nav
      )
    },

    shouldShowSidebar () {
      const { frontmatter } = this.$page
      return (
        !frontmatter.home
        && frontmatter.sidebar !== false
        && this.sidebarItems.length
      )
    },

    shouldShowPageSidebar (){
        const { frontmatter } = this.$page

        return (//false&&
            !frontmatter.home
            && frontmatter.sidebar !== false
            && this.pageSidebarItems.length
        )
    },

    sidebarItems () {
      return resolveSidebarItems(
        this.$page,
        this.$page.regularPath,
        this.$site,
        this.$localePath
      )
    },

    pageSidebarItems () {
        return resolveHeaders(this.$page)
    },

    pageClasses () {
      const userPageClass = this.$page.frontmatter.pageClass
      return [
        {
          'no-navbar': !this.shouldShowNavbar,
          'sidebar-open': this.isSidebarOpen,
          'no-sidebar': !this.shouldShowSidebar
        },
        userPageClass
      ]
    }
  },

  mounted () {
    // console.log(config,this.pageSidebarItems, 'config')
    this.$router.afterEach(() => {
      this.resetSidebar()
    })
    window.addEventListener('keydown', this.onKeydown)
  },

  beforeDestroy () {
    window.removeEventListener('keydown', this.onKeydown)
  },

  methods: {
    toggleSidebar (to, by) {
      const next = typeof to === 'boolean' ? to : !this.isSidebarOpen
      this.isSidebarOpen = next
      this.sidebarOpenBy = next ? (by || 'click') : null
      this.$emit('toggle-sidebar', this.isSidebarOpen)
    },

    resetSidebar () {
      this.isSidebarOpen = false
      this.sidebarOpenBy = null
    },

    isDesktop () {
      return typeof window !== 'undefined'
        && window.matchMedia('(min-width: 720px)').matches
    },

    // 鼠标移到左边缘感应区：桌面端自动滑出
    onHoverZoneEnter () {
      if (!this.isDesktop() || this.isSidebarOpen) return
      this.toggleSidebar(true, 'hover')
    },

    // 悬停打开的侧栏，鼠标移出后自动收回；点击打开的保持显示
    onSidebarLeave () {
      if (this.isSidebarOpen && this.sidebarOpenBy === 'hover') {
        this.resetSidebar()
      }
    },

    onKeydown (e) {
      if (e.key === 'Escape' && this.isSidebarOpen) {
        this.toggleSidebar(false)
      }
    },

    // 点击侧栏里的链接后自动收回（桌面端浮层侧栏）
    onSidebarClick (e) {
      if (e.target && e.target.closest && e.target.closest('a')) {
        this.toggleSidebar(false)
      }
    },

    // side swipe
    onTouchStart (e) {
      this.touchStart = {
        x: e.changedTouches[0].clientX,
        y: e.changedTouches[0].clientY
      }
    },

    onTouchEnd (e) {
      const dx = e.changedTouches[0].clientX - this.touchStart.x
      const dy = e.changedTouches[0].clientY - this.touchStart.y
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        if (dx > 0 && this.touchStart.x <= 80) {
          this.toggleSidebar(true)
        } else {
          this.toggleSidebar(false)
        }
      }
    }
  }
}
</script>

<style lang="stylus">
// 悬停感应区默认不显示，仅桌面端启用
.sidebar-hover-zone
  display none

// 桌面端：左侧导航默认收起，正文占满整行；
// 悬停左边缘或点击导航栏按钮后以浮层形式滑出，遮罩覆盖正文，不再挤压排版。
@media (min-width: ($MQMobile + 1px))
  .theme-container
    .sidebar
      transform translateX(-100%)
      transition transform .25s ease, box-shadow .25s ease
      box-shadow none
    .page
      padding-left 0

    // 左边缘悬停感应区：贴着屏幕最左侧，鼠标移入即滑出侧栏
    .sidebar-hover-zone
      display block
      position fixed
      left 0
      top $navbarHeight
      bottom 0
      width 14px
      z-index 8

      // 贴边的一点提示条，悬停时淡入，平时不影响阅读
      &::after
        content ''
        position absolute
        left 0
        top 50%
        width 4px
        height 56px
        margin-top -28px
        border-radius 0 4px 4px 0
        background-color rgba(162, 98, 107, 0.6)
        opacity 0
        transition opacity .2s ease
        pointer-events none

      &:hover::after
        opacity 1

    &.sidebar-open
      .sidebar
        transform translateX(0)
        box-shadow 0 10px 30px rgba(51, 44, 40, 0.22)
      .sidebar-mask
        background-color rgba(51, 44, 40, 0.45)
</style>
