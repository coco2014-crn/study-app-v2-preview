// 科目情報の登録先。学習・復習の選択ロジックは各処理側で管理する。
import { mathCurriculum, mathStudyData } from "./math.js";
import { englishCurriculum, englishStudyData } from "./english.js";
import { publicCurriculum, publicStudyData } from "./public.js";
import { geographyCurriculum, geographyStudyData } from "./geography.js";
import { historyCurriculum, historyStudyData } from "./history.js";
import { scienceCurriculum, scienceStudyData } from "./science.js";
import { biologyCurriculum, biologyStudyData } from "./biology.js";
import { foundationAdditions } from "./foundation.js";
import { supplementalAdditions } from "./supplemental.js";
import { diagrams } from "../core/diagrams.js";
import { quarantineQuestions } from "../core/content-quality.js";
import { installSocialLessons } from "./social-lessons.js";
import { applyLearningOrder } from "./learning-order.js";
import { mathReview, mathWorkedExamples } from "./math-review.js";
import { englishReview } from "./english-review.js";
import { biologyIndependent, scienceIndependent, revisedLessonNotes } from "./science-biology-review.js";

for (const [subjectId, addition] of Object.entries(foundationAdditions)) {
  Object.assign({ math: mathCurriculum, english: englishCurriculum, public: publicCurriculum, geography: geographyCurriculum, history: historyCurriculum, science: scienceCurriculum }[subjectId], addition.curriculum);
  Object.assign({ math: mathStudyData, english: englishStudyData, public: publicStudyData, geography: geographyStudyData, history: historyStudyData, science: scienceStudyData }[subjectId], structuredClone(addition.studyData));
}
for (const [subjectId, studyData] of Object.entries(supplementalAdditions)) {
  const curriculumMap = { math: mathCurriculum, english: englishCurriculum, public: publicCurriculum, geography: geographyCurriculum, history: historyCurriculum, science: scienceCurriculum, biology: biologyCurriculum }[subjectId];
  const studyMap = { math: mathStudyData, english: englishStudyData, public: publicStudyData, geography: geographyStudyData, history: historyStudyData, science: scienceStudyData, biology: biologyStudyData }[subjectId];
  Object.assign(studyMap, structuredClone(studyData));
  for (const [topic, lesson] of Object.entries(studyData)) curriculumMap[topic] = { topic, topicName: lesson.topicName, order: lesson.order, prerequisites: lesson.prerequisites, stage: lesson.stage, skills: lesson.skills };
}
for (const [topic, questions] of Object.entries(mathReview)) {
  if (!mathStudyData[topic]) continue;
  mathStudyData[topic].reviewQuestions = questions.map(q => ({ ...q, topicName: mathStudyData[topic].topicName }));
}
for (const [topic, [lesson, question, answer, explanation]] of Object.entries(mathWorkedExamples)) {
  Object.assign(mathStudyData[topic], {
    lesson: lesson + "\n\n【解き方の例】\n" + question.trim() + "\n" + explanation,
    example: { question, answer, explanation }
  });
}
for (const [topic, data] of Object.entries(englishReview)) {
  if (!englishStudyData[topic]) continue;
  englishStudyData[topic].practiceQuestions = data.practiceQuestions.map(q => ({ ...q, topicName: englishStudyData[topic].topicName }));
  englishStudyData[topic].reviewQuestions = data.reviewQuestions.map(q => ({ ...q, topicName: englishStudyData[topic].topicName }));
}
englishCurriculum.tenses.topicName = "進行形・現在完了";
Object.assign(englishStudyData.tenses, {
  topicName: "進行形・現在完了",
  lesson: "進行形は、ある時点で続いている動作を表します。be動詞＋動詞の-ing形を使います。今なら am/is/are、過去のある時点なら was/were です。\n\n現在完了は have/has＋過去分詞です。過去の出来事や状態を今と結び付けます。since は「〜以来」という起点、for は「〜の間」という期間を示します。",
  example: {
    question: "I have known Aya for three years. for three years は何を表しますか。",
    answer: "継続の期間",
    explanation: "for three years は「3年間」です。アヤを知ってから今まで続いた期間を表します。"
  }
});
for (const question of [...englishStudyData.tenses.practiceQuestions, ...englishStudyData.tenses.reviewQuestions]) {
  question.topicName = englishStudyData.tenses.topicName;
}
for (const [topic, data] of Object.entries(biologyIndependent)) {
  if (!biologyStudyData[topic]) continue;
  // 既に個別修正済みのcells/internal_environment/genetic_informationは維持する。
  if (["cells", "internal_environment", "genetic_information"].includes(topic)) continue;
  biologyStudyData[topic].practiceQuestions = data.practiceQuestions.map(q => ({ ...q, topicName: biologyStudyData[topic].topicName }));
  biologyStudyData[topic].reviewQuestions = data.reviewQuestions.map(q => ({ ...q, topicName: biologyStudyData[topic].topicName }));
}
for (const [topic, data] of Object.entries(scienceIndependent)) {
  if (!scienceStudyData[topic]) continue;
  scienceStudyData[topic].practiceQuestions = data.practiceQuestions.map(q => ({ ...q, topicName: scienceStudyData[topic].topicName }));
  scienceStudyData[topic].reviewQuestions = data.reviewQuestions.map(q => ({ ...q, topicName: scienceStudyData[topic].topicName }));
}

for (const [topic, [lesson, question, answer, explanation]] of Object.entries(revisedLessonNotes)) {
  const unit = biologyStudyData[topic] || scienceStudyData[topic];
  Object.assign(unit, {
    lesson: lesson + "\n\n【解き方の例】\n" + question + "\n" + explanation,
    material: { type: "text", title: "単元の要点", content: lesson },
    example: { question, answer, explanation }
  });
}

