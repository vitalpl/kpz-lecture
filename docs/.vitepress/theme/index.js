import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import PrintButton from './PrintButton.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'aside-outline-after': () => h(PrintButton),
    'doc-before': () => h(PrintButton, { class: 'print-button-mobile' })
  })
}
