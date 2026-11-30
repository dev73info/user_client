<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { DataAnalysis, Grid } from 'ui_73info'

import type { RequirementConversation } from '@/api/conversations'
import { MOBILE_MENU_BREAKPOINT_PX } from '@/composables/useWorkbenchMobileMenu'
import { useWorkbenchMenuRoute } from '@/composables/useWorkbenchMenuRoute'
import {
  devWorkbenchItems,
  financeMenuGroup,
  MESSAGES_GROUP_KEY,
  overviewItem,
  teamMenuGroup,
  type WorkbenchMenuItem as WorkbenchMenuItemModel,
  type WorkbenchMenuGroup,
} from '@/shared/workbenchMenu'
import { isMessagesRouteName, menuItemBadgeText, menuItemTo } from '@/shared/workbenchRoutes'

import WorkbenchDevMorePanel from './WorkbenchDevMorePanel.vue'
import WorkbenchMenuAction from './WorkbenchMenuAction.vue'
import WorkbenchMenuGroupSection from './WorkbenchMenuGroupSection.vue'
import WorkbenchMenuItem from './WorkbenchMenuItem.vue'
import WorkbenchMessagesSection from './WorkbenchMessagesSection.vue'
import WorkbenchStandaloneSection from './WorkbenchStandaloneSection.vue'

/**
 * 侧边栏的整条菜单：开发者一级条目 / 用户端总览 + 分组 + 消息中心 + 底部三条。
 *
 * 从 `views/UserWorkbenchView.vue` 抽出来。菜单内容与判定在 `@/shared/workbenchMenu`（纯数据与纯函数），
 * 这里只按模式排版并把展开状态传下去。移动端开发者菜单只保留总览、资源项目、我的接单三条主线，
 * 其余页面进入单独的「全部功能」二级页，避免一级抽屉越展开越长。
 * 外层 `Transition` 的 `workbench-mode-*` 动画跟着这个根节点走。
 */
const props = defineProps<{
  /** 移动抽屉是否打开；关闭时把二级页复位到一级菜单。 */
  open?: boolean
  isDevWorkbenchMode: boolean
  /** 「我的接单」角标读数：在途接单数。 */
  devActiveOrderCount: number
  visibleMenuGroups: WorkbenchMenuGroup[]
  /** 已展开的分组 key（消息中心也记在这份列表里）。 */
  openGroupKeys: string[]
  messagesAnchorIndex: number
  teamInvitationCount: number
  notificationsMenuItem: WorkbenchMenuItemModel
  /** 消息中心在当前工作台的那条路由名（用户端 / 开发者端各一条）。 */
  messagesRouteName: string
  conversations: RequirementConversation[]
  conversationLoading: boolean
  conversationCount: number
  hiddenConversationCount: number
  unreadMessageCount: number
  username: string
}>()

const emit = defineEmits<{
  (event: 'toggle-group', group: WorkbenchMenuGroup): void
  (event: 'toggle-messages'): void
  (event: 'open-all-messages'): void
  (event: 'navigate'): void
  (event: 'logout'): void
}>()

const route = useRoute()
const { isItemActive, isOverviewActive } = useWorkbenchMenuRoute()

const isMessagesRoute = computed(() => isMessagesRouteName(route.name))
const activeSelectionKey = computed(() => {
  const requirementId = route.query.requirement_id
  if (typeof requirementId === 'string' && requirementId) {
    return `requirement:${requirementId}`
  }
  const conversationId = route.query.conversation_id
  return typeof conversationId === 'string' && conversationId
    ? `conversation:${conversationId}`
    : ''
})
const messagesOpen = computed(() => props.openGroupKeys.includes(MESSAGES_GROUP_KEY))

const DEV_MOBILE_PRIMARY_NAMES = new Set(['dev-home', 'dev-resource-list', 'dev-my-requirements'])

const isMobileViewport = ref(
  typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(`(max-width: ${MOBILE_MENU_BREAKPOINT_PX}px)`).matches,
)
let mobileMediaQuery: MediaQueryList | null = null

function syncMobileViewport() {
  isMobileViewport.value = mobileMediaQuery?.matches ?? false
}

onMounted(() => {
  if (typeof window.matchMedia !== 'function') return
  mobileMediaQuery = window.matchMedia(`(max-width: ${MOBILE_MENU_BREAKPOINT_PX}px)`)
  syncMobileViewport()
  mobileMediaQuery.addEventListener('change', syncMobileViewport)
})

onBeforeUnmount(() => {
  mobileMediaQuery?.removeEventListener('change', syncMobileViewport)
})

const isDevMobileMenu = computed(() => props.isDevWorkbenchMode && isMobileViewport.value)
const devMenuItems = computed(() =>
  isDevMobileMenu.value
    ? devWorkbenchItems.filter((item) => DEV_MOBILE_PRIMARY_NAMES.has(item.name))
    : devWorkbenchItems,
)
const devMoreItems = computed(() => [
  ...devWorkbenchItems.filter((item) => !DEV_MOBILE_PRIMARY_NAMES.has(item.name)),
  ...financeMenuGroup.items,
  ...teamMenuGroup.items,
])
const devMoreActive = computed(() => devMoreItems.value.some((item) => isItemActive(item)))
const devMoreCurrentItem = computed(() => devMoreItems.value.find((item) => isItemActive(item)))
const devMoreMeta = computed(() =>
  devMoreCurrentItem.value ? `当前 · ${devMoreCurrentItem.value.label}` : '订单、财务与团队',
)
const devMoreView = ref(false)