for (const studyData of [publicStudyData, geographyStudyData, historyStudyData]) {
  installSocialLessons(studyData);
}

// 既存教材にも資料表示の入口を付け、追加教材と同じ画面部品で確認できるようにする。
for (const subject of [mathStudyData, englishStudyData, publicStudyData, geographyStudyData, historyStudyData, scienceStudyData, biologyStudyData]) {
  for (const lesson of Object.values(subject)) {
    if (!lesson.material) lesson.material = { type: "text", title: "本文から確認する資料", content: String(lesson.lesson || "").replace(/\s+/g, " ").slice(0, 240) };
    lesson.qualityStatus = "AI補助レビュー済み・人手レビュー未完了";
    lesson.sourceStatus = "オリジナル教材／公式出題範囲との全項目照合は未完了";
    for (const question of [...(lesson.practiceQuestions || []), ...(lesson.reviewQuestions || [])]) question.version ||= 1;
    const practice = quarantineQuestions(lesson.practiceQuestions || []);
    const review = quarantineQuestions(lesson.reviewQuestions || []);
    lesson.practiceQuestions = practice.eligible;
    lesson.reviewQuestions = review.eligible;
    lesson.quarantinedQuestions = [...practice.quarantined, ...review.quarantined];
    if (String(lesson.lesson || "").includes("まず、問題文に出てくる語句を一つずつ確認します。")) {
      const body = lesson.lesson.split("【仕組み・考え方】\n")[1]?.split("\n\n【身近な具体例】")[0] || lesson.lesson;
      lesson.lesson = `【この単元で学ぶこと】\n${lesson.topicName}で扱う用語と、資料から根拠を読み取る方法を学びます。\n\n【基礎知識・用語】\n${body}\n\n【考え方】\nこの単元の問題では、条件・単位・順序を確認し、本文や資料に直接示された根拠と推測を区別します。\n\n【具体例】\n例題の数値・語句を一つずつ本文に戻して、どの情報が答えを決めるかを確認します。\n\n【間違えやすいポイント】\n似た用語を入れ替えたり、資料にない結論を追加したりしないようにします。\n\n【試験での要点】\n正解の根拠を、単位または用語を含む一文で説明できる状態を目指します。`;
    }
  }
}

// 教育上の前提が明確な追加単元だけを補正する。循環を作らない。
Object.assign(biologyCurriculum, {
  dna_replication: { ...biologyCurriculum.dna_replication, prerequisites: ["genetic_information"], order: 9 },
  protein_synthesis: { ...biologyCurriculum.protein_synthesis, prerequisites: ["genetic_information"], order: 10 },
  cell_division: { ...biologyCurriculum.cell_division, prerequisites: ["cells"], order: 11 },
  blood_sugar: { ...biologyCurriculum.blood_sugar, prerequisites: ["internal_environment"], order: 12 },
  immune_response: { ...biologyCurriculum.immune_response, prerequisites: ["internal_environment"], order: 13 }
});
for (const [topic, curriculum] of Object.entries(biologyCurriculum)) if (biologyStudyData[topic]) biologyStudyData[topic].prerequisites = curriculum.prerequisites;
for (const [studyMap, key] of [[mathStudyData, "numberLine"], [englishStudyData, "englishText"], [publicStudyData, "civics"], [geographyStudyData, "geography"], [historyStudyData, "history"], [scienceStudyData, "science"], [biologyStudyData, "biology"]]) {
  const first = Object.values(studyMap)[0];
  if (first) first.material = { ...(first.material || {}), type: "svg", svgKey: key, title: "画面で確認する図解" };
}
const topicDiagramKeys = { quadratic_function: "quadratic", trigonometry: "trig", data_analysis: "boxplot", notices_emails: "englishText", reading: "timetable", economy: "supplyDemand", climate_graph: "climate", population_urban: "population", world_wars: "causality", light: "light", genetic_information: "dna", cells: "cell", ecosystem: "ecosystem" };
for (const studyMap of [mathStudyData, englishStudyData, publicStudyData, geographyStudyData, historyStudyData, scienceStudyData, biologyStudyData]) for (const lesson of Object.values(studyMap)) if (topicDiagramKeys[lesson.topic]) lesson.material = { ...(lesson.material || {}), type: "svg", svgKey: topicDiagramKeys[lesson.topic], title: "単元図解" };

// 数値を使う資料は、単位と学習用データであることを本文に表示する。
publicStudyData.economy.material = {
  type: "text",
  title: "学習用資料：価格と売買したい数量",
  content: "例は架空の市場です。数量の単位は個です。\n価格100円：需要30個／供給10個\n価格200円：需要20個／供給20個\n価格300円：需要10個／供給30個\n需要量と供給量が等しい200円が、この例の均衡価格です。"
};
geographyStudyData.climate_graph.material = {
  type: "text",
  title: "学習用資料：架空の観測地の月別記録",
  content: "月平均気温（℃）／月降水量（mm）\n1月：5℃／120 mm\n7月：25℃／30 mm\n2か月の平均気温の差は20℃です。月降水量は1月の方が90 mm多くなっています。年間の値を求めるには、残りの月の記録も必要です。"
};
geographyStudyData.population_urban.material = {
  type: "text",
  title: "学習用資料：架空の町の年齢構成",
  content: "0〜14歳：人口の10％\n15〜64歳：人口の55％\n65歳以上：人口の35％\n合計は100％です。人口ピラミッドでは若い層を下に置くため、この例では下の層の横幅が高齢層より小さくなります。"
};
historyStudyData.world_wars.material = {
  type: "text",
  title: "二つの世界大戦と国際協調の年表",
  content: "1914年：第一次世界大戦が始まる。\n1920年：国際連盟が発足する。\n1929年：世界恐慌が始まる。\n1939年：ドイツがポーランドへ侵攻し、欧州で第二次世界大戦が始まる。\n1945年：国際連合が発足する。\nこの年表は前後関係を示します。恐慌から戦争へ至った理由を考えるときは、各国の政策や外交関係も確かめます。"
};

