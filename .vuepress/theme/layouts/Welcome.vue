<template>
  <div class="welcome-page">
    <div class="welcome-container">
      <img
        class="welcome-banner"
        src="/welcome.png"
        alt="welcome"
      />
      <Content class="theme-default-content custom" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Welcome'
}
</script>

<style lang="stylus">
.welcome-page
  background #6b1c1c
  min-height 100vh

.welcome-container
  max-width 900px
  margin 0 auto
  background #000000
  min-height 100vh
  box-sizing border-box

.welcome-banner
  width 100%
  display block

// 黑底暖白文字，覆盖默认主题的深色正文与绿色链接
.welcome-page .welcome-container .theme-default-content
  padding 32px 40px
  color #FFFFF0

  h1, h2, h3, h4, h5, h6
    color #FFFFF0
    border-bottom-color #FFFFFF

  h1
    text-align center

  p, li, span, td, th
    color #FFFFF0

  a
    color #FFFFFF
    text-decoration underline

    &:hover
      color #FFFFF0

  hr
    border-top-color #FFFFFF

  blockquote
    color #FFFFF0
    border-left-color #FFFFFF

  code
    color #FFFFF0
</style>
