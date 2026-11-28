// 生物基礎：中学校レベルから本試験基礎までのオリジナル初期教材。
const topics = [
  ["commonality_diversity", "生物の共通性と多様性", []],
  ["cells", "細胞の構造と働き", ["commonality_diversity"]],
  ["metabolism", "代謝とエネルギー", ["cells"]],
  ["genetic_information", "遺伝情報とDNA", ["cells"]],
  ["internal_environment", "体内環境の維持", ["cells"]],
  ["nervous_hormonal", "神経とホルモンによる調節", ["internal_environment"]],
  ["immunity", "血糖調節と免疫", ["internal_environment"]],
  ["ecosystem", "植生・生態系・生物多様性", ["commonality_diversity"]]
];

export const biologyCurriculum = Object.fromEntries(topics.map(([topic, topicName, prerequisites], index) => [topic, { topic, topicName, order: index + 1, prerequisites, stage: index < 2 ? "超基礎" : index < 5 ? "基礎" : "標準", skills: ["terminology", "causality"] }]));

const baseQuestions = [
  ["commonality_diversity", "生物に共通して見られる特徴として適切なものはどれですか。", ["細胞からできている", "必ず動物である", "光を出す", "水を使わない"], 0, "生物は基本単位である細胞からできています。", "bio_commonality"],
  ["cells", "細胞小器官のうち、光合成を行う場所はどれですか。", ["核", "葉緑体", "細胞膜", "液胞"], 1, "葉緑体では光エネルギーを使って有機物をつくります。", "bio_chloroplast"],
  ["metabolism", "呼吸で取り出されたエネルギーが使われる主な目的はどれですか。", ["細胞の活動を進める", "細胞をすべて壊す", "DNAをなくす", "水を燃やす"], 0, "呼吸で得たエネルギーは、物質の合成や運動など細胞の活動に使われます。", "bio_energy"],
  ["genetic_information", "DNAが担う主な役割はどれですか。", ["遺伝情報を保存する", "血液を運ぶ", "酸素を直接つくる", "体温を測る"], 0, "DNAには生物の形質に関わる遺伝情報が記録されています。", "bio_dna"],
  ["internal_environment", "体内環境に含まれるものはどれですか。", ["血液や組織液", "土壌だけ", "大気だけ", "日光だけ"], 0, "細胞を取り巻く血液・組織液などが体内環境です。", "bio_internal"],
  ["nervous_hormonal", "神経による情報伝達の特徴として適切なものはどれですか。", ["速く伝わる", "必ず何日もかかる", "血液を使わないと存在できない", "DNAを運ぶ"], 0, "神経による調節は、電気的な信号などで比較的速く情報を伝えます。", "bio_nervous"],
  ["immunity", "血糖濃度が上がったときに分泌され、血糖濃度を下げる働きをもつホルモンはどれですか。", ["インスリン", "アドレナリン", "成長ホルモン", "メラトニン"], 0, "インスリンは血糖濃度を下げる方向に働きます。", "bio_insulin"],
  ["ecosystem", "生態系で、生産者にあたるものはどれですか。", ["植物", "草食動物だけ", "分解者だけ", "岩石"], 0, "植物は光合成で無機物から有機物をつくる生産者です。", "bio_producer"]
];