const workedExamples = {
  "reading": [
    "文ごとにだれが何をしたかを押さえます。butは対比、becauseは理由、soは結果をつなぎます。答えを選んだら、根拠になる英文に戻ります。",
    "Aya missed the bus, so her father drove her to school. なぜお父さんが送ったのですか。",
    "綾がバスに乗り遅れたからです。",
    "soの前に原因があるので、missed the busが理由です。"
  ],
  "foundation_sentence": [
    "英語の基本語順は主語＋動詞です。動詞の後に目的語を置く形や、be動詞の後に主語の説明を置く形があります。",
    "They like music. の主語、動詞、目的語は何ですか。",
    "They、like、music",
    "「だれが」に当たるThey、動作を表すlike、その対象のmusicの順です。"
  ],
  "vocabulary": [
    "単語は文の中での意味を考えましょう。borrowは借りる、lendは貸す、arriveは着くことです。",
    "May I borrow this book? はどんなお願いですか。",
    "この本を借りてもよいか聞いています。",
    "borrowの主語がIなので、話し手が相手から本を借ります。"
  ],
  "auxiliary_verbs": [
    "助動詞の後ろは動詞の原形です。canは能力や可能性、mustは義務、shouldは助言、mayは許可を表す場合があります。must notは強い禁止です。",
    "You should take an umbrella. は何を伝えていますか。",
    "傘を持って行った方がよいという助言です。",
    "shouldの後ろのtakeは原形で、ここでは義務ではなく勧めを表します。"
  ],
  "comparison": [
    "比較級＋thanで「〜よりも」、the＋最上級で「最も」を表します。as … asは「同じくらい」、not as … asは「〜ほど…ではない」です。",
    "This book is not as heavy as that one. どちらが重いですか。",
    "あの本です。",
    "this bookはthat oneほど重くないので、後半で比較している本が重いと読めます。"
  ],
  "infinitive": [
    "to＋動詞の原形は文中で「〜すること」「〜するために」「〜するための」といった働きをします。直前の動詞や名詞とのつながりを見ます。",
    "We used a map to find the station. 最後のto以下は何を表しますか。",
    "地図を使った目的です。",
    "駅を探すために地図を使った、という目的を示します。"
  ],
  "gerund": [
    "動詞の-ing形が名詞の働きをするときは動名詞です。文の主語になったり、enjoyやfinish、前置詞の後ろに置かれたりします。",
    "Cooking takes time. 何に時間がかかると言っていますか。",
    "料理をすることです。",
    "Cookingはこの文の主語で、料理をする活動を示します。"
  ],
  "conversation": [
    "返答を選ぶときは、直前の発言が質問、お願い、提案、感謝のどれかを確かめます。時刻や場所など、聞かれた情報を答えます。",
    "A: When does the shop open? B: At ten. Bは何を答えていますか。",
    "開店時刻です。",
    "Whenは時を尋ねる語なので、At tenが「10時に」と答えています。"
  ],
  "reordering": [
    "肯定文はまず主語と動詞を決めます。一般動詞の疑問文ではdoやdoesなどを主語の前に置き、主語の後は動詞の原形にします。疑問詞があれば先頭に置きます。",
    "where / they / live / do を並べて「彼らはどこに住んでいますか」を作りましょう。",
    "Where do they live?",
    "場所を聞くWhereを先頭に置き、その後はdo、主語they、原形liveの順です。"
  ],
  "notices_emails": [
    "案内文やメールから日時、場所、対象者、持ち物を拾います。ifは条件、beforeとafterは時刻の前後、insteadは代わりの予定を示します。",
    "Please meet at the gate at 8:50. Bring your ticket. 集合場所と持ち物は何ですか。",
    "門に集合し、チケットを持参します。",
    "at the gateが場所、8:50が時刻で、Bring your ticketが持ち物の指示です。"
  ],
  "light": [
    "光が鏡に当たって戻ることを反射、空気と水などの境界を通って向きが変わることを屈折といいます。入射角と反射角は、鏡面に垂直な法線から測ります。",
    "光が鏡面に対して20度の向きで入るとき、反射角は何度ですか。",
    "70度",
    "鏡面と法線は90度をなすので、入射角は90−20＝70度です。反射角も等しくなります。"
  ],
  "heat": [
    "熱は温度が高い側から低い側へ移ります。物質の中を伝わる熱伝導、液体や気体の流れによる対流、電磁波による放射を区別しましょう。",
    "風のない場所で、日光が当たる壁が温まる主な伝わり方は？",
    "放射",
    "太陽からの電磁波が壁に届き、そのエネルギーの一部を壁が吸収します。"
  ]
};
for (const [topic, [lesson, question, answer, explanation]] of Object.entries(workedExamples)) {
  const unit = englishStudyData[topic] || scienceStudyData[topic];
  Object.assign(unit, {
    lesson: lesson + "\n\n【例題】\n" + question + "\n" + explanation,
    material: { type: "text", title: "読み取りの手掛かり", content: lesson },
    example: { question, answer, explanation }
  });
}

