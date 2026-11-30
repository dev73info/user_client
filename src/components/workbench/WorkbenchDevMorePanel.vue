<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowLeft,
  Box,
  Compass,
  Connection,
  Document,
  Files,
  Money,
  Service,
  TIcon,
  Tickets,
  UserFilled,
  Wallet,
} from 'ui_73info'

import { useWorkbenchMenuRoute } from '@/composables/useWorkbenchMenuRoute'
import {
  devWorkbenchItems,
  financeMenuGroup,
  teamMenuGroup,
  type WorkbenchMenuItem as WorkbenchMenuItemModel,
} from '@/shared/workbenchMenu'
import { menuItemTo } from '@/shared/workbenchRoutes'

import WorkbenchMenuItem from './WorkbenchMenuItem.vue'

/**
 * 移动端开发者菜单的「全部功能」二级页。
 *
 * 低频页面不再塞进一级抽屉展开，而是按业务分组后单独一屏呈现；返回即回到一级菜单。
 */
const emit = defineEmits<{
  (event: 'back'): void
  (event: 'navigate'): void
}>()

type MoreItem = WorkbenchMenuItemModel & { icon: Component }

const itemIcons: Record<string, Component> = {
  'dev-resource-sold-purchases': Tickets,
  'dev-oauth-clients': Connection,
  'dev-requirement-hall': Compass,
  'dev-tickets': Service,
  'dev-wallet': Wallet,
  'dev-invoices': Document,
  'dev-tip-settings': Money,
  'workbench-teams': UserFilled,
  'workbench-team-resources': Files,
}

function withIcon(item: WorkbenchMenuItemModel): MoreItem {
  return {
    ...item,
    icon: itemIcons[item.name] ?? Box,
  }
}

const devItemsByName = new Map(devWorkbenchItems.map((item) => [item.name, item]))

function devItem(name: string): MoreItem {
  return withIcon(devItemsByName.get(name) ?? { label: name, name, description: '' })
}

const sections: { key: string; label: string; items: MoreItem[] }[] = [
  {
    key: 'resource',
    label: '资源与经营',
    items: [devItem('dev-resource-sold-purchases'), devItem('dev-oauth-clients')],
  },
  {
    key: 'service',
    label: '接单与服务',
    items: [devItem('dev-requirement-hall'), devItem('dev-tickets')],
  },
  {
    key: 'finance-team',
    label: '财务与团队',
    items: [...financeMenuGroup.items, ...teamMenuGroup.items].map(withIcon),
  },
]

const { isItemActive } = useWorkbenchMenuRoute()
</script>

<template>
  <div class="user-workbench__more-panel">
    <button
      class="user-workbench__more-head"
      type="button"
      aria-label="返回工作台菜单"
      @click="emit('back')"
    >
      <TIcon>
        <ArrowLeft />
      </TIcon>
      <strong>全部功能</strong>
    </button>

    <section v-for="section in sections" :key="section.key" class="user-workbench__more-section">
      <p class="user-workbench__more-label">{{ section.label }}</p>
      <WorkbenchMenuItem
        v-for="item in section.items"
        :key="item.name"
        :label="item.label"
        :icon="item.icon"
        :to="menuItemTo(item)"
        :active="isItemActive(item)"
        @navigate="emit('navigate')"
      />
    </section>
  </div>
</template>

<style scoped>
.user-workbench__more-panel {
  display: grid;
  gap: 14px;
}

.user-workbench__more-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  min-height: 44px;
  margin: 0;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--uw-ink-strong);
  font: inherit;
  cursor: pointer;
}

.user-workbench__more-head .t73-icon {
  color: var(--uw-blue);
  font-size: 16px;
}

.user-workbench__more-head strong {
  font-size: 15px;
  font-weight: 650;
}

.user-workbench__more-section {
  display: grid;
  gap: 4px;
}

.user-workbench__more-label {
  margin: 0 10px 2px;
  color: var(--73-ink-placeholder);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.4;
}
</style>
