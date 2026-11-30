/**
 * 生产标签树的静态快照（2026-11-20 取自 `GET /api/tag/tags`）。
 *
 * 组 id、组别名、标签 id 与标签别名都按生产数据逐项保留，便于用 mock 复现真实的多分组筛选现场。
 * 两处顺序为 mock 做了收敛：
 * - 「程序开发」排到根分区第一位，让 `/resources` 默认落点有资源；
 * - 「程序」排到「Web开发」前，理由同上。
 */

import { artTagRoot, writingTagRoot } from './tagTreeProductionCreative'
import { minecraftTagRoot } from './tagTreeProductionMinecraft'
import { tagGroup, tagItems, type TagGroupSpec } from './tagTreeSpec'

export const MOCK_TYPE_TAGS = tagItems(
  '1301|效率工具|efficiency;1302|数据同步|data-sync;1303|连接器|connector;1304|自动化|automation;1305|数据分析|analytics;1306|AI 助手|ai-assistant;1307|前端工程|frontend;1308|后端服务|backend;1309|运维部署|devops;1310|办公协作|collaboration;1311|电商零售|ecommerce;1312|客服支持|customer-support;1313|安全合规|security;1314|文档模板|docs-template;1315|测试工具|testing;1316|消息通知|notification',
)

const programRoot = tagGroup(5, '程序开发', 'group-12', 1, [
  tagGroup(14, '程序', 'software', 1, [
    tagGroup(
      21,
      '领域',
      'tag-205',
      1,
      [],
      tagItems(
        '203|移动应用|mobile-application;204|后端|tag-206;205|前端|tag-207;206|嵌入式|tag-208;207|游戏开发|tag-209;208|图形学|tag-210;209|编译原理|tag-211;210|操作系统|tag-212;211|网络|tag-213;212|数据库|tag-214;213|AI|tag-215;214|机器学习|tag-216;215|数据科学|tag-217;216|脚本工具|tag-218;217|桌面应用|destop-app',
      ),
    ),
    tagGroup(
      31,
      '性质',
      'nature',
      2,
      [],
      tagItems(
        '237|开源|opensource;238|个人博客|blog;239|论坛|forum;240|作品集|portfolio;241|维基|wiki;242|导航|navigation',
      ),
    ),
    tagGroup(
      36,
      '开源协议',
      'license',
      3,
      [],
      tagItems(
        '262|MIT|mit;263|GPLv3|gplv3;264|Apache-2.0|apache-2-0;265|GPL-2.0|gpl-2-0;266|LGPL-2.1|lgpl-2-1;267|LGPL-3.0|lgpl-3-0;268|MPL-2.0|mpl-2-0;269|CC0-1.0|cc0-1-0;270|ISC|isc',
      ),
    ),
    tagGroup(
      40,
      '工具',
      'tag-219',
      4,
      [],
      tagItems(
        '218|Neovim|tag-220;219|VS Code|tag-221;220|JetBrains|tag-222;221|Git|tag-223;222|Docker|tag-224;223|Linux|tag-225;224|Make|tag-226;225|CMake|tag-227;226|LLVM|tag-228',
      ),
    ),
    tagGroup(
      41,
      '编程语言',
      'group-19',
      5,
      [],
      tagItems(
        '185|rust|tag-53;186|Python|tag-188;187|Go|tag-189;188|JavaScript|tag-190;189|TypeScript|tag-191;190|Java|tag-192;191|C|tag-193;192|C++|tag-194;193|C#|tag-195;194|Zig|tag-196;195|Nim|tag-197;196|Kotlin|tag-198;197|Scala|tag-199;198|Haskell|tag-200;199|OCaml|tag-201;200|Elixir|tag-202;201|Lua|tag-203;202|Ruby|tag-204',
      ),
    ),
  ]),
  tagGroup(9, 'Web开发', 'web', 2, [
    tagGroup(
      19,
      '类别',
      'tag-137',
      1,
      [],
      tagItems(
        '139|前端|tag-138;140|后端|tag-139;141|全栈|tag-140;142|静态站点|tag-141;143|微信小程序|wechatminiapp;144|CMS|tag-142;145|电商|tag-143;146|社区|tag-144;147|文档|tag-145;148|工具站|tag-146;149|监控|tag-147',
      ),
    ),
    tagGroup(
      28,
      '技术栈',
      'group-20',
      2,
      [],
      tagItems(
        '127|vue|tag-51;128|React|tag-127;129|Angular|tag-128;130|Svelte|tag-129;131|Next.js|tag-130;132|Nuxt|tag-131;133|HTML5|tag-132;134|CSS3|tag-133;135|TypeScript|tag-134;136|Tailwind|tag-135;137|Bootstrap|tag-136;138|uniapp|uniapp',
      ),
    ),
  ]),
])

export const PRODUCTION_TAG_ROOTS: TagGroupSpec[] = [
  programRoot,
  minecraftTagRoot,
  artTagRoot,
  writingTagRoot,
]