const checkedMaterials = [
  [mathStudyData, "positive_negative", "数直線の各目盛りは1ずつ増えます。2から6引くと左に6目盛り進み、−4に着きます。"],
  [mathStudyData, "quadratic_function", "横軸はx、縦軸はyです。x＝3と5でy＝5、x＝2と6でy＝11になり、x＝4で最小値3です。"],
  [mathStudyData, "trigonometry", "角θは左下です。対辺は5、隣辺は12、斜辺は13なので、sinθ＝5/13、cosθ＝12/13、tanθ＝5/12です。"],
  [mathStudyData, "data_analysis", "学習用の架空の得点です。箱の左端が第1四分位数2点、右端が第3四分位数7点です。四分位範囲は7−2＝5点です。"],
  [englishStudyData, "be_verbs", "I am a student. は「私は生徒です」。She is a student. は「彼女は生徒です」。They are students. は「彼らは生徒です」。主語に合わせて am、is、are を選びます。"],
  [englishStudyData, "tenses", "I played yesterday. は「昨日したこと」。I was playing at two. は「過去のある時点でしていたこと」。I have played for an hour. は「今までの1時間したこと」を表します。"],
  [biologyStudyData, "commonality_diversity", "単細胞生物は一個の細胞で生活します。多細胞生物では、筋肉を動かす細胞や信号を伝える細胞などが役割を分担します。細菌に核膜で囲まれた核はありませんが、DNAはあります。"],
  [biologyStudyData, "cells", "細胞膜は内外を隔て、物質の出入りを調節します。核には大部分のDNAがあります。葉緑体は光合成を行い、ミトコンドリアは呼吸によるATPの生成に関わります。細胞壁は植物細胞などを支えます。"],
  [biologyStudyData, "metabolism", "代謝とは細胞内で物質を作ったり分解したりする反応の総称です。呼吸などで得たエネルギーをATPが受け渡し、筋肉の収縮などに使います。酵素は反応を速めるタンパク質などで、高温で構造が崩れると働きが弱まることがあります。"],
  [biologyStudyData, "genetic_information", "DNAの塩基はAとT、GとCが対になります。DNAは分裂前に複製されます。タンパク質を作るときは、転写でDNAの情報がRNAに写り、翻訳でmRNAの情報が読まれます。"],
  [biologyStudyData, "internal_environment", "組織液は細胞の周囲にあり、血液と細胞との間で物質が移る場になります。赤血球は酸素を運びます。腎臓はろ過と再吸収によって、尿に出す水や物質の量を調節します。"],
  [biologyStudyData, "nervous_hormonal", "神経による信号は比較的速く伝わります。熱い物から手を引く反射には脊髄の回路が関わります。ホルモンは血液で運ばれ、対応する受容体を持つ標的細胞に作用します。"],
  [biologyStudyData, "ecosystem", "物質の移動の例：草 → ウサギ → 遺体や排出物 → 菌類などによる分解。分解で無機物が環境へ戻り、生産者が利用します。エネルギーの一部は各段階から熱として周囲に出ます。"],
  [scienceStudyData, "natural_environment_and_disasters", "学習用の架空観測。時刻／1時間雨量（mm）／河川水位（m）：13時 8／1.0、14時 25／1.3、15時 40／1.8、16時 15／2.2。雨量と水位が最も高い時刻を別々に探します。"],
  [scienceStudyData, "microorganisms_and_life", "学習用の架空実験。温度（℃）／30分後の気体発生量（mL）：10／2、30／18、50／1。時間と材料の量が同じなので、測った三条件を比較できます。"],
  [scienceStudyData, "materials_and_resources", "電気コードでは、中心の金属線に電流を通し、外側の樹脂で電流が外へ流れにくくします。導電性とは電気を通しやすい性質、絶縁性とは通しにくい性質です。"],
  [scienceStudyData, "heat_and_energy", "学習用の架空実験。質量と加熱時間が同じときの温度上昇：水12℃、食用油25℃。示された条件での温度差を比べます。吸収した熱量まで同じかは、この記録からは分かりません。"],
  [scienceStudyData, "scientific_thinking_and_data", "学習用の架空実験。条件と10分後に残った水の質量：風ありの布Aは4 g、風なしの布Bは9 g。はじめの水の質量が同じなので、残量が少ない方が多く減っています。"],
  [publicStudyData, "public_foundations", "共有施設の利用を決める流れ：両方の希望と理由を聞く → 時間帯や場所を分ける案を比べる → 使ってみて問題があれば見直す。意見を聞く段階と決定する段階を分けます。"],
  [geographyStudyData, "maps_and_gis", "学習用の架空地図。破線は直線距離、青い曲線は歩道です。入口から展望台までは500 mの目盛り二つ分で、展望台は入口の東にあります。画面上の距離は、実寸を測らず図中の目盛りを使って読みます。"],
  [historyStudyData, "trade_and_industrialization", "1853年：ペリーが浦賀沖へ来航。1854年：日米和親条約。1858年：日米修好通商条約。1859年：横浜などが開港。補給などのために港を開く段階と、通商を行う段階を区別します。"]
];
const reviewedDiagrams = {
  positive_negative: "numberLine", quadratic_function: "quadratic", trigonometry: "trig",
  data_analysis: "boxplot", maps_and_gis: "geography", trade_and_industrialization: "history", cells: "cell"
};
const biologyLessonIntroductions = {
  commonality_diversity: "細胞は、生物の体をつくり、生命活動を行う基本の単位です。細胞の数やつくりが異なる生物でも、この点は共通しています。",
  cells: "光合成では、光のエネルギーを使って水と二酸化炭素から有機物を作ります。光を受ける葉の細胞を例に、細胞の各部分を見ていきましょう。",
  metabolism: "体を動かしたり、体をつくる物質を合成したりするには、エネルギーが必要です。細胞では、栄養分から得たエネルギーをそのまま使うのではなく、ATPを介してさまざまな活動に利用します。",
  genetic_information: "DNAは、体のつくりや働きに関わる遺伝情報を、塩基の並びとして保存しています。DNAの情報を増やして受け継ぐ過程と、DNAの情報を使ってタンパク質を作る過程を区別しましょう。",
  internal_environment: "体内環境とは、血液や組織液など、細胞を取り巻く体液の環境です。細胞が働き続けるには、水分量などを一定の範囲に保つ必要があります。",
  nervous_hormonal: "体は、体の内外で起きた変化を受け取り、必要な場所へ情報を伝えて反応します。その伝え方には神経とホルモンがあり、届き方や速さに違いがあります。"
};
for (const [data, topic, content] of checkedMaterials) {
  const unit = data[topic];
  unit.material = reviewedDiagrams[topic]
    ? { type: "svg", svgKey: reviewedDiagrams[topic], title: "単元図解", content }
    : { type: "text", title: "学習の手掛かり", content };
  if (data === biologyStudyData && Object.hasOwn(biologyLessonIntroductions, topic)) {
    unit.lesson = biologyLessonIntroductions[topic] + "\n\n" + content;
  }
}
mathStudyData.probability.lesson = "どの結果も同じ確率で起こる場合、確率は「条件を満たす結果の数÷起こり得るすべての結果の数」です。\n\n硬貨を二回投げるときは、表裏と裏表を別に数えます。「少なくとも一回」なら、反対の「一回も起きない」結果を引く方法も使えます。";
mathStudyData.probability.example = {
  question: "同じ大きさの札に1から8までの数を一つずつ書きます。よく混ぜて1枚を選ぶとき、4の倍数を引く確率は？",
  answer: "1/4",
  explanation: "同じ確率で引ける8枚のうち、条件に合うのは4と8の2枚です。2/8を約分すると1/4になります。"
};
mathStudyData.probability.material = { type: "text", title: "数え方の手掛かり", content: mathStudyData.probability.lesson };
mathStudyData.foundation_numbers.material = {
  type: "text", title: "位取りの例", content: "5,631：千の位は5、百の位は6、十の位は3、一の位は1です。"
};
englishStudyData.general_verbs.example.question = "現在の習慣を表す文です。He ___ soccer.（play を適切な形に）";
englishStudyData.questions_negatives.example.question = "Does he ___ soccer?（play を適切な形に）";
englishStudyData.tense.example.question = "Yesterday I ___ to school.（go を適切な形に）";
scienceStudyData.natural_environment_and_disasters.example.explanation =
  scienceStudyData.natural_environment_and_disasters.example.explanation.replace("表の最大値", "観測記録の最大値");
