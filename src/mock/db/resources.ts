import type { McResourcePayload } from '@/api/mcResources'

import { RESOURCE_SEEDS } from './resourceSeeds'
import { TAG_EFFICIENCY } from './resourceSeedTags'
import { MOCK_DEVELOPERS, type ResourceSeed } from './resourceSeedTypes'
import { iso } from './shared'
import { mockTagGroupMeta, type MockTagGroupMeta } from './tags'

export { MOCK_DEVELOPERS } from './resourceSeedTypes'
export { mcResourceVersions, versionsOf } from './resourceVersions'

/** 资源 mock 统一落在生产「程序」二级分区。 */
export const MOCK_RESOURCE_PLATFORM = '程序'

/**
 * 按标签所在分组生成 `tag_selections`。
 *
 * 生产接口里一条资源会同时带「领域 / 性质 / 开源协议 / 工具 / 编程语言」等多组标签，
 * 左侧筛选才能按组命中；这里不再把所有标签塞进单一的「类型」组。
 */
function tagSelectionsOf(tags: ReadonlyArray<{ id: number; name: string; alias: string }>) {
  const grouped = new Map<
    number,
    {
      meta: MockTagGroupMeta
      tags: Array<{ id: number; name: string; alias: string }>
    }
  >()

  for (const tag of tags) {
    const meta = mockTagGroupMeta(tag.id)
    if (!meta) {
      throw new Error(`资源标签没有对应分组：${tag.name}(${tag.id})`)
    }
    const bucket = grouped.get(meta.group_id)
    if (bucket) {
      bucket.tags.push(tag)
    } else {
      grouped.set(meta.group_id, { meta, tags: [tag] })
    }
  }

  return Array.from(grouped.values()).map(({ meta, tags: groupTags }) => ({
    group_id: meta.group_id,
    group_name: meta.group_name,
    group_alias: meta.group_alias,
    group_path: meta.group_path,
    group_path_aliases: meta.group_path_aliases,
    tag_ids: groupTags.map((tag) => tag.id),
    tag_names: groupTags.map((tag) => tag.name),
    tag_aliases: groupTags.map((tag) => tag.alias),
  }))
}

function buildResource(seed: ResourceSeed): McResourcePayload {
  const author = seed.author ?? MOCK_DEVELOPERS.dev
  const tags = seed.tags ?? [TAG_EFFICIENCY]
  return {
    id: seed.id,
    creator: author.username,
    ownership_type: seed.team ? 'team' : 'individual',
    team_id: seed.team?.id ?? null,
    requirement_id: seed.requirementCode ?? null,
    platform: MOCK_RESOURCE_PLATFORM,
    title: seed.title,
    author: author.nickname,
    description: seed.description,
    tag_selections: tagSelectionsOf(tags),
    file_name: `${seed.title}.zip`,
    source_url: '',
    cover_url: null,
    docs_url: null,
    visibility: seed.visibility ?? 'published',
    release_note: null,
    origin_type: seed.origin?.type ?? 'original',
    origin_author: seed.origin?.author ?? null,
    origin_url: null,
    origin_org: seed.origin?.org ?? null,
    origin_note: null,
    buyout_price_fen: seed.price?.buyoutFen ?? 0,
    price_fen: seed.price?.priceFen ?? 0,
    price_points: seed.price?.points ?? 0,
    copyright_declared: seed.copyrightDeclared ?? false,
    copyright_declared_at: seed.copyrightDeclared ? iso(-seed.updatedDaysAgo, 12, 0) : null,
    purchased_by_me: false,
    created_at: iso(-(seed.createdDaysAgo ?? 40), 9, 0),
    updated_at: iso(-seed.updatedDaysAgo, 15, 20),
    promo_share_bps: 0,
  }
}

export const mcResources: McResourcePayload[] = RESOURCE_SEEDS.map(buildResource)

/** 团队名下的资源：团队资源页与门户「活跃团队」榜单看的是同一批。 */
export const mcTeamOwnedResources: McResourcePayload[] = mcResources.filter(
  (item) => item.ownership_type === 'team',
)
