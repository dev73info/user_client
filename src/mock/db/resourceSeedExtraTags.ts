import type { ResourceSeedTag } from './resourceSeedTypes'
import { mockProgramTag } from './tags'

/**
 * 每条资源在三个业务类型标签之外，再补 5-7 个生产「程序」标签。
 *
 * 标签按资源内容从生产的 `领域 / 性质 / 开源协议 / 工具 / 编程语言` 五组里挑，
 * 让卡片的 5 枚标签和资源目录的完整标签行都覆盖多分组，而不是只有一个「类型」。
 */
function tags(...names: string[]): ResourceSeedTag[] {
  return names.map(mockProgramTag)
}

export const RESOURCE_EXTRA_TAGS: Record<number, ResourceSeedTag[]> = {
  9001: tags('后端', '数据库', '脚本工具', '开源', 'MIT', 'Docker', 'TypeScript'),
  9002: tags('后端', '网络', '脚本工具', '开源', 'Apache-2.0', 'Docker', 'Go'),
  9003: tags('移动应用', '后端', '网络', '开源', 'MIT', 'VS Code', 'TypeScript'),
  9004: tags('前端', '数据科学', '开源', 'MIT', 'TypeScript', 'JavaScript'),
  9005: tags('AI', '机器学习', '桌面应用', '开源', 'MIT', 'Python'),
  9006: tags('后端', '数据库', '脚本工具', '开源', 'Apache-2.0', 'VS Code', 'TypeScript'),
  9007: tags('脚本工具', '数据库', '开源', 'MIT', 'Python'),
  9008: tags('脚本工具', '数据库', '开源', 'MIT', 'Python', 'Go'),
  9009: tags('后端', '网络', '脚本工具', '开源', 'Apache-2.0', 'Go'),
  9010: tags('桌面应用', '个人博客', '开源', 'CC0-1.0', 'VS Code'),
  9011: tags('脚本工具', '数据库', '开源', 'MIT', 'Python'),
  9012: tags('后端', '网络', '开源', 'Apache-2.0', 'Go'),
  9013: tags('前端', '脚本工具', '开源', 'MIT', 'Docker', 'Linux', 'TypeScript'),
  9014: tags('桌面应用', '维基', '开源', 'CC0-1.0', 'VS Code'),
  9015: tags('后端', '网络', '开源', 'MIT', 'VS Code', 'TypeScript'),
  9016: tags('脚本工具', '开源', 'MIT', 'Git', 'Docker', 'Linux'),
  9017: tags('前端', '移动应用', '网络', '开源', 'MIT', 'VS Code', 'TypeScript'),
  9018: tags('后端', '脚本工具', '开源', 'Apache-2.0', 'Docker', 'Python'),
  9019: tags('数据库', '后端', '脚本工具', '开源', 'MIT', 'Linux', 'Go'),
  9020: tags('前端', '移动应用', '开源', 'MIT', 'VS Code', 'TypeScript'),
  9021: tags('桌面应用', '开源', 'CC0-1.0', 'Git', 'VS Code'),
  9022: tags('后端', '脚本工具', '开源', 'Apache-2.0', 'Docker', 'TypeScript'),
  9023: tags('数据科学', '机器学习', 'AI', '开源', 'MIT', 'Python'),
  9024: tags('后端', '前端', '网络', '开源', 'MIT', 'TypeScript', 'Java'),
  9025: tags('前端', '脚本工具', '开源', 'MIT', 'Git', 'Docker', 'TypeScript'),
  9026: tags('脚本工具', '数据库', '开源', 'MIT', 'Python'),
  9027: tags('桌面应用', '网络', '开源', 'Apache-2.0', 'TypeScript'),
  9028: tags('网络', '后端', '开源', 'MIT', 'VS Code', 'Go'),
  9029: tags('AI', '机器学习', '数据科学', '开源', 'MIT', 'Python'),
  9030: tags('数据科学', '数据库', '开源', 'MIT', 'Python', 'TypeScript'),
  9031: tags('前端', '数据科学', '开源', 'MIT', 'TypeScript', 'JavaScript'),
  9032: tags('后端', '脚本工具', '网络', '开源', 'MIT', 'Docker', 'Go'),
  9033: tags('桌面应用', '开源', 'CC0-1.0', 'Git', 'VS Code'),
  9034: tags('操作系统', '网络', '脚本工具', '开源', 'GPLv3', 'Docker', 'Linux'),
  9035: tags('后端', '数据库', '网络', '开源', 'Apache-2.0', 'Docker', 'Go'),
  9036: tags('脚本工具', '后端', '开源', 'MIT', 'Git', 'TypeScript'),
}
