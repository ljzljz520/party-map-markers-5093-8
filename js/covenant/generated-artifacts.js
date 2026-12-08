// 由 scripts/build-artifacts.mjs 自动生成，请勿手改；运行 npm run build:artifacts 刷新。
export const ARTIFACT_BUNDLE = {
  "generatedAt": "2026-12-07T23:52:32.284Z",
  "files": [
    {
      "id": "opening-md",
      "name": "双队传画的接色公约-开场对照.md",
      "kind": "md",
      "path": "对照件/双队传画的接色公约-开场对照.md",
      "content": "# 双队传画的接色公约 · 开场对照件\n\n> 本文件是「双队传画的接色公约」的**开场可编辑对照件**，由游戏界面试映台 / 组队地图 / 传画工坊交付。\n> 用途：为组队标图提供开场口径与材料对照；交付者可直接编辑本文件（文字、节拍、材料名都可改），\n> 也可在应用「开场」屏内编辑并导出同名 .md。应用内开场与本件同源生成。\n> 版本：covenant-1.0 ｜ 状态：可编辑 ｜ 配套：组队标图-材料对照.json、金局/对照局结算记录、未参与选定的参照《残壁旧缝》.svg\n\n## 开场一句话\n\n从游戏界面试映台的组队地图另开「双队传画的接色公约」：在原组队地图上新增一间传画工坊，\n两位画师各看半张壁画，围绕一罐上一作者预调的共享色，完成轮换、试印取舍、湿接、晾干并置与罐底样复测。\n\n## 一、台口\n\n试映台的组队地图上，标图阁旁新挂出一间「传画工坊」。门牌下写着公约的名字——双队传画的接色公约。\n\n## 二、两位画师，半张壁画\n\n左席与右席各看半张壁画：左队只见左半的远岑、中坡、近岸与左缝口；右队只见右半的远岭、中川、近渚与右缝口。两半在中缝处相认，拼起来才是一整壁。\n\n## 三、一罐共享色\n\n中缝的接色只用一罐共享色。它由上一作者预调（接壁赭：赭石、藤黄、花青），封罐时在罐底留下一枚色样。罐交给另一队后，颜料落在不同底纸上，会与米黄笺、青灰纸或澄心宣发生不同的混色——湿时相近，干后殊途。\n\n## 四、唯一一块试印色片\n\n工坊只有一块可先试印的色片。在左半余纸试印，同案举手可得，左缝湿接的时限还在；若把色片送去右半试印，跨席送片与候干耗去大半湿接窗口，左缝的湿边一干，右缝只能干接，中缝留下硬边。取舍只有一次。\n\n## 五、两份契约，开画后可换\n\n两队各执一份契约：契约甲《缝色相连》考中缝两色是否相连、是否与罐底样复测相合、是否赶上湿接；契约乙《块色可重制》考本席每一块颜色是否封存配方、晾干后能否逐块重制。开画之后，两席可以交换契约——结算以交换后的最终归属为准，交换历史全程留痕。\n\n## 六、轮换、晾干、并置、复测\n\n两席在交接台轮换颜料匣与印纸；落笔、试印、交罐、湿接都计入工序时钟。八块画完入晾架，真实画片晾干后左右并置；复测时取出罐底色样，对 Canvas 画片逐块采样比 ΔE，并凭封存配方重制每一块颜色。哪张画片完成了承诺，由结算书判定。\n\n## 七、一件不参与选定的参照\n\n库中另存一件《残壁旧缝》参照：它是旧壁画的中缝残片，不进入任何选料、试印与配方。揭晓之后它才现身与新画并看；届时可开新局复演，换材料、换试印方向、换契约归属，再走一遍公约。\n\n## 开场即定的材料口径（可编辑）\n\n- 底纸三种：澄心宣（中性，湿接最顺）、米黄笺（暖黄偏色）、青灰纸（冷青压暖）。\n- 颜料六色：赭石、藤黄、花青、石绿、朱砂、蛤白。\n- 颜料匣两组：山色匣（花青 / 石绿 / 赭石）、云土匣（藤黄 / 朱砂 / 蛤白）；两席执行一次轮换后对调纸与匣。\n- 共享罐默认预调：接壁赭 = 赭石 0.45 + 藤黄 0.30 + 花青 0.25；封罐定格罐底色样。\n- 唯一试印色片：试左半耗 6 工秒（湿接可成）；试右半耗 34 工秒（超过 40 工秒湿接窗口，必失左半湿接）。\n- 契约：甲《缝色相连》（初始左席）／乙《块色可重制》（初始右席）；开画后可交换，结算按最终归属。\n- 不参与选定的参照：《残壁旧缝》（ref-old-seam），仅揭晓后并看，支持复演。\n\n## 开场动作清单（交付者复核用）\n\n1. 打开试映台 → 组队地图 → 标图阁查看「组队标图-材料对照」。\n2. 进入新增节点「传画工坊」，阅读本开场（可编辑并导出）。\n3. 备料：选两张底纸、确认颜料匣、预调并封共享罐、执行轮换。\n4. 开画后可交换契约；两席轮流落笔八块；在唯一色片上做试印取舍；完成湿接或接受干接。\n5. 晾干 → 左右真实画片并置 → 罐底样与配方双路复测 → 结算书 → 揭晓未选参照 → 复演。\n\n## 编辑记录\n\n- v1.0 初版开场，随传画工坊首次交付保存。\n- （交付者在此追加修改记录：日期 / 修改人 / 改了哪一节）\n"
    },
    {
      "id": "opening-json",
      "name": "双队传画的接色公约-开场对照.json",
      "kind": "json",
      "path": "对照件/双队传画的接色公约-开场对照.json",
      "content": "{\n  \"schema\": \"two-team-color-covenant/opening@1\",\n  \"title\": \"双队传画的接色公约\",\n  \"subtitle\": \"游戏界面试映台 · 组队地图 · 传画工坊（新增房间）\",\n  \"version\": \"covenant-1.0\",\n  \"generatedAt\": \"2026-12-07T23:52:32.284Z\",\n  \"editable\": true,\n  \"beats\": [\n    {\n      \"id\": \"beat-1\",\n      \"heading\": \"一、台口\",\n      \"text\": \"试映台的组队地图上，标图阁旁新挂出一间「传画工坊」。门牌下写着公约的名字——双队传画的接色公约。\"\n    },\n    {\n      \"id\": \"beat-2\",\n      \"heading\": \"二、两位画师，半张壁画\",\n      \"text\": \"左席与右席各看半张壁画：左队只见左半的远岑、中坡、近岸与左缝口；右队只见右半的远岭、中川、近渚与右缝口。两半在中缝处相认，拼起来才是一整壁。\"\n    },\n    {\n      \"id\": \"beat-3\",\n      \"heading\": \"三、一罐共享色\",\n      \"text\": \"中缝的接色只用一罐共享色。它由上一作者预调（接壁赭：赭石、藤黄、花青），封罐时在罐底留下一枚色样。罐交给另一队后，颜料落在不同底纸上，会与米黄笺、青灰纸或澄心宣发生不同的混色——湿时相近，干后殊途。\"\n    },\n    {\n      \"id\": \"beat-4\",\n      \"heading\": \"四、唯一一块试印色片\",\n      \"text\": \"工坊只有一块可先试印的色片。在左半余纸试印，同案举手可得，左缝湿接的时限还在；若把色片送去右半试印，跨席送片与候干耗去大半湿接窗口，左缝的湿边一干，右缝只能干接，中缝留下硬边。取舍只有一次。\"\n    },\n    {\n      \"id\": \"beat-5\",\n      \"heading\": \"五、两份契约，开画后可换\",\n      \"text\": \"两队各执一份契约：契约甲《缝色相连》考中缝两色是否相连、是否与罐底样复测相合、是否赶上湿接；契约乙《块色可重制》考本席每一块颜色是否封存配方、晾干后能否逐块重制。开画之后，两席可以交换契约——结算以交换后的最终归属为准，交换历史全程留痕。\"\n    },\n    {\n      \"id\": \"beat-6\",\n      \"heading\": \"六、轮换、晾干、并置、复测\",\n      \"text\": \"两席在交接台轮换颜料匣与印纸；落笔、试印、交罐、湿接都计入工序时钟。八块画完入晾架，真实画片晾干后左右并置；复测时取出罐底色样，对 Canvas 画片逐块采样比 ΔE，并凭封存配方重制每一块颜色。哪张画片完成了承诺，由结算书判定。\"\n    },\n    {\n      \"id\": \"beat-7\",\n      \"heading\": \"七、一件不参与选定的参照\",\n      \"text\": \"库中另存一件《残壁旧缝》参照：它是旧壁画的中缝残片，不进入任何选料、试印与配方。揭晓之后它才现身与新画并看；届时可开新局复演，换材料、换试印方向、换契约归属，再走一遍公约。\"\n    }\n  ],\n  \"markdown\": \"# 双队传画的接色公约 · 开场对照件\\n\\n> 本文件是「双队传画的接色公约」的**开场可编辑对照件**，由游戏界面试映台 / 组队地图 / 传画工坊交付。\\n> 用途：为组队标图提供开场口径与材料对照；交付者可直接编辑本文件（文字、节拍、材料名都可改），\\n> 也可在应用「开场」屏内编辑并导出同名 .md。应用内开场与本件同源生成。\\n> 版本：covenant-1.0 ｜ 状态：可编辑 ｜ 配套：组队标图-材料对照.json、金局/对照局结算记录、未参与选定的参照《残壁旧缝》.svg\\n\\n## 开场一句话\\n\\n从游戏界面试映台的组队地图另开「双队传画的接色公约」：在原组队地图上新增一间传画工坊，\\n两位画师各看半张壁画，围绕一罐上一作者预调的共享色，完成轮换、试印取舍、湿接、晾干并置与罐底样复测。\\n\\n## 一、台口\\n\\n试映台的组队地图上，标图阁旁新挂出一间「传画工坊」。门牌下写着公约的名字——双队传画的接色公约。\\n\\n## 二、两位画师，半张壁画\\n\\n左席与右席各看半张壁画：左队只见左半的远岑、中坡、近岸与左缝口；右队只见右半的远岭、中川、近渚与右缝口。两半在中缝处相认，拼起来才是一整壁。\\n\\n## 三、一罐共享色\\n\\n中缝的接色只用一罐共享色。它由上一作者预调（接壁赭：赭石、藤黄、花青），封罐时在罐底留下一枚色样。罐交给另一队后，颜料落在不同底纸上，会与米黄笺、青灰纸或澄心宣发生不同的混色——湿时相近，干后殊途。\\n\\n## 四、唯一一块试印色片\\n\\n工坊只有一块可先试印的色片。在左半余纸试印，同案举手可得，左缝湿接的时限还在；若把色片送去右半试印，跨席送片与候干耗去大半湿接窗口，左缝的湿边一干，右缝只能干接，中缝留下硬边。取舍只有一次。\\n\\n## 五、两份契约，开画后可换\\n\\n两队各执一份契约：契约甲《缝色相连》考中缝两色是否相连、是否与罐底样复测相合、是否赶上湿接；契约乙《块色可重制》考本席每一块颜色是否封存配方、晾干后能否逐块重制。开画之后，两席可以交换契约——结算以交换后的最终归属为准，交换历史全程留痕。\\n\\n## 六、轮换、晾干、并置、复测\\n\\n两席在交接台轮换颜料匣与印纸；落笔、试印、交罐、湿接都计入工序时钟。八块画完入晾架，真实画片晾干后左右并置；复测时取出罐底色样，对 Canvas 画片逐块采样比 ΔE，并凭封存配方重制每一块颜色。哪张画片完成了承诺，由结算书判定。\\n\\n## 七、一件不参与选定的参照\\n\\n库中另存一件《残壁旧缝》参照：它是旧壁画的中缝残片，不进入任何选料、试印与配方。揭晓之后它才现身与新画并看；届时可开新局复演，换材料、换试印方向、换契约归属，再走一遍公约。\\n\\n## 开场即定的材料口径（可编辑）\\n\\n- 底纸三种：澄心宣（中性，湿接最顺）、米黄笺（暖黄偏色）、青灰纸（冷青压暖）。\\n- 颜料六色：赭石、藤黄、花青、石绿、朱砂、蛤白。\\n- 颜料匣两组：山色匣（花青 / 石绿 / 赭石）、云土匣（藤黄 / 朱砂 / 蛤白）；两席执行一次轮换后对调纸与匣。\\n- 共享罐默认预调：接壁赭 = 赭石 0.45 + 藤黄 0.30 + 花青 0.25；封罐定格罐底色样。\\n- 唯一试印色片：试左半耗 6 工秒（湿接可成）；试右半耗 34 工秒（超过 40 工秒湿接窗口，必失左半湿接）。\\n- 契约：甲《缝色相连》（初始左席）／乙《块色可重制》（初始右席）；开画后可交换，结算按最终归属。\\n- 不参与选定的参照：《残壁旧缝》（ref-old-seam），仅揭晓后并看，支持复演。\\n\\n## 开场动作清单（交付者复核用）\\n\\n1. 打开试映台 → 组队地图 → 标图阁查看「组队标图-材料对照」。\\n2. 进入新增节点「传画工坊」，阅读本开场（可编辑并导出）。\\n3. 备料：选两张底纸、确认颜料匣、预调并封共享罐、执行轮换。\\n4. 开画后可交换契约；两席轮流落笔八块；在唯一色片上做试印取舍；完成湿接或接受干接。\\n5. 晾干 → 左右真实画片并置 → 罐底样与配方双路复测 → 结算书 → 揭晓未选参照 → 复演。\\n\\n## 编辑记录\\n\\n- v1.0 初版开场，随传画工坊首次交付保存。\\n- （交付者在此追加修改记录：日期 / 修改人 / 改了哪一节）\\n\"\n}"
    },
    {
      "id": "map-manifest-json",
      "name": "组队标图-材料对照.json",
      "kind": "json",
      "path": "对照件/组队标图-材料对照.json",
      "content": "{\n  \"schema\": \"game-preview-stage/team-map-annotation@1\",\n  \"generatedAt\": \"2026-12-07T23:52:32.284Z\",\n  \"stage\": \"游戏界面试映台\",\n  \"map\": {\n    \"name\": \"原组队地图\",\n    \"nodes\": [\n      {\n        \"id\": \"gate\",\n        \"x\": 70,\n        \"y\": 430,\n        \"name\": \"试映台大门\",\n        \"kind\": \"gate\",\n        \"desc\": \"游戏界面试映台的入口，所有标图与试映从这里出发。\"\n      },\n      {\n        \"id\": \"rally\",\n        \"x\": 190,\n        \"y\": 330,\n        \"name\": \"集合坪\",\n        \"kind\": \"team\",\n        \"desc\": \"组队集合处：两席画师在此认领左右半壁。\"\n      },\n      {\n        \"id\": \"roles\",\n        \"x\": 330,\n        \"y\": 250,\n        \"name\": \"分工巷\",\n        \"kind\": \"team\",\n        \"desc\": \"原组队地图的分工节点：看半张壁画、各执一色。\"\n      },\n      {\n        \"id\": \"exchange\",\n        \"x\": 470,\n        \"y\": 300,\n        \"name\": \"交换栈\",\n        \"kind\": \"exchange\",\n        \"desc\": \"交换节点的旧栈房；传画公约中「开画后交换契约」沿用此栈的换约规矩。\"\n      },\n      {\n        \"id\": \"mark\",\n        \"x\": 430,\n        \"y\": 120,\n        \"name\": \"标图阁\",\n        \"kind\": \"mark\",\n        \"desc\": \"为组队标图准备对照件：交付者在此回看每局用过哪份材料。\"\n      },\n      {\n        \"id\": \"workshop\",\n        \"x\": 640,\n        \"y\": 180,\n        \"name\": \"传画工坊\",\n        \"kind\": \"workshop\",\n        \"badge\": \"新开\",\n        \"desc\": \"本次新增的工坊：双队传画的接色公约在此开演。两席轮换颜料印纸，一管共享色过手，一块试印色片定取舍。\"\n      },\n      {\n        \"id\": \"archive\",\n        \"x\": 760,\n        \"y\": 360,\n        \"name\": \"对照件库\",\n        \"kind\": \"archive\",\n        \"desc\": \"保存开场对照件、材料对照、结算记录与那件未参与选定的参照。\"\n      }\n    ],\n    \"edges\": [\n      [\n        \"gate\",\n        \"rally\"\n      ],\n      [\n        \"rally\",\n        \"roles\"\n      ],\n      [\n        \"roles\",\n        \"exchange\"\n      ],\n      [\n        \"exchange\",\n        \"mark\"\n      ],\n      [\n        \"mark\",\n        \"workshop\"\n      ],\n      [\n        \"exchange\",\n        \"workshop\"\n      ],\n      [\n        \"workshop\",\n        \"archive\"\n      ]\n    ],\n    \"addedNode\": \"workshop\",\n    \"addedNodeTitle\": \"传画工坊 · 双队传画的接色公约\"\n  },\n  \"covenant\": {\n    \"openingArtifact\": \"对照件/双队传画的接色公约-开场对照.md\",\n    \"unusedReference\": {\n      \"id\": \"ref-old-seam\",\n      \"name\": \"未选参照 ·《残壁旧缝》\",\n      \"status\": \"未参与选定\",\n      \"description\": \"取自旧壁画的一段中缝残片：两侧历经百年仍色相续接。它是公约的参照标本，不进入本次任何选料、试印与配方；揭晓后可与两张新画片并看，并允许开新局复演。\",\n      \"paletteNote\": \"残壁色：土赭 #9A6B45 / 旧青 #46607A / 墙粉 #D9CFB8 / 裂缝墨 #3A352C\"\n    },\n    \"unusedReferenceFile\": \"对照件/未参与选定的参照-残壁旧缝.svg\",\n    \"golden\": {\n      \"schema\": \"two-team-color-covenant/material-manifest@1\",\n      \"runId\": \"golden-proof-left\",\n      \"createdAt\": \"2026-12-07T23:52:32.286Z\",\n      \"materials\": {\n        \"papers\": {\n          \"L\": {\n            \"id\": \"mi\",\n            \"name\": \"米黄笺\",\n            \"tintHex\": \"#EBD9B4\"\n          },\n          \"R\": {\n            \"id\": \"xuan\",\n            \"name\": \"澄心宣\",\n            \"tintHex\": \"#F6F2E7\"\n          }\n        },\n        \"palettes\": {\n          \"L\": {\n            \"id\": \"GB\",\n            \"name\": \"云土匣\",\n            \"pigments\": [\n              \"teng\",\n              \"zhu\",\n              \"bai\"\n            ]\n          },\n          \"R\": {\n            \"id\": \"GA\",\n            \"name\": \"山色匣\",\n            \"pigments\": [\n              \"hua\",\n              \"shiLv\",\n              \"zhe\"\n            ]\n          }\n        },\n        \"rotations\": 1,\n        \"rotationLog\": [\n          {\n            \"n\": 1,\n            \"pair\": {\n              \"papers\": {\n                \"L\": \"mi\",\n                \"R\": \"xuan\"\n              },\n              \"palettes\": {\n                \"L\": \"GB\",\n                \"R\": \"GA\"\n              }\n            },\n            \"at\": 1\n          }\n        ],\n        \"jar\": {\n          \"recipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3\",\n          \"bottomSampleHex\": \"#9c7d5d\"\n        },\n        \"swatch\": {\n          \"target\": \"L\",\n          \"cost\": 6,\n          \"proofHex\": \"#b69466\",\n          \"proofDE\": 11.4\n        },\n        \"contractsFinal\": {\n          \"L\": \"repro\",\n          \"R\": \"seam\"\n        },\n        \"contractHistory\": [\n          {\n            \"n\": 1,\n            \"clock\": 0,\n            \"phase\": \"painting\",\n            \"by\": \"player\",\n            \"before\": {\n              \"L\": \"seam\",\n              \"R\": \"repro\"\n            },\n            \"after\": {\n              \"L\": \"repro\",\n              \"R\": \"seam\"\n            }\n          }\n        ],\n        \"blocks\": [\n          {\n            \"id\": \"L1\",\n            \"name\": \"左·远岑\",\n            \"seat\": \"L\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.2\n              }\n            ],\n            \"recipeText\": \"藤黄 0.6 / 朱砂 0.3 / 蛤白 0.2\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.2\n              }\n            ],\n            \"finalHex\": \"#ebb371\"\n          },\n          {\n            \"id\": \"L2\",\n            \"name\": \"左·中坡\",\n            \"seat\": \"L\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.3\n              }\n            ],\n            \"recipeText\": \"藤黄 0.2 / 朱砂 0.6 / 蛤白 0.3\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.3\n              }\n            ],\n            \"finalHex\": \"#e5a479\"\n          },\n          {\n            \"id\": \"L3\",\n            \"name\": \"左·近岸\",\n            \"seat\": \"L\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.6\n              }\n            ],\n            \"recipeText\": \"藤黄 0.2 / 朱砂 0.3 / 蛤白 0.6\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.6\n              }\n            ],\n            \"finalHex\": \"#f1c69b\"\n          },\n          {\n            \"id\": \"SL\",\n            \"name\": \"左缝口\",\n            \"seat\": \"L\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.1\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"recipeText\": \"赭石 0.3 / 藤黄 0.1 / 花青 0.3 / 朱砂 0.1\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.1\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"finalHex\": \"#a9896a\"\n          },\n          {\n            \"id\": \"R1\",\n            \"name\": \"右·远岭\",\n            \"seat\": \"R\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"recipeText\": \"花青 0.6 / 石绿 0.3 / 赭石 0.2\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"finalHex\": \"#647c80\"\n          },\n          {\n            \"id\": \"R2\",\n            \"name\": \"右·中川\",\n            \"seat\": \"R\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"recipeText\": \"花青 0.2 / 石绿 0.6 / 赭石 0.3\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"finalHex\": \"#738876\"\n          },\n          {\n            \"id\": \"R3\",\n            \"name\": \"右·近渚\",\n            \"seat\": \"R\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"recipeText\": \"花青 0.2 / 石绿 0.3 / 赭石 0.6\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"finalHex\": \"#8a816d\"\n          },\n          {\n            \"id\": \"SR\",\n            \"name\": \"右缝口\",\n            \"seat\": \"R\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3 / 朱砂 0.1\",\n            \"sealed\": true,\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"finalHex\": \"#a8866a\"\n          }\n        ],\n        \"unusedReference\": \"ref-old-seam（未参与任何选定）\"\n      },\n      \"settlement\": {\n        \"headline\": \"两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。\",\n        \"fulfilledSeats\": [\n          \"L\",\n          \"R\"\n        ],\n        \"jarBottomHex\": \"#9c7d5d\",\n        \"seam\": {\n          \"sLHex\": \"#a9896a\",\n          \"sRHex\": \"#a8866a\",\n          \"pairDE\": 2,\n          \"jarDEL\": 4.8,\n          \"jarDER\": 4.6,\n          \"jarDEAvg\": 4.7,\n          \"continuity\": 96,\n          \"jarFidelity\": 87,\n          \"wetScore\": 100,\n          \"joined\": true,\n          \"missed\": false,\n          \"startClock\": 9,\n          \"deadline\": 49,\n          \"srPaintedAt\": 34,\n          \"score\": 94,\n          \"pass\": true\n        },\n        \"verdicts\": {\n          \"L\": {\n            \"contract\": \"repro\",\n            \"contractName\": \"契约乙 · 块色可重制\",\n            \"pass\": true,\n            \"score\": 100,\n            \"metrics\": {\n              \"avgDE\": 0,\n              \"allSealed\": true,\n              \"allOk\": true,\n              \"sealedCount\": 4\n            },\n            \"reasons\": [\n              \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n              \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n            ]\n          },\n          \"R\": {\n            \"contract\": \"seam\",\n            \"contractName\": \"契约甲 · 缝色相连\",\n            \"pass\": true,\n            \"score\": 94,\n            \"metrics\": {\n              \"pairDE\": 2,\n              \"jarDE_L\": 4.8,\n              \"jarDE_R\": 4.6,\n              \"jarDEAvg\": 4.7,\n              \"continuity\": 96,\n              \"jarFidelity\": 87,\n              \"wetScore\": 100,\n              \"joined\": true\n            },\n            \"reasons\": [\n              \"湿接在时限内完成（右缝落笔钟点 34 ≤ 截止 49），中缝晕染相连。\",\n              \"两缝口并置色差 ΔE=2（阈值 ≤ 12）。\",\n              \"两缝口对罐底样复测平均 ΔE=4.7。\"\n            ]\n          }\n        }\n      },\n      \"actionCount\": 32\n    },\n    \"contrastSummary\": {\n      \"scenario\": \"contrast-proof-right-missed-window\",\n      \"headline\": \"右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。\",\n      \"seam\": {\n        \"sLHex\": \"#b69466\",\n        \"sRHex\": \"#a5896b\",\n        \"pairDE\": 10.1,\n        \"jarDEL\": 11.4,\n        \"jarDER\": 4.9,\n        \"jarDEAvg\": 8.2,\n        \"continuity\": 60,\n        \"jarFidelity\": 71,\n        \"wetScore\": 25,\n        \"joined\": false,\n        \"missed\": true,\n        \"startClock\": 9,\n        \"deadline\": 49,\n        \"srPaintedAt\": 60,\n        \"score\": 57,\n        \"pass\": false\n      },\n      \"verdicts\": {\n        \"L\": {\n          \"contract\": \"seam\",\n          \"contractName\": \"契约甲 · 缝色相连\",\n          \"pass\": false,\n          \"score\": 57,\n          \"metrics\": {\n            \"pairDE\": 10.1,\n            \"jarDE_L\": 11.4,\n            \"jarDE_R\": 4.9,\n            \"jarDEAvg\": 8.2,\n            \"continuity\": 60,\n            \"jarFidelity\": 71,\n            \"wetScore\": 25,\n            \"joined\": false\n          },\n          \"reasons\": [\n            \"错过左半湿接时限（60 > 49 工秒），中缝为干接硬边。\",\n            \"两缝口并置色差 ΔE=10.1（阈值 ≤ 12）。\",\n            \"两缝口对罐底样复测平均 ΔE=8.2。\",\n            \"缝色综合分未达承诺线，或跨缝色差超出容差。\"\n          ]\n        },\n        \"R\": {\n          \"contract\": \"repro\",\n          \"contractName\": \"契约乙 · 块色可重制\",\n          \"pass\": true,\n          \"score\": 100,\n          \"metrics\": {\n            \"avgDE\": 0,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"sealedCount\": 4\n          },\n          \"reasons\": [\n            \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n            \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n          ]\n        }\n      },\n      \"recordFile\": \"对照件/对照局-试右失时-结算记录.json\"\n    }\n  },\n  \"delivererGuide\": [\n    \"在试映台打开「组队地图」，点「传画工坊」节点进入公约；标图阁与「组队标图 · 材料对照层」展示本件摘要。\",\n    \"交付者可在「对照件库」回看开场、材料台账、两局结算与并置画片；仓库 对照件/ 目录为同源文件。\",\n    \"应用内每局可「导出本局台账」；结算后可「复演一局」更换材料、试印方向与契约归属。\"\n  ]\n}"
    },
    {
      "id": "map-manifest-md",
      "name": "组队标图-材料对照.md",
      "kind": "md",
      "path": "对照件/组队标图-材料对照.md",
      "content": "# 组队标图 · 材料对照件\n\n> 用途：为游戏界面试映台「组队地图」的标图层提供对照依据。交付者可凭本件回看《双队传画的接色公约》金局实际使用的材料、工序与结算；配套 JSON 供系统读取，应用内「对照件库」可直接查看全部源件。\n\n生成时间：2026-12-07T23:52:32.284Z　｜　版本：covenant-1.0\n\n## 一、组队地图标图节点\n\n| 节点 | 类型 | 标图说明 |\n| --- | --- | --- |\n| 试映台大门（gate） | gate | 游戏界面试映台的入口，所有标图与试映从这里出发。 |\n| 集合坪（rally） | team | 组队集合处：两席画师在此认领左右半壁。 |\n| 分工巷（roles） | team | 原组队地图的分工节点：看半张壁画、各执一色。 |\n| 交换栈（exchange） | exchange | 交换节点的旧栈房；传画公约中「开画后交换契约」沿用此栈的换约规矩。 |\n| 标图阁（mark） | mark | 为组队标图准备对照件：交付者在此回看每局用过哪份材料。 |\n| 传画工坊（workshop） | workshop·新开 | 本次新增的工坊：双队传画的接色公约在此开演。两席轮换颜料印纸，一管共享色过手，一块试印色片定取舍。 |\n| 对照件库（archive） | archive | 保存开场对照件、材料对照、结算记录与那件未参与选定的参照。 |\n\n本次在地图新增节点 **传画工坊 · 双队传画的接色公约**（workshop，坐标 640,180），与「分工巷 / 交换栈 / 标图阁」有路相连。\n\n## 二、金局用过哪份材料（可回溯）\n\n### 底纸与颜料匣（轮换后实际配对）\n\n| 席别 | 底纸 | 纸色 | 颜料匣 | 颜料 |\n| --- | --- | --- | --- | --- |\n| 左席/左画片 | 米黄笺 | #EBD9B4 | 云土匣 | teng、zhu、bai |\n| 右席/右画片 | 澄心宣 | #F6F2E7 | 山色匣 | hua、shiLv、zhe |\n\n轮换执行次数：**1**（初始 L=澄心宣+山色匣、R=米黄笺+云土匣；执行一次轮换后对上表配对）。\n\n### 共享罐（上一作者预调）与罐底样\n\n- 配方：赭石 0.5 / 藤黄 0.3 / 花青 0.3\n- 封罐罐底留样色：`#9c7d5d`\n\n### 唯一试印色片\n\n- 去向：试左半余纸（耗 6 工秒，湿接窗口保全）\n- 试印成样：`#b69466`，对罐底样 ΔE=11.4\n\n### 契约归属与交换\n\n- 初始：左席《缝色相连》、右席《块色可重制》；开画后交换 1 次。\n- 最终：左席担《块色可重制》（100 分，达成）；右席担《缝色相连》（94 分，达成）。\n\n### 八块颜色台账\n\n| 画块 | 席 | 底纸 | 配方 | 封存 | 干后色 |\n| --- | --- | --- | --- | --- | --- |\n| 左·远岑 | L | mi | 藤黄 0.6 / 朱砂 0.3 / 蛤白 0.2 | 是 | `#ebb371` |\n| 左·中坡 | L | mi | 藤黄 0.2 / 朱砂 0.6 / 蛤白 0.3 | 是 | `#e5a479` |\n| 左·近岸 | L | mi | 藤黄 0.2 / 朱砂 0.3 / 蛤白 0.6 | 是 | `#f1c69b` |\n| 左缝口 | L | mi | 赭石 0.3 / 藤黄 0.1 / 花青 0.3 / 朱砂 0.1 | 是 | `#a9896a` |\n| 右·远岭 | R | xuan | 花青 0.6 / 石绿 0.3 / 赭石 0.2 | 是 | `#647c80` |\n| 右·中川 | R | xuan | 花青 0.2 / 石绿 0.6 / 赭石 0.3 | 是 | `#738876` |\n| 右·近渚 | R | xuan | 花青 0.2 / 石绿 0.3 / 赭石 0.6 | 是 | `#8a816d` |\n| 右缝口 | R | xuan | 赭石 0.5 / 藤黄 0.3 / 花青 0.3 / 朱砂 0.1 | 是 | `#a8866a` |\n\n### 复测结算\n\n- 罐底样 `#9c7d5d`；左缝实测 `#a9896a`（ΔE 4.8）；右缝实测 `#a8866a`（ΔE 4.6）；跨缝 ΔE 2。\n- 湿接：窗口内成功；契约甲综合 94 分（达成）。\n- 头条：两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。\n\n## 三、对照局（试右半失时）\n\n- 右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。\n- 缝分 57（湿接 missed=true，跨缝 ΔE 10.1）。\n- 完整记录：`对照件/对照局-试右失时-结算记录.json`。\n\n## 四、未参与选定的参照\n\n- 《未选参照 ·《残壁旧缝》》（ref-old-seam）：取自旧壁画的一段中缝残片：两侧历经百年仍色相续接。它是公约的参照标本，不进入本次任何选料、试印与配方；揭晓后可与两张新画片并看，并允许开新局复演。\n- 源件：`对照件/未参与选定的参照-残壁旧缝.svg`。它不在三种底纸、六色颜料、两组匣与任何选项中；揭晓后现身并允许复演。\n\n## 五、交付者回看路径\n\n1. 在试映台打开「组队地图」，点「传画工坊」节点进入公约；标图阁与「组队标图 · 材料对照层」展示本件摘要。\n2. 交付者可在「对照件库」回看开场、材料台账、两局结算与并置画片；仓库 对照件/ 目录为同源文件。\n3. 应用内每局可「导出本局台账」；结算后可「复演一局」更换材料、试印方向与契约归属。\n\n## 六、对照件清单\n\n- 对照件/双队传画的接色公约-开场对照.md\n- 对照件/双队传画的接色公约-开场对照.json\n- 对照件/组队标图-材料对照.json\n- 对照件/组队标图-材料对照.md\n- 对照件/金局-试左湿接-结算记录.json\n- 对照件/对照局-试右失时-结算记录.json\n- 对照件/金局并置画片.svg\n- 对照件/未参与选定的参照-残壁旧缝.svg\n"
    },
    {
      "id": "golden-record",
      "name": "金局-试左湿接-结算记录.json",
      "kind": "json",
      "path": "对照件/金局-试左湿接-结算记录.json",
      "content": "{\n  \"kind\": \"covenant-run-record\",\n  \"scenario\": \"golden-proof-left-wet-join\",\n  \"generatedAt\": \"2026-12-07T23:52:32.284Z\",\n  \"note\": \"金局：默认材料 → 轮换一次（左席得米黄笺+云土匣，右席得澄心宣+山色匣）→ 封罐 → 交换契约（左担块色可重制、右担缝色相连）→ 唯一色片试左半 → 双缝智能校正并回校 → 右缝窗口内湿接 → 八块全封存 → 晾干结算。\",\n  \"manifest\": {\n    \"schema\": \"two-team-color-covenant/material-manifest@1\",\n    \"runId\": \"golden-proof-left\",\n    \"createdAt\": \"2026-12-07T23:52:32.286Z\",\n    \"materials\": {\n      \"papers\": {\n        \"L\": {\n          \"id\": \"mi\",\n          \"name\": \"米黄笺\",\n          \"tintHex\": \"#EBD9B4\"\n        },\n        \"R\": {\n          \"id\": \"xuan\",\n          \"name\": \"澄心宣\",\n          \"tintHex\": \"#F6F2E7\"\n        }\n      },\n      \"palettes\": {\n        \"L\": {\n          \"id\": \"GB\",\n          \"name\": \"云土匣\",\n          \"pigments\": [\n            \"teng\",\n            \"zhu\",\n            \"bai\"\n          ]\n        },\n        \"R\": {\n          \"id\": \"GA\",\n          \"name\": \"山色匣\",\n          \"pigments\": [\n            \"hua\",\n            \"shiLv\",\n            \"zhe\"\n          ]\n        }\n      },\n      \"rotations\": 1,\n      \"rotationLog\": [\n        {\n          \"n\": 1,\n          \"pair\": {\n            \"papers\": {\n              \"L\": \"mi\",\n              \"R\": \"xuan\"\n            },\n            \"palettes\": {\n              \"L\": \"GB\",\n              \"R\": \"GA\"\n            }\n          },\n          \"at\": 1\n        }\n      ],\n      \"jar\": {\n        \"recipe\": [\n          {\n            \"pigment\": \"zhe\",\n            \"w\": 0.5\n          },\n          {\n            \"pigment\": \"teng\",\n            \"w\": 0.3\n          },\n          {\n            \"pigment\": \"hua\",\n            \"w\": 0.3\n          }\n        ],\n        \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3\",\n        \"bottomSampleHex\": \"#9c7d5d\"\n      },\n      \"swatch\": {\n        \"target\": \"L\",\n        \"cost\": 6,\n        \"proofHex\": \"#b69466\",\n        \"proofDE\": 11.4\n      },\n      \"contractsFinal\": {\n        \"L\": \"repro\",\n        \"R\": \"seam\"\n      },\n      \"contractHistory\": [\n        {\n          \"n\": 1,\n          \"clock\": 0,\n          \"phase\": \"painting\",\n          \"by\": \"player\",\n          \"before\": {\n            \"L\": \"seam\",\n            \"R\": \"repro\"\n          },\n          \"after\": {\n            \"L\": \"repro\",\n            \"R\": \"seam\"\n          }\n        }\n      ],\n      \"blocks\": [\n        {\n          \"id\": \"L1\",\n          \"name\": \"左·远岑\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.2\n            }\n          ],\n          \"recipeText\": \"藤黄 0.6 / 朱砂 0.3 / 蛤白 0.2\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.2\n            }\n          ],\n          \"finalHex\": \"#ebb371\"\n        },\n        {\n          \"id\": \"L2\",\n          \"name\": \"左·中坡\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"藤黄 0.2 / 朱砂 0.6 / 蛤白 0.3\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.3\n            }\n          ],\n          \"finalHex\": \"#e5a479\"\n        },\n        {\n          \"id\": \"L3\",\n          \"name\": \"左·近岸\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.6\n            }\n          ],\n          \"recipeText\": \"藤黄 0.2 / 朱砂 0.3 / 蛤白 0.6\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"bai\",\n              \"w\": 0.6\n            }\n          ],\n          \"finalHex\": \"#f1c69b\"\n        },\n        {\n          \"id\": \"SL\",\n          \"name\": \"左缝口\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.1\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.1\n            }\n          ],\n          \"recipeText\": \"赭石 0.3 / 藤黄 0.1 / 花青 0.3 / 朱砂 0.1\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.1\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.1\n            }\n          ],\n          \"finalHex\": \"#a9896a\"\n        },\n        {\n          \"id\": \"R1\",\n          \"name\": \"右·远岭\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.2\n            }\n          ],\n          \"recipeText\": \"花青 0.6 / 石绿 0.3 / 赭石 0.2\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.2\n            }\n          ],\n          \"finalHex\": \"#647c80\"\n        },\n        {\n          \"id\": \"R2\",\n          \"name\": \"右·中川\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"花青 0.2 / 石绿 0.6 / 赭石 0.3\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            }\n          ],\n          \"finalHex\": \"#738876\"\n        },\n        {\n          \"id\": \"R3\",\n          \"name\": \"右·近渚\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.6\n            }\n          ],\n          \"recipeText\": \"花青 0.2 / 石绿 0.3 / 赭石 0.6\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.6\n            }\n          ],\n          \"finalHex\": \"#8a816d\"\n        },\n        {\n          \"id\": \"SR\",\n          \"name\": \"右缝口\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.1\n            }\n          ],\n          \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3 / 朱砂 0.1\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 0.1\n            }\n          ],\n          \"finalHex\": \"#a8866a\"\n        }\n      ],\n      \"unusedReference\": \"ref-old-seam（未参与任何选定）\"\n    },\n    \"settlement\": {\n      \"headline\": \"两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。\",\n      \"fulfilledSeats\": [\n        \"L\",\n        \"R\"\n      ],\n      \"jarBottomHex\": \"#9c7d5d\",\n      \"seam\": {\n        \"sLHex\": \"#a9896a\",\n        \"sRHex\": \"#a8866a\",\n        \"pairDE\": 2,\n        \"jarDEL\": 4.8,\n        \"jarDER\": 4.6,\n        \"jarDEAvg\": 4.7,\n        \"continuity\": 96,\n        \"jarFidelity\": 87,\n        \"wetScore\": 100,\n        \"joined\": true,\n        \"missed\": false,\n        \"startClock\": 9,\n        \"deadline\": 49,\n        \"srPaintedAt\": 34,\n        \"score\": 94,\n        \"pass\": true\n      },\n      \"verdicts\": {\n        \"L\": {\n          \"contract\": \"repro\",\n          \"contractName\": \"契约乙 · 块色可重制\",\n          \"pass\": true,\n          \"score\": 100,\n          \"metrics\": {\n            \"avgDE\": 0,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"sealedCount\": 4\n          },\n          \"reasons\": [\n            \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n            \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n          ]\n        },\n        \"R\": {\n          \"contract\": \"seam\",\n          \"contractName\": \"契约甲 · 缝色相连\",\n          \"pass\": true,\n          \"score\": 94,\n          \"metrics\": {\n            \"pairDE\": 2,\n            \"jarDE_L\": 4.8,\n            \"jarDE_R\": 4.6,\n            \"jarDEAvg\": 4.7,\n            \"continuity\": 96,\n            \"jarFidelity\": 87,\n            \"wetScore\": 100,\n            \"joined\": true\n          },\n          \"reasons\": [\n            \"湿接在时限内完成（右缝落笔钟点 34 ≤ 截止 49），中缝晕染相连。\",\n            \"两缝口并置色差 ΔE=2（阈值 ≤ 12）。\",\n            \"两缝口对罐底样复测平均 ΔE=4.7。\"\n          ]\n        }\n      }\n    },\n    \"actionCount\": 32\n  },\n  \"actionLog\": [\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"create\",\n      \"detail\": \"开局：双队传画的接色公约\",\n      \"materials\": {\n        \"papers\": {\n          \"L\": \"mi\",\n          \"R\": \"xuan\"\n        },\n        \"palettes\": {\n          \"L\": \"GB\",\n          \"R\": \"GA\"\n        }\n      }\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"phase\",\n      \"detail\": \"开场毕，进入备料立约\"\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"rotate\",\n      \"detail\": \"第 1 次轮换：两席交换印纸与颜料匣\",\n      \"pairAfter\": {\n        \"papers\": {\n          \"L\": \"mi\",\n          \"R\": \"xuan\"\n        },\n        \"palettes\": {\n          \"L\": \"GB\",\n          \"R\": \"GA\"\n        }\n      }\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"jar-seal\",\n      \"detail\": \"封罐留底样：赭石0.5 / 藤黄0.3 / 花青0.3 → 罐底样 #9c7d5d\",\n      \"recipe\": [\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.5\n        },\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.3\n        }\n      ],\n      \"bottomSample\": [\n        156,\n        125,\n        93\n      ],\n      \"bottomHex\": \"#9c7d5d\"\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"phase\",\n      \"detail\": \"开画：左席作为上一作者先执半壁，契约已生效（开画后可交换）\"\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"contract-exchange\",\n      \"detail\": \"交换契约：左席改担《块色可重制》，右席改担《缝色相连》\",\n      \"history\": {\n        \"n\": 1,\n        \"clock\": 0,\n        \"phase\": \"painting\",\n        \"by\": \"player\",\n        \"before\": {\n          \"L\": \"seam\",\n          \"R\": \"repro\"\n        },\n        \"after\": {\n          \"L\": \"repro\",\n          \"R\": \"seam\"\n        }\n      }\n    },\n    {\n      \"t\": 3,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·远岑：藤黄0.6·朱砂0.3·蛤白0.2（湿色 #d39453，预算干色 #ebb371）\",\n      \"cost\": 3,\n      \"clock\": 3\n    },\n    {\n      \"t\": 3,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 左·远岑 配方（bai:0.2|teng:0.6|zhu:0.3），可供晾干后重制复测\",\n      \"block\": \"L1\",\n      \"recipe\": [\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"zhu\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"bai\",\n          \"w\": 0.2\n        }\n      ]\n    },\n    {\n      \"t\": 6,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·中坡：藤黄0.2·朱砂0.6·蛤白0.3（湿色 #cb7f5f，预算干色 #e5a479）\",\n      \"cost\": 3,\n      \"clock\": 6\n    },\n    {\n      \"t\": 6,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 左·中坡 配方（bai:0.3|teng:0.2|zhu:0.6），可供晾干后重制复测\",\n      \"block\": \"L2\",\n      \"recipe\": [\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"zhu\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"bai\",\n          \"w\": 0.3\n        }\n      ]\n    },\n    {\n      \"t\": 9,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·近岸：藤黄0.2·朱砂0.3·蛤白0.6（湿色 #dbad8c，预算干色 #f1c69b）\",\n      \"cost\": 3,\n      \"clock\": 9\n    },\n    {\n      \"t\": 9,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 左·近岸 配方（bai:0.6|teng:0.2|zhu:0.3），可供晾干后重制复测\",\n      \"block\": \"L3\",\n      \"recipe\": [\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"zhu\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"bai\",\n          \"w\": 0.6\n        }\n      ]\n    },\n    {\n      \"t\": 12,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左缝口：赭石0.5·藤黄0.3·花青0.3（湿色 #8c6a45，预算干色 #b69466）\",\n      \"cost\": 3,\n      \"clock\": 12\n    },\n    {\n      \"t\": 12,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"wet-start\",\n      \"detail\": \"左缝口湿笔落下，湿接时限 40 工秒（截止于钟点 49）\"\n    },\n    {\n      \"t\": 18,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"proof\",\n      \"detail\": \"色片在左半余纸（同案，6 工秒）试印\",\n      \"cost\": 6,\n      \"clock\": 18\n    },\n    {\n      \"t\": 18,\n      \"wall\": \"2026-12-07T23:52:32.286Z\",\n      \"type\": \"proof-result\",\n      \"detail\": \"试印成样 #b69466（米黄笺），与罐底样 #9c7d5d 色差 ΔE=11.4\",\n      \"proof\": [\n        182,\n        148,\n        102\n      ],\n      \"paper\": \"mi\",\n      \"de\": 11.4\n    },\n    {\n      \"t\": 20,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"retouch\",\n      \"detail\": \"湿笔回校 左缝口，改用校正配方\",\n      \"cost\": 2,\n      \"clock\": 20\n    },\n    {\n      \"t\": 20,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 左缝口 配方（hua:0.3|teng:0.1|zhe:0.3|zhu:0.1），可供晾干后重制复测\",\n      \"block\": \"SL\",\n      \"recipe\": [\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.1\n        },\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhu\",\n          \"w\": 0.1\n        }\n      ]\n    },\n    {\n      \"t\": 24,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"handoff\",\n      \"detail\": \"左席把共享罐、罐底样与配方台账交给右席（交罐换席）\",\n      \"cost\": 4,\n      \"clock\": 24\n    },\n    {\n      \"t\": 24,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"seat-switch\",\n      \"detail\": \"右席就案，开始右半作画\"\n    },\n    {\n      \"t\": 25,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"switch\",\n      \"detail\": \"席位轮换就座（1 工秒）\",\n      \"cost\": 1,\n      \"clock\": 25\n    },\n    {\n      \"t\": 28,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·远岭：花青0.6·石绿0.3·赭石0.2（湿色 #405b5d，预算干色 #647c80）\",\n      \"cost\": 3,\n      \"clock\": 28\n    },\n    {\n      \"t\": 28,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·远岭 配方（hua:0.6|shiLv:0.3|zhe:0.2），可供晾干后重制复测\",\n      \"block\": \"R1\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.2\n        }\n      ]\n    },\n    {\n      \"t\": 31,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·中川：花青0.2·石绿0.6·赭石0.3（湿色 #526951，预算干色 #738876）\",\n      \"cost\": 3,\n      \"clock\": 31\n    },\n    {\n      \"t\": 31,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·中川 配方（hua:0.2|shiLv:0.6|zhe:0.3），可供晾干后重制复测\",\n      \"block\": \"R2\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.3\n        }\n      ]\n    },\n    {\n      \"t\": 34,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·近渚：花青0.2·石绿0.3·赭石0.6（湿色 #6c6048，预算干色 #8a816d）\",\n      \"cost\": 3,\n      \"clock\": 34\n    },\n    {\n      \"t\": 34,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·近渚 配方（hua:0.2|shiLv:0.3|zhe:0.6），可供晾干后重制复测\",\n      \"block\": \"R3\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.6\n        }\n      ]\n    },\n    {\n      \"t\": 37,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右缝口：赭石0.5·藤黄0.3·花青0.3·朱砂0.1（湿色 #8f6643，预算干色 #a8866a）\",\n      \"cost\": 3,\n      \"clock\": 37\n    },\n    {\n      \"t\": 37,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"wet-join\",\n      \"detail\": \"右缝在湿接窗口内接上（Δ钟点 25/40）：湿接成功，中缝晕染相连\"\n    },\n    {\n      \"t\": 37,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右缝口 配方（hua:0.3|teng:0.3|zhe:0.5|zhu:0.1），可供晾干后重制复测\",\n      \"block\": \"SR\",\n      \"recipe\": [\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.5\n        },\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhu\",\n          \"w\": 0.1\n        }\n      ]\n    },\n    {\n      \"t\": 37,\n      \"wall\": \"2026-12-07T23:52:32.287Z\",\n      \"type\": \"dry\",\n      \"detail\": \"两席画片入晾架：水分收干，纸色与颜料完成最终混色\"\n    },\n    {\n      \"t\": 37,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"settle\",\n      \"detail\": \"结算完成：两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。\",\n      \"result\": {\n        \"settledAt\": \"2026-12-07T23:52:32.288Z\",\n        \"clock\": 37,\n        \"jarBottomHex\": \"#9c7d5d\",\n        \"jarBottomRgb\": [\n          156,\n          125,\n          93\n        ],\n        \"seam\": {\n          \"sLHex\": \"#a9896a\",\n          \"sRHex\": \"#a8866a\",\n          \"pairDE\": 2,\n          \"jarDEL\": 4.8,\n          \"jarDER\": 4.6,\n          \"jarDEAvg\": 4.7,\n          \"continuity\": 96,\n          \"jarFidelity\": 87,\n          \"wetScore\": 100,\n          \"joined\": true,\n          \"missed\": false,\n          \"startClock\": 9,\n          \"deadline\": 49,\n          \"srPaintedAt\": 34,\n          \"score\": 94,\n          \"pass\": true\n        },\n        \"repro\": {\n          \"L\": {\n            \"rows\": [\n              {\n                \"id\": \"L1\",\n                \"name\": \"左·远岑\",\n                \"sealed\": true,\n                \"sealedKey\": \"bai:0.2|teng:0.6|zhu:0.3\",\n                \"remakeRgb\": [\n                  235,\n                  179,\n                  113\n                ],\n                \"remakeHex\": \"#ebb371\",\n                \"realHex\": \"#ebb371\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"L2\",\n                \"name\": \"左·中坡\",\n                \"sealed\": true,\n                \"sealedKey\": \"bai:0.3|teng:0.2|zhu:0.6\",\n                \"remakeRgb\": [\n                  229,\n                  164,\n                  121\n                ],\n                \"remakeHex\": \"#e5a479\",\n                \"realHex\": \"#e5a479\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"L3\",\n                \"name\": \"左·近岸\",\n                \"sealed\": true,\n                \"sealedKey\": \"bai:0.6|teng:0.2|zhu:0.3\",\n                \"remakeRgb\": [\n                  241,\n                  198,\n                  155\n                ],\n                \"remakeHex\": \"#f1c69b\",\n                \"realHex\": \"#f1c69b\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"SL\",\n                \"name\": \"左缝口\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.3|teng:0.1|zhe:0.3|zhu:0.1\",\n                \"remakeRgb\": [\n                  169,\n                  137,\n                  106\n                ],\n                \"remakeHex\": \"#a9896a\",\n                \"realHex\": \"#a9896a\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              }\n            ],\n            \"score\": 100,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"avgDE\": 0,\n            \"pass\": true\n          },\n          \"R\": {\n            \"rows\": [\n              {\n                \"id\": \"R1\",\n                \"name\": \"右·远岭\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.6|shiLv:0.3|zhe:0.2\",\n                \"remakeRgb\": [\n                  100,\n                  124,\n                  128\n                ],\n                \"remakeHex\": \"#647c80\",\n                \"realHex\": \"#647c80\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"R2\",\n                \"name\": \"右·中川\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.2|shiLv:0.6|zhe:0.3\",\n                \"remakeRgb\": [\n                  115,\n                  136,\n                  118\n                ],\n                \"remakeHex\": \"#738876\",\n                \"realHex\": \"#738876\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"R3\",\n                \"name\": \"右·近渚\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.2|shiLv:0.3|zhe:0.6\",\n                \"remakeRgb\": [\n                  138,\n                  129,\n                  109\n                ],\n                \"remakeHex\": \"#8a816d\",\n                \"realHex\": \"#8a816d\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"SR\",\n                \"name\": \"右缝口\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.3|teng:0.3|zhe:0.5|zhu:0.1\",\n                \"remakeRgb\": [\n                  168,\n                  134,\n                  106\n                ],\n                \"remakeHex\": \"#a8866a\",\n                \"realHex\": \"#a8866a\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              }\n            ],\n            \"score\": 100,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"avgDE\": 0,\n            \"pass\": true\n          }\n        },\n        \"regionReport\": {\n          \"L1\": {\n            \"id\": \"L1\",\n            \"name\": \"左·远岑\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.2\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.2\n              }\n            ],\n            \"expectedRgb\": [\n              235,\n              179,\n              113\n            ],\n            \"realRgb\": [\n              235,\n              179,\n              113\n            ],\n            \"dE\": 0\n          },\n          \"L2\": {\n            \"id\": \"L2\",\n            \"name\": \"左·中坡\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.3\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.3\n              }\n            ],\n            \"expectedRgb\": [\n              229,\n              164,\n              121\n            ],\n            \"realRgb\": [\n              229,\n              164,\n              121\n            ],\n            \"dE\": 0\n          },\n          \"L3\": {\n            \"id\": \"L3\",\n            \"name\": \"左·近岸\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.6\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"bai\",\n                \"w\": 0.6\n              }\n            ],\n            \"expectedRgb\": [\n              241,\n              198,\n              155\n            ],\n            \"realRgb\": [\n              241,\n              198,\n              155\n            ],\n            \"dE\": 0\n          },\n          \"SL\": {\n            \"id\": \"SL\",\n            \"name\": \"左缝口\",\n            \"seat\": \"L\",\n            \"kind\": \"seam\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.1\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.1\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"expectedRgb\": [\n              169,\n              137,\n              106\n            ],\n            \"realRgb\": [\n              169,\n              137,\n              106\n            ],\n            \"dE\": 0\n          },\n          \"R1\": {\n            \"id\": \"R1\",\n            \"name\": \"右·远岭\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"expectedRgb\": [\n              100,\n              124,\n              128\n            ],\n            \"realRgb\": [\n              100,\n              124,\n              128\n            ],\n            \"dE\": 0\n          },\n          \"R2\": {\n            \"id\": \"R2\",\n            \"name\": \"右·中川\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"expectedRgb\": [\n              115,\n              136,\n              118\n            ],\n            \"realRgb\": [\n              115,\n              136,\n              118\n            ],\n            \"dE\": 0\n          },\n          \"R3\": {\n            \"id\": \"R3\",\n            \"name\": \"右·近渚\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"expectedRgb\": [\n              138,\n              129,\n              109\n            ],\n            \"realRgb\": [\n              138,\n              129,\n              109\n            ],\n            \"dE\": 0\n          },\n          \"SR\": {\n            \"id\": \"SR\",\n            \"name\": \"右缝口\",\n            \"seat\": \"R\",\n            \"kind\": \"seam\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 0.1\n              }\n            ],\n            \"expectedRgb\": [\n              168,\n              134,\n              106\n            ],\n            \"realRgb\": [\n              168,\n              134,\n              106\n            ],\n            \"dE\": 0\n          }\n        },\n        \"verdicts\": {\n          \"L\": {\n            \"contract\": \"repro\",\n            \"contractName\": \"契约乙 · 块色可重制\",\n            \"pass\": true,\n            \"score\": 100,\n            \"metrics\": {\n              \"avgDE\": 0,\n              \"allSealed\": true,\n              \"allOk\": true,\n              \"sealedCount\": 4\n            },\n            \"reasons\": [\n              \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n              \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n            ]\n          },\n          \"R\": {\n            \"contract\": \"seam\",\n            \"contractName\": \"契约甲 · 缝色相连\",\n            \"pass\": true,\n            \"score\": 94,\n            \"metrics\": {\n              \"pairDE\": 2,\n              \"jarDE_L\": 4.8,\n              \"jarDE_R\": 4.6,\n              \"jarDEAvg\": 4.7,\n              \"continuity\": 96,\n              \"jarFidelity\": 87,\n              \"wetScore\": 100,\n              \"joined\": true\n            },\n            \"reasons\": [\n              \"湿接在时限内完成（右缝落笔钟点 34 ≤ 截止 49），中缝晕染相连。\",\n              \"两缝口并置色差 ΔE=2（阈值 ≤ 12）。\",\n              \"两缝口对罐底样复测平均 ΔE=4.7。\"\n            ]\n          }\n        },\n        \"fulfilledSeats\": [\n          \"L\",\n          \"R\"\n        ],\n        \"headline\": \"两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。\",\n        \"contractHistory\": [\n          {\n            \"n\": 1,\n            \"clock\": 0,\n            \"phase\": \"painting\",\n            \"by\": \"player\",\n            \"before\": {\n              \"L\": \"seam\",\n              \"R\": \"repro\"\n            },\n            \"after\": {\n              \"L\": \"repro\",\n              \"R\": \"seam\"\n            }\n          }\n        ],\n        \"swatch\": {\n          \"used\": true,\n          \"target\": \"L\",\n          \"cost\": 6,\n          \"atClock\": 18,\n          \"proofRgb\": [\n            182,\n            148,\n            102\n          ],\n          \"proofHex\": \"#b69466\",\n          \"proofDE\": 11.4\n        },\n        \"rotations\": 1\n      }\n    }\n  ]\n}"
    },
    {
      "id": "contrast-record",
      "name": "对照局-试右失时-结算记录.json",
      "kind": "json",
      "path": "对照件/对照局-试右失时-结算记录.json",
      "content": "{\n  \"kind\": \"covenant-run-record\",\n  \"scenario\": \"contrast-proof-right-missed-window\",\n  \"generatedAt\": \"2026-12-07T23:52:32.284Z\",\n  \"note\": \"对照局：同一材料与轮换；唯一色片试右半（34 工秒）越过 40 工秒湿接窗口；缝色不校正；右席四块封存。结果：左席《缝色相连》未达成（湿接失败、缝分 57），右席《块色可重制》达成（100）。\",\n  \"manifest\": {\n    \"schema\": \"two-team-color-covenant/material-manifest@1\",\n    \"runId\": \"contrast-proof-right-missed\",\n    \"createdAt\": \"2026-12-07T23:52:32.288Z\",\n    \"materials\": {\n      \"papers\": {\n        \"L\": {\n          \"id\": \"mi\",\n          \"name\": \"米黄笺\",\n          \"tintHex\": \"#EBD9B4\"\n        },\n        \"R\": {\n          \"id\": \"xuan\",\n          \"name\": \"澄心宣\",\n          \"tintHex\": \"#F6F2E7\"\n        }\n      },\n      \"palettes\": {\n        \"L\": {\n          \"id\": \"GB\",\n          \"name\": \"云土匣\",\n          \"pigments\": [\n            \"teng\",\n            \"zhu\",\n            \"bai\"\n          ]\n        },\n        \"R\": {\n          \"id\": \"GA\",\n          \"name\": \"山色匣\",\n          \"pigments\": [\n            \"hua\",\n            \"shiLv\",\n            \"zhe\"\n          ]\n        }\n      },\n      \"rotations\": 1,\n      \"rotationLog\": [\n        {\n          \"n\": 1,\n          \"pair\": {\n            \"papers\": {\n              \"L\": \"mi\",\n              \"R\": \"xuan\"\n            },\n            \"palettes\": {\n              \"L\": \"GB\",\n              \"R\": \"GA\"\n            }\n          },\n          \"at\": 1\n        }\n      ],\n      \"jar\": {\n        \"recipe\": [\n          {\n            \"pigment\": \"zhe\",\n            \"w\": 0.5\n          },\n          {\n            \"pigment\": \"teng\",\n            \"w\": 0.3\n          },\n          {\n            \"pigment\": \"hua\",\n            \"w\": 0.3\n          }\n        ],\n        \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3\",\n        \"bottomSampleHex\": \"#9c7d5d\"\n      },\n      \"swatch\": {\n        \"target\": \"R\",\n        \"cost\": 34,\n        \"proofHex\": \"#a5896b\",\n        \"proofDE\": 4.9\n      },\n      \"contractsFinal\": {\n        \"L\": \"seam\",\n        \"R\": \"repro\"\n      },\n      \"contractHistory\": [],\n      \"blocks\": [\n        {\n          \"id\": \"L1\",\n          \"name\": \"左·远岑\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"teng\",\n              \"w\": 1\n            }\n          ],\n          \"recipeText\": \"藤黄 1\",\n          \"sealed\": false,\n          \"sealedRecipe\": null,\n          \"finalHex\": \"#efbe5e\"\n        },\n        {\n          \"id\": \"L2\",\n          \"name\": \"左·中坡\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"zhu\",\n              \"w\": 1\n            }\n          ],\n          \"recipeText\": \"朱砂 1\",\n          \"sealed\": false,\n          \"sealedRecipe\": null,\n          \"finalHex\": \"#d57556\"\n        },\n        {\n          \"id\": \"L3\",\n          \"name\": \"左·近岸\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"bai\",\n              \"w\": 1\n            }\n          ],\n          \"recipeText\": \"蛤白 1\",\n          \"sealed\": false,\n          \"sealedRecipe\": null,\n          \"finalHex\": \"#fff1d1\"\n        },\n        {\n          \"id\": \"SL\",\n          \"name\": \"左缝口\",\n          \"seat\": \"L\",\n          \"paper\": \"mi\",\n          \"recipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3\",\n          \"sealed\": false,\n          \"sealedRecipe\": null,\n          \"finalHex\": \"#b69466\"\n        },\n        {\n          \"id\": \"R1\",\n          \"name\": \"右·远岭\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.2\n            }\n          ],\n          \"recipeText\": \"花青 0.6 / 石绿 0.3 / 赭石 0.2\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.2\n            }\n          ],\n          \"finalHex\": \"#647c80\"\n        },\n        {\n          \"id\": \"R2\",\n          \"name\": \"右·中川\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"花青 0.2 / 石绿 0.6 / 赭石 0.3\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.6\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.3\n            }\n          ],\n          \"finalHex\": \"#738876\"\n        },\n        {\n          \"id\": \"R3\",\n          \"name\": \"右·近渚\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.6\n            }\n          ],\n          \"recipeText\": \"花青 0.2 / 石绿 0.3 / 赭石 0.6\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.2\n            },\n            {\n              \"pigment\": \"shiLv\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.6\n            }\n          ],\n          \"finalHex\": \"#8a816d\"\n        },\n        {\n          \"id\": \"SR\",\n          \"name\": \"右缝口\",\n          \"seat\": \"R\",\n          \"paper\": \"xuan\",\n          \"recipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            }\n          ],\n          \"recipeText\": \"赭石 0.5 / 藤黄 0.3 / 花青 0.3\",\n          \"sealed\": true,\n          \"sealedRecipe\": [\n            {\n              \"pigment\": \"zhe\",\n              \"w\": 0.5\n            },\n            {\n              \"pigment\": \"teng\",\n              \"w\": 0.3\n            },\n            {\n              \"pigment\": \"hua\",\n              \"w\": 0.3\n            }\n          ],\n          \"finalHex\": \"#a5896b\"\n        }\n      ],\n      \"unusedReference\": \"ref-old-seam（未参与任何选定）\"\n    },\n    \"settlement\": {\n      \"headline\": \"右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。\",\n      \"fulfilledSeats\": [\n        \"R\"\n      ],\n      \"jarBottomHex\": \"#9c7d5d\",\n      \"seam\": {\n        \"sLHex\": \"#b69466\",\n        \"sRHex\": \"#a5896b\",\n        \"pairDE\": 10.1,\n        \"jarDEL\": 11.4,\n        \"jarDER\": 4.9,\n        \"jarDEAvg\": 8.2,\n        \"continuity\": 60,\n        \"jarFidelity\": 71,\n        \"wetScore\": 25,\n        \"joined\": false,\n        \"missed\": true,\n        \"startClock\": 9,\n        \"deadline\": 49,\n        \"srPaintedAt\": 60,\n        \"score\": 57,\n        \"pass\": false\n      },\n      \"verdicts\": {\n        \"L\": {\n          \"contract\": \"seam\",\n          \"contractName\": \"契约甲 · 缝色相连\",\n          \"pass\": false,\n          \"score\": 57,\n          \"metrics\": {\n            \"pairDE\": 10.1,\n            \"jarDE_L\": 11.4,\n            \"jarDE_R\": 4.9,\n            \"jarDEAvg\": 8.2,\n            \"continuity\": 60,\n            \"jarFidelity\": 71,\n            \"wetScore\": 25,\n            \"joined\": false\n          },\n          \"reasons\": [\n            \"错过左半湿接时限（60 > 49 工秒），中缝为干接硬边。\",\n            \"两缝口并置色差 ΔE=10.1（阈值 ≤ 12）。\",\n            \"两缝口对罐底样复测平均 ΔE=8.2。\",\n            \"缝色综合分未达承诺线，或跨缝色差超出容差。\"\n          ]\n        },\n        \"R\": {\n          \"contract\": \"repro\",\n          \"contractName\": \"契约乙 · 块色可重制\",\n          \"pass\": true,\n          \"score\": 100,\n          \"metrics\": {\n            \"avgDE\": 0,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"sealedCount\": 4\n          },\n          \"reasons\": [\n            \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n            \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n          ]\n        }\n      }\n    },\n    \"actionCount\": 26\n  },\n  \"actionLog\": [\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"create\",\n      \"detail\": \"开局：双队传画的接色公约\",\n      \"materials\": {\n        \"papers\": {\n          \"L\": \"mi\",\n          \"R\": \"xuan\"\n        },\n        \"palettes\": {\n          \"L\": \"GB\",\n          \"R\": \"GA\"\n        }\n      }\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"phase\",\n      \"detail\": \"开场毕，进入备料立约\"\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"rotate\",\n      \"detail\": \"第 1 次轮换：两席交换印纸与颜料匣\",\n      \"pairAfter\": {\n        \"papers\": {\n          \"L\": \"mi\",\n          \"R\": \"xuan\"\n        },\n        \"palettes\": {\n          \"L\": \"GB\",\n          \"R\": \"GA\"\n        }\n      }\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"jar-seal\",\n      \"detail\": \"封罐留底样：赭石0.5 / 藤黄0.3 / 花青0.3 → 罐底样 #9c7d5d\",\n      \"recipe\": [\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.5\n        },\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.3\n        }\n      ],\n      \"bottomSample\": [\n        156,\n        125,\n        93\n      ],\n      \"bottomHex\": \"#9c7d5d\"\n    },\n    {\n      \"t\": 0,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"phase\",\n      \"detail\": \"开画：左席作为上一作者先执半壁，契约已生效（开画后可交换）\"\n    },\n    {\n      \"t\": 3,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·远岑：藤黄1（湿色 #d8a23a，预算干色 #efbe5e）\",\n      \"cost\": 3,\n      \"clock\": 3\n    },\n    {\n      \"t\": 6,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·中坡：朱砂1（湿色 #b5402f，预算干色 #d57556）\",\n      \"cost\": 3,\n      \"clock\": 6\n    },\n    {\n      \"t\": 9,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左·近岸：蛤白1（湿色 #efe7d6，预算干色 #fff1d1）\",\n      \"cost\": 3,\n      \"clock\": 9\n    },\n    {\n      \"t\": 12,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 左缝口：赭石0.5·藤黄0.3·花青0.3（湿色 #8c6a45，预算干色 #b69466）\",\n      \"cost\": 3,\n      \"clock\": 12\n    },\n    {\n      \"t\": 12,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"wet-start\",\n      \"detail\": \"左缝口湿笔落下，湿接时限 40 工秒（截止于钟点 49）\"\n    },\n    {\n      \"t\": 46,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"proof\",\n      \"detail\": \"色片在右半余纸（跨席送片候干，34 工秒）试印\",\n      \"cost\": 34,\n      \"clock\": 46\n    },\n    {\n      \"t\": 46,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"proof-result\",\n      \"detail\": \"试印成样 #a5896b（澄心宣），与罐底样 #9c7d5d 色差 ΔE=4.9\",\n      \"proof\": [\n        165,\n        137,\n        107\n      ],\n      \"paper\": \"xuan\",\n      \"de\": 4.9\n    },\n    {\n      \"t\": 50,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"handoff\",\n      \"detail\": \"左席把共享罐、罐底样与配方台账交给右席（交罐换席）\",\n      \"cost\": 4,\n      \"clock\": 50\n    },\n    {\n      \"t\": 50,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"seat-switch\",\n      \"detail\": \"右席就案，开始右半作画\"\n    },\n    {\n      \"t\": 51,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"switch\",\n      \"detail\": \"席位轮换就座（1 工秒）\",\n      \"cost\": 1,\n      \"clock\": 51\n    },\n    {\n      \"t\": 54,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·远岭：花青0.6·石绿0.3·赭石0.2（湿色 #405b5d，预算干色 #647c80）\",\n      \"cost\": 3,\n      \"clock\": 54\n    },\n    {\n      \"t\": 54,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·远岭 配方（hua:0.6|shiLv:0.3|zhe:0.2），可供晾干后重制复测\",\n      \"block\": \"R1\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.2\n        }\n      ]\n    },\n    {\n      \"t\": 57,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·中川：花青0.2·石绿0.6·赭石0.3（湿色 #526951，预算干色 #738876）\",\n      \"cost\": 3,\n      \"clock\": 57\n    },\n    {\n      \"t\": 57,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·中川 配方（hua:0.2|shiLv:0.6|zhe:0.3），可供晾干后重制复测\",\n      \"block\": \"R2\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.6\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.3\n        }\n      ]\n    },\n    {\n      \"t\": 60,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右·近渚：花青0.2·石绿0.3·赭石0.6（湿色 #6c6048，预算干色 #8a816d）\",\n      \"cost\": 3,\n      \"clock\": 60\n    },\n    {\n      \"t\": 60,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右·近渚 配方（hua:0.2|shiLv:0.3|zhe:0.6），可供晾干后重制复测\",\n      \"block\": \"R3\",\n      \"recipe\": [\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.2\n        },\n        {\n          \"pigment\": \"shiLv\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.6\n        }\n      ]\n    },\n    {\n      \"t\": 63,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"paint\",\n      \"detail\": \"落笔 右缝口：赭石0.5·藤黄0.3·花青0.3（湿色 #8c6a45，预算干色 #a5896b）\",\n      \"cost\": 3,\n      \"clock\": 63\n    },\n    {\n      \"t\": 63,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"wet-miss\",\n      \"detail\": \"右缝落笔时已过湿接时限（Δ钟点 51 > 40）：左缝已干，只能干接，中缝留硬边\"\n    },\n    {\n      \"t\": 63,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"recipe-seal\",\n      \"detail\": \"封存 右缝口 配方（hua:0.3|teng:0.3|zhe:0.5），可供晾干后重制复测\",\n      \"block\": \"SR\",\n      \"recipe\": [\n        {\n          \"pigment\": \"zhe\",\n          \"w\": 0.5\n        },\n        {\n          \"pigment\": \"teng\",\n          \"w\": 0.3\n        },\n        {\n          \"pigment\": \"hua\",\n          \"w\": 0.3\n        }\n      ]\n    },\n    {\n      \"t\": 63,\n      \"wall\": \"2026-12-07T23:52:32.288Z\",\n      \"type\": \"dry\",\n      \"detail\": \"两席画片入晾架：水分收干，纸色与颜料完成最终混色\"\n    },\n    {\n      \"t\": 63,\n      \"wall\": \"2026-12-07T23:52:32.289Z\",\n      \"type\": \"settle\",\n      \"detail\": \"结算完成：右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。\",\n      \"result\": {\n        \"settledAt\": \"2026-12-07T23:52:32.289Z\",\n        \"clock\": 63,\n        \"jarBottomHex\": \"#9c7d5d\",\n        \"jarBottomRgb\": [\n          156,\n          125,\n          93\n        ],\n        \"seam\": {\n          \"sLHex\": \"#b69466\",\n          \"sRHex\": \"#a5896b\",\n          \"pairDE\": 10.1,\n          \"jarDEL\": 11.4,\n          \"jarDER\": 4.9,\n          \"jarDEAvg\": 8.2,\n          \"continuity\": 60,\n          \"jarFidelity\": 71,\n          \"wetScore\": 25,\n          \"joined\": false,\n          \"missed\": true,\n          \"startClock\": 9,\n          \"deadline\": 49,\n          \"srPaintedAt\": 60,\n          \"score\": 57,\n          \"pass\": false\n        },\n        \"repro\": {\n          \"L\": {\n            \"rows\": [\n              {\n                \"id\": \"L1\",\n                \"name\": \"左·远岑\",\n                \"sealed\": false,\n                \"sealedKey\": null,\n                \"remakeRgb\": null,\n                \"remakeHex\": null,\n                \"realHex\": \"#efbe5e\",\n                \"dE\": null,\n                \"ok\": false,\n                \"score\": 0\n              },\n              {\n                \"id\": \"L2\",\n                \"name\": \"左·中坡\",\n                \"sealed\": false,\n                \"sealedKey\": null,\n                \"remakeRgb\": null,\n                \"remakeHex\": null,\n                \"realHex\": \"#d57556\",\n                \"dE\": null,\n                \"ok\": false,\n                \"score\": 0\n              },\n              {\n                \"id\": \"L3\",\n                \"name\": \"左·近岸\",\n                \"sealed\": false,\n                \"sealedKey\": null,\n                \"remakeRgb\": null,\n                \"remakeHex\": null,\n                \"realHex\": \"#fff1d1\",\n                \"dE\": null,\n                \"ok\": false,\n                \"score\": 0\n              },\n              {\n                \"id\": \"SL\",\n                \"name\": \"左缝口\",\n                \"sealed\": false,\n                \"sealedKey\": null,\n                \"remakeRgb\": null,\n                \"remakeHex\": null,\n                \"realHex\": \"#b69466\",\n                \"dE\": null,\n                \"ok\": false,\n                \"score\": 0\n              }\n            ],\n            \"score\": 0,\n            \"allSealed\": false,\n            \"allOk\": false,\n            \"avgDE\": 0,\n            \"pass\": false\n          },\n          \"R\": {\n            \"rows\": [\n              {\n                \"id\": \"R1\",\n                \"name\": \"右·远岭\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.6|shiLv:0.3|zhe:0.2\",\n                \"remakeRgb\": [\n                  100,\n                  124,\n                  128\n                ],\n                \"remakeHex\": \"#647c80\",\n                \"realHex\": \"#647c80\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"R2\",\n                \"name\": \"右·中川\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.2|shiLv:0.6|zhe:0.3\",\n                \"remakeRgb\": [\n                  115,\n                  136,\n                  118\n                ],\n                \"remakeHex\": \"#738876\",\n                \"realHex\": \"#738876\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"R3\",\n                \"name\": \"右·近渚\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.2|shiLv:0.3|zhe:0.6\",\n                \"remakeRgb\": [\n                  138,\n                  129,\n                  109\n                ],\n                \"remakeHex\": \"#8a816d\",\n                \"realHex\": \"#8a816d\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              },\n              {\n                \"id\": \"SR\",\n                \"name\": \"右缝口\",\n                \"sealed\": true,\n                \"sealedKey\": \"hua:0.3|teng:0.3|zhe:0.5\",\n                \"remakeRgb\": [\n                  165,\n                  137,\n                  107\n                ],\n                \"remakeHex\": \"#a5896b\",\n                \"realHex\": \"#a5896b\",\n                \"dE\": 0,\n                \"ok\": true,\n                \"score\": 100\n              }\n            ],\n            \"score\": 100,\n            \"allSealed\": true,\n            \"allOk\": true,\n            \"avgDE\": 0,\n            \"pass\": true\n          }\n        },\n        \"regionReport\": {\n          \"L1\": {\n            \"id\": \"L1\",\n            \"name\": \"左·远岑\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"teng\",\n                \"w\": 1\n              }\n            ],\n            \"sealedRecipe\": null,\n            \"expectedRgb\": [\n              239,\n              190,\n              94\n            ],\n            \"realRgb\": [\n              239,\n              190,\n              94\n            ],\n            \"dE\": 0\n          },\n          \"L2\": {\n            \"id\": \"L2\",\n            \"name\": \"左·中坡\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhu\",\n                \"w\": 1\n              }\n            ],\n            \"sealedRecipe\": null,\n            \"expectedRgb\": [\n              213,\n              117,\n              86\n            ],\n            \"realRgb\": [\n              213,\n              117,\n              86\n            ],\n            \"dE\": 0\n          },\n          \"L3\": {\n            \"id\": \"L3\",\n            \"name\": \"左·近岸\",\n            \"seat\": \"L\",\n            \"kind\": \"scene\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"bai\",\n                \"w\": 1\n              }\n            ],\n            \"sealedRecipe\": null,\n            \"expectedRgb\": [\n              255,\n              241,\n              209\n            ],\n            \"realRgb\": [\n              255,\n              241,\n              209\n            ],\n            \"dE\": 0\n          },\n          \"SL\": {\n            \"id\": \"SL\",\n            \"name\": \"左缝口\",\n            \"seat\": \"L\",\n            \"kind\": \"seam\",\n            \"paper\": \"mi\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              }\n            ],\n            \"sealedRecipe\": null,\n            \"expectedRgb\": [\n              182,\n              148,\n              102\n            ],\n            \"realRgb\": [\n              182,\n              148,\n              102\n            ],\n            \"dE\": 0\n          },\n          \"R1\": {\n            \"id\": \"R1\",\n            \"name\": \"右·远岭\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.2\n              }\n            ],\n            \"expectedRgb\": [\n              100,\n              124,\n              128\n            ],\n            \"realRgb\": [\n              100,\n              124,\n              128\n            ],\n            \"dE\": 0\n          },\n          \"R2\": {\n            \"id\": \"R2\",\n            \"name\": \"右·中川\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.6\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.3\n              }\n            ],\n            \"expectedRgb\": [\n              115,\n              136,\n              118\n            ],\n            \"realRgb\": [\n              115,\n              136,\n              118\n            ],\n            \"dE\": 0\n          },\n          \"R3\": {\n            \"id\": \"R3\",\n            \"name\": \"右·近渚\",\n            \"seat\": \"R\",\n            \"kind\": \"scene\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.2\n              },\n              {\n                \"pigment\": \"shiLv\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.6\n              }\n            ],\n            \"expectedRgb\": [\n              138,\n              129,\n              109\n            ],\n            \"realRgb\": [\n              138,\n              129,\n              109\n            ],\n            \"dE\": 0\n          },\n          \"SR\": {\n            \"id\": \"SR\",\n            \"name\": \"右缝口\",\n            \"seat\": \"R\",\n            \"kind\": \"seam\",\n            \"paper\": \"xuan\",\n            \"recipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              }\n            ],\n            \"sealedRecipe\": [\n              {\n                \"pigment\": \"zhe\",\n                \"w\": 0.5\n              },\n              {\n                \"pigment\": \"teng\",\n                \"w\": 0.3\n              },\n              {\n                \"pigment\": \"hua\",\n                \"w\": 0.3\n              }\n            ],\n            \"expectedRgb\": [\n              165,\n              137,\n              107\n            ],\n            \"realRgb\": [\n              165,\n              137,\n              107\n            ],\n            \"dE\": 0\n          }\n        },\n        \"verdicts\": {\n          \"L\": {\n            \"contract\": \"seam\",\n            \"contractName\": \"契约甲 · 缝色相连\",\n            \"pass\": false,\n            \"score\": 57,\n            \"metrics\": {\n              \"pairDE\": 10.1,\n              \"jarDE_L\": 11.4,\n              \"jarDE_R\": 4.9,\n              \"jarDEAvg\": 8.2,\n              \"continuity\": 60,\n              \"jarFidelity\": 71,\n              \"wetScore\": 25,\n              \"joined\": false\n            },\n            \"reasons\": [\n              \"错过左半湿接时限（60 > 49 工秒），中缝为干接硬边。\",\n              \"两缝口并置色差 ΔE=10.1（阈值 ≤ 12）。\",\n              \"两缝口对罐底样复测平均 ΔE=8.2。\",\n              \"缝色综合分未达承诺线，或跨缝色差超出容差。\"\n            ]\n          },\n          \"R\": {\n            \"contract\": \"repro\",\n            \"contractName\": \"契约乙 · 块色可重制\",\n            \"pass\": true,\n            \"score\": 100,\n            \"metrics\": {\n              \"avgDE\": 0,\n              \"allSealed\": true,\n              \"allOk\": true,\n              \"sealedCount\": 4\n            },\n            \"reasons\": [\n              \"已封存配方 4/4 块；重制平均 ΔE=0。\",\n              \"四块均可凭封存配方在同底纸上重制，颜色复测达标。\"\n            ]\n          }\n        },\n        \"fulfilledSeats\": [\n          \"R\"\n        ],\n        \"headline\": \"右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。\",\n        \"contractHistory\": [],\n        \"swatch\": {\n          \"used\": true,\n          \"target\": \"R\",\n          \"cost\": 34,\n          \"atClock\": 46,\n          \"proofRgb\": [\n            165,\n            137,\n            107\n          ],\n          \"proofHex\": \"#a5896b\",\n          \"proofDE\": 4.9\n        },\n        \"rotations\": 1\n      }\n    }\n  ]\n}"
    },
    {
      "id": "golden-svg",
      "name": "金局并置画片.svg",
      "kind": "svg",
      "path": "对照件/金局并置画片.svg",
      "content": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 980 600\" width=\"980\" height=\"600\" font-family=\"'Noto Serif SC','Songti SC',serif\">\n<rect width=\"980\" height=\"600\" fill=\"#EFE7D2\"/>\n<text x=\"490\" y=\"38\" text-anchor=\"middle\" font-size=\"26\" fill=\"#2c2820\" letter-spacing=\"4\">金局并置画片 · 试左半 · 湿接成功（引擎干色存档）</text>\n<rect x=\"30\" y=\"70\" width=\"430\" height=\"430\" rx=\"6\" fill=\"#EBD9B4\" stroke=\"#8a7448\" stroke-width=\"2\"/>\n<text x=\"245\" y=\"528\" text-anchor=\"middle\" font-size=\"17\" fill=\"#57503f\">左画片 · 左队（换约后担《块色可重制》100 分）</text>\n<rect x=\"520\" y=\"70\" width=\"430\" height=\"430\" rx=\"6\" fill=\"#F6F2E7\" stroke=\"#8a7448\" stroke-width=\"2\"/>\n<text x=\"735\" y=\"528\" text-anchor=\"middle\" font-size=\"17\" fill=\"#57503f\">右画片 · 右队（换约后担《缝色相连》94 分）</text>\n<rect x=\"55.8\" y=\"113.0\" width=\"378.4\" height=\"146.2\" fill=\"#ebb371\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"245.0\" y=\"186.1\" text-anchor=\"middle\" font-size=\"13\" fill=\"#3a352c\" opacity=\"0.92\">左·远岑</text>\n<rect x=\"55.8\" y=\"242.0\" width=\"378.4\" height=\"129.0\" fill=\"#e5a479\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"245.0\" y=\"306.5\" text-anchor=\"middle\" font-size=\"13\" fill=\"#3a352c\" opacity=\"0.92\">左·中坡</text>\n<rect x=\"55.8\" y=\"379.6\" width=\"378.4\" height=\"107.5\" fill=\"#f1c69b\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"245.0\" y=\"433.3\" text-anchor=\"middle\" font-size=\"13\" fill=\"#3a352c\" opacity=\"0.92\">左·近岸</text>\n<rect x=\"408.4\" y=\"95.8\" width=\"51.6\" height=\"378.4\" fill=\"#a9896a\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"434.2\" y=\"285.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#f7ecd4\" opacity=\"0.92\">左缝口</text>\n<rect x=\"545.8\" y=\"113.0\" width=\"378.4\" height=\"146.2\" fill=\"#647c80\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"735.0\" y=\"186.1\" text-anchor=\"middle\" font-size=\"13\" fill=\"#f7ecd4\" opacity=\"0.92\">右·远岭</text>\n<rect x=\"545.8\" y=\"242.0\" width=\"378.4\" height=\"129.0\" fill=\"#738876\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"735.0\" y=\"306.5\" text-anchor=\"middle\" font-size=\"13\" fill=\"#f7ecd4\" opacity=\"0.92\">右·中川</text>\n<rect x=\"545.8\" y=\"379.6\" width=\"378.4\" height=\"107.5\" fill=\"#8a816d\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"735.0\" y=\"433.3\" text-anchor=\"middle\" font-size=\"13\" fill=\"#f7ecd4\" opacity=\"0.92\">右·近渚</text>\n<rect x=\"520.0\" y=\"95.8\" width=\"51.6\" height=\"378.4\" fill=\"#a8866a\" stroke=\"rgba(60,48,30,.35)\" stroke-width=\"1.2\"/>\n<text x=\"545.8\" y=\"285.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#f7ecd4\" opacity=\"0.92\">右缝口</text>\n<line x1=\"460\" y1=\"90\" x2=\"460\" y2=\"480\" stroke=\"#3a352c\" stroke-width=\"2\" stroke-dasharray=\"7 7\" opacity=\"0.7\"/>\n<rect x=\"150\" y=\"540\" width=\"64\" height=\"40\" rx=\"7\" fill=\"#9c7d5d\" stroke=\"#6b5a33\" stroke-width=\"1.5\"/>\n<text x=\"182\" y=\"596\" text-anchor=\"middle\" font-size=\"13\" fill=\"#57503f\">罐底留样</text>\n<rect x=\"430\" y=\"540\" width=\"64\" height=\"40\" rx=\"7\" fill=\"#a9896a\" stroke=\"#6b5a33\" stroke-width=\"1.5\"/>\n<text x=\"462\" y=\"596\" text-anchor=\"middle\" font-size=\"13\" fill=\"#57503f\">左缝实测 #a9896a ΔE4.8</text>\n<rect x=\"710\" y=\"540\" width=\"64\" height=\"40\" rx=\"7\" fill=\"#a8866a\" stroke=\"#6b5a33\" stroke-width=\"1.5\"/>\n<text x=\"742\" y=\"596\" text-anchor=\"middle\" font-size=\"13\" fill=\"#57503f\">右缝实测 #a8866a ΔE4.6</text>\n<text x=\"950\" y=\"560\" text-anchor=\"end\" font-size=\"13\" fill=\"#8a8168\">跨缝 ΔE 2 ｜ 湿接 成功 ｜ 双契约达成</text>\n</svg>"
    },
    {
      "id": "unused-ref",
      "name": "未参与选定的参照-残壁旧缝.svg",
      "kind": "svg",
      "path": "对照件/未参与选定的参照-残壁旧缝.svg",
      "content": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 320\" width=\"480\" height=\"320\" role=\"img\" aria-label=\"未参与选定的参照：残壁旧缝\">\n  <defs>\n    <linearGradient id=\"wallL\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#C9B48C\"/>\n      <stop offset=\"1\" stop-color=\"#A98F66\"/>\n    </linearGradient>\n    <linearGradient id=\"wallR\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#B7A98C\"/>\n      <stop offset=\"1\" stop-color=\"#97876A\"/>\n    </linearGradient>\n    <filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"11\" result=\"n\"/>\n      <feColorMatrix in=\"n\" type=\"matrix\" values=\"0 0 0 0 0.23  0 0 0 0 0.20  0 0 0 0 0.15  0 0 0 0.16 0\"/>\n      <feComposite in2=\"SourceGraphic\" operator=\"in\"/>\n    </filter>\n    <filter id=\"soft\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\">\n      <feGaussianBlur stdDeviation=\"1.1\"/>\n    </filter>\n  </defs>\n\n  <!-- 残壁两瓣 -->\n  <path d=\"M14 18 L238 14 L240 306 L18 302 Z\" fill=\"url(#wallL)\"/>\n  <path d=\"M242 16 L466 20 L462 304 L240 306 Z\" fill=\"url(#wallR)\"/>\n\n  <!-- 左瓣旧画：远山与岸 -->\n  <path d=\"M20 150 C70 96 110 120 150 92 C185 68 215 96 238 84 L238 190 L20 190 Z\" fill=\"#46607A\" opacity=\"0.55\" filter=\"url(#soft)\"/>\n  <path d=\"M20 196 C80 176 140 200 238 182 L238 236 L20 236 Z\" fill=\"#9A6B45\" opacity=\"0.6\" filter=\"url(#soft)\"/>\n  <path d=\"M20 240 L238 232 L238 302 L18 302 Z\" fill=\"#D9CFB8\" opacity=\"0.5\"/>\n\n  <!-- 右瓣旧画：岭与川 -->\n  <path d=\"M242 96 C286 70 320 104 360 80 C400 58 438 92 462 86 L462 190 L242 190 Z\" fill=\"#3E5A72\" opacity=\"0.5\" filter=\"url(#soft)\"/>\n  <path d=\"M242 188 C300 204 360 176 462 196 L462 240 L242 236 Z\" fill=\"#8F6240\" opacity=\"0.55\" filter=\"url(#soft)\"/>\n  <path d=\"M242 240 L462 244 L462 304 L240 306 Z\" fill=\"#D2C8B0\" opacity=\"0.45\"/>\n\n  <!-- 百年仍相连的接色带（罐色旧样） -->\n  <path d=\"M226 14 C232 70 224 120 232 170 C240 220 230 260 238 306 L250 306 C244 258 252 218 246 168 C240 118 248 70 242 14 Z\"\n        fill=\"#8A5A38\" opacity=\"0.72\"/>\n  <path d=\"M231 14 C236 70 230 120 237 170 C243 218 235 262 241 306\" fill=\"none\" stroke=\"#6E462B\" stroke-width=\"2.4\" opacity=\"0.6\"/>\n\n  <!-- 裂缝（中缝本体与分叉） -->\n  <path d=\"M240 12 L238 48 L244 78 L237 112 L243 146 L239 182 L245 214 L238 250 L242 282 L240 308\"\n        fill=\"none\" stroke=\"#3A352C\" stroke-width=\"2.2\" opacity=\"0.78\" stroke-linecap=\"round\"/>\n  <path d=\"M240 112 L214 128 L196 126 M243 146 L268 160 L286 158 M238 250 L212 268 L198 266 M242 282 L268 292\"\n        fill=\"none\" stroke=\"#3A352C\" stroke-width=\"1.3\" opacity=\"0.6\" stroke-linecap=\"round\"/>\n\n  <!-- 剥落与颗粒 -->\n  <g fill=\"#E7DDC4\" opacity=\"0.5\">\n    <circle cx=\"60\" cy=\"60\" r=\"7\"/><circle cx=\"120\" cy=\"40\" r=\"4\"/><circle cx=\"330\" cy=\"52\" r=\"6\"/>\n    <circle cx=\"410\" cy=\"120\" r=\"5\"/><circle cx=\"90\" cy=\"280\" r=\"6\"/><circle cx=\"380\" cy=\"280\" r=\"8\"/>\n    <circle cx=\"170\" cy=\"150\" r=\"3\"/><circle cx=\"300\" cy=\"230\" r=\"4\"/>\n  </g>\n  <rect x=\"14\" y=\"18\" width=\"452\" height=\"288\" filter=\"url(#grain)\" opacity=\"0.5\"/>\n\n  <!-- 参照标签 -->\n  <g font-family=\"serif\" fill=\"#3A352C\">\n    <rect x=\"16\" y=\"286\" width=\"214\" height=\"26\" rx=\"4\" fill=\"#F2EAD6\" opacity=\"0.88\"/>\n    <text x=\"26\" y=\"304\" font-size=\"15\" letter-spacing=\"2\">未参与选定 ·《残壁旧缝》</text>\n  </g>\n</svg>"
    }
  ],
  "manifest": {
    "schema": "game-preview-stage/team-map-annotation@1",
    "generatedAt": "2026-12-07T23:52:32.284Z",
    "stage": "游戏界面试映台",
    "map": {
      "name": "原组队地图",
      "nodes": [
        {
          "id": "gate",
          "x": 70,
          "y": 430,
          "name": "试映台大门",
          "kind": "gate",
          "desc": "游戏界面试映台的入口，所有标图与试映从这里出发。"
        },
        {
          "id": "rally",
          "x": 190,
          "y": 330,
          "name": "集合坪",
          "kind": "team",
          "desc": "组队集合处：两席画师在此认领左右半壁。"
        },
        {
          "id": "roles",
          "x": 330,
          "y": 250,
          "name": "分工巷",
          "kind": "team",
          "desc": "原组队地图的分工节点：看半张壁画、各执一色。"
        },
        {
          "id": "exchange",
          "x": 470,
          "y": 300,
          "name": "交换栈",
          "kind": "exchange",
          "desc": "交换节点的旧栈房；传画公约中「开画后交换契约」沿用此栈的换约规矩。"
        },
        {
          "id": "mark",
          "x": 430,
          "y": 120,
          "name": "标图阁",
          "kind": "mark",
          "desc": "为组队标图准备对照件：交付者在此回看每局用过哪份材料。"
        },
        {
          "id": "workshop",
          "x": 640,
          "y": 180,
          "name": "传画工坊",
          "kind": "workshop",
          "badge": "新开",
          "desc": "本次新增的工坊：双队传画的接色公约在此开演。两席轮换颜料印纸，一管共享色过手，一块试印色片定取舍。"
        },
        {
          "id": "archive",
          "x": 760,
          "y": 360,
          "name": "对照件库",
          "kind": "archive",
          "desc": "保存开场对照件、材料对照、结算记录与那件未参与选定的参照。"
        }
      ],
      "edges": [
        [
          "gate",
          "rally"
        ],
        [
          "rally",
          "roles"
        ],
        [
          "roles",
          "exchange"
        ],
        [
          "exchange",
          "mark"
        ],
        [
          "mark",
          "workshop"
        ],
        [
          "exchange",
          "workshop"
        ],
        [
          "workshop",
          "archive"
        ]
      ],
      "addedNode": "workshop",
      "addedNodeTitle": "传画工坊 · 双队传画的接色公约"
    },
    "covenant": {
      "openingArtifact": "对照件/双队传画的接色公约-开场对照.md",
      "unusedReference": {
        "id": "ref-old-seam",
        "name": "未选参照 ·《残壁旧缝》",
        "status": "未参与选定",
        "description": "取自旧壁画的一段中缝残片：两侧历经百年仍色相续接。它是公约的参照标本，不进入本次任何选料、试印与配方；揭晓后可与两张新画片并看，并允许开新局复演。",
        "paletteNote": "残壁色：土赭 #9A6B45 / 旧青 #46607A / 墙粉 #D9CFB8 / 裂缝墨 #3A352C"
      },
      "unusedReferenceFile": "对照件/未参与选定的参照-残壁旧缝.svg",
      "golden": {
        "schema": "two-team-color-covenant/material-manifest@1",
        "runId": "golden-proof-left",
        "createdAt": "2026-12-07T23:52:32.286Z",
        "materials": {
          "papers": {
            "L": {
              "id": "mi",
              "name": "米黄笺",
              "tintHex": "#EBD9B4"
            },
            "R": {
              "id": "xuan",
              "name": "澄心宣",
              "tintHex": "#F6F2E7"
            }
          },
          "palettes": {
            "L": {
              "id": "GB",
              "name": "云土匣",
              "pigments": [
                "teng",
                "zhu",
                "bai"
              ]
            },
            "R": {
              "id": "GA",
              "name": "山色匣",
              "pigments": [
                "hua",
                "shiLv",
                "zhe"
              ]
            }
          },
          "rotations": 1,
          "rotationLog": [
            {
              "n": 1,
              "pair": {
                "papers": {
                  "L": "mi",
                  "R": "xuan"
                },
                "palettes": {
                  "L": "GB",
                  "R": "GA"
                }
              },
              "at": 1
            }
          ],
          "jar": {
            "recipe": [
              {
                "pigment": "zhe",
                "w": 0.5
              },
              {
                "pigment": "teng",
                "w": 0.3
              },
              {
                "pigment": "hua",
                "w": 0.3
              }
            ],
            "recipeText": "赭石 0.5 / 藤黄 0.3 / 花青 0.3",
            "bottomSampleHex": "#9c7d5d"
          },
          "swatch": {
            "target": "L",
            "cost": 6,
            "proofHex": "#b69466",
            "proofDE": 11.4
          },
          "contractsFinal": {
            "L": "repro",
            "R": "seam"
          },
          "contractHistory": [
            {
              "n": 1,
              "clock": 0,
              "phase": "painting",
              "by": "player",
              "before": {
                "L": "seam",
                "R": "repro"
              },
              "after": {
                "L": "repro",
                "R": "seam"
              }
            }
          ],
          "blocks": [
            {
              "id": "L1",
              "name": "左·远岑",
              "seat": "L",
              "paper": "mi",
              "recipe": [
                {
                  "pigment": "teng",
                  "w": 0.6
                },
                {
                  "pigment": "zhu",
                  "w": 0.3
                },
                {
                  "pigment": "bai",
                  "w": 0.2
                }
              ],
              "recipeText": "藤黄 0.6 / 朱砂 0.3 / 蛤白 0.2",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "teng",
                  "w": 0.6
                },
                {
                  "pigment": "zhu",
                  "w": 0.3
                },
                {
                  "pigment": "bai",
                  "w": 0.2
                }
              ],
              "finalHex": "#ebb371"
            },
            {
              "id": "L2",
              "name": "左·中坡",
              "seat": "L",
              "paper": "mi",
              "recipe": [
                {
                  "pigment": "teng",
                  "w": 0.2
                },
                {
                  "pigment": "zhu",
                  "w": 0.6
                },
                {
                  "pigment": "bai",
                  "w": 0.3
                }
              ],
              "recipeText": "藤黄 0.2 / 朱砂 0.6 / 蛤白 0.3",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "teng",
                  "w": 0.2
                },
                {
                  "pigment": "zhu",
                  "w": 0.6
                },
                {
                  "pigment": "bai",
                  "w": 0.3
                }
              ],
              "finalHex": "#e5a479"
            },
            {
              "id": "L3",
              "name": "左·近岸",
              "seat": "L",
              "paper": "mi",
              "recipe": [
                {
                  "pigment": "teng",
                  "w": 0.2
                },
                {
                  "pigment": "zhu",
                  "w": 0.3
                },
                {
                  "pigment": "bai",
                  "w": 0.6
                }
              ],
              "recipeText": "藤黄 0.2 / 朱砂 0.3 / 蛤白 0.6",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "teng",
                  "w": 0.2
                },
                {
                  "pigment": "zhu",
                  "w": 0.3
                },
                {
                  "pigment": "bai",
                  "w": 0.6
                }
              ],
              "finalHex": "#f1c69b"
            },
            {
              "id": "SL",
              "name": "左缝口",
              "seat": "L",
              "paper": "mi",
              "recipe": [
                {
                  "pigment": "zhe",
                  "w": 0.3
                },
                {
                  "pigment": "teng",
                  "w": 0.1
                },
                {
                  "pigment": "hua",
                  "w": 0.3
                },
                {
                  "pigment": "zhu",
                  "w": 0.1
                }
              ],
              "recipeText": "赭石 0.3 / 藤黄 0.1 / 花青 0.3 / 朱砂 0.1",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "zhe",
                  "w": 0.3
                },
                {
                  "pigment": "teng",
                  "w": 0.1
                },
                {
                  "pigment": "hua",
                  "w": 0.3
                },
                {
                  "pigment": "zhu",
                  "w": 0.1
                }
              ],
              "finalHex": "#a9896a"
            },
            {
              "id": "R1",
              "name": "右·远岭",
              "seat": "R",
              "paper": "xuan",
              "recipe": [
                {
                  "pigment": "hua",
                  "w": 0.6
                },
                {
                  "pigment": "shiLv",
                  "w": 0.3
                },
                {
                  "pigment": "zhe",
                  "w": 0.2
                }
              ],
              "recipeText": "花青 0.6 / 石绿 0.3 / 赭石 0.2",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "hua",
                  "w": 0.6
                },
                {
                  "pigment": "shiLv",
                  "w": 0.3
                },
                {
                  "pigment": "zhe",
                  "w": 0.2
                }
              ],
              "finalHex": "#647c80"
            },
            {
              "id": "R2",
              "name": "右·中川",
              "seat": "R",
              "paper": "xuan",
              "recipe": [
                {
                  "pigment": "hua",
                  "w": 0.2
                },
                {
                  "pigment": "shiLv",
                  "w": 0.6
                },
                {
                  "pigment": "zhe",
                  "w": 0.3
                }
              ],
              "recipeText": "花青 0.2 / 石绿 0.6 / 赭石 0.3",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "hua",
                  "w": 0.2
                },
                {
                  "pigment": "shiLv",
                  "w": 0.6
                },
                {
                  "pigment": "zhe",
                  "w": 0.3
                }
              ],
              "finalHex": "#738876"
            },
            {
              "id": "R3",
              "name": "右·近渚",
              "seat": "R",
              "paper": "xuan",
              "recipe": [
                {
                  "pigment": "hua",
                  "w": 0.2
                },
                {
                  "pigment": "shiLv",
                  "w": 0.3
                },
                {
                  "pigment": "zhe",
                  "w": 0.6
                }
              ],
              "recipeText": "花青 0.2 / 石绿 0.3 / 赭石 0.6",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "hua",
                  "w": 0.2
                },
                {
                  "pigment": "shiLv",
                  "w": 0.3
                },
                {
                  "pigment": "zhe",
                  "w": 0.6
                }
              ],
              "finalHex": "#8a816d"
            },
            {
              "id": "SR",
              "name": "右缝口",
              "seat": "R",
              "paper": "xuan",
              "recipe": [
                {
                  "pigment": "zhe",
                  "w": 0.5
                },
                {
                  "pigment": "teng",
                  "w": 0.3
                },
                {
                  "pigment": "hua",
                  "w": 0.3
                },
                {
                  "pigment": "zhu",
                  "w": 0.1
                }
              ],
              "recipeText": "赭石 0.5 / 藤黄 0.3 / 花青 0.3 / 朱砂 0.1",
              "sealed": true,
              "sealedRecipe": [
                {
                  "pigment": "zhe",
                  "w": 0.5
                },
                {
                  "pigment": "teng",
                  "w": 0.3
                },
                {
                  "pigment": "hua",
                  "w": 0.3
                },
                {
                  "pigment": "zhu",
                  "w": 0.1
                }
              ],
              "finalHex": "#a8866a"
            }
          ],
          "unusedReference": "ref-old-seam（未参与任何选定）"
        },
        "settlement": {
          "headline": "两张画片均完成承诺：左画片（左队） 与 右画片（右队） 各自契约复测通过。",
          "fulfilledSeats": [
            "L",
            "R"
          ],
          "jarBottomHex": "#9c7d5d",
          "seam": {
            "sLHex": "#a9896a",
            "sRHex": "#a8866a",
            "pairDE": 2,
            "jarDEL": 4.8,
            "jarDER": 4.6,
            "jarDEAvg": 4.7,
            "continuity": 96,
            "jarFidelity": 87,
            "wetScore": 100,
            "joined": true,
            "missed": false,
            "startClock": 9,
            "deadline": 49,
            "srPaintedAt": 34,
            "score": 94,
            "pass": true
          },
          "verdicts": {
            "L": {
              "contract": "repro",
              "contractName": "契约乙 · 块色可重制",
              "pass": true,
              "score": 100,
              "metrics": {
                "avgDE": 0,
                "allSealed": true,
                "allOk": true,
                "sealedCount": 4
              },
              "reasons": [
                "已封存配方 4/4 块；重制平均 ΔE=0。",
                "四块均可凭封存配方在同底纸上重制，颜色复测达标。"
              ]
            },
            "R": {
              "contract": "seam",
              "contractName": "契约甲 · 缝色相连",
              "pass": true,
              "score": 94,
              "metrics": {
                "pairDE": 2,
                "jarDE_L": 4.8,
                "jarDE_R": 4.6,
                "jarDEAvg": 4.7,
                "continuity": 96,
                "jarFidelity": 87,
                "wetScore": 100,
                "joined": true
              },
              "reasons": [
                "湿接在时限内完成（右缝落笔钟点 34 ≤ 截止 49），中缝晕染相连。",
                "两缝口并置色差 ΔE=2（阈值 ≤ 12）。",
                "两缝口对罐底样复测平均 ΔE=4.7。"
              ]
            }
          }
        },
        "actionCount": 32
      },
      "contrastSummary": {
        "scenario": "contrast-proof-right-missed-window",
        "headline": "右画片（右队）完成了《块色可重制》承诺；另一张画片未通过复测，可对照复盘后复演。",
        "seam": {
          "sLHex": "#b69466",
          "sRHex": "#a5896b",
          "pairDE": 10.1,
          "jarDEL": 11.4,
          "jarDER": 4.9,
          "jarDEAvg": 8.2,
          "continuity": 60,
          "jarFidelity": 71,
          "wetScore": 25,
          "joined": false,
          "missed": true,
          "startClock": 9,
          "deadline": 49,
          "srPaintedAt": 60,
          "score": 57,
          "pass": false
        },
        "verdicts": {
          "L": {
            "contract": "seam",
            "contractName": "契约甲 · 缝色相连",
            "pass": false,
            "score": 57,
            "metrics": {
              "pairDE": 10.1,
              "jarDE_L": 11.4,
              "jarDE_R": 4.9,
              "jarDEAvg": 8.2,
              "continuity": 60,
              "jarFidelity": 71,
              "wetScore": 25,
              "joined": false
            },
            "reasons": [
              "错过左半湿接时限（60 > 49 工秒），中缝为干接硬边。",
              "两缝口并置色差 ΔE=10.1（阈值 ≤ 12）。",
              "两缝口对罐底样复测平均 ΔE=8.2。",
              "缝色综合分未达承诺线，或跨缝色差超出容差。"
            ]
          },
          "R": {
            "contract": "repro",
            "contractName": "契约乙 · 块色可重制",
            "pass": true,
            "score": 100,
            "metrics": {
              "avgDE": 0,
              "allSealed": true,
              "allOk": true,
              "sealedCount": 4
            },
            "reasons": [
              "已封存配方 4/4 块；重制平均 ΔE=0。",
              "四块均可凭封存配方在同底纸上重制，颜色复测达标。"
            ]
          }
        },
        "recordFile": "对照件/对照局-试右失时-结算记录.json"
      }
    },
    "delivererGuide": [
      "在试映台打开「组队地图」，点「传画工坊」节点进入公约；标图阁与「组队标图 · 材料对照层」展示本件摘要。",
      "交付者可在「对照件库」回看开场、材料台账、两局结算与并置画片；仓库 对照件/ 目录为同源文件。",
      "应用内每局可「导出本局台账」；结算后可「复演一局」更换材料、试印方向与契约归属。"
    ]
  }
};
