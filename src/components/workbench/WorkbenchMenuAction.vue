<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowRight, TIcon } from 'ui_73info'

/**
 * 移动端菜单里的「进入下一级」条目。
 *
 * 与普通一级条目同版式，只把行尾箭头换成向右，并允许在标题下补一行当前上下文。
 */
defineProps<{
  label: string
  icon: Component
  meta?: string
  active?: boolean
}>()

const emit = defineEmits<{
  (event: 'select'): void
}>()
</script>

<template>
  <button
    class="user-workbench__menu-action"
    :class="{ active }"
    type="button"
    @click="emit('select')"
  >
    <span class="user-workbench__menu-action-icon">
      <TIcon>
        <component :is="icon" />
      </TIcon>
    </span>
    <span class="user-workbench__menu-action-copy">
      <strong>{{ label }}</strong>
      <small v-if="meta">{{ meta }}</small>
    </span>
    <TIcon class="user-workbench__menu-action-arrow">
      <ArrowRight />
    </TIcon>
  </button>
</template>

<style scoped>
.user-workbench__menu-action {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 50px;
  padding: 8px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--uw-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background 180ms ease,
    box-shadow 180ms ease,
    color 180ms ease;
}

.user-workbench__menu-action::before {
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 0;
  width: 3px;
  border-radius: 999px;
  background: var(--uw-blue);
  content: '';
  opacity: 0;
  transform: scaleY(0.45);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.user-workbench__menu-action:hover,
.user-workbench__menu-action.active {
  background: var(--uw-blue-wash-strong);
  color: var(--uw-blue-ink);
  box-shadow: inset 0 0 0 1px var(--uw-blue-ring);
}

.user-workbench__menu-action.active::before {
  opacity: 1;
  transform: scaleY(1);
}

.user-workbench__menu-action-icon {
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--uw-blue-fill-soft);
  color: var(--uw-blue);
}

.user-workbench__menu-action-copy {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.user-workbench__menu-action-copy strong,
.user-workbench__menu-action-copy small {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-workbench__menu-action-copy strong {
  color: inherit;
  font-size: 14px;
  line-height: 1.25;
}

.user-workbench__menu-action-copy small {
  color: var(--73-ink-muted);
  font-size: 11px;
  line-height: 1.3;
}

.user-workbench__menu-action-arrow {
  color: var(--73-ink-placeholder);
  font-size: 14px;
}

.user-workbench__menu-action:hover .user-workbench__menu-action-arrow,
.user-workbench__menu-action.active .user-workbench__menu-action-arrow {
  color: var(--uw-blue);
}

@media (prefers-reduced-motion: reduce) {
  .user-workbench__menu-action,
  .user-workbench__menu-action::before {
    transition: none;
  }
}
</style>
