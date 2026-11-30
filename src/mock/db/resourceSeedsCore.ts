import { MOCK_DEVELOPERS, type ResourceSeed } from './resourceSeedTypes'
import {
  TAG_AI_ASSISTANT,
  TAG_ANALYTICS,
  TAG_AUTOMATION,
  TAG_BACKEND,
  TAG_COLLABORATION,
  TAG_CONNECTOR,
  TAG_CUSTOMER_SUPPORT,
  TAG_DATA_SYNC,
  TAG_DEVOPS,
  TAG_DOCS_TEMPLATE,
  TAG_ECOMMERCE,
  TAG_EFFICIENCY,
  TAG_FRONTEND,
  TAG_NOTIFICATION,
  TAG_SECURITY,
  TAG_TESTING,
} from './resourceSeedTags'

/** 首批资源：需求交付沉淀、团队模板与常用连接器。 */
export const RESOURCE_SEEDS_CORE: ResourceSeed[] = [
  {
    id: 9001,
    title: '跨境电商多平台订单同步与库存金额对账插件',
    description:
      '把 Amazon、Shopify、TikTok Shop 的订单聚合到一张表，自动校验库存与金额差异。支持按店铺、站点和结算周期筛选，对账结果可直接导出。',
    updatedDaysAgo: 2,
    requirementCode: 'REQ-20260907-0051',
    tags: [TAG_ECOMMERCE, TAG_DATA_SYNC, TAG_CONNECTOR],
  },
  {
    id: 9002,
    title: '企业微信审批回调与内部工单财务系统连接器',
    description:
      '接收企业微信审批回调并转发到内部工单、财务和消息系统，内置幂等、重试与死信队列。审批链路和失败原因都能在日志里追溯。',
    updatedDaysAgo: 4,
    requirementCode: 'REQ-20260828-0042',
    tags: [TAG_CONNECTOR, TAG_COLLABORATION, TAG_AUTOMATION],
  },
  {
    id: 9003,
    title: '小程序订单状态变更推送与企业微信提醒机器人',
    description:
      '订单状态变更后推送到企业微信，支持免打扰时段、多人接收和失败重试。模板可按店铺配置，退款与超时订单也能单独提醒。',
    updatedDaysAgo: 6,
    price: { buyoutFen: 990, priceFen: 990 },
    copyrightDeclared: true,
    tags: [TAG_NOTIFICATION, TAG_ECOMMERCE, TAG_AUTOMATION],
  },
  {
    id: 9004,
    title: '连锁门店经营日报周报与门店排行看板模板',
    description:
      '通用门店经营看板模板，包含日报、周报、门店排行和导出。指标口径与常见 POS 字段对齐，接入后可以直接替换演示数据。',
    visibility: 'review',
    updatedDaysAgo: 1,
    tags: [TAG_ANALYTICS, TAG_DOCS_TEMPLATE, TAG_EFFICIENCY],
  },
  {
    id: 9005,
    title: '长会议录音转写摘要与待办负责人整理助手',
    description:
      '把录音转写文本整理成结论、待办和负责人，输出可直接分发的会议纪要。支持自定义模板，长会议会按议题自动分段。',
    updatedDaysAgo: 3,
    createdDaysAgo: 26,
    author: MOCK_DEVELOPERS.mochi,
    tags: [TAG_AI_ASSISTANT, TAG_EFFICIENCY, TAG_COLLABORATION],
  },
  {
    id: 9006,
    title: '飞书多维表格与内部业务系统双向同步器',
    description:
      '飞书多维表格与内部系统双向同步，冲突按更新时间优先合并。支持字段映射、批量回填和同步日志，适合运营表与业务库共用。',
    updatedDaysAgo: 5,
    createdDaysAgo: 33,
    author: MOCK_DEVELOPERS.toolsmith,
    tags: [TAG_CONNECTOR, TAG_DATA_SYNC, TAG_COLLABORATION],
    requirementCode: 'REQ-20260912-0063',
  },
  {
    id: 9007,
    title: '多仓库库存盘点差异核对与调整建议脚本',
    description:
      '按仓库导出盘点表，与账面数量比对后生成差异清单和调整建议。支持多次盘点结果合并，异常 SKU 会单独标记。',
    updatedDaysAgo: 7,
    createdDaysAgo: 45,
    author: MOCK_DEVELOPERS.zhang,
    tags: [TAG_ECOMMERCE, TAG_DATA_SYNC, TAG_EFFICIENCY],
    requirementCode: 'REQ-20260912-0063',
  },
  {
    id: 9008,
    title: '客服工单批量筛选导出与满意度复盘工具',
    description:
      '按筛选条件批量导出客服工单，包含处理时长、满意度和退款关联字段。导出文件保留原始工单号，方便后续复盘与抽检。',
    updatedDaysAgo: 9,
    createdDaysAgo: 52,
    tags: [TAG_CUSTOMER_SUPPORT, TAG_EFFICIENCY, TAG_DATA_SYNC],
    requirementCode: 'REQ-20260916-0069',
  },
  {
    id: 9009,
    title: '顺丰京东物流菜鸟轨迹查询统一接入示例',
    description:
      '统一顺丰、京东物流和菜鸟的轨迹查询接口，返回同一套轨迹结构。示例包含签名、缓存和异常重试，接入后可直接替换渠道。',
    updatedDaysAgo: 11,
    createdDaysAgo: 61,
    author: MOCK_DEVELOPERS.zhang,
    tags: [TAG_CONNECTOR, TAG_ECOMMERCE, TAG_BACKEND],
  },
  {
    id: 9010,
    title: '企业合同关键条款付款节点与风险速查表',
    description:
      '按合同类型整理关键条款、付款节点和常见风险点，供商务与财务快速查阅。附带的检查清单可以直接用于合同评审。',
    updatedDaysAgo: 13,
    createdDaysAgo: 70,
    author: MOCK_DEVELOPERS.toolsmith,
    tags: [TAG_DOCS_TEMPLATE, TAG_SECURITY, TAG_EFFICIENCY],
    origin: { type: 'repost', author: '开源法务手册', org: '法务开源社区' },
  },
  {
    id: 9011,
    title: '多币种阶梯价报价单批量导入与校验模板',
    description:
      '按标准报价单模板批量导入商品、阶梯价和多币种价格。导入前会校验重复 SKU 与缺失税率，错误行可单独修正。',
    updatedDaysAgo: 15,
    createdDaysAgo: 77,
    author: MOCK_DEVELOPERS.mochi,
    tags: [TAG_ECOMMERCE, TAG_DATA_SYNC, TAG_DOCS_TEMPLATE],
  },
  {
    id: 9012,
    title: '财务发票抬头查验签名流程与错误码样例',
    description:
      '对接发票查验接口的请求示例、签名流程和错误码对照表。包含抬头校验、重复查验和结果缓存，便于财务系统快速接入。',
    updatedDaysAgo: 18,
    createdDaysAgo: 88,
    tags: [TAG_CONNECTOR, TAG_SECURITY, TAG_BACKEND],
    requirementCode: 'REQ-20260910-0058',
  },
  {
    id: 9013,
    title: '前端灰度部署产物校验与一键回滚脚本',
    description:
      '柒叁工作室沉淀的前端部署脚本，包含环境检查、构建产物校验和一键回滚。支持灰度发布开关，失败时会自动保留上一版。',
    updatedDaysAgo: 6,
    createdDaysAgo: 40,
    team: { id: 1 },
    tags: [TAG_DEVOPS, TAG_FRONTEND, TAG_AUTOMATION],
    requirementCode: 'REQ-20260805-0017',
  },
  {
    id: 9014,
    title: '功能数据权限与交付物需求验收清单模板',
    description:
      '团队通用的需求验收清单模板，按功能、数据、权限和交付物逐项核对。每项都能填写结论与证据，验收完成后可直接归档。',
    updatedDaysAgo: 10,
    createdDaysAgo: 24,
    team: { id: 1 },
    tags: [TAG_DOCS_TEMPLATE, TAG_COLLABORATION, TAG_EFFICIENCY],
  },
  {
    id: 9015,
    title: 'OpenAPI 接口联调 Mock 数据生成与复现工具',
    description:
      '按 OpenAPI 片段生成联调用的假数据，支持固定随机种子复现。覆盖分页、枚举、空值和嵌套对象，前后端可以共用同一份样例。',
    updatedDaysAgo: 19,
    createdDaysAgo: 84,
    author: MOCK_DEVELOPERS.lin,
    tags: [TAG_TESTING, TAG_BACKEND, TAG_EFFICIENCY],
  },
  {
    id: 9016,
    title: '版本发布前代码配置数据与回滚检查清单',
    description:
      '按项目类型生成发布前检查清单，覆盖代码、配置、数据和回滚预案。清单可导出为 Markdown，也能作为发布单附件留档。',
    updatedDaysAgo: 21,
    createdDaysAgo: 96,
    author: MOCK_DEVELOPERS.chen,
    tags: [TAG_DEVOPS, TAG_DOCS_TEMPLATE, TAG_AUTOMATION],
  },
]
