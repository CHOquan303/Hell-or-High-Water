<template>
    <main class="footer">
        <div v-for="(item, index) in footerList" :key="index" class="footer-item">
            <a :href="item.href" target="_blank" rel="noopener noreferrer">
                <img v-if="item.icon" :src="item.icon" alt="icon" class="item-icon" />
                <span class="item-text">{{ item.label }}</span>
            </a>
        </div>
        <div class="copy-right">
           <span class="name">{{ currentYear }} {{ $site.title }}</span>
            <template v-if="government && government.href">
              <a :href="government.href" target="_blank" rel="noreferrer" >
                {{government.name}}
              </a>
            </template>
        </div>
    </main>
</template>

<script>
export default {
    name: 'Footer',
    data () {
        return {
            footerList: [],
            government: {},
            currentYear : ''
        }
    },

  props: ['sidebarItems'],
  mounted() {
    this.footerList = this.$site.themeConfig.footer.friendLinks || []
    this.government = this.$site.themeConfig.footer.copyright || {}
    this.currentYear =  new Date().getFullYear()
  }
}
</script>

<style lang="stylus">
@require '../styles/wrapper.styl'
//@media (max-width: $MQMobile)
//  .footer-item a
//    margin-right 0 !important
.footer
  box-sizing border-box
  width 100%
  padding 1.5rem 0
  display flex
  justify-content center
  flex-wrap wrap
  // 与顶部导航同色的玫瑰通栏
  background-color $band
  color #FFFDF8
.footer-item
  padding 0 1rem
.footer-item a
    display inline-flex
    justify-content center
    align-items center
    color #FFFDF8
    font-weight 600
    &:hover
      color #FFFDF8
      text-decoration underline

.item-icon
  width 1.4rem
  height 1.4rem
  margin-right 0.4rem
.copy-right
    width 100%
    display flex
    justify-content center
    margin-top 0
    color #FFFDF8
    font-weight 600
    letter-spacing 0.02em
.copy-right .name
    margin-right 0.4rem
</style>