function question(topic, index, stem, choices, answer, explanation, skill) {
  const distractors = {
    commonality_diversity: ["DNAだけ", "動物だけ", "水を使わない", "必ず動く", "光を出す"],
    cells: ["核", "細胞膜", "液胞", "細胞壁", "ミトコンドリア"],
    metabolism: ["DNAをなくす", "水を燃やす", "細胞をすべて壊す", "体温を測る", "遺伝情報を運ぶ"],
    genetic_information: ["血液を運ぶ", "酸素を直接つくる", "体温を測る", "消化する", "光を反射する"],
    internal_environment: ["土壌だけ", "大気だけ", "日光だけ", "細胞壁", "葉緑体"],
    nervous_hormonal: ["必ず何日もかかる", "DNAを運ぶ", "血糖を分解する", "光を受ける", "抗体をつくる"],
    immunity: ["アドレナリン", "成長ホルモン", "メラトニン", "葉緑体", "DNA"],
    ecosystem: ["草食動物だけ", "分解者だけ", "岩石", "消費者だけ", "無機物だけ"]
  };
  const prompts = {
    commonality_diversity: ["生物に共通する基本単位は何ですか。", "植物と動物の両方に見られる構造はどれですか。", "多様な生物を比較するとき、共通性と何を見ますか。", "生物の特徴を判断するとき、細胞について何を確認しますか。", "生物の共通性を説明する資料で注目するものはどれですか。"],
    cells: ["光合成を行う細胞小器官はどれですか。", "細胞の中で遺伝情報を含む部分はどれですか。", "植物細胞にあり動物細胞には基本的にない構造はどれですか。", "細胞膜の主な働きはどれですか。", "呼吸でエネルギーを取り出す細胞小器官はどれですか。"],
    metabolism: ["細胞が物質を分解してエネルギーを得る働きは何ですか。", "光合成でつくられる有機物は何に利用されますか。", "酵素の働きとして適切なものはどれですか。", "ATPが細胞で果たす役割はどれですか。", "代謝を考えるとき、物質の変化と何を確認しますか。"],
    genetic_information: ["DNAの塩基どうしの結び付きで正しいものはどれですか。", "遺伝子が担う情報は主に何に関係しますか。", "DNAの複製で鋳型となるものはどれですか。", "タンパク質合成でDNAの情報を運ぶものはどれですか。", "遺伝情報が細胞の形質に表れるまでの流れはどれですか。"],
    internal_environment: ["細胞を取り巻く液体環境に含まれるものはどれですか。", "体内環境を一定に保つ働きを何といいますか。", "血液の成分で酸素を運ぶものはどれですか。", "腎臓が体内環境の維持で行う働きはどれですか。", "体温調節が必要な理由はどれですか."],
    nervous_hormonal: ["神経による調節の特徴はどれですか。", "ホルモンが運ばれる主な経路はどれですか。", "反射が意識的な判断より速く起こる理由はどれですか。", "自律神経が調節する働きはどれですか。", "神経とホルモンに共通する役割はどれですか。"],
    immunity: ["血糖濃度を下げるホルモンはどれですか。", "血糖濃度が上がったときの調節として適切なのはどれですか。", "抗体をつくって異物に対応する仕組みはどれですか。", "免疫記憶の働きはどれですか。", "自然免疫と獲得免疫の違いを考えるとき何を比較しますか。"],
    ecosystem: ["生態系で有機物をつくる生物はどれですか。", "分解者の働きはどれですか。", "食物連鎖でエネルギーが移動する向きはどれですか。", "植生の遷移で時間とともに変化するものはどれですか。", "生物多様性を守る理由として適切なものはどれですか."]
  };
  const correct = choices[answer]; const pool = distractors[topic] || choices.filter((_, i) => i !== answer); const start = ((index - 1) * 2) % pool.length; const selectedDistractors = Array.from({ length: 3 }, (_, i) => pool[(start + i) % pool.length]); const rawChoices = [correct, ...selectedDistractors]; const shift = (index - 1) % rawChoices.length; const orderedChoices = rawChoices.slice(shift).concat(rawChoices.slice(0, shift));
  return { id: `biology_${topic}_${index}_v2`, version: 2, topic, topicName: biologyCurriculum[topic].topicName, skill, skillName: "生物の基礎を用語と関係で考える", question: prompts[topic]?.[index - 1] || stem, choices: orderedChoices, answer: orderedChoices.indexOf(choices[answer]), explanation, wrongExplanation: "選択肢の意味を本文の条件と照らし合わせ、用語の働きを確認しましょう。" };
}

