<script>
import { isActive, hashRE, groupHeaders } from '../util'

export default {
  functional: true,

  props: ['item', 'sidebarDepth'],

  render (h,
    {
      parent: {
        $page,
        $site,
        $route,
        $themeConfig,
        $themeLocaleConfig
      },
      props: {
        item,
        sidebarDepth
      }
    }) {
    // use custom active class matching logic
    // due to edge case of paths ending with / + hash
    const selfActive = isActive($route, item.path)
    // for sidebar: auto pages, a hash link should be active if one of its child
    // matches
    const active = item.type === 'auto'
      ? selfActive || item.children.some(c => isActive($route, item.basePath + '#' + c.slug))
      : selfActive
    const link = item.type === 'external'
      ? renderExternal(h, item.path, item.title || item.path)
      : renderLink(h, item.path, item.title || item.path, active)

    const maxDepth = [
      $page.frontmatter.sidebarDepth,
      sidebarDepth,
      $themeLocaleConfig.sidebarDepth,
      $themeConfig.sidebarDepth,
      1
    ].find(depth => depth !== undefined)

    const displayAllHeaders = $themeLocaleConfig.displayAllHeaders
      || $themeConfig.displayAllHeaders

    if (item.type === 'auto') {
      return [link, renderChildren(h, item.children, item.basePath, $route, maxDepth)]
    } else if ((active || displayAllHeaders) && item.headers && !hashRE.test(item.path)) {
      const children = groupHeaders(item.headers)
      return [link, renderChildren(h, children, item.path, $route, maxDepth)]
    } else {
      return link
    }
  }
}

function renderLink (h, to, text, active) {
  return h('router-link', {
    props: {
      to,
      activeClass: '',
      exactActiveClass: ''
    },
    class: {
      active,
      'toc-sidebar-link': true
    }
  }, text)
}

function renderChildren (h, children, path, route, maxDepth, depth = 1) {
  if (!children || depth > maxDepth) return null

  return h('ul', { class: 'toc-sidebar-sub-headers' }, children.map(c => {
        const active = isActive(route, path + '#' + c.slug)
        let itemClass = 'toc-sidebar-sub-header'
        if (c.level <= 3) {
          itemClass += active ? ' active' : ''
        } else if (c.level > 3 && c.level <= 6) {
          itemClass += ` toc-sidebar-depth-${c.level}`
        }
        return h('li', { class: itemClass }, [
        renderLink(h, path + '#' + c.slug, c.title, active),
        renderChildren(h, c.children, path, route, maxDepth, depth + 1)
        ])
  }))
}

function renderExternal (h, to, text) {
  return h('a', {
    attrs: {
      href: to,
      target: '_blank',
      rel: 'noopener noreferrer'
    },
    class: {
      'toc-sidebar-link': true
    }
  }, [text, h('OutboundLink')])
}
</script>

<style lang="stylus">
.toc-sidebar .toc-sidebar-sub-headers
  padding-left 1rem
  font-size 0.95em

a.toc-sidebar-link
  font-size 0.9rem
  font-weight 400
  display inline-block
  color $textSecondary
  line-height 1.4
  width: 100%
  box-sizing: border-box
  padding 0.25rem 0 0.25rem 0.6rem
  border-left 2px solid transparent
  &:hover
    color $roseBrown
  &.active
    font-weight 600
    color $roseBrown
    border-left-color $rose
  .toc-sidebar-sub-headers &
    padding-top 0.25rem
    padding-bottom 0.25rem
    border-left 2px solid transparent
    font-weight 400
    &.active
      font-weight 500
      border-left-color $rose
.toc-sidebar-depth-4
  list-style-type: none;
  margin-left 0.8rem
.toc-sidebar-depth-5
  list-style-type: none;
  margin-left 1.6rem
.toc-sidebar-depth-6
  list-style-type: none;
  margin-left 2.4rem
</style>
