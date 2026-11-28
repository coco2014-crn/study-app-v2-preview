// ========================================
// 英語教材データ
// english.js
// ========================================


// ========================================
// 英語カリキュラム
// ========================================

export const englishCurriculum = {

  be_verbs: {
    topic: "be_verbs",
    topicName: "be動詞",
    order: 1,
    prerequisites: []
  },

  general_verbs: {
    topic: "general_verbs",
    topicName: "一般動詞",
    order: 2,
    prerequisites: ["be_verbs"]
  },

  questions_negatives: {
    topic: "questions_negatives",
    topicName: "否定文・疑問文",
    order: 3,
    prerequisites: ["general_verbs"]
  },

  tense: {
    topic: "tense",
    topicName: "時制",
    order: 4,
    prerequisites: [
      "be_verbs",
      "general_verbs"
    ]
  },

  reading: {
    topic: "reading",
    topicName: "基本文読解",
    order: 5,
    prerequisites: [
      "be_verbs",
      "general_verbs"
    ]
  }

};


// ========================================
// 英語教材
// ========================================

export const englishStudyData = {

  // ======================================
  // be動詞
  // ======================================

  be_verbs: {

    topicName: "be動詞",

    lesson: `
      be動詞は「〜です」「〜にいます」などを表す基本の動詞です。

      主語によって使う形が変わります。

      I → am
      he / she / it → is
      you / we / they → are
    `,

    example: {
      question:
        "She ___ a student.",

      answer:
        "is",

      explanation:
        "主語が She なので、be動詞は is を使います。"
    },

    practiceQuestions: [

      {
        id: "english_be_normal_01",

        skill: "be_i",
        skillName: "I + am",

        question:
          "I ___ happy.",

        choices: [
          "am",
          "is",
          "are",
          "do"
        ],

        answer: 0,

        explanation:
          "主語が I のときは am を使います。"
      },

      {
        id: "english_be_normal_02",

        skill: "be_he_she",
        skillName: "he / she + is",

        question:
          "He ___ my brother.",

        choices: [
          "am",
          "is",
          "are",
          "be"
        ],

        answer: 1,

        explanation:
          "主語が He なので is です。"
      },

      {
        id: "english_be_normal_03",

        skill: "be_plural",
        skillName: "you / we / they + are",

        question:
          "They ___ busy.",

        choices: [
          "am",
          "is",
          "are",
          "does"
        ],

        answer: 2,

        explanation:
          "主語が They なので are を使います。"
      }

    ],

    reviewQuestions: [

      {
        id: "english_be_review_01",

        skill: "be_i",
        skillName: "I + am",

        question:
          "I ___ from Japan.",

        choices: [
          "am",
          "is",
          "are",
          "does"
        ],

        answer: 0,

        explanation:
          "I の be動詞は am です。"
      },

      {
        id: "english_be_review_02",

        skill: "be_he_she",
        skillName: "he / she + is",

        question:
          "She ___ kind.",

        choices: [
          "am",
          "is",
          "are",
          "do"
        ],

        answer: 1,

        explanation:
          "She には is を使います。"
      },

      {
        id: "english_be_review_03",

        skill: "be_plural",
        skillName: "you / we / they + are",

        question:
          "We ___ students.",

        choices: [
          "am",
          "is",
          "are",
          "does"
        ],

        answer: 2,

        explanation:
          "We には are を使います。"
      }

    ]

  },


  // ======================================
  // 一般動詞
  // ======================================

  general_verbs: {

    topicName: "一般動詞",

    lesson: `
      一般動詞は「食べる」「行く」「好き」などの動作や状態を表します。

      I / you / we / they のときは基本的に動詞をそのまま使います。

      he / she / it の現在形では、動詞に s や es が付くことがあります。
    `,

    example: {
      question:
        "He plays soccer.",

      answer:
        "plays",

      explanation:
        "主語が He なので、現在形の play に s が付きます。"
    },

    practiceQuestions: [

      {
        id: "english_general_normal_01",

        skill: "base_verb",
        skillName: "一般動詞の原形",

        question:
          "I ___ music.",

        choices: [
          "like",
          "likes",
          "liking",
          "is"
        ],

        answer: 0,

        explanation:
          "主語が I なので like をそのまま使います。"
      },

      {
        id: "english_general_normal_02",

        skill: "third_person_s",
        skillName: "三単現のs",

        question:
          "She ___ tennis.",

        choices: [
          "play",
          "plays",
          "playing",
          "is play"
        ],

        answer: 1,

        explanation:
          "She は三人称単数なので plays です。"
      },

      {
        id: "english_general_normal_03",

        skill: "third_person_s",
        skillName: "三単現のs",

        question:
          "Ken ___ English every day.",

        choices: [
          "study",
          "studies",
          "studying",
          "studied"
        ],

        answer: 1,

        explanation:
          "Ken は三人称単数です。study は studies になります。"
      }

    ],

    reviewQuestions: [

      {
        id: "english_general_review_01",

        skill: "base_verb",
        skillName: "一般動詞の原形",

        question:
          "We ___ baseball.",

        choices: [
          "like",
          "likes",
          "is",
          "does"
        ],

        answer: 0,

        explanation:
          "主語が We なので like を使います。"
      },

      {
        id: "english_general_review_02",

        skill: "third_person_s",
        skillName: "三単現のs",

        question:
          "My father ___ coffee.",

        choices: [
          "drink",
          "drinks",
          "drinking",
          "do"
        ],

        answer: 1,

        explanation:
          "My father は三人称単数なので drinks です。"
      },

      {
        id: "english_general_review_03",

        skill: "third_person_s",
        skillName: "三単現のs",

        question:
          "Tom ___ TV after dinner.",

        choices: [
          "watch",
          "watches",
          "watching",
          "watched"
        ],

        answer: 1,

        explanation:
          "Tom は三人称単数なので watches です。"
      }

    ]

  },


  // ======================================
  // 否定文・疑問文
  // ======================================

  questions_negatives: {

    topicName: "否定文・疑問文",

    lesson: `
      一般動詞の文を否定文や疑問文にするときは、
      do または does を使います。

      I / you / we / they → do
      he / she / it → does

      does の後ろでは動詞を原形に戻します。
    `,

    example: {
      question:
        "Does he play soccer?",

      answer:
        "play",

      explanation:
        "Does があるので、動詞は plays ではなく原形の play になります。"
    },

    practiceQuestions: [

      {
        id: "english_question_normal_01",

        skill: "do_question",
        skillName: "Do の疑問文",

        question:
          "___ you like music?",

        choices: [
          "Do",
          "Does",
          "Are",
          "Is"
        ],

        answer: 0,

        explanation:
          "主語が you で一般動詞 like を使うため Do です。"
      },

      {
        id: "english_question_normal_02",

        skill: "does_question",
        skillName: "Does の疑問文",

        question:
          "___ she play tennis?",

        choices: [
          "Do",
          "Does",
          "Is",
          "Are"
        ],

        answer: 1,

        explanation:
          "主語が she なので Does を使います。"
      },

      {
        id: "english_question_normal_03",

        skill: "verb_after_does",
        skillName: "Doesの後ろの動詞",

        question:
          "Does Ken ___ English?",

        choices: [
          "studies",
          "study",
          "studied",
          "studying"
        ],

        answer: 1,

        explanation:
          "Does の後ろでは動詞を原形の study に戻します。"
      }

    ],

    reviewQuestions: [

      {
        id: "english_question_review_01",

        skill: "do_negative",
        skillName: "do not の否定文",

        question:
          "I ___ not play soccer.",

        choices: [
          "am",
          "do",
          "does",
          "is"
        ],

        answer: 1,

        explanation:
          "主語が I なので do not を使います。"
      },

      {
        id: "english_question_review_02",

        skill: "does_negative",
        skillName: "does not の否定文",

        question:
          "He ___ not like math.",

        choices: [
          "do",
          "does",
          "is",
          "are"
        ],

        answer: 1,

        explanation:
          "主語が He なので does not を使います。"
      },

      {
        id: "english_question_review_03",

        skill: "verb_after_does",
        skillName: "Doesの後ろの動詞",

        question:
          "Does she ___ coffee?",

        choices: [
          "likes",
          "like",
          "liked",
          "liking"
        ],

        answer: 1,

        explanation:
          "Does の後ろでは動詞は原形 like です。"
      }

    ]

  },


  // ======================================
  // 時制
  // ======================================

  tense: {

    topicName: "時制",

    lesson: `
      英語では「いつのことか」によって動詞の形が変わります。

      every day → 現在
      yesterday → 過去
      now → 現在進行形
      tomorrow / next ～ → 未来

      時間を表す言葉に注目すると判断しやすくなります。
    `,

    example: {
      question:
        "Yesterday I went to school.",

      answer:
        "went",

      explanation:
        "Yesterday があるので過去形です。go の過去形は went です。"
    },

    practiceQuestions: [

      {
        id: "english_tense_normal_01",

        skill: "past_tense",
        skillName: "過去形",

        question:
          "Yesterday I ___ soccer.",

        choices: [
          "play",
          "played",
          "plays",
          "playing"
        ],

        answer: 1,

        explanation:
          "Yesterday があるので過去形 played です。"
      },

      {
        id: "english_tense_normal_02",

        skill: "progressive",
        skillName: "現在進行形",

        question:
          "She ___ TV now.",

        choices: [
          "watches",
          "watched",
          "is watching",
          "watch"
        ],

        answer: 2,

        explanation:
          "now があるので現在進行形 is watching です。"
      },

      {
        id: "english_tense_normal_03",

        skill: "future_will",
        skillName: "未来表現 will",

        question:
          "I ___ Kyoto tomorrow.",

        choices: [
          "visited",
          "will visit",
          "visiting",
          "visits"
        ],

        answer: 1,

        explanation:
          "tomorrow があるので未来を表す will visit が適切です。"
      }

    ],

    reviewQuestions: [

      {
        id: "english_tense_review_01",

        skill: "past_tense",
        skillName: "過去形",

        question:
          "Last Sunday we ___ baseball.",

        choices: [
          "played",
          "play",
          "plays",
          "playing"
        ],

        answer: 0,

        explanation:
          "Last Sunday は過去なので played です。"
      },

      {
        id: "english_tense_review_02",

        skill: "progressive",
        skillName: "現在進行形",

        question:
          "They ___ dinner now.",

        choices: [
          "eat",
          "ate",
          "are eating",
          "eats"
        ],

        answer: 2,

        explanation:
          "now があるので are eating です。"
      },

      {
        id: "english_tense_review_03",

        skill: "future_will",
        skillName: "未来表現 will",

        question:
          "He ___ his grandmother next week.",

        choices: [
          "visited",
          "visits",
          "will visit",
          "visiting"
        ],

        answer: 2,

        explanation:
          "next week は未来なので will visit です。"
      }

    ]

  },


  // ======================================
  // 基本文読解
  // ======================================

  reading: {

    topicName: "基本文読解",

    lesson: `
      短い英文では、すべてを日本語に訳そうとしなくても大丈夫です。

      「誰が」
      「何をする」
      「いつ」
      「どこで」

      など、質問に必要な情報を探すのがポイントです。
    `,

    example: {
      question:
        "Ken has a cat. Its name is Mii.\nKenは何を飼っていますか？",

      answer:
        "猫",

      explanation:
        "Ken has a cat. の cat が答えです。"
    },

    practiceQuestions: [

      {
        id: "english_reading_normal_01",

        skill: "find_subject_info",
        skillName: "必要な情報を探す",

        question:
          "Aya likes music. She plays the piano every day.\n\nAyaは何を毎日しますか？",

        choices: [
          "ピアノを弾く",
          "サッカーをする",
          "本を読む",
          "料理をする"
        ],

        answer: 0,

        explanation:
          "She plays the piano every day. が根拠です。"
      },

      {
        id: "english_reading_normal_02",

        skill: "time_expression",
        skillName: "時間表現を読む",

        question:
          "Ken gets up at six thirty. He goes to school at eight.\n\nKenは何時に起きますか？",

        choices: [
          "6時",
          "6時30分",
          "7時",
          "8時"
        ],

        answer: 1,

        explanation:
          "gets up at six thirty と書かれています。"
      },

      {
        id: "english_reading_normal_03",

        skill: "contrast",
        skillName: "but の読み取り",

        question:
          "Tom likes English, but he doesn't like math.\n\nTomが好きなのはどちら？",

        choices: [
          "数学",
          "英語",
          "両方",
          "どちらも嫌い"
        ],

        answer: 1,

        explanation:
          "likes English とあるため英語です。but の後では数学は好きではないと言っています。"
      }

    ],

    reviewQuestions: [

      {
        id: "english_reading_review_01",

        skill: "find_subject_info",
        skillName: "必要な情報を探す",

        question:
          "Mike has two dogs. He walks them every morning.\n\nMikeは何を飼っていますか？",

        choices: [
          "猫",
          "犬",
          "鳥",
          "魚"
        ],

        answer: 1,

        explanation:
          "Mike has two dogs. と書かれています。"
      },

      {
        id: "english_reading_review_02",

        skill: "time_expression",
        skillName: "時間表現を読む",

        question:
          "Yuki studies English after dinner.\n\nYukiはいつ英語を勉強しますか？",

        choices: [
          "朝食前",
          "昼食後",
          "夕食後",
          "寝る前"
        ],

        answer: 2,

        explanation:
          "after dinner は「夕食後」です。"
      },

      {
        id: "english_reading_review_03",

        skill: "contrast",
        skillName: "but の読み取り",

        question:
          "Emi can swim, but she cannot play tennis.\n\nEmiにできることは？",

        choices: [
          "泳ぐ",
          "テニス",
          "両方",
          "どちらもできない"
        ],

        answer: 0,

        explanation:
          "Emi can swim. とあるので、泳ぐことができます。"
      }

    ]

  }

};