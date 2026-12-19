<script setup>
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'

const { frontmatter, page } = useData()
const slug = computed(() => page.value.relativePath
  .replace(/\.md$/, '')
  .split('/')
  .map(encodeURIComponent)
  .join('/'))

function printPage() {
  window.print()
}
</script>

<template>
  <div v-if="frontmatter.layout !== 'home'" class="export-buttons">
    <a :href="withBase('/exports/' + slug + '.pdf')" download>Завантажити PDF</a>
    <a :href="withBase('/exports/' + slug + '.docx')" download>Завантажити Word (.docx)</a>
    <button type="button" @click="printPage">Друк сторінки</button>
  </div>
</template>