scienceStudyData.microorganisms_and_life.lesson = scienceStudyData.microorganisms_and_life.lesson.replace(
  "発酵は、微生物による物質の変化を食品づくりなどに役立てることです。",
  "発酵では、酵母や乳酸菌などが糖などを分解して別の物質を作ります。食品づくりでは、この物質の変化を利用します。"
);
scienceStudyData.human_body.example = {
  question: "肺で血液に入った酸素は、どの器官の働きで足の筋肉まで運ばれますか。",
  answer: "心臓です。",
  explanation: "肺では、肺胞の中の酸素が毛細血管の血液に移ります。その血液は心臓に戻り、心臓から全身へ送り出されて足の筋肉にも届きます。"
};
geographyStudyData.population_and_settlement.material = {
  type: "text", title: "人口の比較（学習用の架空資料）",
  content: "2025年の同じ日の調査。地区／総人口（人）／65歳以上（人）：A地区 800／240、B地区 2,000／400。割合は、65歳以上の人数をその地区の総人口で割って求めます。"
};
historyStudyData.foundation_timeline.material = {
  type: "text", title: "年表の読み取り",
  content: "1789年　フランス革命が始まる → 1868年　明治維新。この二つの年の差は1868−1789＝79年です。年表から順番や間隔が分かります。出来事どうしの因果関係を考えるときは、別に根拠を探します。"
};

