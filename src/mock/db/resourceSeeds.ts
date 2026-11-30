import type { ResourceSeed } from './resourceSeedTypes'
import { RESOURCE_EXTRA_TAGS } from './resourceSeedExtraTags'
import { RESOURCE_SEEDS_CORE } from './resourceSeedsCore'
import { RESOURCE_SEEDS_EXTRA } from './resourceSeedsExtra'

function withExtraTags(seed: ResourceSeed): ResourceSeed {
  const tags = [...(seed.tags ?? []), ...(RESOURCE_EXTRA_TAGS[seed.id] ?? [])]
  return {
    ...seed,
    tags: Array.from(new Map(tags.map((tag) => [tag.id, tag])).values()),
  }
}

/** 门户资源 mock 的全量种子：两批合起来覆盖 16 个类型标签。 */
export const RESOURCE_SEEDS: ResourceSeed[] = [...RESOURCE_SEEDS_CORE, ...RESOURCE_SEEDS_EXTRA].map(
  withExtraTags,
)
