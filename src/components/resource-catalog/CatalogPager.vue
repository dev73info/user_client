<script setup lang="ts">
/**
 * 资源目录的页码胶囊（工具条统计行右端；单页时前后页置灰、不出页码）。
 *
 * 页码数字由 `@/shared/resourceCatalogDisplay` 的 `buildCatalogPageNumbers` 收口，
 * 这里只负责排版与翻页事件；翻页动作由父级转给列表实例。
 */
import type { CatalogPageState } from '@/shared/resourceCatalogDisplay'

defineProps<{
  pageState: CatalogPageState
  pageNumbers: Array<number | '…'>
}>()

const emit = defineEmits<{
  (e: 'go-page', page: number): void
  (e: 'go-prev-page'): void
  (e: 'go-next-page'): void
}>()
</script>

<template>
  <nav class="catalog-pager ui-pager" aria-label="结果分页">
    <button
      class="catalog-pager__btn"
      type="button"
      aria-label="上一页"
      :disabled="!pageState.hasPrev"
      @click="emit('go-prev-page')"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M10 4l-4 4 4 4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <template v-for="(page, index) in pageNumbers" :key="`${page}-${index}`">
      <span v-if="page === '…'" class="catalog-pager__ellipsis" aria-hidden="true">…</span>
      <button
        v-else
        class="catalog-pager__btn"
        :class="{
          'catalog-pager__btn--active': page === pageState.current,
          'is-active': page === pageState.current,
        }"
        type="button"
        :aria-current="page === pageState.current ? 'page' : undefined"
        @click="emit('go-page', page)"
      >
        {{ page }}
      </button>
    </template>
    <button
      class="catalog-pager__btn"
      type="button"
      aria-label="下一页"
      :disabled="!pageState.hasNext"
      @click="emit('go-next-page')"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M6 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </nav>
</template>
