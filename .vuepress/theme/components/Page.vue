<template>
  <main class="page">
    <slot name="top" />
      <div class="content">
          <div class="page-card">
              <Content class="theme-default-content custom-content"  />
              <PageEdit />
              <!--      <div class="option-box-toc-fixed">-->
              <!--         -->
              <!--      </div>-->


              <PageNav v-bind="{ sidebarItems }" />
          </div>

          <div v-if="pageSidebarItems[0].children.length" class="toc-container-sidebar" ref="tocc">
              <div class="pos-box">
                  <div class="icon-arrow"></div>
                  <div class="scroll-box">
                      <div style="font-weight:bold;">{{pageSidebarItems[0].title}}</div>
                      <hr/>
                      <div class="toc-box">
                          <PageSidebarToc :depth="0" :items="pageSidebarItems" :sidebarDepth="6"/>
                      </div>
                  </div>
              </div>
          </div>
      </div>

    <slot name="bottom" />
  </main>
</template>

<script>
import PageEdit from '@theme/components/PageEdit.vue'
import PageNav from '@theme/components/PageNav.vue'
import PageSidebarToc from '@theme/components/PageSidebarToc.vue'
export default {
  components: { PageEdit, PageNav, PageSidebarToc },
  props: ['sidebarItems', 'pageSidebarItems'],
  mounted() {
    console.log(this.$site,this, 'this.$site')
  }
}
</script>

<style lang="stylus">
@require '../styles/wrapper.styl'

// 目录与正文卡片（820px）在 1530px 以下间距过窄，提前隐藏目录
@media (max-width: 1529px)
  .toc-container-sidebar
    display none !important

@media (max-width: $MQMobile)
  .toc-container-sidebar
    display none

.content-page
  position relative

.content
  display flex
  justify-content space-around
  margin 0 auto
  position relative
  li, a , p, span
    word-wrap break-word

.theme-default-content
  margin 0 auto !important

.page
  display flex
  flex-direction column
  position relative
  // 短页面时页脚也贴到窗口底部
  min-height 100vh
  // 固定导航条高度 + 卡片上方留白
  padding-top ($navbarHeight + 1.25rem)
  padding-bottom 0
  box-sizing border-box

.page > .content
  flex 1 0 auto
  width 100%
  align-items flex-start

// ---------- 正文卡片：奶油白底 + 暖沙边框 + 圆角 ----------
.page-card
  position relative
  box-sizing border-box
  width 100%
  max-width 820px
  margin 0 auto 1.5rem
  padding 2.5rem
  background-color $cream
  border 1px solid $sand
  border-radius 6px

  // 卡片内叠加半强度纸面噪点（不影响文字选中）
  &::before
    content ''
    position absolute
    top 0
    right 0
    bottom 0
    left 0
    border-radius 6px
    background-image url($paper-noise)
    background-repeat repeat
    background-size 160px 160px
    opacity 0.5
    pointer-events none

  & > *
    position relative
    z-index 1

// 卡片内正文去掉默认 $wrapper 的宽度/内边距，并把首标题从导航条下方拉回卡片内
.page-card .theme-default-content:not(.custom)
  max-width none
  margin 0
  padding 0

  > *:first-child
    margin-top 0

  > h1:first-child,
  > h2:first-child,
  > h3:first-child,
  > h4:first-child,
  > h5:first-child,
  > h6:first-child
    margin-top 0
    padding-top 0
    margin-bottom 1rem

  > h1:first-child
    + p, + pre, + .custom-block
      margin-top 1.25rem

.toc-container-sidebar
  order 2
  width 100%
  flex-grow 1
  display: block;
  position: relative;
  color $textSecondary
  top: 80px;
  max-width: 240px;
  background transparent
  margin-right: 10px;
  margin-left: 0;
  .on
    display: block;
  .pos-box
    position: fixed;
    padding: 16px;
    top 80px;
    height 100vh
    box-sizing border-box
    // 目录面板：奶油白卡片
    background-color $cream
    border 1px solid $sand
    border-radius 6px
    overflow-x hidden
    overflow-y auto

    .icon-arrow
      position: relative;
      margin-left: -20px;
    .scroll-box
      overflow-x: hidden;
      overflow-y: hidden;
      & > div:first-child
        overflow-x scroll
        white-space: nowrap;
        text-overflow ellipsis
        color $ink
      hr
        margin-top: 0.5rem
        border-top 1px solid $sand
      .toc-box
        max-height:81vh;
        overflow-y: auto;
        overflow-x: hidden;
        width: 238px;
        padding-right: 16px;
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
      & > ol
        margin-top: -8px;
        li
          margin-top: 8px;
          line-height: 17px;
          text-align: left;
          overflow: auto;
          text-overflow: ellipsis;
          font-size: 12px;
          white-space: nowrap;
        .sub-box
          margin-top: 0;
        & > ol > li
          padding-left: 15px;

// 宽屏（右侧本页目录显示）时，把目录固定到右侧空白区，
// 让它不参与 .content 的 Flex 计算，正文才能相对整屏真正居中。
@media (min-width: 1530px)
  .toc-container-sidebar
    position fixed
    top 80px
    right 3.8rem
    width 272px
    max-width 272px
    margin 0
    z-index 5
    .pos-box
      position absolute
      top 0
      left 0
      right 0
      width 100%
      height auto
      max-height calc(100vh - 100px)
      overflow-y auto
      .scroll-box
        .toc-box
          max-height calc(100vh - 210px)

@media (max-width: $MQMobile)
  .page > .content
    padding-left 0.75rem
    padding-right 0.75rem
    box-sizing border-box
  .page-card
    padding 1.75rem 1.5rem

@media (max-width: $MQMobileNarrow)
  .page-card
    padding 1.25rem
</style>
