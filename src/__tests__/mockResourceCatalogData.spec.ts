import { describe, expect, it } from 'vitest'

import type { components } from '@/api/generated/schema'

import { MOCK_RESOURCE_PLATFORM, mcResources, mcResourceVersions } from '@/mock/db/resources'
import { mockTagGroups } from '@/mock/db/tags'

type TagGroup = components['schemas']['TagGroupResponse']

/**
 * 门户资源 mock 的数据覆盖度。
 *
 * 首页与资源目录同时依赖标题、简介、多分组标签和版本；标签树按生产接口的专区 / 二级分区 /
 * 筛选分组三层结构落数据，这里只钉数据约束，不渲染组件。
 */
describe('门户资源 mock 数据覆盖度', () => {
  const published = mcResources.filter((resource) => resource.visibility === 'published')
  const tree = mockTagGroups()
  const programRoot = tree.find((group) => group.alias === 'group-12')
  const programEntry = programRoot?.child_groups.find((group) => group.alias === 'software')
  const typeGroup = programEntry?.child_groups.find((group) => group.alias === 'type')
  const typeTags = typeGroup?.items ?? []

  function walk(groups: TagGroup[]): TagGroup[] {
    return groups.flatMap((group) => [group, ...walk(group.child_groups)])
  }

  const allGroups = walk(tree)
  const groupNames = new Set(allGroups.map((group) => group.name))
  const itemGroupId = new Map(
    allGroups.flatMap((group) => group.items.map((item) => [item.id, group.id] as const)),
  )

  it('根分区按生产结构提供四个专区，默认排在程序开发', () => {
    expect(tree.map((group) => group.alias)).toEqual([
      'group-12',
      'minecraft',
      'group-14',
      'group-229',
    ])
  })

  it('标签树至少包含 250 个生产标签，并带各类筛选分组', () => {
    expect(itemGroupId.size).toBeGreaterThanOrEqual(250)
    for (const name of [
      '适用端',
      '版本',
      '加载器',
      '类别',
      '领域',
      '性质',
      '开源协议',
      '工具',
      '编程语言',
      '技术栈',
      '美工',
      '设定集',
    ]) {
      expect(groupNames.has(name), `缺少生产分组「${name}」`).toBe(true)
    }
  })

  it('已发布资源不少于 30 条，标题不重复、长度接近生产且都落在程序二级分区', () => {
    expect(published.length).toBeGreaterThanOrEqual(30)
    expect(new Set(published.map((resource) => resource.title)).size).toBe(published.length)
    expect(
      published.every((resource) => resource.title.length >= 16),
      '存在过短的资源标题',
    ).toBe(true)
    expect(published.every((resource) => resource.platform === MOCK_RESOURCE_PLATFORM)).toBe(true)
  })

  it('16 个业务类型标签都有已发布资源命中', () => {
    expect(typeTags).toHaveLength(16)
    const usedTagIds = new Set(
      published.flatMap((resource) =>
        resource.tag_selections.flatMap((selection) => selection.tag_ids),
      ),
    )
    for (const tag of typeTags) {
      expect(usedTagIds.has(tag.id), `标签「${tag.name}」没有资源命中`).toBe(true)
    }
  })

  it('每条已发布资源有 8-10 个标签、至少三个分组和完整简介', () => {
    for (const resource of published) {
      const tagCount = resource.tag_selections.reduce(
        (total, selection) => total + selection.tag_ids.length,
        0,
      )
      expect(tagCount, `${resource.title} 的标签不足`).toBeGreaterThanOrEqual(8)
      expect(tagCount, `${resource.title} 的标签过多`).toBeLessThanOrEqual(10)
      expect(
        resource.tag_selections.length,
        `${resource.title} 的标签分组不足`,
      ).toBeGreaterThanOrEqual(3)
      expect(resource.description.length, `${resource.title} 的简介过短`).toBeGreaterThanOrEqual(40)
      expect(
        mcResourceVersions.some((version) => version.resource_id === resource.id),
        `${resource.title} 没有版本`,
      ).toBe(true)
    }
  })

  it('每条标签选择都能在树里找到同组标签', () => {
    for (const resource of mcResources) {
      for (const selection of resource.tag_selections) {
        expect(selection.group_path.length, `${resource.title} 的分组路径不完整`).toBe(3)
        expect(selection.group_path[selection.group_path.length - 1]).toBe(selection.group_name)
        for (const tagId of selection.tag_ids) {
          expect(itemGroupId.get(tagId), `${resource.title} 的标签 ${tagId} 不在树里`).toBe(
            selection.group_id,
          )
        }
      }
    }
  })

  it('付费、转载与团队资源都有样例', () => {
    expect(
      published.some((resource) => resource.buyout_price_fen > 0 || resource.price_points > 0),
    ).toBe(true)
    expect(published.some((resource) => resource.origin_type === 'repost')).toBe(true)
    expect(published.some((resource) => resource.ownership_type === 'team')).toBe(true)
  })
})
