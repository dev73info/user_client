import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { beforeEach, describe, expect, it } from 'vitest'

import ResourceCatalogCardItem from '@/components/resource-catalog/ResourceCatalogCardItem.vue'
import type { McCardItem } from '@/components/resource-catalog/resourceCatalogModel'

function cardFixture(overrides: Partial<McCardItem> = {}): McCardItem {
  return {
    id: 1,
    title: '企业微信侧边栏客服资料订单与话术工作台',
    ownerName: '演示·开发者',
    author: '演示·开发者',
    authorUsernameGradient: false,
    authorUsernameColor: '',
    developer: '',
    developerUsernameGradient: false,
    developerUsernameColor: '',
    description: '把客户资料、历史订单和常用话术放到企业微信侧边栏，客服无需来回切系统。',
    groupTags: {},
    groupTagsById: {},
    tags: ['客服支持', '办公协作', '前端工程', '前端', '移动应用', '网络', '开源'],
    updatedAt: '2026-11-19T15:20:00+08:00',
    sourceUrl: '',
    coverUrl: null,
    coverFailed: false,
    likeCount: 61,
    likedByMe: false,
    likeSubmitting: false,
    originType: 'original',
    originAuthor: null,
    originOrg: null,
    originUrl: null,
    priceFen: 0,
    pricePoints: 0,
    minVersionPriceFen: 0,
    priceLabel: '免费',
    ...overrides,
  }
}

async function renderCard(interactive = true) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', name: 'home', component: { template: '<div />' } }],
  })
  await router.push('/')
  return mount(ResourceCatalogCardItem, {
    props: { card: cardFixture(), interactive },
    global: { plugins: [router] },
  })
}

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('资源目录卡片', () => {
  it('整卡点击和键盘都能进入，详情按钮已移除', async () => {
    const wrapper = await renderCard()

    expect(wrapper.find('.portal-resource-browser__action').exists()).toBe(false)
    expect(wrapper.attributes('role')).toBe('link')
    expect(wrapper.attributes('tabindex')).toBe('0')

    await wrapper.trigger('click')
    await wrapper.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('open')).toHaveLength(2)
    wrapper.unmount()
  })

  it('点赞不触发整卡进入', async () => {
    const wrapper = await renderCard()

    await wrapper.get('.portal-resource-browser__like').trigger('click')
    expect(wrapper.emitted('open')).toBeUndefined()
    wrapper.unmount()
  })

  it('预览态只展示卡面，不声明可点击', async () => {
    const wrapper = await renderCard(false)

    expect(wrapper.attributes('role')).toBeUndefined()
    expect(wrapper.attributes('tabindex')).toBeUndefined()
    await wrapper.trigger('click')
    expect(wrapper.emitted('open')).toBeUndefined()
    wrapper.unmount()
  })
})
