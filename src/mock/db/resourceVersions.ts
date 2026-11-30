import type { McResourceVersionPayload } from '@/api/mcResources'

import { DEV_USERNAME, datetime } from './shared'

function buildVersion(
  id: number,
  resourceId: number,
  version: string,
  note: string,
  daysAgo: number,
  isCurrent = false,
): McResourceVersionPayload {
  return {
    id,
    resource_id: resourceId,
    version,
    resource: `resource-${resourceId}-${version}.zip`,
    note,
    creator: DEV_USERNAME,
    created_at: datetime(-daysAgo, 15, 10),
    is_current: isCurrent,
    price_fen: 0,
    purchasable: false,
  }
}

export const mcResourceVersions: McResourceVersionPayload[] = [
  buildVersion(1, 9001, 'v1.0.0', '首个可用版本：三平台订单拉取与合并。', 20),
  buildVersion(2, 9001, 'v1.1.0', '增加库存对账与差异重算。', 9),
  buildVersion(3, 9001, 'v1.2.0', '订单同步间隔可配置，补充失败重试。', 1, true),
  buildVersion(4, 9002, 'v1.0.0', '审批回调接收与转发。', 14),
  buildVersion(5, 9002, 'v1.1.0', '支持幂等与死信重投。', 3, true),
  buildVersion(6, 9003, 'v1.0.0', '订单提醒与免打扰时段。', 30, true),
  buildVersion(7, 9006, 'v1.0.0', '多维表格与内部系统首次双向同步。', 21),
  buildVersion(8, 9006, 'v1.1.0', '冲突按更新时间合并，补充同步日志。', 5, true),
  buildVersion(9, 9007, 'v1.0.0', '盘点表导出与账面数量比对。', 18, true),
  buildVersion(10, 9013, 'v1.0.0', '部署脚本与环境检查项。', 16),
  buildVersion(11, 9013, 'v1.1.0', '增加一键回滚与灰度发布开关。', 6, true),
  buildVersion(12, 9005, 'v1.0.0', '会议纪要模板与待办提取。', 24, true),
  buildVersion(13, 9008, 'v1.0.0', '工单筛选与批量导出。', 45, true),
  buildVersion(14, 9009, 'v1.0.0', '三家物流轨迹查询适配。', 60, true),
  buildVersion(15, 9010, 'v1.0.0', '合同条款速查与风险提示。', 68, true),
  buildVersion(16, 9011, 'v1.0.0', '报价单多币种导入。', 75, true),
  buildVersion(17, 9012, 'v1.0.0', '发票查验请求与错误码样例。', 86, true),
  buildVersion(18, 9014, 'v1.0.0', '验收清单模板与归档。', 22, true),
  buildVersion(19, 9015, 'v1.0.0', 'OpenAPI 假数据生成。', 82, true),
  buildVersion(20, 9016, 'v1.0.0', '发布检查清单导出。', 94, true),
  buildVersion(21, 9017, 'v1.0.0', '侧边栏客户资料与快捷回复。', 16, true),
  buildVersion(22, 9018, 'v1.0.0', '多平台库存阈值与分级预警。', 33, true),
  buildVersion(23, 9019, 'v1.0.0', '慢查询采集与索引建议。', 50, true),
  buildVersion(24, 9020, 'v1.0.0', '分包加载与体积对比示例。', 25, true),
  buildVersion(25, 9021, 'v1.0.0', '合同到期提醒与续签清单。', 61, true),
  buildVersion(26, 9022, 'v1.0.0', '飞书审批流字段映射与补偿。', 39, true),
  buildVersion(27, 9023, 'v1.0.0', '反馈聚类与情绪统计。', 56, true),
  buildVersion(28, 9024, 'v1.0.0', '多租户权限菜单生成。', 74, true),
  buildVersion(29, 9025, 'v1.0.0', '文档站构建、预览与回滚。', 42, true),
  buildVersion(30, 9026, 'v1.0.0', '发票抬头批量校验。', 29, true),
  buildVersion(31, 9027, 'v1.0.0', '直播排期与开播提醒。', 67, true),
  buildVersion(32, 9028, 'v1.0.0', 'Webhook 签名校验样例。', 20, true),
  buildVersion(33, 9029, 'v1.0.0', '客服知识库检索与引用。', 47, true),
  buildVersion(34, 9030, 'v1.0.0', '退款原因归因看板。', 79, true),
  buildVersion(35, 9031, 'v1.0.0', '埋点事件字典与类型导出。', 35, true),
  buildVersion(36, 9032, 'v1.0.0', '失败告警与重试编排。', 55, true),
  buildVersion(37, 9033, 'v1.0.0', '供应商准入材料清单。', 64, true),
  buildVersion(38, 9034, 'v1.0.0', '私有化部署健康检查。', 89, true),
  buildVersion(39, 9035, 'v1.0.0', '跨系统身份映射与冲突检测。', 71, true),
  buildVersion(40, 9036, 'v1.0.0', '发布公告多模板生成。', 26, true),
]

export function versionsOf(resourceId: number): McResourceVersionPayload[] {
  return mcResourceVersions.filter((item) => item.resource_id === resourceId)
}