export const biologyStudyData = Object.fromEntries(topics.map(([topic, topicName], topicIndex) => {
  const [, stem, choices, answer, explanation, skill] = baseQuestions[topicIndex];
  const questions = Array.from({ length: 5 }, (_, i) => question(topic, i + 1, i === 0 ? stem : `${topicName}について、最も適切な説明はどれですか。`, choices, answer, explanation, skill));
  return [topic, { topic, topicName, stage: biologyCurriculum[topic].stage, objective: `${topicName}の基本用語と、身近な現象との関係を説明できるようになる。`, prerequisites: biologyCurriculum[topic].prerequisites, lesson: `【学習目標】\n${topicName}の基本を、用語だけでなく「何が・どこで・どのように働くか」で理解します。\n\n【基礎解説】\n${explanation}\n\n【学び方】\n図を見たら、矢印が何を運び、変化の前後で何が変わったかを言葉にして確認しましょう。`, material: { type: "text", title: "図解の読み方", content: `入力 → ${topicName}の変化 → 結果\n\n矢印の前後で、何が増えたか・減ったかを確認します。` }, example: { question: stem, choices, answer, explanation }, practiceQuestions: questions, reviewQuestions: questions.map((q, i) => ({ ...q, id: `${q.id}_review_v2`, version: 2, question: `別の条件で復習${i + 1}: ${q.question}`, explanation: `${q.explanation} 前回とは異なる条件でも、根拠を一文で説明しましょう。` })) }];
}));