// 公開問題から確認した読み取り技能と、学習指導要領上の不足を補うオリジナル教材。
const examSkills = [
  [mathStudyData, "data_analysis",
    "【分散と標準偏差】各データから平均を引き、差を二乗して平均した値が分散です。標準偏差は分散の正の平方根（分散が0なら0）で、元のデータと同じ単位で散らばりを表します。例えば1点と5点の平均は3点、分散は (4＋4)÷2＝4、標準偏差は2点です。\n\n【散布図と相関】同じ対象で測った二つの値を、一組ずつ横軸と縦軸の点にします。右上がりなら正の相関、右下がりなら負の相関が見られます。相関係数は直線的な関係の向きと強さを−1から1の数で示します。0に近くても、曲線状の関係が隠れていることがあります。\n\n【仮説をデータで確かめる】まず「差は偶然のばらつきで説明できる」と仮定します。その仮定の下で、観測した差と同じかそれ以上に極端な差がどれくらい起きるかを考えます。めったに起きないなら、最初の仮定を見直す根拠になります。",
    ["学習用データです。気温（℃）と温かい飲み物の販売本数の組は (8, 40)、(12, 31)、(16, 20)、(20, 12) でした。横軸に気温、縦軸に販売本数を取ると、点はどのように並びますか。", ["おおむね右下がり", "おおむね右上がり", "すべて横一直線", "すべて縦一直線"], 0, "横軸の気温が8℃から20℃へ上がるにつれ、縦軸の販売本数は40本から12本へ減ります。点は右下がりで、負の相関が見られます。この記録だけで販売本数が変わった原因までは分かりません。"],
    ["学習用の調査です。新しい勉強法と従来の方法に差がないと仮定したとき、観測した差と同じかそれ以上に極端な差が起きる確率は約2％でした。どのように考えますか。", ["必ず新しい方法が有効だと証明できた", "差がないという仮定では、この程度の差は起きにくい", "差がないことが98％の確率で正しい", "平均点の差が2点だった"], 1, "2％は、差がないと仮定して同程度以上の差が出る確率です。仮定を見直す根拠になる数字ですが、仮定が正しい確率や点数差を表してはいません。"]],
  [mathStudyData, "trigonometry",
    "【直角でない三角形】角Aの向かいの辺をa、角Bの向かいをb、角Cの向かいをcとします。正弦定理では a/sin A＝b/sin B＝c/sin C です。例えば角Aが30°でa＝4なら、角Bが90°のとき b＝4×sin 90°÷sin 30°＝8です。2辺とその間の角が分かる場合は、余弦定理 a²＝b²＋c²−2bc cos A を使えます。Aが90°なら cos A＝0 になり、三平方の定理と同じ式になります。",
    ["三角形ABCでA＝30°、B＝45°、角Aの対辺a＝6です。角Bの対辺bを求めます。sin 30°＝1/2、sin 45°＝√2/2 として、bはいくつですか。", ["3√2", "6√2", "12√2", "6"], 1, "正弦定理の a/sin A＝b/sin B を使います。6÷(1/2)＝12なので、b＝12×(√2/2)＝6√2です。角と向かい側の辺を同じ組にします。"],
    ["三角形で、長さ5 cmと7 cmの辺が作る角は60°です。この角の対辺の長さは？ cos 60°＝1/2 とします。", ["√74 cm", "√109 cm", "39 cm", "√39 cm"], 3, "余弦定理で対辺の二乗は 5²＋7²−2×5×7×(1/2)＝25＋49−35＝39です。求めるのは辺の長さなので、正の平方根の√39 cmになります。"]],
  [englishStudyData, "conversation",
    "【返事から発言の目的を読む】空欄の後の文が時刻なら、空欄が時刻を聞く発言か確かめます。相手が手伝いを申し出たときの That would help. は「そうしてくれると助かります」。後に理由や条件が続くときは、空欄と両方の発言がつながるか読み返しましょう。",
    ["施設の受付での会話です。A: The gym is closed until noon.\nB: ___\nA: Yes. The pool is open now. 空欄に合う発言は？", ["What time is it now?", "I went swimming yesterday.", "Can we use the pool instead?", "Do you close both places at noon?"], 2, "Can we use the pool instead? は「代わりにプールを使えますか」です。Yes と、プールは今開いているという返事の両方に合います。今の時刻を聞くなら Yes では答えられません。"],
    ["友人同士の会話です。A: Shall I carry one of those boxes?\nB: ___ The one on top is light, but the bottom one is heavy. 空欄に合う返事は？", ["That would help. Could you take the bottom one?", "Don't worry. I left both boxes at home.", "No, thanks. Both boxes are empty.", "Yes, please. Please carry the broken chair."], 0, "That would help. は「そうしてくれると助かります」。重い方は下の箱だという次の文と、下の箱を頼む発言がつながります。椅子を頼む選択肢は箱を運ぶ申し出に対応していません。"]],
  [englishStudyData, "reading",
    "【言い換えを追う】設問と本文に同じ単語があるだけでは根拠になりません。誰が何をしたか、理由はどこにあるかを確かめます。at first は「最初は」、instead は「代わりに」で、その後の行動がどう変わったかを見つける手掛かりになります。",
    ["Mina wanted to put a new shelf in the school garden. At first, she planned to buy wood. Then the caretaker showed her three strong boards left over from another project. She used those boards instead. Why didn't Mina buy wood?", ["The garden was closed.", "The shelf was too small.", "She found usable wood at school.", "The caretaker wanted to buy the shelf."], 2, "ミナは木材を買う予定でしたが、管理人が前の作業で余った丈夫な板を見せました。those boards はその板、instead は「買う代わりに」を表します。買わなかった理由は、学校で使える木材が見つかったことです。"],
    ["Kai took photographs of birds every Saturday. His first photos showed many birds but did not show which ones were eating. The next week, he wrote down what the birds were doing before he took a photo. At the end of the month, his notes helped him compare how the birds used the park. What made the comparison easier?", ["Visiting a different park every week.", "Recording the birds' actions as well as taking photos.", "Taking all the photographs at night.", "Counting the number of photographs only."], 1, "what the birds were doing は「鳥が何をしていたか」です。本文末尾では、写真に加えて行動のメモを取ったおかげで、鳥が公園をどう使うかを比べられたとあります。写真の枚数だけを数えたとは書かれていません。"]],
  [publicStudyData, "foundation_citizenship",
    "【社会参加を資料から調べる】活動表では、まず「すでにしたこと」と「今後するつもり」を分けます。「全員」「少なくとも一人」などの条件にも注意しましょう。活動の場所や参加の形が人によって異なっていても、役割を分担して一つの課題に取り組めます。",
    ["学習用の地域活動記録です。アキは今月すでに清掃に参加し、来月は広報を手伝う予定です。ユイは今月すでに広報を手伝い、来月は清掃に初参加する予定です。今月までの二人に共通する事実は？", ["二人とも清掃に参加した", "二人とも同じ活動を担当した", "二人とも地域活動に参加したことがある", "二人ともまだ何も担当していない"], 2, "今月までにアキは清掃、ユイは広報をしました。活動は異なりますが、二人とも実際に参加しています。ユイの清掃とアキの広報は来月の予定です。"],
    ["学習用の記録です。地域の展示会で、準備に参加したのはP・Q・R、当日の案内を担当したのはQ・Sでした。この資料だけから分かることは？", ["案内担当全員が準備にも参加した", "準備に参加した人は当日の役割を持てない", "Sは展示会に一度も関わっていない", "Qは準備と案内の両方を担当した"], 3, "二つの名簿に共通しているのはQです。案内担当のSは準備の名簿にいないので、案内担当全員が準備にも参加したとは言えません。"]],
  [publicStudyData, "democratic_politics",
    "【地方自治の二つの面】地方公共団体が地域の事務を自ら処理する面を団体自治と呼びます。住民の意思を地域の政治に反映させる面が住民自治です。例えば、市が地域の実情に合わせて図書館の運営を決めることには団体自治の面があり、住民が選挙や意見提出を通して関わることには住民自治の面があります。",
    ["市が国の機関とは別の地方公共団体として、地域の実情を踏まえ図書館の運営計画を立てました。『市が自ら地域の事務を処理する』点はどの考え方ですか。", ["権力分立", "司法権の独立", "団体自治", "国民主権のうち国政選挙"], 2, "市が別の団体として図書館の事務を処理することを問うので、団体自治です。住民の意見を取り入れる場面なら、住民自治の面もあります。"],
    ["町営バスの見直しで、住民が説明会に参加し、自分たちの生活に必要な便を示しました。『住民が町の運営に意思を反映させる』働きを表す用語は？", ["住民自治", "中央集権", "団体自治", "議院内閣制"], 0, "説明会で住民の意思を地域の政策に反映するのは住民自治です。町がバス事業を自ら運営する面は団体自治ですが、ここで注目しているのは住民の参加です。"]],
  [geographyStudyData, "maps_and_gis",
    "【世界地図のゆがみと使い分け】地球の球面を平面にすると、面積・方位・距離などをすべて正しく表すことはできません。メルカトル図法では高緯度ほど面積が拡大して見えます。面積を比べるなら正積図法、ある中心からの距離や方位を調べるならその地点を中心にした正距方位図法が適します。",
    ["高緯度の島と赤道付近の島で実際の面積を比較します。どちらもメルカトル図法では同じくらいの大きさに見えました。比較を確かめるには何を使いますか。", ["描画を拡大した同じ地図", "面積を正しく表す正積図法の地図", "赤道だけの長さを示す表", "高緯度の島だけを中心にした正距方位図法の地図"], 1, "メルカトル図法では高緯度ほど見かけの面積が拡大します。正積図法は面積の比を保つため、緯度の離れた二島の面積比較に向いています。"],
    ["学習用の計画です。調査班が出発地Pから、どの候補地も同じ基準で『距離と方位』を測りたいと考えています。最も適した地図は？", ["候補地ごとに異なる縮尺の街路図", "候補地の一つを中心にした正積図法の地図", "Pを中心とする正距方位図法の地図", "中心をPから外した任意の正距方位図法の地図"], 2, "正距方位図法は中心からの距離と方位を正しく表します。比べるすべての経路の出発地をPにそろえるので、地図の中心もPにします。"]],
  [geographyStudyData, "time_difference",
    "【経度と時計の違い】経度15°は地方時の約1時間分ですが、地域の人が使う標準時は制度で決まります。同じ標準時を使う都市同士の時計は、経度が違っても同じ時刻です。夏時間がある場合は、その日の時差表を使います。UTCは世界の各地域の時刻を換算する基準です。",
    ["学習用の架空設定です。都市Pでは通常UTC＋1、夏時間の間はUTC＋2を使い、都市Qは常にUTC＋9です。夏時間中にPの時計が午後4時を示すとき、Qの時計は何時ですか。", ["午後9時", "午後11時", "翌日の午前0時", "午前9時"], 1, "その日の時差は9−2＝7時間です。Qは先に進んでいるため、Pの16時に7時間を足してQは23時、午後11時になります。"],
    ["学習用の架空設定です。都市Xと都市Yの経度は約30°離れていますが、どちらも現在UTC＋4を使います。Xの時計が10時のとき、Yの時計は何時ですか。", ["8時", "12時", "この情報では決まらない", "10時"], 3, "二都市では同じ標準時を使うので、時計は同じ10時です。経度差30°を約2時間に換算する考え方は地方時の比較で、ここでは指定された標準時を使います。"]],
  [historyStudyData, "foundation_timeline",
    "【異なる種類の史料を比べる】規則には決めた日や行う予定が、日記や新聞にはその人が見聞きしたことが記されます。年が違うときは、まず同じ出来事の同じ段階を記しているか確かめます。食い違いが残る場合は、書いた時期・目的・立場が分かる資料を探します。",
    ["学習用の架空史料です。町の議事録には『1932年、橋の建設を決定』、新聞には『1934年、橋の開通式』とあります。二つの記録の読み方として適切なのは？", ["議事録は開通を、新聞は決定を伝えている", "1932年に開通し、後から建設が決まった", "決定と開通は同じ出来事の異なる段階なので、両方が成り立つ", "年が異なるので必ず一方が誤っている"], 2, "議事録が伝えるのは建設を決めた段階、新聞が伝えるのは橋を使い始める段階です。段階が違うので、年が違うだけでは矛盾しません。"],
    ["学習用の架空史料です。ある工場の1960年の社報には新設備と生産量増加が、同年の住民の日記には夜間の騒音の増加が記されています。両方から読み取れることは？", ["新設備の時期に、生産面の変化と近隣の生活への影響がそれぞれ記録された", "社報だけで住民全員の生活が改善したと分かる", "日記だけで工場の生産量は減ったと分かる", "二つの記録は事実の食い違いを証明している"], 0, "社報は生産を、日記は住民が経験した生活環境を伝えています。視点と記録内容が違うため併用できます。騒音の広がりや原因を確かめるには、測定記録なども必要です。"]],
  [scienceStudyData, "light",
    "【全反射】光がガラスや水から空気へ向かうとき、境界に垂直な線（法線）から測った入射角が十分大きいと、空気中へ進む光がなくなり、光は元の側へ反射します。これを全反射と呼びます。小さい角では空気へ屈折する光が見えます。",
    ["学習用の架空観測です。水中から空気へ向けて光を入れました。法線から測った角度が30°では空気へ出る光があり、55°では水中へ反射する光だけが見えました。55°で観測した現象は？", ["光源が発光しなくなった", "全反射", "光が水にすべて吸収された", "光が法線と同じ向きに透過した"], 1, "55°では水と空気の境界を通り抜けず、水の側へ光が戻っています。反射する光は観測されているので、光が消えたり、すべて吸収されたりしたのではありません。"],
    ["透明な樹脂から空気へ光を向けて、全反射が起きる条件を調べます。光源と材料を固定し、一回ごとに変える条件は？", ["観察者が使う時計", "材料の種類と光源の色を同時に", "境界面の面積と室温", "法線から測った入射角"], 3, "全反射が起きるかは、境界の両側の物質と入射角に関係します。同じ材料・光源で入射角だけを変えると、どの角度から空気側の屈折光が見えなくなるか比較できます。"]],
  [biologyStudyData, "metabolism",
    "【酵素の実験を読む】酵素は特定の反応を速めます。酵素が作用する物質を基質と呼びます。結果を比べるときは、酵素以外の条件をそろえた対照を用意します。色や気体の量で反応を比べるとき、その指標が別の理由でも変わらないか考えましょう。",
    ["学習用の架空実験です。デンプン液に同量の液を混ぜ、同じ温度で5分待ちます。Aはアミラーゼ液、Bは水を混ぜます。ヨウ素液を加えたところ、Aは青紫色にならず、Bは青紫色になりました。この観察の説明は？", ["アミラーゼを加えた条件では、検出できるデンプンが減った", "青紫色はデンプンが分解された印である", "水を加えたときだけデンプンがなくなった", "温度の差が結果を生んだと分かる"], 0, "ヨウ素液で青紫色になるのはデンプンが残っているときです。色が変わらないAでは、反応で検出できるデンプンが少なくなったと考えられます。温度は両方で同じです。"],
    ["学習用の架空実験です。同じ酵素液を使い、気体の量から酵素の働きへの温度の影響を比べます。適切な組み合わせは？", ["20℃で3分、40℃で1分測る", "20℃だけ基質を2倍加える", "20℃と40℃で量と時間をそろえ、発生した気体を比べる", "両方の温度を30℃にして、液の量を変える"], 2, "知りたいのは温度の影響なので、温度だけを変えます。酵素や基質の量、測定時間まで変わると、気体量の違いが何によるか判断できません。"]],
  [biologyStudyData, "ecosystem",
    "【植生の遷移】ある場所の植物の集まりを植生と呼びます。時間がたつにつれて植生の種類や構成が変わることが遷移です。例えば、明るい裸地では先駆植物が入りやすく、木が増えて地面が暗くなると、日陰に強い樹木の若木が育ちやすくなることがあります。明るい場所でよく育つ樹木を陽樹、暗い場所での生育に比較的強い樹木を陰樹と呼びます。安定した森林でも、木が倒れてできた林冠のすき間（ギャップ）に光が入り、その場所の植生が変化します。",
    ["学習用の架空観察です。状態が似た二つの林で、片方だけ大木が倒れました。倒れた場所では地面の明るさが増しました。最初に予想されることは？", ["林の地面全体がさらに暗くなる", "すき間付近では明るい場所を好む植物も育ちやすくなる", "すき間ができても地面の光環境は変わらない", "生えている植物が同じ日にすべて入れ替わる"], 1, "大木が倒れてできたすき間から光が届くと、その場所では明るい環境を好む植物が育ちやすくなります。林全体が一度に変わるとは判断できません。"],
    ["学習用の架空資料です。森林の観察で、上を覆う木が増え、林床（地面付近）が暗くなりました。日陰でも育ちやすい若木の割合がその後増えました。この変化を説明するのに役立つ観察は？", ["上の木が増えた日には風が強かった", "地面が何度にもわたり明るくなった", "林床の光が減り、日陰に強い若木が残りやすくなった", "すべての若木が日陰を同じように好んだ"], 2, "林床の明るさが下がると、強い光を必要とする若木と日陰に強い若木では育ちやすさが変わります。日陰に強い若木が増えた観察と整合します。"]]
];

