<script setup lang="ts">
import { computed } from 'vue'
import { TPagination } from 'ui_73info'

/**
 * 社区帖子分页：接口按 limit/offset 分页、不返回总数。
 * 外观与工作台其它列表共用 TPagination；页码只渲染“确定存在”的相邻页，
 * 所以不会为了凑页码去虚构总条数。
 */
const props = defineProps<{
  page: number
  pageSize: number
  /** 当前页实际条数，用来确认下一页是否存在 */
  count: number
  loading: boolean
  hasNext: boolean
  /** 已知总数时直接使用，避免根据相邻页反推。 */
  total?: number
  label?: string
}>()

const emit = defineEmits<{ change: [page: number] }>()

const knownTotal = computed(
  () =>
    props.total ??
    (props.page - 1) * props.pageSize + props.count + (props.hasNext ? props.pageSize : 0),
)
</script>

<template>
  <div class="wb-pager community-pagination ui-pager ui-pager--split">
    <span class="wb-pager__count ui-pager__summary">第 {{ page }} 页</span>
    <TPagination
      :current-page="page"
      :total="knownTotal"
      :page-size="pageSize"
      :show-total="false"
      :disabled="loading"
      :aria-label="label ?? '社区帖子分页'"
      @change="emit('change', $event)"
    />
  </div>
</template>

<style scoped>
/* 分栏页列表很长时 margin-top:auto 会归零，用 padding 保证表尾上方始终有间距 */
.community-pagination {
  padding-top: 12px;
}
</style>