// 教科知識レビューで確認した生物基礎の重要項目は、生成テンプレートを使わず個別問題へ差し替える。
const reviewed = {
  cells: [
    ["細胞膜の主な働きとして適切なものはどれですか。", ["細胞内外の物質の出入りを調節する", "遺伝情報を保存する", "光合成を行う", "血液をつくる"], 0, "細胞膜は細胞の内側と外側を隔て、物質の出入りを調節します。核は主に遺伝情報を含み、光合成は葉緑体で行われます。"],
    ["植物の真核細胞で、大部分のDNAが収まる構造はどれですか。", ["核", "細胞膜", "葉緑体", "液胞"], 0, "核には染色体があり、染色体を構成するDNAが遺伝情報を担います。細胞膜や液胞は遺伝情報を保存する場所ではありません。"],
    ["葉の光合成を行う植物細胞にあり、一般的な動物細胞にはない構造はどれですか。", ["葉緑体", "細胞膜", "核", "細胞質"], 0, "葉緑体は植物細胞などで光合成を行います。細胞膜・核・細胞質は植物細胞と動物細胞の両方に見られます。"],
    ["呼吸によってエネルギーを取り出す主な場所はどれですか。", ["ミトコンドリア", "核", "細胞膜", "葉緑体"], 0, "ミトコンドリアでは有機物を分解してATPなどの利用可能なエネルギーを取り出します。葉緑体は主に光合成の場です。"],
    ["細胞膜について正しい説明はどれですか。", ["すべての物質を自由に通す膜である", "物質の種類や濃度差に応じて出入りを調節する", "DNAを複製する場所である", "血糖濃度を測定する器官である"], 1, "細胞膜は何でも自由に通すのではなく、物質の性質や濃度差などに応じて出入りを調節します。"]
  ],
  internal_environment: [
    ["体内環境を一定の範囲に保つ働きを何といいますか。", ["恒常性", "光合成", "消化", "遺伝"], 0, "体温や血糖濃度などを一定の範囲に保つ働きを恒常性（ホメオスタシス）といいます。"],
    ["赤血球の主な働きはどれですか。", ["酸素を運ぶ", "抗体をつくる", "尿をつくる", "神経の信号を伝える"], 0, "赤血球に含まれるヘモグロビンは酸素と結び付き、肺から全身へ酸素を運びます。抗体をつくるのは主に白血球の一部です。"],
    ["腎臓の働きとして適切なものはどれですか。", ["血液をろ過し、尿として不要な物質を排出する", "光合成で有機物をつくる", "酸素を肺へ取り込む", "音を電気信号に変える"], 0, "腎臓では血液中の水や小さな物質の一部がろ過されます。必要な物質の再吸収を経て、不要な物質や余分な水分が尿として排出されます。"],
    ["体温が上がったときの調節として適切なものはどれですか。", ["発汗などにより熱を体外へ放出する", "筋肉を震わせて熱をつくる", "血糖を必ず上げる", "尿をつくらなくする"], 0, "体温が上がると発汗や皮膚血管の拡張によって熱を放出し、体温を下げる方向に調節します。"],
    ["血液の液体成分で、細胞へ物質を運ぶものはどれですか。", ["血しょう", "赤血球の核", "葉緑体", "骨格筋"], 0, "血しょうは水分を主成分とし、栄養分やホルモンなどを運びます。赤血球は主に酸素運搬を担います。"]
  ],
  genetic_information: [
    ["DNAの複製について正しい説明はどれですか。", ["元のDNAの塩基配列をもとに相補的な鎖がつくられる", "RNAだけが分裂してDNAになる", "タンパク質を分解してDNAにする", "細胞膜が遺伝情報をつくる"], 0, "DNAは二本鎖が分かれ、それぞれを鋳型に相補的な鎖がつくられます。その結果、元の情報を保ったDNAが2分子できます。"],
    ["DNAの塩基の組合せとして正しいものはどれですか。", ["AとT、GとC", "AとG、TとC", "AとC、GとT", "4種類すべてが同じ割合"], 0, "DNAではアデニン（A）とチミン（T）、グアニン（G）とシトシン（C）が相補的に結合します。"],
    ["mRNAの働きとして適切なものはどれですか。", ["DNAの情報を写し取り、リボソームへ運ぶ", "酸素を赤血球へ運ぶ", "細胞膜をつくる", "尿をろ過する"], 0, "mRNAは転写によってDNAの遺伝情報の一部を写した分子です。その情報がリボソームで読まれます。"],
    ["タンパク質合成の基本的な流れはどれですか。", ["DNA → mRNA → タンパク質", "タンパク質 → mRNA → DNA", "細胞膜 → DNA → mRNA", "ATP → DNA → 細胞膜"], 0, "DNAの情報がmRNAに写し取られ、mRNAの情報に従ってアミノ酸がつながりタンパク質になります。"],
    ["DNAの複製が細胞分裂の前に必要な理由はどれですか。", ["分裂後の細胞へ遺伝情報を分配するため", "細胞膜を消化するため", "血糖を下げるため", "光合成を始めるため"], 0, "DNAをあらかじめ複製すると、細胞分裂後の2つの細胞へ遺伝情報を分配できます。"]
  ]
};
for (const [topic, rows] of Object.entries(reviewed)) {
  const lesson = biologyStudyData[topic];
  const reviewStems = {
    cells: ["細胞膜が選択的に物質を通すことの意味はどれですか。", "遺伝情報を含む核の働きを説明したものはどれですか。", "葉緑体をもつ細胞が行える反応はどれですか。", "ミトコンドリアの働きを調べる資料で注目するものはどれですか。", "細胞膜の性質を確かめる実験で変化させる条件はどれですか。"],
    internal_environment: ["体温や血糖を一定範囲に保つ仕組みの例はどれですか。", "肺から組織へ酸素を運ぶ血液成分はどれですか。", "尿の生成に関わる器官はどれですか。", "暑い環境で体温を下げる反応はどれですか。", "血しょうが運ぶ物質の例はどれですか。"],
    genetic_information: ["複製後のDNA分子について正しい説明はどれですか。", "DNAの相補的な塩基対を利用してできるものはどれですか。", "転写された情報を翻訳の場へ運ぶ分子はどれですか。", "翻訳でつくられるものはどれですか。", "体細胞分裂で同じ遺伝情報を保つために必要な過程はどれですか."]
  };
  const replace = (old, index, suffix) => ({ ...old, id: `biology_${topic}_reviewed_${suffix}_${index + 1}_v3`, version: 3, question: suffix === "review" ? reviewStems[topic][index] : rows[index][0], choices: rows[index][1], answer: rows[index][2], explanation: rows[index][3], wrongExplanation: "用語の働きと問題文の条件を対応させて確認しましょう。", questionType: suffix });
  lesson.practiceQuestions = rows.map((_, i) => replace(lesson.practiceQuestions[i], i, "practice"));
  lesson.reviewQuestions = rows.map((_, i) => replace(lesson.reviewQuestions[i], i, "review"));
}