for (const [data, topic, lesson, practice, review] of examSkills) {
  const unit = data[topic];
  unit.lesson += "\n\n" + lesson;
  for (const [kind, content] of [["practice", practice], ["review", review]]) {
    const [question, choices, answer, explanation] = content;
    const result = quarantineQuestions([{
      id: `exam_skill_${topic}_${kind}_v3`, version: 3, topic,
      topicName: unit.topicName, question, choices, answer, explanation, skill: topic,
      skillName: unit.topicName
    }]);
    unit[kind + "Questions"].push(...result.eligible);
    unit.quarantinedQuestions.push(...result.quarantined);
  }
}

export const studySubjects = {
  math: {
    id: "math",
    name: "数学",
    curriculum: mathCurriculum,
    studyData: mathStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  english: {
    id: "english",
    name: "英語",
    curriculum: englishCurriculum,
    studyData: englishStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  public: {
    id: "public",
    name: "公共",
    curriculum: publicCurriculum,
    studyData: publicStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  geography: {
    id: "geography",
    name: "地理",
    curriculum: geographyCurriculum,
    studyData: geographyStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  history: {
    id: "history",
    name: "歴史",
    curriculum: historyCurriculum,
    studyData: historyStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  science: {
    id: "science",
    name: "科学と人間生活",
    curriculum: scienceCurriculum,
    studyData: scienceStudyData,
    hasDiagnostic: true,
    hasStudy: true
  },
  biology: {
    id: "biology",
    name: "生物基礎",
    curriculum: biologyCurriculum,
    studyData: biologyStudyData,
    hasDiagnostic: true,
    hasStudy: true,
    contentStatus: "初期教材版"
  }
};

applyLearningOrder(studySubjects);

// 未登録の科目は null を返す。
export function getStudySubject(subjectId) {
  return Object.hasOwn(studySubjects, subjectId)
    ? studySubjects[subjectId]
    : null;
}
