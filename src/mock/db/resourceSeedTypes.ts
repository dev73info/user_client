import type { McResourcePayload } from '@/api/mcResources'

import { DEV_NICKNAME, DEV_USERNAME } from './shared'

/** 资源种子里的标签：id / 名称 / 别名，与 `db/tags.ts` 的标签树保持一致。 */
export type ResourceSeedTag = {
  id: number
  name: string
  alias: string
}

/** 一条资源的种子参数：能少写就少写，其余走默认值。 */
export type ResourceSeed = {
  id: number
  title: string
  description: string
  visibility?: McResourcePayload['visibility']
  /** 最近更新在几天前 */
  updatedDaysAgo: number
  createdDaysAgo?: number
  requirementCode?: string | null
  author?: { username: string; nickname: string }
  tags?: ReadonlyArray<ResourceSeedTag>
  /** 团队资源：归属团队并挂到团队名下 */
  team?: { id: number }
  origin?: { type: 'original' | 'repost'; author?: string | null; org?: string | null }
  price?: { buyoutFen?: number; priceFen?: number; points?: number }
  copyrightDeclared?: boolean
}

/**
 * 演示用的开发者名录：门户贡献榜、卡片作者名都从这里取，别在别处再写一份用户名。
 * 用户名沿用 mock 里已有的演示账号（邀请榜里的 toolsmith_demo / zhang_demo）。
 */
export const MOCK_DEVELOPERS = {
  dev: { username: DEV_USERNAME, nickname: DEV_NICKNAME },
  toolsmith: { username: 'toolsmith_demo', nickname: '柒参演示·铁匠' },
  zhang: { username: 'zhang_demo', nickname: '柒参演示·小张' },
  mochi: { username: 'mochi_dev', nickname: '柒参演示·麻薯' },
  lin: { username: 'lin_demo', nickname: '柒参演示·林可' },
  chen: { username: 'chen_demo', nickname: '柒参演示·陈默' },
} as const
