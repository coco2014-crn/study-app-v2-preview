// ========================================
// 数学教材データ
// math.js
// ========================================


// ========================================
// 数学の学習順・前提関係
// ========================================
//
// prerequisites:
//
// この単元を学ぶ前に
// ある程度できていたほうがよい単元
//
// ========================================

export const mathCurriculum = {

  positive_negative: {

    topic:
      "positive_negative",

    topicName:
      "正負の数",

    order:
      1,

    prerequisites:
      []

  },


  calculation: {

    topic:
      "calculation",

    topicName:
      "四則計算",

    order:
      2,

    prerequisites: [
      "positive_negative"
    ]

  },


  linear_equation: {

    topic:
      "linear_equation",

    topicName:
      "一次方程式",

    order:
      3,

    prerequisites: [
      "positive_negative",
      "calculation"
    ]

  },


  percentage: {

    topic:
      "percentage",

    topicName:
      "割合",

    order:
      4,

    prerequisites: [
      "calculation"
    ]

  },


  probability: {

    topic:
      "probability",

    topicName:
      "確率",

    order:
      5,

    prerequisites: [
      "calculation"
    ]

  }

};

// 数学コア5単元の個別レビュー済み教材。計算結果を再計算し、練習と復習で条件を変える。
const reviewedMath = {
  positive_negative: [
    ["-7+12の値はどれですか。", ["-19", "-5", "5", "19"], 2, "−7に12を足すと、数直線上で右へ12進みます。7進んで0、残り5進んで5です。"],
    ["3-8の値はどれですか。", ["-11", "-5", "5", "11"], 1, "3から8を引くと、0を5通り越して-5です。"],
    ["(-4)×(-3)の値はどれですか。", ["-12", "-7", "7", "12"], 3, "負の数同士の積は正になり、4×3=12です。"],
    ["(-18)÷6の値はどれですか。", ["-3", "3", "-12", "12"], 0, "異なる符号の割り算は負になり、18÷6=3なので-3です。"],
    ["絶対値が4である数の組はどれですか。", ["4だけ", "-4だけ", "4と-4", "0と4"], 2, "0からの距離が4になる数は4と-4の2つです。"]
  ],
  calculation: [
    ["18-6÷3の値はどれですか。", ["4", "16", "20", "36"], 1, "割り算を先に行い、6÷3=2、18-2=16です。"],
    ["(8+4)×2の値はどれですか。", ["16", "20", "24", "32"], 2, "かっこ内を先に計算し、(8+4)×2=12×2=24です。"],
    ["0.6+1.25の値はどれですか。", ["1.31", "1.85", "1.91", "6.125"], 1, "小数点をそろえて0.60+1.25=1.85です。"],
    ["3/4-1/8の値はどれですか。", ["1/2", "5/8", "2/8", "7/8"], 1, "3/4=6/8なので、6/8-1/8=5/8です。"],
    ["120の25%はいくつですか。", ["3", "25", "30", "48"], 2, "25%=0.25なので、120×0.25=30です。"]
  ],
  linear_equation: [
    ["x+7=12のとき、xはどれですか。", ["-5", "5", "7", "19"], 1, "両辺から7を引くとx=12-7=5です。"],
    ["3x=18のとき、xはどれですか。", ["3", "6", "15", "21"], 1, "3xはxを3倍した値です。等式の両辺を3で割ると、x＝18÷3＝6です。"],
    ["2x-4=10のとき、xはどれですか。", ["3", "5", "7", "14"], 2, "両辺に4を足して2x=14、2で割ってx=7です。"],
    ["5-x=2のとき、xはどれですか。", ["-3", "3", "7", "10"], 1, "5-x=2より-x=-3、両辺に-1を掛けてx=3です。"],
    ["x/4+1=3のとき、xはどれですか。", ["2", "4", "8", "12"], 2, "両辺から1を引いてx/4=2、4を掛けてx=8です。"]
  ],
  percentage: [
    ["800円の15%はいくらですか。", ["12円", "80円", "120円", "680円"], 2, "15%=0.15なので、800×0.15=120円です。"],
    ["300円を20%引きした価格はいくらですか。", ["60円", "240円", "280円", "360円"], 1, "20%引きは80%を支払うので、300×0.8=240円です。"],
    ["40は160の何%ですか。", ["4%", "25%", "40%", "400%"], 1, "40÷160=0.25なので25%です。"],
    ["ある数の30%が45です。ある数はいくつですか。", ["15", "75", "135", "150"], 3, "0.3x=45より、x=45÷0.3=150です。"],
    ["500円の商品に10%の税を加えた価格はいくらですか。", ["510円", "550円", "600円", "50円"], 1, "税額は500×0.1=50円、合計は550円です。"]
  ],
  probability: [
    ["公平なさいころを1回振って偶数が出る確率はどれですか。", ["1/6", "1/3", "1/2", "2/3"], 2, "偶数は2,4,6の3通りで、全6通りなので3/6=1/2です。"],
    ["赤玉2個、白玉3個をよく混ぜて無作為に1個取るとき、赤玉の確率はどれですか。", ["1/5", "2/5", "1/2", "3/5"], 1, "全5個中、赤玉が2個なので確率は2/5です。"],
    ["公平なコインを1回投げて表が出る確率はどれですか。", ["0", "1/4", "1/2", "1"], 2, "表と裏の2通りが同様に起こるので表は1/2です。"],
    ["1から10までの整数から同じ確率で1つ選ぶとき、3の倍数の確率はどれですか。", ["1/10", "2/10", "3/10", "1/2"], 2, "3,6,9の3個が該当し、全10個なので3/10です。"],
    ["赤玉1個、白玉1個から続けて2個戻さず取るとき、2個とも赤の確率はどれですか。", ["0", "1/4", "1/2", "1"], 0, "赤玉は1個しかないため、2個とも赤になることはなく確率は0です。"]
  ]
};
function applyReviewedMath() { for (const [topic, rows] of Object.entries(reviewedMath)) {
  const lesson = mathStudyData[topic];
  const make = (row, i, kind) => ({ id: `math_${topic}_reviewed_${kind}_${i + 1}_v3`, version: 3, topic, topicName: lesson.topicName, skill: `math_${topic}`, skillName: "計算と根拠", question: row[0], choices: row[1], answer: row[2], explanation: row[3], wrongExplanation: "式の順序と単位を確認して、正解の根拠を説明しましょう。" });
  lesson.practiceQuestions = rows.map((row, i) => make(row, i, "practice"));
  // 復習は math-review.js の独立問題を登録する。
  lesson.lesson = `【学習目標】\n${lesson.topicName}を、途中式を省略せずに解けるようにします。\n\n【基礎知識】\n${lesson.lesson.trim()}\n\n【解き方】\n問題文の条件を式に直し、計算の順序と単位を確認します。\n\n【試験の要点】\n答えだけでなく、どの式から答えを得たか説明できるようにします。`;
}
}



