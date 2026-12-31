<template>
  <footer class="page-edit">
    <div
      v-if="editLink"
      class="edit-link"
    >
      <a
        :href="editLink"
        target="_blank"
        rel="noopener noreferrer"
      >{{ editLinkText }}</a>
      <OutboundLink />
    </div>

    <div
      v-if="lastUpdated"
      class="last-updated"
    >
      <span class="prefix">{{ lastUpdatedText }}:</span>
      <span class="time">{{ lastUpdated }}</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'PageEdit',

  computed: {
    lastUpdated () {
      return this.$page.lastUpdated
    },

    lastUpdatedText () {
      if (typeof this.$themeLocaleConfig.lastUpdated === 'string') {
        return this.$themeLocaleConfig.lastUpdated
      }
      if (typeof this.$site.themeConfig.lastUpdated === 'string') {
        return this.$site.themeConfig.lastUpdated
      }
      return 'Last Updated'
    },

    // 「完善页面」统一指向仓库主页，不再按文件路径拼接编辑链接（避免 404）
    editLink () {
      const { repo, editLinks } = this.$site.themeConfig
      if (!editLinks || !repo) {
        return null
      }
      return /^https?:\/\//.test(repo)
        ? repo
        : `https://github.com/${repo}`
    },

    editLinkText () {
      return (
        this.$themeLocaleConfig.editLinkText
        || this.$site.themeConfig.editLinkText
        || `Edit this page`
      )
    }
  }
}
</script>

<style lang="stylus">
.page-edit
  max-width none
  margin 1.5rem 0 0
  padding 1rem 0 0
  border-top 1px solid $sand
  overflow auto

  .edit-link
    display inline-block
    a
      color $roseBrown
      font-weight 500
      margin-right 0.25rem
      &:hover
        color darken($roseBrown, 12%)
  .last-updated
    float right
    font-size 0.9em
    .prefix
      font-weight 500
      color $textSecondary
    .time
      font-weight 400
      color $textSecondary

@media (max-width: $MQMobile)
  .page-edit
    .edit-link
      margin-bottom 0.5rem
    .last-updated
      font-size 0.8em
      float none
      text-align left

</style>
