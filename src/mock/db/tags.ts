/**
 * 资源标签树（契约 `TagGroupResponse[]`）。
 *
 * 根 = 专区、子 = 二级分区、孙 = 筛选分组；生产结构与标签快照在
 * `tagTreeProduction.ts`，树构建与资源标签定位在 `tagTreeMock.ts`。
 * 门户资源页的专区 / 二级分区 / 左侧筛选都从这棵树算出来（经 tags-wasm 的 `process_tags`）。
 */

export {
  mockProgramTag,
  mockTagGroupMeta,
  mockTagGroups,
  type MockTag,
  type MockTagGroupMeta,
} from './tagTreeMock'
