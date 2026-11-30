import { tagGroup, tagItems } from './tagTreeSpec'

export const minecraftTagRoot = tagGroup(4, 'Minecraft专区', 'minecraft', 2, [
  tagGroup(8, 'Java 版', 'group-2', 1, [
    tagGroup(17, '适用端', 'group-3', 1, [], tagItems('7|客户端|client;8|服务端|server')),
    tagGroup(
      26,
      '版本',
      'version',
      2,
      [],
      tagItems(
        '9|26.2.X|26-2-x;10|26.1.X|26-1-x;11|1.21.X|1-21-x;12|1.20.X|1-20-x;13|1.19.X|1-19-x;14|1.18.X|1-18-x;15|1.17.X|1-17-x;16|1.16.X|1-16-x;17|1.15.X|1-15-x;18|1.14.X|1-14-x;19|1.13.X|1-13-x;20|1.12.X|1-12-x;21|1.11.X|1-11-x;22|1.10.X|1-10-x;23|1.9.X|1-9-x;24|1.8.X|1-8-x;25|1.7.X|1-7-x',
      ),
    ),
    tagGroup(
      33,
      '加载器',
      'group-5',
      3,
      [],
      tagItems(
        '26|Fabric|tag-7;27|Forge|tag-8;28|Quilt|tag-9;29|NeoForge|tag-10;30|Babric|tag-11;31|Java Agent|tag-12;32|Legacy Fabric|tag-13;33|Paper|paper;34|Bukkit|tag-72;35|Spigot|tag-73;36|Purpur|tag-74;37|BungeeCord|tag-75;38|Velocity|tag-76;39|KCauldron|tag-77;40|Mohist|tag-78;41|Arclight|tag-79;42|Rift|tag-80;43|Cursed Fabric|tag-81',
      ),
    ),
    tagGroup(
      37,
      '类别',
      'group-6',
      4,
      [],
      tagItems(
        '44|存储|tag-14;45|模组|tag-15;46|地形|tag-16;47|管理|tag-17;48|机制|tag-18;49|交通|tag-19;50|经济|tag-20;51|科技|tag-21;52|库|tag-22;53|冒险|tag-23;54|魔法|tag-24;55|社交|tag-25;56|生物|tag-26;57|实用|tag-27;58|食物|tag-28;59|小游戏|tag-29;60|邪门|tag-30;61|优化|tag-31;62|装备|tag-32;63|装饰|tag-33;64|RPG|tag-82;65|任务|tag-83;66|技能|tag-84;67|工会|tag-85;68|职业|tag-86;69|公会|tag-87;70|地牢|tag-88;71|维度|tag-89;72|建筑|tag-90;73|红石|tag-91;74|自动化|tag-92;75|能源|tag-93;76|物流|tag-94;77|匠魂|tag-95;78|农夫|tag-96;79|种植|tag-97;80|林业|tag-98;81|渔业|tag-99;82|酿造|tag-100;83|宠物|tag-101;84|坐骑|tag-102;85|家具|tag-103;86|轻量化|tag-104;87|调试|tag-105;88|API|tag-106;89|前置|tag-107;90|修复|tag-108;91|反作弊|anticheat;92|资源包|resourcepack;93|Skript脚本|skript',
      ),
    ),
  ]),
  tagGroup(12, '基岩版', 'group-7', 2, [
    tagGroup(18, '适用端', 'group-8', 1, [], tagItems('94|客户端|tag-34;95|服务端|tag-35')),
    tagGroup(
      27,
      '版本',
      'group-9',
      2,
      [],
      tagItems(
        '96|26.X|be-26-x;97|1.21.X|be-1-21-x;98|1.20.X|be-1-20-x;99|1.19.X|be-1-19-x;100|1.18.X|be-1-18-x;101|1.17.X|be-1-17-x;102|1.16.X|be-1-16-x',
      ),
    ),
    tagGroup(
      34,
      '资源类型',
      'group-10',
      3,
      [],
      tagItems(
        '103|资源包|tag-40;104|BTA|tag-41;105|Add-on|tag-42;106|行为包|tag-114;107|材质包|tag-115;108|皮肤包|tag-116;109|世界模板|tag-117;110|Script API|tag-118',
      ),
    ),
    tagGroup(
      38,
      '类别',
      'group-11',
      4,
      [],
      tagItems(
        '111|资源包|tag-43;112|管理|tag-44;113|存储|tag-45;114|实用|tag-46;115|魔法|tag-47;116|冒险|tag-48;117|社交|tag-49;118|优化|tag-50;119|指令|tag-119;120|函数|tag-120;121|UI|tag-121;122|粒子|tag-122;123|音效|tag-123;124|动画|tag-124;125|实体编辑|tag-125;126|地物|tag-126',
      ),
    ),
    tagGroup(42, '加载器', 'be-loader', 5, [], tagItems('261|BDS|bds')),
  ]),
  tagGroup(16, '美术设计', 'artwork', 3, [
    tagGroup(
      23,
      '美工',
      'mc-art',
      1,
      [],
      tagItems(
        '243|玩家皮肤|player-skin;244|生物皮肤|mob-skin;245|建筑|building;246|blockbench模型|blockbench;247|blockbench动画|bb-animation;248|mine-imator|mine-imator;249|modelbench模型|modelbench;250|物品贴图|item-texture',
      ),
    ),
  ]),
])
