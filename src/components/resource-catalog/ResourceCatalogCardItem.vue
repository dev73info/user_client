<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { TMessage } from 'ui_73info'

import { HttpError } from '@/api/http'
import BetaTag from '@/components/BetaTag.vue'
import { useAuthorMarquee } from '@/composables/useAuthorMarquee'
import {
  invalidateResourceListCache,
  likePublicMcResource,
  unlikePublicMcResource,
} from '@/api/resources'
import { useAuthStore } from '@/stores/auth'
import { isPointsResource, isPricedResource } from '@/shared/resourceSale'
import {
  formatUpdatedAt,
  titleSizeClass,
  type McCardItem,
} from '@/components/resource-catalog/resourceCatalogModel'

/**
 * 桌面资源列表里的一张卡：封面（失败退图标）、标题（长标题缩字号压两行）、
 * 售价与原创转载 chip、简介、标签，以及底部的作者 / 开发者（溢出时左右滚动）、
 * 更新时间与点赞。
 *
 * 卡片本身是唯一入口，点击 / Enter / Space 都抛 `open`；点赞按钮 `stop` 住点击与键盘事件，
 * 避免一次操作同时进入详情。跳转口径（主从双栏 or 页内详情态）仍由列表决定。
 */
const props = withDefaults(
  defineProps<{
    card: McCardItem
    /** 预览摘要里只展示卡面，不承担进入详情的交互。 */
    interactive?: boolean
  }>(),
  {
    interactive: true,
  },
)

const emit = defineEmits<{
  open: []
}>()

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const fallbackIcon = computed(() => '📁')

const { observe: observeAuthorMarquee } = useAuthorMarquee()

const authorTitle = computed(() => {
  const author = props.card.author || '未知'
  return props.card.developer ? `作者：${author}；开发者：${props.card.developer}` : `作者：${author}`
})

function onCoverError(card: McCardItem) {
  card.coverFailed = true
}

function openCard() {
  if (props.interactive) {
    emit('open')
  }
}

function onCardKeydown(event: KeyboardEvent) {
  if (!props.interactive || event.target !== event.currentTarget) {
    return
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    emit('open')
  }
}

function openLikeLogin() {
  TMessage.info('请先登录后再点赞')
  void router.push({
    name: 'home',
    query: {
      modal: 'auth',
      mode: 'login',
      redirect_to: route.fullPath,
    },
  })
}

async function toggleCardLike(card: McCardItem) {
  if (card.likeSubmitting) {
    return
  }

  if (!auth.isAuthed || !auth.token.trim()) {
    openLikeLogin()
    return
  }

  card.likeSubmitting = true
  try {
    const state = card.likedByMe
      ? await unlikePublicMcResource(auth.token, card.id)
      : await likePublicMcResource(auth.token, card.id)
    card.likedByMe = state.liked_by_me
    card.likeCount = state.like_count
    invalidateResourceListCache()
    TMessage.success(state.liked_by_me ? '已点赞' : '已取消点赞')
  } catch (error) {
    if (error instanceof HttpError && error.status === 401) {
      auth.logout()
      openLikeLogin()
    } else {
      TMessage.error(error instanceof Error ? error.message : '点赞操作失败')
    }
  } finally {
    card.likeSubmitting = false
  }
}
</script>

<template>
  <article
    class="portal-resource-browser__card"
    :class="{ 'is-interactive': props.interactive }"
    :role="props.interactive ? 'link' : undefined"
    :tabindex="props.interactive ? 0 : undefined"
    :aria-label="props.interactive ? `查看资源：${props.card.title}` : undefined"
    @click="openCard"
    @keydown="onCardKeydown"
  >
    <div class="portal-resource-browser__cover">
      <img
        v-if="props.card.coverUrl && !props.card.coverFailed"
        :src="props.card.coverUrl"
        :alt="props.card.title"
        class="portal-resource-browser__cover-image"
        @error="onCoverError(props.card)"
      />
      <span v-else class="portal-resource-browser__cover-fallback" aria-hidden="true">{{
        fallbackIcon
      }}</span>
      <span
        class="portal-resource-browser__price-badge"
        :class="{
          'is-paid': isPricedResource(
            props.card.priceFen,
            props.card.pricePoints,
            props.card.minVersionPriceFen,
          ),
          'is-points': isPointsResource(props.card.pricePoints),
        }"
        >{{ props.card.priceLabel }}</span
      >
      <span
        class="portal-resource-browser__meta"
        :class="{ 'is-repost': props.card.originType === 'repost' }"
        >{{ props.card.originType === 'repost' ? '转载' : '原创' }}</span
      >
      <!-- 面板价资源：封面右上角再戴一枚 BETA（与价格徽标同一套绝对定位口径）。 -->
      <BetaTag
        v-if="
          isPricedResource(
            props.card.priceFen,
            props.card.pricePoints,
            props.card.minVersionPriceFen,
          )
        "
        size="xs"
        class="portal-resource-browser__beta"
      />
    </div>

    <div class="portal-resource-browser__body">
      <h3 :class="titleSizeClass(props.card.title)" :title="props.card.title">
        {{ props.card.title }}
      </h3>
      <p class="portal-resource-browser__desc" :title="props.card.description">
        {{ props.card.description }}
      </p>

      <div
        v-if="props.card.tags.length"
        class="portal-resource-browser__tags"
        :title="props.card.tags.join('、')"
      >
        <span v-for="tag in props.card.tags" :key="`${props.card.id}-${tag}`">{{ tag }}</span>
      </div>
    </div>

    <div class="portal-resource-browser__footer">
      <div class="portal-resource-browser__meta-row">
        <p class="portal-resource-browser__author-pill" :title="authorTitle">
          <span :ref="observeAuthorMarquee" class="portal-resource-browser__author-pill-viewport">
            <span class="portal-resource-browser__author-pill-track">
              <span class="portal-resource-browser__author-pill-label">作者</span>
              <span
                :class="{
                  'username-gradient':
                    props.card.authorUsernameGradient && !props.card.authorUsernameColor,
                }"
                :style="
                  props.card.authorUsernameColor ? { color: props.card.authorUsernameColor } : {}
                "
                >{{ props.card.author || '未知' }}</span
              >
              <template v-if="props.card.developer">
                <span class="portal-resource-browser__author-pill-label">开发者</span>
                <span
                  :class="{
                    'username-gradient':
                      props.card.developerUsernameGradient && !props.card.developerUsernameColor,
                    'portal-resource-browser__author-pill-name--developer':
                      !props.card.developerUsernameGradient && !props.card.developerUsernameColor,
                  }"
                  :style="
                    props.card.developerUsernameColor
                      ? { color: props.card.developerUsernameColor }
                      : {}
                  "
                  >{{ props.card.developer }}</span
                >
              </template>
            </span>
          </span>
        </p>
      </div>
      <div class="portal-resource-browser__footer-bottom">
        <span class="portal-resource-browser__updated">
          <span v-for="part in formatUpdatedAt(props.card.updatedAt)" :key="part">{{ part }}</span>
        </span>
        <button
          class="portal-resource-browser__like"
          type="button"
          :class="{ 'portal-resource-browser__like--active': props.card.likedByMe }"
          :disabled="props.card.likeSubmitting"
          :aria-pressed="props.card.likedByMe"
          @click.stop="toggleCardLike(props.card)"
          @keydown.stop
        >
          <span aria-hidden="true">{{ props.card.likedByMe ? '♥' : '♡' }}</span>
          <span>{{ props.card.likeCount }}</span>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped src="./resource-catalog-card.css"></style>

<style scoped src="./resource-catalog-card-meta.css"></style>
