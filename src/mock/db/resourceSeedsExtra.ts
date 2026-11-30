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

/** 第二批资源：覆盖全部类型标签，并补足免费 / 付费、原创 / 转载与团队资源。 */
export const RESOURCE_SEEDS_EXTRA: ResourceSeed[] = [
  {
    id: 9017,
    title: '企业微信侧边栏客服资料订单与话术工作台',
    description:
      '把客户资料、历史订单和常用话术放到企业微信侧边栏，客服无需来回切系统。支持按标签筛选客户，常用回复可一键插入当前会话。',
    updatedDaysAgo: 1,
    createdDaysAgo: 18,
    tags: [TAG_CUSTOMER_SUPPORT, TAG_COLLABORATION, TAG_FRONTEND],
  },
  {
    id: 9018,
    title: '多平台商品库存阈值分级预警与补货机器人',
    description:
      '监控多平台商品库存，低于安全库存时通过企业微信和短信分级预警。支持按仓库、SKU 和活动周期设置阈值，补货任务可自动派给负责人。',
    updatedDaysAgo: 2,
    createdDaysAgo: 35,
    author: MOCK_DEVELOPERS.toolsmith,
    price: { buyoutFen: 1990, priceFen: 1990 },
    copyrightDeclared: true,
    tags: [TAG_ECOMMERCE, TAG_NOTIFICATION, TAG_AUTOMATION],
  },
  {
    id: 9019,
    title: 'PostgreSQL 慢查询巡检执行计划与索引建议',
    description:
      '定时采集 PostgreSQL 慢查询，按执行计划给出索引建议和风险提示。巡检报告包含耗时趋势、锁等待和可回滚的索引脚本。',
    updatedDaysAgo: 3,
    createdDaysAgo: 52,
    author: MOCK_DEVELOPERS.zhang,
    tags: [TAG_BACKEND, TAG_ANALYTICS, TAG_DEVOPS],
  },
  {
    id: 9020,
    title: '小程序分包预下载与首屏资源裁剪优化示例',
    description:
      '演示小程序分包加载、预下载和首屏资源裁剪的完整做法。附带构建配置与体积对比，适合老项目按步骤迁移。',
    updatedDaysAgo: 4,
    createdDaysAgo: 27,
    author: MOCK_DEVELOPERS.mochi,
    tags: [TAG_FRONTEND, TAG_EFFICIENCY, TAG_DOCS_TEMPLATE],
  },
  {
    id: 9021,
    title: '合同到期节点续签材料与负责人提醒清单',
    description:
      '汇总合同到期日、续签负责人和待补材料，提前生成提醒清单。支持按客户等级设置提醒节奏，续签状态可在团队内共享。',
    updatedDaysAgo: 5,
    createdDaysAgo: 63,
    author: MOCK_DEVELOPERS.lin,
    tags: [TAG_DOCS_TEMPLATE, TAG_SECURITY, TAG_NOTIFICATION],
  },
  {
    id: 9022,
    title: '飞书审批流低代码字段映射与失败补偿连接器',
    description:
      '用低代码方式配置飞书审批流与内部系统之间的字段映射和触发条件。支持条件分支、抄送节点和失败补偿，修改流程无需重新发版。',
    updatedDaysAgo: 6,
    createdDaysAgo: 41,
    author: MOCK_DEVELOPERS.toolsmith,
    price: { buyoutFen: 2990, priceFen: 2990 },
    copyrightDeclared: true,
    tags: [TAG_CONNECTOR, TAG_AUTOMATION, TAG_COLLABORATION],
  },
  {
    id: 9023,
    title: '客服反馈应用评论与问卷文本主题聚类模板',
    description:
      '把客服反馈、应用商店评论和问卷文本聚类成主题，自动统计情绪与高频问题。输出可直接用于产品排期，支持按版本和时间段对比。',
    updatedDaysAgo: 7,
    createdDaysAgo: 58,
    author: MOCK_DEVELOPERS.mochi,
    tags: [TAG_AI_ASSISTANT, TAG_ANALYTICS, TAG_CUSTOMER_SUPPORT],
  },
  {
    id: 9024,
    title: '多租户角色数据范围与前端路由权限菜单生成器',
    description:
      '根据角色、租户和数据范围生成后端权限菜单与前端路由配置。支持菜单继承、按钮权限和冲突检查，减少多租户项目的重复配置。',
    updatedDaysAgo: 8,
    createdDaysAgo: 76,
    author: MOCK_DEVELOPERS.chen,
    tags: [TAG_BACKEND, TAG_SECURITY, TAG_FRONTEND],
  },
  {
    id: 9025,
    title: 'Markdown 文档站构建预览与历史版本回滚流水线',
    description:
      '把 Markdown 文档站接入构建、预览和发布流水线，提交后自动生成版本快照。支持死链检查、全文检索和回滚到任意历史版本。',
    updatedDaysAgo: 9,
    createdDaysAgo: 44,
    author: MOCK_DEVELOPERS.lin,
    tags: [TAG_DOCS_TEMPLATE, TAG_DEVOPS, TAG_FRONTEND],
    origin: { type: 'repost', author: '开源文档工具链', org: 'Docs OSS' },
  },
  {
    id: 9026,
    title: '发票抬头税号开户信息批量校验与修正工具',
    description:
      '批量校验发票抬头、税号与开户信息，导入后标出格式错误和重复记录。支持导出修正清单，减少财务逐条核对的时间。',
    updatedDaysAgo: 10,
    createdDaysAgo: 31,
    author: MOCK_DEVELOPERS.zhang,
    tags: [TAG_SECURITY, TAG_DATA_SYNC, TAG_EFFICIENCY],
  },
  {
    id: 9027,
    title: '多平台直播场次主播排期与开播提醒助手',
    description:
      '管理直播场次、主播排期和开播提醒，支持多平台场次汇总。变更排期后会自动通知相关同事，历史场次可复盘观看与成交数据。',
    updatedDaysAgo: 11,
    createdDaysAgo: 69,
    tags: [TAG_ECOMMERCE, TAG_NOTIFICATION, TAG_COLLABORATION],
  },
  {
    id: 9028,
    title: 'Webhook 签名时间戳与重放保护联调调试器',
    description:
      '调试 Webhook 签名、时间戳和重放保护，直接展示服务端校验结果。支持保存多组密钥与请求样例，联调时不用再手写测试脚本。',
    updatedDaysAgo: 12,
    createdDaysAgo: 22,
    author: MOCK_DEVELOPERS.chen,
    tags: [TAG_SECURITY, TAG_TESTING, TAG_BACKEND],
  },
  {
    id: 9029,
    title: '客服话术产品文档与历史工单知识库检索插件',
    description:
      '把客服话术、产品文档和历史工单建成可检索的知识库，回答时给出引用来源。支持按业务线隔离权限，未命中时会提示补充知识。',
    updatedDaysAgo: 13,
    createdDaysAgo: 49,
    author: MOCK_DEVELOPERS.mochi,
    price: { points: 800 },
    copyrightDeclared: true,
    tags: [TAG_CUSTOMER_SUPPORT, TAG_AI_ASSISTANT, TAG_EFFICIENCY],
  },
  {
    id: 9030,
    title: '订单退款原因类目与责任团队归因分析看板',
    description:
      '按退款原因、商品类目和客户分层统计退款，定位高发环节与责任团队。看板支持按周对比，并能下钻到具体订单和售后记录。',
    updatedDaysAgo: 14,
    createdDaysAgo: 81,
    tags: [TAG_ECOMMERCE, TAG_ANALYTICS, TAG_CUSTOMER_SUPPORT],
  },
  {
    id: 9031,
    title: '前端埋点事件字典字段说明与类型生成器',
    description:
      '从埋点方案生成前端事件字典、字段说明和校验规则。支持导出 TypeScript 类型与测试样例，减少产品和开发对字段口径的来回确认。',
    updatedDaysAgo: 15,
    createdDaysAgo: 37,
    author: MOCK_DEVELOPERS.lin,
    tags: [TAG_FRONTEND, TAG_ANALYTICS, TAG_DOCS_TEMPLATE],
  },
  {
    id: 9032,
    title: '定时任务失败重试升级与值班告警编排模板',
    description:
      '编排定时任务的失败告警、重试和升级路径，支持企业微信、邮件与短信通道。模板包含静默期、值班表和故障复盘记录。',
    updatedDaysAgo: 16,
    createdDaysAgo: 57,
    author: MOCK_DEVELOPERS.zhang,
    tags: [TAG_AUTOMATION, TAG_DEVOPS, TAG_NOTIFICATION],
  },
  {
    id: 9033,
    title: '供应商准入资质证照结算与合规材料清单',
    description:
      '整理供应商准入所需的营业执照、资质证书、结算信息和合规声明。清单支持按供应商类型裁剪，缺失材料会自动生成待办。',
    updatedDaysAgo: 17,
    createdDaysAgo: 66,
    author: MOCK_DEVELOPERS.toolsmith,
    tags: [TAG_DOCS_TEMPLATE, TAG_SECURITY, TAG_COLLABORATION],
    origin: { type: 'repost', author: '采购合规手册', org: '企业服务开源组' },
  },
  {
    id: 9034,
    title: '私有化多节点部署依赖证书与数据目录巡检脚本',
    description:
      '检查私有化部署环境的依赖、端口、证书和数据目录，输出可执行的修复建议。支持离线环境与多节点集群，巡检结果可导出归档。',
    updatedDaysAgo: 18,
    createdDaysAgo: 91,
    author: MOCK_DEVELOPERS.chen,
    team: { id: 1 },
    price: { buyoutFen: 4900, priceFen: 4900 },
    copyrightDeclared: true,
    tags: [TAG_DEVOPS, TAG_BACKEND, TAG_TESTING],
  },
  {
    id: 9035,
    title: 'OA CRM 与内部账号跨系统用户身份映射表',
    description:
      '把 OA、CRM 和内部账号体系中的用户身份映射到统一账号，支持批量导入与冲突检测。映射结果可供权限、审计和消息系统共用。',
    updatedDaysAgo: 19,
    createdDaysAgo: 73,
    tags: [TAG_DATA_SYNC, TAG_SECURITY, TAG_BACKEND],
  },
  {
    id: 9036,
    title: '客户客服与内部团队多版本发布公告生成器',
    description:
      '根据版本变更和修复清单生成发布公告，支持面向客户、客服和内部团队的多套模板。公告可导出 Markdown，并自动附带升级注意事项。',
    updatedDaysAgo: 20,
    createdDaysAgo: 28,
    author: MOCK_DEVELOPERS.lin,
    tags: [TAG_DOCS_TEMPLATE, TAG_AUTOMATION, TAG_NOTIFICATION],
  },
]
