import type { components } from '@/api/generated/schema'

import { MOCK_TYPE_TAGS, PRODUCTION_TAG_ROOTS } from './tagTreeProduction'
import type { TagGroupSpec, TagItemSpec } from './tagTreeSpec'

type TagGroup = components['schemas']['TagGroupResponse']

export type MockTag = {
  id: number
  name: string
  alias: string
}

export type MockTagGroupMeta = {
  group_id: number
  group_name: string
  group_alias: string
  group_path: string[]
  group_path_aliases: string[]
}

const TYPE_GROUP_SPEC: TagGroupSpec = {
  id: 1201,
  name: '类型',
  alias: 'type',
  sort: 6,
  children: [],
  tags: MOCK_TYPE_TAGS,
}

function withMockTypeGroup(roots: TagGroupSpec[]): TagGroupSpec[] {
  return roots.map((root) => {
    if (root.id !== 5) {
      return root
    }
    return {
      ...root,
      children: (root.children ?? []).map((entry) =>
        entry.id === 14
          ? { ...entry, children: [...(entry.children ?? []), TYPE_GROUP_SPEC] }
          : entry,
      ),
    }
  })
}

const MOCK_ROOTS = withMockTypeGroup(PRODUCTION_TAG_ROOTS)
const MOCK_TAG_GROUP_BY_TAG_ID = new Map<number, MockTagGroupMeta>()
const PROGRAM_TAG_BY_NAME = new Map<string, MockTag>()
const PROGRAM_FILTER_GROUP_IDS = new Set([21, 31, 36, 40, 41])

function buildGroup(
  spec: TagGroupSpec,
  parentId: number | null,
  path: string[],
  aliasPath: string[],
): TagGroup {
  const nextPath = [...path, spec.name]
  const nextAliasPath = [...aliasPath, spec.alias]
  const meta: MockTagGroupMeta = {
    group_id: spec.id,
    group_name: spec.name,
    group_alias: spec.alias,
    group_path: nextPath,
    group_path_aliases: nextAliasPath,
  }
  const items = (spec.tags ?? []).map((tag: TagItemSpec, index) => {
    MOCK_TAG_GROUP_BY_TAG_ID.set(tag.id, meta)
    if (PROGRAM_FILTER_GROUP_IDS.has(spec.id)) {
      PROGRAM_TAG_BY_NAME.set(tag.name, tag)
    }
    return {
      id: tag.id,
      group_id: spec.id,
      name: tag.name,
      alias: tag.alias,
      sort_order: index + 1,
    }
  })

  return {
    id: spec.id,
    name: spec.name,
    alias: spec.alias,
    sort_order: spec.sort,
    parent_group_id: parentId,
    child_groups: [...(spec.children ?? [])]
      .sort((left, right) => left.sort - right.sort)
      .map((child) => buildGroup(child, spec.id, nextPath, nextAliasPath)),
    items,
  }
}

const MOCK_TREE = MOCK_ROOTS.sort((left, right) => left.sort - right.sort).map((spec) =>
  buildGroup(spec, null, [], []),
)

export function mockTagGroups(): TagGroup[] {
  return MOCK_TREE
}

export function mockTagGroupMeta(tagId: number): MockTagGroupMeta | undefined {
  return MOCK_TAG_GROUP_BY_TAG_ID.get(tagId)
}

/** 按生产标签名取「程序」子树里的标签；找不到直接抛错，免得 mock 数据静默少标签。 */
export function mockProgramTag(name: string): MockTag {
  const tag = PROGRAM_TAG_BY_NAME.get(name)
  if (!tag) {
    throw new Error(`生产标签不存在于「程序」子树：${name}`)
  }
  return tag
}