const applicationReviews = {
  "cells": [
    "タマネギの細胞とヒトのほおの細胞の両方に見られる構造は？|細胞膜|細胞壁|葉緑体|両方の細胞は細胞膜で包まれます。ヒトの細胞には細胞壁や葉緑体はありません。",
    "核を持たない大腸菌にも存在する構造は？|細胞膜|核膜|葉緑体|大腸菌は原核生物なので核膜で囲まれた核はありませんが、細胞膜はあります。",
    "植物細胞の細胞壁が果たす主な役割は？|細胞の形を支える|染色体を分配する|光を使って糖を合成する|細胞壁は細胞膜の外側にあり、細胞の形を保ち、細胞を支えます。"
  ],
  "internal_environment": [
    "寒いときのふるえは体温の調節にどう役立つ？|筋肉の活動で熱を生む|汗の蒸発を増やす|皮膚から熱を逃がすだけ|筋肉が小刻みに収縮すると熱が発生し、体温の低下を抑えます。",
    "通常、腎臓でろ過されたブドウ糖の大部分はどうなる？|血液へ再吸収される|すべて尿として捨てられる|肺で酸素に変わる|ろ過されたブドウ糖は腎臓の細尿管で再吸収され、通常は血液へ戻ります。",
    "赤血球に含まれ、酸素と結び付く物質は？|ヘモグロビン|インスリン|抗体|ヘモグロビンが肺で酸素と結び付き、赤血球が全身の組織に酸素を運びます。"
  ],
  "genetic_information": [
    "二本鎖DNAで、アデニンと対を作る塩基は？|チミン|グアニン|シトシン|DNAではアデニンはチミンと対を作り、グアニンはシトシンと対を作ります。",
    "翻訳の際にmRNAの情報が読まれる場所は？|リボソーム|細胞壁|液胞|リボソームでmRNAの情報が読まれ、その情報に応じてアミノ酸がつながります。",
    "転写で作られるものは？|DNAの情報を写したRNA|細胞膜の脂質|完成したタンパク質|転写ではDNAの一部を鋳型にRNAが作られます。タンパク質が作られる段階は翻訳です。"
  ]
};

for (const [topic, rows] of Object.entries(applicationReviews)) {
  biologyStudyData[topic].reviewQuestions = rows.map((row, index) => {
    const [question, correct, first, second, explanation] = row.split("|");
    const choices = [correct, first, second];
    [choices[0], choices[index]] = [choices[index], choices[0]];
    return { id: `biology_${topic}_application_${index + 1}_v4`, version: 4, topic,
      topicName: biologyCurriculum[topic].topicName, skill: `bio_${topic}`,
      skillName: biologyCurriculum[topic].topicName, question, choices, answer: index, explanation };
  });
}

export const biologyDiagnostic = baseQuestions.map(([topic, stem, choices, answer, explanation, skill], index) => ({
  id: `biology_diagnostic_${String(index + 1).padStart(2, "0")}_v4`, version: 4,
  topic, topicName: biologyCurriculum[topic].topicName, question: stem, choices, answer, explanation, skill,
  level: 1, subject: "biology", subjectName: "生物基礎"
}));
