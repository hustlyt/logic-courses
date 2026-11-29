window.readings = [
  // 论证重构
  [
    {
      title: '思方網 H15：論證分析',
      format: '文章',
      url: 'https://philosophy.hku.hk/think/chi/arg-analysis.php',
      kind: '必读',
      source: '书签',
      guide: '找出每段文字的主结论、明示前提和隐含前提；把结论整理到“所以”之后，并用箭头标出各前提如何支持结论。最后分别检查前提证据、相关性、预设和推论强度。'
    },
    {
      title: 'forall x: Calgary 第 1 章：Arguments',
      format: '书籍',
      url: 'https://forallx.openlogicproject.org/bookml/Ch1.html',
      kind: '选读',
      source: '补充',
      guide: '读第 1 章及练习：从包含“so / because / after all”的短段落中圈出结论指示词和前提指示词，再改写成前提列表与结论句。留意结论可能出现在段首或段中。'
    }
  ],
  // 命题推理
  [
    {
      title: '思方網 H33–H36：語句邏輯真值表與形式化',
      format: '文章',
      url: 'https://philosophy.hku.hk/think/chi/sl2.php',
      kind: '必读',
      source: '书签',
      guide: '依次读基本真值表、逻辑状态、形式化和完整真值表；把“除非”“只有……才”“若且唯若”各写成符号式，完成两个复合命题的真值表，并用反例行检验一个推论是否有效。'
    },
    {
      title: 'forall x: Calgary 第 4–5、9–12 章：符號化、連詞與真值表',
      format: '书籍',
      url: 'https://forallx.openlogicproject.org/bookml/',
      kind: '选读',
      source: '补充',
      guide: '在目录中读第 4–5 章及第 9–12 章；练习将自然语言翻译成 TFL，辨认主连词，完成真值表，并用反例赋值区分有效式、矛盾式与偶然式。'
    }
  ],
  // 量词反例
  [
    {
      title: '柯匹等《逻辑学导论》· Introduction to Logic（英文第十四版）',
      url: 'https://www.routledge.com/Introduction-to-Logic/Cohen-Copi-Rodych/p/book/9781292024820',
      format: '书籍',
      kind: '选读',
      source: 'Routledge · 出版社书目与目录',
      guide: '先读第 5–6 章的直言命题与三段论，再用第 10 章的量化方法重写同一个推理。特别检查从“所有甲都是乙”能否推出“有些甲是乙”：分别在甲类为空和非空的情形下判断。章号按英文第十四版。'
    },
    {
      title: 'forall x: Calgary 第 23–25 章：一階語言與量詞',
      format: '书籍',
      url: 'https://forallx.openlogicproject.org/bookml/Ch24.html',
      kind: '必读',
      source: '补充',
      guide: '读第 23–25 章，练习把“每个”“有些”和多量词句形式化，特别检查量词次序。分别写出“每个人都认识某人”和“有人被每个人认识”的量词式，再用两个人构造反例，说明前者为真时后者仍可能为假。本章没有讲“恰有一个”的量词表达。'
    },
    {
      title: 'forall x: Calgary 第 31–34 章：解釋與反例',
      format: '书籍',
      url: 'https://forallx.openlogicproject.org/bookml/Ch33.html',
      kind: '选读',
      source: '补充',
      guide: '读 FOL 真值与解释章节；为待检验的全称推论选一个只有两三个对象的论域，指定谓词的外延，让所有前提为真而结论为假。记录这个有限模型如何构成反例。'
    }
  ],
  // 概率因果
  [
    {
      title: '3Blue1Brown：Bayes’ theorem（贝叶斯定理）',
      url: 'https://www.3blue1brown.com/lessons/bayes-theorem/',
      format: '视频课程',
      kind: '选读',
      source: 'Grant Sanderson · 英文 · 视频与图文版',
      guide: '先看 Steve 的职业判断，再重画面积图。假设农民与图书管理员人数比为 20∶1，符合描述的比例分别为 10% 和 40%。从 210 人出发，计算符合描述的人中有多少是图书管理员，再解释为什么答案不是 40%。'
    },
    {
      title: '思方網 H14、H17–H20：歸納、科學方法、因果與統計',
      format: '文章',
      url: 'https://philosophy.hku.hk/think/chi/index.php',
      kind: '必读',
      source: '书签',
      guide: '在“批判思考”目录读 H14 归纳推论、H17 科学方法、H18–H19 因果关系、H20 统计与图表。分别写出一个观察到相关但不足以断言因果的例子，以及缺失的替代解释、混杂因素或反事实比较。'
    },
    {
      title: 'Introduction to Modern Causal Inference 第 1–2 章',
      format: '书籍',
      url: 'https://alejandroschuler.github.io/mci/',
      kind: '选读',
      source: '书签',
      guide: '读 Chapter 1 “Inference and Statistics” 与 Chapter 2 “Causality and Identification”。用“若对同一对象采取另一种处置会怎样”写出因果问题，列明干预、结果和识别所需假设；把不能由数据本身验证的假设单独标记。'
    }
  ],
  // 来源核查与谬误
  [
    {
      title: '思方網 H23–H25：謬誤與常見謬誤一覽',
      format: '文章',
      url: 'https://philosophy.hku.hk/think/chi/fallacy-list.php',
      kind: '必读',
      source: '书签',
      guide: '读谬误定义和清单；为以偏概全、把先后当因果、稻草人各找一个实例，指出推理形式的问题。再区分“论证有谬误”和“所引用的事实未核实”：前者检查推理，后者追查来源和证据。'
    },
    {
      title: 'Mike Caulfield：SIFT（四個查核步驟）',
      format: '文章',
      url: 'https://hapgood.us/2019/06/19/sift-the-four-moves/',
      kind: '必读',
      source: '补充',
      guide: '按 Stop、Investigate、Find better coverage、Trace to original context 核查一则社交媒体贴文：先辨认作者与主张，横向搜索独立报道，再追到原始研究、数据或完整引文；记录每一步找到的证据与仍未知之处。'
    },
    {
      title: 'Internet Encyclopedia of Philosophy：Fallacies',
      format: '文章',
      url: 'https://iep.utm.edu/fallacy/',
      kind: '选读',
      source: '书签',
      guide: '选读常见谬误分类，找出一个似是而非的实例，标出它从哪些前提跳到什么结论；再补上可能的非谬误解释，避免只靠贴标签代替分析。'
    }
  ],
  // 综合写作
  [
    {
      title: 'Writing Commons：Synthesis Notes: Working With Sources To Create a First Draft',
      format: '文章',
      url: 'https://writingcommons.org/article/synthesis-notes-working-with-sources-to-create-a-first-draft/',
      kind: '必读',
      source: '书签',
      guide: '按文中的六步，把至少三个来源整理成综合笔记：每条笔记连接来源内容与自己的判断；再提炼论点、排列段落摘要、补足论证缺口并标注引文。完成一份有中心论点、来源互相对话且证据可追溯的初稿。'
    },
    {
      title: 'Writing Commons：The CRAAP Test',
      format: '文章',
      url: 'https://writingcommons.org/section/information-literacy/information-evaluation/the-craap-test/',
      kind: '选读',
      source: '书签',
      guide: '用 Currency、Relevance、Authority、Accuracy、Purpose 五项标准评估综合写作所用的每个来源；每项留一条可核查的理由，并说明该来源适合支持哪个子论点。'
    }
  ]
];