// ========================================
// 学習教材
// ========================================

export const mathStudyData = {

  // ======================================
  // 正負の数
  // ======================================

  positive_negative: {

    topic:
      "positive_negative",

    topicName:
      "正負の数",


    lesson: `
      正の数と負の数は、
      0を基準にして考えます。

      0より大きい数が正の数、
      0より小さい数が負の数です。

      数直線をイメージすると
      わかりやすくなります。
    `,


    example: {

      question:
        "5 - 8 を考えてみましょう。",

      answer: "-3",

      explanation:
        "5から8小さくすると、0を3こ通り越すので -3 になります。"

    },


    practiceQuestions: [

      {
        id:
          "positive_normal_01",

        skill:
          "cross_zero_subtraction",

        skillName:
          "0をまたぐ引き算",

        question:
          "6 - 9 の答えは？",

        choices: [
          "3",
          "-3",
          "15",
          "-15"
        ],

        answer:
          1,

        explanation:
          "6から9引くと、0を3こ通り越すので -3 です。"
      },


      {
        id:
          "positive_normal_02",

        skill:
          "negative_addition",

        skillName:
          "負の数の足し算",

        question:
          "-2 + 5 の答えは？",

        choices: [
          "-7",
          "-3",
          "3",
          "7"
        ],

        answer:
          2,

        explanation:
          "-2から右へ5進むと3になります。"
      },


      {
        id:
          "positive_normal_03",

        skill:
          "negative_subtraction",

        skillName:
          "負の数から引く",

        question:
          "-4 - 3 の答えは？",

        choices: [
          "-7",
          "-1",
          "1",
          "7"
        ],

        answer:
          0,

        explanation:
          "-4からさらに3小さくなるので -7 です。"
      }

    ],


    reviewQuestions: [

      {
        id:
          "positive_review_01",

        skill:
          "cross_zero_subtraction",

        skillName:
          "0をまたぐ引き算",

        question:
          "7 - 10 の答えは？",

        choices: [
          "3",
          "-3",
          "17",
          "-17"
        ],

        answer:
          1,

        explanation:
          "7から10引くので -3 です。"
      },


      {
        id:
          "positive_review_02",

        skill:
          "negative_addition",

        skillName:
          "負の数の足し算",

        question:
          "-3 + 8 の答えは？",

        choices: [
          "-11",
          "-5",
          "5",
          "11"
        ],

        answer:
          2,

        explanation:
          "-3から右へ8進むと5になります。"
      },


      {
        id:
          "positive_review_03",

        skill:
          "negative_subtraction",

        skillName:
          "負の数から引く",

        question:
          "-6 - 2 の答えは？",

        choices: [
          "-8",
          "-4",
          "4",
          "8"
        ],

        answer:
          0,

        explanation:
          "-6からさらに2小さくなるので -8 です。"
      },


      {
        id:
          "positive_review_04",

        skill:
          "cross_zero_subtraction",

        skillName:
          "0をまたぐ引き算",

        question:
          "2 - 7 の答えは？",

        choices: [
          "5",
          "-5",
          "9",
          "-9"
        ],

        answer:
          1,

        explanation:
          "2から7引くと -5 です。"
      },


      {
        id:
          "positive_review_05",

        skill:
          "negative_addition",

        skillName:
          "負の数の足し算",

        question:
          "-5 + 2 の答えは？",

        choices: [
          "-7",
          "-3",
          "3",
          "7"
        ],

        answer:
          1,

        explanation:
          "-5から右へ2進むと -3 です。"
      }

    ]

  },



  // ======================================
  // 四則計算
  // ======================================

  calculation: {

    topic:
      "calculation",

    topicName:
      "四則計算",


    lesson: `
      足し算・引き算・かけ算・わり算が
      混ざっている式では、
      かけ算とわり算を先に計算します。

      足し算から左順に計算しないように
      注意しましょう。
    `,


    example: {

      question:
        "3 + 4 × 2 を考えてみましょう。",

      answer: "11",

      explanation:
        "4 × 2 = 8を先に計算して、3 + 8 = 11です。"

    },


    practiceQuestions: [

      {
        id:
          "calculation_normal_01",

        skill:
          "multiplication_priority",

        skillName:
          "かけ算を先に計算",

        question:
          "2 + 5 × 2 の答えは？",

        choices: [
          "14",
          "12",
          "10",
          "9"
        ],

        answer:
          1,

        explanation:
          "5 × 2 = 10を先に計算して、2 + 10 = 12です。"
      },


      {
        id:
          "calculation_normal_02",

        skill:
          "division_priority",

        skillName:
          "わり算を先に計算",

        question:
          "12 ÷ 3 + 2 の答えは？",

        choices: [
          "2",
          "4",
          "6",
          "8"
        ],

        answer:
          2,

        explanation:
          "12 ÷ 3 = 4を先に計算して、4 + 2 = 6です。"
      },


      {
        id:
          "calculation_normal_03",

        skill:
          "multiplication_priority",

        skillName:
          "かけ算を先に計算",

        question:
          "10 - 2 × 3 の答えは？",

        choices: [
          "4",
          "8",
          "24",
          "30"
        ],

        answer:
          0,

        explanation:
          "2 × 3 = 6を先に計算して、10 - 6 = 4です。"
      }

    ],


    reviewQuestions: [

      {
        id:
          "calculation_review_01",

        skill:
          "multiplication_priority",

        skillName:
          "かけ算を先に計算",

        question:
          "4 + 3 × 2 の答えは？",

        choices: [
          "14",
          "10",
          "8",
          "7"
        ],

        answer:
          1,

        explanation:
          "3 × 2 = 6、4 + 6 = 10です。"
      },


      {
        id:
          "calculation_review_02",

        skill:
          "division_priority",

        skillName:
          "わり算を先に計算",

        question:
          "18 ÷ 3 - 2 の答えは？",

        choices: [
          "4",
          "6",
          "8",
          "12"
        ],

        answer:
          0,

        explanation:
          "18 ÷ 3 = 6、6 - 2 = 4です。"
      },


      {
        id:
          "calculation_review_03",

        skill:
          "multiplication_priority",

        skillName:
          "かけ算を先に計算",

        question:
          "20 - 4 × 3 の答えは？",

        choices: [
          "8",
          "16",
          "48",
          "60"
        ],

        answer:
          0,

        explanation:
          "4 × 3 = 12、20 - 12 = 8です。"
      },


      {
        id:
          "calculation_review_04",

        skill:
          "multiplication_priority",

        skillName:
          "かけ算を先に計算",

        question:
          "3 × 4 + 5 の答えは？",

        choices: [
          "12",
          "17",
          "27",
          "35"
        ],

        answer:
          1,

        explanation:
          "3 × 4 = 12、12 + 5 = 17です。"
      },


      {
        id:
          "calculation_review_05",

        skill:
          "division_priority",

        skillName:
          "わり算を先に計算",

        question:
          "24 ÷ 6 + 7 の答えは？",

        choices: [
          "4",
          "9",
          "11",
          "13"
        ],

        answer:
          2,

        explanation:
          "24 ÷ 6 = 4、4 + 7 = 11です。"
      }

    ]

  },



  // ======================================
  // 一次方程式
  // ======================================

  linear_equation: {

    topic:
      "linear_equation",

    topicName:
      "一次方程式",


    lesson: `
      方程式では、
      xだけを残すことを考えます。

      左右の式には
      同じ操作をします。
    `,


    example: {

      question:
        "x + 4 = 10 を考えてみましょう。",

      answer: "x = 6",

      explanation:
        "両辺から4を引くと、x = 6になります。"

    },


    practiceQuestions: [

      {
        id:
          "equation_normal_01",

        skill:
          "addition_equation",

        skillName:
          "x + 数字 の方程式",

        question:
          "x + 2 = 7 のとき、xは？",

        choices: [
          "2",
          "5",
          "7",
          "9"
        ],

        answer:
          1,

        explanation:
          "7 - 2 = 5なので、x = 5です。"
      },


      {
        id:
          "equation_normal_02",

        skill:
          "subtraction_equation",

        skillName:
          "x - 数字 の方程式",

        question:
          "x - 3 = 5 のとき、xは？",

        choices: [
          "2",
          "5",
          "8",
          "15"
        ],

        answer:
          2,

        explanation:
          "両辺に3を足すので、x = 8です。"
      },


      {
        id:
          "equation_normal_03",

        skill:
          "multiplication_equation",

        skillName:
          "xの係数で割る",

        question:
          "2x = 10 のとき、xは？",

        choices: [
          "2",
          "5",
          "8",
          "20"
        ],

        answer:
          1,

        explanation:
          "10 ÷ 2 = 5なので、x = 5です。"
      }

    ],


    reviewQuestions: [

      {
        id:
          "equation_review_01",

        skill:
          "addition_equation",

        skillName:
          "x + 数字 の方程式",

        question:
          "x + 6 = 15 のとき、xは？",

        choices: [
          "6",
          "9",
          "15",
          "21"
        ],

        answer:
          1,

        explanation:
          "15 - 6 = 9なので、x = 9です。"
      },


      {
        id:
          "equation_review_02",

        skill:
          "subtraction_equation",

        skillName:
          "x - 数字 の方程式",

        question:
          "x - 4 = 8 のとき、xは？",

        choices: [
          "4",
          "8",
          "12",
          "32"
        ],

        answer:
          2,

        explanation:
          "両辺に4を足すので、x = 12です。"
      },


      {
        id:
          "equation_review_03",

        skill:
          "multiplication_equation",

        skillName:
          "xの係数で割る",

        question:
          "3x = 18 のとき、xは？",

        choices: [
          "3",
          "6",
          "15",
          "54"
        ],

        answer:
          1,

        explanation:
          "18 ÷ 3 = 6なので、x = 6です。"
      },


      {
        id:
          "equation_review_04",

        skill:
          "addition_equation",

        skillName:
          "x + 数字 の方程式",

        question:
          "x + 7 = 20 のとき、xは？",

        choices: [
          "7",
          "13",
          "20",
          "27"
        ],

        answer:
          1,

        explanation:
          "20 - 7 = 13なので、x = 13です。"
      },


      {
        id:
          "equation_review_05",

        skill:
          "multiplication_equation",

        skillName:
          "xの係数で割る",

        question:
          "4x = 28 のとき、xは？",

        choices: [
          "4",
          "6",
          "7",
          "24"
        ],

        answer:
          2,

        explanation:
          "28 ÷ 4 = 7なので、x = 7です。"
      }

    ]

  },



  // ======================================
  // 割合
  // ======================================

  percentage: {

    topic:
      "percentage",

    topicName:
      "割合",


    lesson: `
      10％は0.1、
      50％は0.5、
      25％は0.25です。

      「○円の△％」は、
      元の数に割合をかけて求めます。
    `,


    example: {

      question:
        "200円の10％を考えてみましょう。",

      answer: "20円",

      explanation:
        "200 × 0.1 = 20なので20円です。"

    },


    practiceQuestions: [

      {
        id:
          "percentage_normal_01",

        skill:
          "ten_percent",

        skillName:
          "10％を求める",

        question:
          "500円の10％はいくら？",

        choices: [
          "5円",
          "50円",
          "100円",
          "450円"
        ],

        answer:
          1,

        explanation:
          "500 × 0.1 = 50円です。"
      },


      {
        id:
          "percentage_normal_02",

        skill:
          "fifty_percent",

        skillName:
          "50％を求める",

        question:
          "200円の50％はいくら？",

        choices: [
          "50円",
          "80円",
          "100円",
          "150円"
        ],

        answer:
          2,

        explanation:
          "50％は半分なので100円です。"
      },


      {
        id:
          "percentage_normal_03",

        skill:
          "twenty_five_percent",

        skillName:
          "25％を求める",

        question:
          "400円の25％はいくら？",

        choices: [
          "25円",
          "50円",
          "100円",
          "200円"
        ],

        answer:
          2,

        explanation:
          "25％は4分の1なので、400 ÷ 4 = 100円です。"
      }

    ],


    reviewQuestions: [

      {
        id:
          "percentage_review_01",

        skill:
          "ten_percent",

        skillName:
          "10％を求める",

        question:
          "600円の10％はいくら？",

        choices: [
          "6円",
          "60円",
          "100円",
          "540円"
        ],

        answer:
          1,

        explanation:
          "600 × 0.1 = 60円です。"
      },


      {
        id:
          "percentage_review_02",

        skill:
          "fifty_percent",

        skillName:
          "50％を求める",

        question:
          "300円の50％はいくら？",

        choices: [
          "50円",
          "100円",
          "150円",
          "250円"
        ],

        answer:
          2,

        explanation:
          "300の半分なので150円です。"
      },


      {
        id:
          "percentage_review_03",

        skill:
          "twenty_five_percent",

        skillName:
          "25％を求める",

        question:
          "800円の25％はいくら？",

        choices: [
          "100円",
          "200円",
          "400円",
          "600円"
        ],

        answer:
          1,

        explanation:
          "800 ÷ 4 = 200円です。"
      },


      {
        id:
          "percentage_review_04",

        skill:
          "twenty_percent",

        skillName:
          "20％を求める",

        question:
          "1000円の20％はいくら？",

        choices: [
          "20円",
          "100円",
          "200円",
          "800円"
        ],

        answer:
          2,

        explanation:
          "1000 × 0.2 = 200円です。"
      },


      {
        id:
          "percentage_review_05",

        skill:
          "fifty_percent",

        skillName:
          "50％を求める",

        question:
          "400円の50％はいくら？",

        choices: [
          "100円",
          "150円",
          "200円",
          "350円"
        ],

        answer:
          2,

        explanation:
          "400の半分なので200円です。"
      }

    ]

  },



  // ======================================
  // 確率
  // ======================================

  probability: {

    topic:
      "probability",

    topicName:
      "確率",


    lesson: `
      確率は、

      当たりの数 ÷ 全体の数

      で考えます。

      まず全体が何通りあるかを
      確認しましょう。
    `,


    example: {

      question:
        "さいころで3が出る確率を考えます。",

      answer: "1/6",

      explanation:
        "全部で6通りあり、3は1通りなので1/6です。"

    },


    practiceQuestions: [

      {
        id:
          "probability_normal_01",

        skill:
          "single_outcome",

        skillName:
          "1つの結果の確率",

        question:
          "さいころで3が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "1"
        ],

        answer:
          0,

        explanation:
          "6通りのうち1通りなので1/6です。"
      },


      {
        id:
          "probability_normal_02",

        skill:
          "multiple_outcomes",

        skillName:
          "複数の結果の確率",

        question:
          "さいころで奇数が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],

        answer:
          2,

        explanation:
          "奇数は1・3・5の3通りなので3/6 = 1/2です。"
      },


      {
        id:
          "probability_normal_03",

        skill:
          "simple_probability",

        skillName:
          "全体と当たりの比",

        question:
          "公平なコインを1回投げて表が出る確率は？",

        choices: [
          "1/4",
          "1/3",
          "1/2",
          "1"
        ],

        answer:
          2,

        explanation:
          "表と裏の2通りのうち表は1通りなので1/2です。"
      }

    ],


    reviewQuestions: [

      {
        id:
          "probability_review_01",

        skill:
          "single_outcome",

        skillName:
          "1つの結果の確率",

        question:
          "さいころで6が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "1"
        ],

        answer:
          0,

        explanation:
          "6通りのうち1通りなので1/6です。"
      },


      {
        id:
          "probability_review_02",

        skill:
          "multiple_outcomes",

        skillName:
          "複数の結果の確率",

        question:
          "さいころで4以上が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],

        answer:
          2,

        explanation:
          "4・5・6の3通りなので3/6 = 1/2です。"
      },


      {
        id:
          "probability_review_03",

        skill:
          "multiple_outcomes",

        skillName:
          "複数の結果の確率",

        question:
          "さいころで2以下が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],

        answer:
          1,

        explanation:
          "1・2の2通りなので2/6 = 1/3です。"
      },


      {
        id:
          "probability_review_04",

        skill:
          "simple_probability",

        skillName:
          "全体と当たりの比",

        question:
          "赤玉2個、白玉2個から1個取ります。赤玉の確率は？",

        choices: [
          "1/4",
          "1/3",
          "1/2",
          "3/4"
        ],

        answer:
          2,

        explanation:
          "4個中赤玉が2個なので2/4 = 1/2です。"
      },


      {
        id:
          "probability_review_05",

        skill:
          "simple_probability",

        skillName:
          "全体と当たりの比",

        question:
          "赤玉1個、白玉3個から1個取ります。赤玉の確率は？",

        choices: [
          "1/4",
          "1/3",
          "1/2",
          "3/4"
        ],

        answer:
          0,

        explanation:
          "全部で4個、赤玉は1個なので1/4です。"
      }

    ]

  }

};

applyReviewedMath();
