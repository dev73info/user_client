import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import type { PublicMcResourceItem } from '@/api/resources'
import SpotlightResourceSection from '@/components/home/SpotlightResourceSection.vue'
import { resolveSpotlightPageSize } from '@/composables/useSpotlightPagination'
import { publicResourceFixture as resourceFixture } from './homeSpotlightFixtures'

/**
 * 首页「免费资源」整块（R047 从 `views/HomeView.vue` 拆出）。
 *
 * 重点钉住搬迁里最容易静默坏掉的三处：
 * - **分页每页 8 张**：栅格条数、页码数量、下一/上一页的翻动结果；
 * - **点赞不回带 open**：按钮的 `.stop` 挡的是外层卡片的 `@click`，两者搬进同一组件后
 *   层级变了 —— 一旦冒泡漏过去，用户点一次赞会同时被带去资源详情；
 * - **封面兜底**：资源没有封面时渲染首字占位块而不是碎图。
 *
 * 组件只回抛事件（`open` / `like` / `more`），请求与跳转都在父级，这里不 mock 任何 api。
 */

function renderSection(resources: PublicMcResourceItem[], likeSubmittingIds = new Set<number>()) {
  return mount(SpotlightResourceSection, {
    props: { resources, likeSubmittingIds },
  })
}

describe('SpotlightResourceSection 精选资源区', () => {
  it('每页条数按栅格列数向上取整，3 列时用 9 条填满 3 行', () => {
    expect(resolveSpotlightPageSize(3)).toBe(9)
    expect(resolveSpotlightPageSize(2)).toBe(8)
    expect(resolveSpotlightPageSize(1)).toBe(8)
  })

  it('12 条资源只渲染第一页 8 张卡，并给出两个页码', () => {
    const resources = Array.from({ length: 12 }, (_, index) => resourceFixture({ id: index + 1 }))
    const wrapper = renderSection(resources)

    expect(wrapper.findAll('.portal-spotlight-card')).toHaveLength(8)
    expect(wrapper.findAll('.portal-pagination__page').map((node) => node.text())).toEqual([
      '1',
      '2',
    ])
    expect(wrapper.find('.portal-pagination').attributes('aria-label')).toBe('免费资源分页')
  })

  it('点「下一页」翻到第 2 页只剩 4 张；「上一页」回到 8 张并落在第 1 页', async () => {
    const resources = Array.from({ length: 12 }, (_, index) => resourceFixture({ id: index + 1 }))
    const wrapper = renderSection(resources)

    const [prev, next] = wrapper.findAll('.portal-pagination__nav')
    // 第一页时「上一页」禁用：翻页边界与 `goPage` 的越界判断一致。
    expect(prev!.attributes('disabled')).toBeDefined()

    await next!.trigger('click')
    expect(wrapper.findAll('.portal-spotlight-card')).toHaveLength(4)
    expect(wrapper.find('.portal-pagination__page.is-active').text()).toBe('2')

    await wrapper.findAll('.portal-pagination__nav')[0]!.trigger('click')
    expect(wrapper.findAll('.portal-spotlight-card')).toHaveLength(8)
    expect(wrapper.find('.portal-pagination__page.is-active').text()).toBe('1')
  })

  it('点赞只回抛一次 like，且不夹带 open（.stop 仍挡住卡片点击）', async () => {
    const wrapper = renderSection([resourceFixture({ id: 7, like_count: 3 })])

    await wrapper.find('.portal-spotlight-card__likes').trigger('click')

    const likes = wrapper.emitted('like')
    expect(likes).toHaveLength(1)
    // 双触发的判据：点赞那次点击没有被当成卡片点击。
    expect(wrapper.emitted('open')).toBeUndefined()
    expect((likes![0]![0] as { resourceId: number }).resourceId).toBe(7)
  })

  it('点卡片回抛 open；提交中的点赞按钮置灰', async () => {
    const wrapper = renderSection([resourceFixture({ id: 9 })], new Set([9]))

    expect(wrapper.find('.portal-spotlight-card__likes').attributes('disabled')).toBeDefined()
    await wrapper.find('.portal-spotlight-card').trigger('click')

    const opens = wrapper.emitted('open')
    expect(opens).toHaveLength(1)
    expect((opens![0]![0] as { resourceId: number }).resourceId).toBe(9)
  })

  it('点下载量只回抛 download，不夹带 open', async () => {
    const wrapper = renderSection([resourceFixture({ id: 8, download_count: 12 })])

    await wrapper.find('.portal-spotlight-card__stat--download').trigger('click')

    const downloads = wrapper.emitted('download')
    expect(downloads).toHaveLength(1)
    expect(wrapper.emitted('open')).toBeUndefined()
    expect((downloads![0]![0] as { resourceId: number }).resourceId).toBe(8)
  })

  it('没有封面时回落首字占位块；「更多免费资源」回抛 more', async () => {
    const wrapper = renderSection([resourceFixture({ id: 3, title: 'vanilla 整合' })])

    expect(wrapper.find('.portal-spotlight-card__cover-img').exists()).toBe(false)
    expect(wrapper.find('.portal-spotlight-card__cover-text').text()).toBe('V')

    await wrapper.find('.portal-link-btn').trigger('click')
    expect(wrapper.emitted('more')).toHaveLength(1)
  })

  it('卡片标签不截断，资源佩戴多少个就渲染多少个', () => {
    const tags = ['后端', '数据库', '脚本工具', '开源', 'MIT', 'Docker', 'TypeScript']
    const wrapper = renderSection([
      resourceFixture({
        id: 6,
        tag_selections: [
          {
            group_id: 1,
            group_name: '标签',
            group_path: ['程序开发', '程序', '标签'],
            tag_ids: tags.map((_, index) => index + 1),
            tag_names: tags,
          },
        ],
      }),
    ])

    expect(
      wrapper.findAll('.portal-spotlight-card__meta-row .portal-tag').map((node) => node.text()),
    ).toEqual(tags)
    expect(wrapper.get('.portal-spotlight-card__body h3').attributes('title')).toBe('资源 6')
    expect(wrapper.get('.portal-spotlight-card__body p').attributes('title')).toBeTruthy()
    expect(wrapper.get('.portal-spotlight-card__meta-row').attributes('title')).toBe(
      tags.join('、'),
    )
  })

  it('精选角标是金星 + 「精选」文字，普通资源也进入同一列表', () => {
    const wrapper = renderSection([
      resourceFixture({ id: 1, title: '普通资源', is_featured: false }),
      resourceFixture({ id: 2, title: '精选资源', is_featured: true }),
    ])

    expect(wrapper.get('.portal-section h2').text()).toBe('免费资源')
    expect(wrapper.findAll('.portal-spotlight-card')).toHaveLength(2)
    const mark = wrapper.get('.portal-spotlight-card__mark')
    expect(mark.text()).toBe('精选')
    expect(mark.attributes('aria-label')).toBe('精选')
    expect(mark.find('svg').exists()).toBe(true)
  })

  it('原创不显示角标；转载角标放在点赞左侧', () => {
    const original = renderSection([resourceFixture({ id: 4, origin_type: 'original' })])
    const repost = renderSection([resourceFixture({ id: 5, origin_type: 'repost' })])

    expect(
      original.find('.portal-spotlight-card__cover-tags .portal-spotlight-card__origin').exists(),
    ).toBe(false)
    expect(original.find('.portal-spotlight-card__origin').exists()).toBe(false)

    const engagement = repost.get('.portal-spotlight-card__engagement')
    expect(engagement.get('.portal-spotlight-card__origin').text()).toBe('转载')
    expect(
      engagement.element.firstElementChild?.classList.contains('portal-spotlight-card__origin'),
    ).toBe(true)
    expect(engagement.find('.portal-spotlight-card__likes').exists()).toBe(true)
  })

  it('没有资源时只显示空态，不渲染栅格与分页', () => {
    const wrapper = renderSection([])

    expect(wrapper.find('.portal-spotlight-grid').exists()).toBe(false)
    expect(wrapper.find('.portal-pagination').exists()).toBe(false)
    expect(wrapper.find('.portal-empty-state').text()).toContain('暂无免费资源')
  })
})