const chenBoBook = {
  title: '陈波《逻辑学十五讲》（第二版）',
  url: 'https://www.aijiaocai.com/textbook/details?textbook_id=608118',
  format: '书籍',
  kind: '主教材',
  source: '北京大学出版社 · 中文 · 书目与目录'
};
const chenBoAssignments = [
  '读第二讲第 3–9 节，再读第十二讲前两节。选一段你赞同的评论，圈出结论，把明说的前提和你补出的前提用不同符号标记，画出支持关系。',
  '读第四讲的复合命题与推理。自拟一条“只有……才……”的规定，分别写出原命题和逆命题，给出一种能区分两者的情形，再到真值表实验核对。',
  '读第六讲第 1–4 节。用两位选民和两位候选人画一张投票表，让“每位选民都支持某人”成立，同时让“有人获每位选民支持”为假。',
  '读第七讲的简单枚举、类比和统计归纳。找一项用调查结果支持的主张，写清观察了谁、结论说的是谁，再指出一种可能改变结论的取样方式。',
  '读第十三讲的歧义性、假设性和关联性谬误。找一段你不同意的文字，保留对方最强的理由，指出推理在哪一步失去支持，并说明还需要什么证据。',
  '回读第十二讲第 3–5 节。把阶段作业的初稿画成论证图，请另一位读者攻击其中最弱的一条连线，再写出修订后的结论与适用范围。'
];