watch(
  [() => props.open, () => props.isDevWorkbenchMode, isMobileViewport],
  ([open, isDevMode, isMobile]) => {
    if (!open || !isDevMode || !isMobile) devMoreView.value = false
  },
)

function isGroupActive(group: WorkbenchMenuGroup) {
  return group.items.some((item) => isItemActive(item))
}

function navigateFromMore() {
  devMoreView.value = false
  emit('navigate')
}
</script>

<template>
  <nav class="user-workbench__menu">
    <WorkbenchDevMorePanel
      v-if="isDevMobileMenu && devMoreView"
      @back="devMoreView = false"
      @navigate="navigateFromMore"
    />

    <template v-else>
      <template v-if="props.isDevWorkbenchMode">
        <!-- 开发者菜单不分小标题，一级条目直接平铺；角标给「我的接单」 -->
        <WorkbenchMenuItem
          v-for="item in devMenuItems"
          :key="item.name"
          :label="item.label"
          :icon="item.icon"
          :to="menuItemTo(item)"
          :active="isItemActive(item)"
          :badge="menuItemBadgeText(item, props.devActiveOrderCount)"
          @navigate="emit('navigate')"
        />
      </template>

      <!-- 开发者模式下整块换成开发者菜单，用户菜单不出现在侧边栏 -->
      <WorkbenchMenuItem
        v-if="!props.isDevWorkbenchMode"
        :label="overviewItem.label"
        :icon="DataAnalysis"
        :to="menuItemTo(overviewItem)"
        :active="isOverviewActive()"
        @navigate="emit('navigate')"
      />

      <!-- 消息中心是一级条目，两端各一份：用户端的插在分组之前（与图标栏把「消息」排第一一致）；
           开发者端桌面在最后分组之后，移动端把低频入口放到「全部功能」二级页。
           `messagesAnchorIndex < 0` 表示「所有分组之前」。 -->
      <WorkbenchMessagesSection
        v-if="isDevMobileMenu || props.messagesAnchorIndex < 0"
        :open="messagesOpen"
        :active="isMessagesRoute"
        :conversations="props.conversations"
        :loading="props.conversationLoading"
        :total-count="props.conversationCount"
        :hidden-count="props.hiddenConversationCount"
        :unread-message-count="props.unreadMessageCount"
        :route-name="props.messagesRouteName"
        :is-messages-route="isMessagesRoute"
        :active-selection-key="activeSelectionKey"
        :username="props.username"
        @toggle="emit('toggle-messages')"
        @open-all="emit('open-all-messages')"
        @navigate="emit('navigate')"
      />

      <WorkbenchMenuAction
        v-if="isDevMobileMenu"
        label="全部功能"
        :icon="Grid"
        :meta="devMoreMeta"
        :active="devMoreActive"
        @select="devMoreView = true"
      />

      <template v-if="!isDevMobileMenu">
        <template v-for="(group, index) in props.visibleMenuGroups" :key="group.key">
          <WorkbenchMenuGroupSection
            :group="group"
            :open="props.openGroupKeys.includes(group.key)"
            :active="isGroupActive(group)"
            :team-invitation-count="props.teamInvitationCount"
            @toggle="emit('toggle-group', group)"
            @navigate="emit('navigate')"
          />

          <WorkbenchMessagesSection
            v-if="index === props.messagesAnchorIndex"
            :open="messagesOpen"
            :active="isMessagesRoute"
            :conversations="props.conversations"
            :loading="props.conversationLoading"
            :total-count="props.conversationCount"
            :hidden-count="props.hiddenConversationCount"
            :unread-message-count="props.unreadMessageCount"
            :route-name="props.messagesRouteName"
            :is-messages-route="isMessagesRoute"
            :active-selection-key="activeSelectionKey"
            :username="props.username"
            @toggle="emit('toggle-messages')"
            @open-all="emit('open-all-messages')"
            @navigate="emit('navigate')"
          />
        </template>
      </template>

      <WorkbenchStandaloneSection
        :notifications-menu-item="props.notificationsMenuItem"
        @navigate="emit('navigate')"
        @logout="emit('logout')"
      />
    </template>
  </nav>
</template>

<style scoped>
.user-workbench__menu {
  display: grid;
  gap: 6px;
}

/* 侧栏菜单整块按模式 key 做 out-in，避免条目瞬间替换 */
.workbench-mode-enter-active,
.workbench-mode-leave-active {
  transition:
    opacity 180ms ease,
    transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.workbench-mode-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.workbench-mode-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 900px) {
  .user-workbench__menu {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .workbench-mode-enter-active,
  .workbench-mode-leave-active {
    transition: none;
  }
}
</style>
