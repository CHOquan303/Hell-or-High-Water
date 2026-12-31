<template>
  <button
    type="button"
    class="sidebar-button"
    aria-label="展开或收起导航目录"
    title="展开或收起导航目录"
    @click="$emit('toggle-sidebar')"
  >
    <svg
      class="icon"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
      viewBox="0 0 448 512"
    >
      <path
        fill="currentColor"
        d="M436 124H12c-6.627 0-12-5.373-12-12V80c0-6.627 5.373-12 12-12h424c6.627 0 12 5.373 12 12v32c0 6.627-5.373 12-12 12zm0 160H12c-6.627 0-12-5.373-12-12v-32c0-6.627 5.373-12 12-12h424c6.627 0 12 5.373 12 12v32c0 6.627-5.373 12-12 12zm0 160H12c-6.627 0-12-5.373-12-12v-32c0-6.627 5.373-12 12-12h424c6.627 0 12 5.373 12 12v32c0 6.627-5.373 12-12 12z"
      />
    </svg>
  </button>
</template>

<script>
export default {
  name: 'SidebarButton'
}
</script>

<style lang="stylus">
// 桌面端和移动端都显示这个按钮：桌面端用于展开/收起浮层侧栏
.sidebar-button
  display block
  position absolute
  top 0.55rem
  left 1rem
  width 1.25rem
  height 1.25rem
  padding 0.6rem
  margin 0
  border 0
  border-radius 4px
  background transparent
  // 位于玫瑰色导航条上，使用米白图标
  color #FFFDF8
  line-height 0
  cursor pointer
  outline none
  transition background-color .2s ease

  &:hover
    background-color rgba(255, 253, 248, 0.18)

  &:focus-visible
    background-color rgba(255, 253, 248, 0.26)

  .icon
    display block
    width 1.25rem
    height 1.25rem
</style>
