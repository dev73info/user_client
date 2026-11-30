import { tagGroup, tagItems } from './tagTreeSpec'

export const artTagRoot = tagGroup(6, '美术', 'group-14', 3, [
  tagGroup(10, '手绘', 'group-15', 1, [
    tagGroup(
      20,
      '类型',
      'group-16',
      1,
      [],
      tagItems(
        '150|VOCALOID|tag-160;151|虚拟主播|tag-161;152|原创角色|tag-162;153|轻小说插画|tag-163;154|同人二创|fanfiction;155|spine模型|spine-model;156|手书|handwritten;157|meme|meme;158|描改|redraw;159|图案设计|icons',
      ),
    ),
    tagGroup(
      29,
      '风格技法',
      'tag-164',
      2,
      [],
      tagItems(
        '160|赛璐璐|tag-165;161|厚涂|tag-166;162|水彩|tag-167;163|素描|tag-168;164|线稿|tag-169;165|黑白漫画|tag-170;166|日系|tag-171;167|国风|tag-172;168|像素画|tag-173;169|萌系|qq-person',
      ),
    ),
    tagGroup(
      35,
      '工具',
      'tag-174',
      3,
      [],
      tagItems(
        '170|Photoshop|tag-175;171|SAI|tag-176;172|CSP|tag-177;173|Procreate|tag-178;174|Krita|tag-179;175|数位板|tag-180;176|平板|tag-181;177|spine|spine;178|画世界|draw-world',
      ),
    ),
    tagGroup(
      39,
      '用途',
      'tag-182',
      4,
      [],
      tagItems(
        '179|头像|tag-183;180|立绘|tag-184;181|场景|tag-185;182|表情包|tag-186;183|漫画分镜|tag-187;184|商用|business',
      ),
    ),
  ]),
  tagGroup(15, '3D建模', '3d', 2, [
    tagGroup(
      25,
      '类型',
      '3d-type',
      1,
      [],
      tagItems('254|三渲二|3d-2d-style;255|低多边形风格|low-poly-style;256|写实|realistic'),
    ),
    tagGroup(
      32,
      '工具',
      '3d-tools',
      2,
      [],
      tagItems(
        '257|blender|blender;258|C4D|c4d;259|Maya|autodesk-maya;260|3ds Max|autodesk-3ds-max',
      ),
    ),
  ]),
])

export const writingTagRoot = tagGroup(7, '写作', 'group-229', 4, [
  tagGroup(11, '游戏文案', 'copywriting', 1, [
    tagGroup(
      24,
      '设计',
      'design',
      1,
      [],
      tagItems('251|剧本设计|script-design;252|物品设计|item-lore;253|世界观|world-background'),
    ),
  ]),
  tagGroup(13, '小说', 'group-230', 2, [
    tagGroup(
      22,
      '题材',
      'group-231',
      1,
      [],
      tagItems(
        '227|奇幻|tag-232;228|科幻|tag-233;229|武侠|tag-234;230|悬疑|tag-235;231|恋爱|tag-236;232|轻小说|tag-237',
      ),
    ),
    tagGroup(
      30,
      '设定集',
      'group-238',
      2,
      [],
      tagItems('233|角色|tag-239;234|国家|tag-240;235|魔法体系|tag-241;236|世界观|tag-242'),
    ),
  ]),
])
