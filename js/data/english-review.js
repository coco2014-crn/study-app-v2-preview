// 英語15単元の独立教材。練習問題から復習問題を複製しない。
function make(topic, i, kind, question, choices, answer, explanation) {
  const revised = Object.hasOwn(independent, topic) || topic === "foundation_sentence";
  const changedChoices = topic === "be_verbs" &&
    ((kind === "practice" && i === 1) || (kind === "review" && i <= 2));
  const version = changedChoices ? 5 : revised ? 4 : 3;
  const shift = revised ? (topic.length + i + (kind === "review" ? 1 : 0)) % choices.length : 0;
  return {
    id: `english_${topic}_independent_${kind}_${i}_v${version}`, version, topic, question,
    choices: choices.slice(shift).concat(choices.slice(0, shift)),
    answer: (answer - shift + choices.length) % choices.length,
    explanation: revised || changedChoices ? explanation : `${explanation} 文の意味と語順を日本語で確認します。`,
    wrongExplanation: "主語・動詞・時制・前後の文脈を確認しましょう。",
    skill: `english_${topic}`
  };
}
const specs = {
be_verbs: ["be動詞", [["「私は学生です」を表す文は？",["I am a student.","I is a student.","I are a student.","I be a student."],0,"主語がIのときの現在形はamです。a studentは「学生」という身分を表します。"],["They ___ happy.",["am","is","are","be"],2,"主語Theyにはareを使います."],["___ she your sister?",["Am","Is","Are","Be"],1,"sheにはIsを使う疑問文です."]], [["「私は疲れていません」を表す文は？",["I am not tired.","I not am tired.","I do not am tired.","I is not tired."],0,"I am tiredの否定は、be動詞amの直後にnotを置きます。"],["We are from Japan. の意味は？",["私たちは日本出身です。","私たちは日本へ行きます。","私たちは日本語を話します。","私たちは今日本にいます。"],0,"be from は出身を表します。We are from Japan. は「私たちは日本出身です」です。"],["Is he a teacher? の答えとして適切なものはどれですか。",["Yes, he is.","Yes, he are.","No, he am.","No, I is."],0,"heにはisを対応させます."]]],
  general_verbs: ["一般動詞", [["今の習慣について述べます。She ___ tennis every Sunday.",["play","plays","playing","played"],1,"三人称単数の現在形なのでplaysです."],["現在の好みについて述べます。I ___ music.",["likes","like","liking","liked"],1,"主語Iでは動詞はlikeです."],["They ___ to school yesterday.",["go","goes","went","going"],2,"yesterdayなので過去形wentです."]], [["毎朝の習慣について述べます。He ___ breakfast at seven.",["eat","eats","eating","ate"],1,"Heには現在形eatsを使います."],["We ___ a movie last night.",["watch","watches","watched","watching"],2,"last nightなのでwatchedです."],["Do you ___ English?",["study","studies","studied","studying"],0,"Doの後ろは動詞の原形studyです."]]],
  questions_negatives: ["否定文・疑問文", [["I ___ not play soccer.",["do","does","am","is"],0,"一般動詞playの否定はI do not playです."],["___ he like cats?",["Do","Does","Is","Are"],1,"heにはDoesを使います."],["They do not ___ TV.",["watches","watch","watched","watching"],1,"do notの後ろは原形watchです."]], [["She ___ not speak French.",["do","does","is","are"],1,"She does not speakです."],["___ you have a pen?",["Do","Does","Is","Are"],0,"youにはDoを使います."],["He does not ___ coffee.",["drinks","drink","drank","drinking"],1,"does notの後ろは原形drinkです."]]],
  tense: ["時制", [["I ___ to the park yesterday.",["go","goes","went","will go"],2,"yesterdayなので過去形wentです."],["willを使って「彼女は明日勉強します」と述べます。She ___ tomorrow.",["studies","studied","will study","study"],2,"tomorrowなのでwill studyです."],["We ___ lunch at noon every day.",["eat","ate","will eat","eating"],0,"習慣なので現在形eatです."]], [["He ___ a book now.",["read","reads","is reading","readed"],2,"nowなので現在進行形is readingです."],["They ___ Kyoto last year.",["visit","visited","will visit","visiting"],1,"last yearなのでvisitedです."],["willを使って「来週あなたに会います」と述べます。I ___ you next week.",["see","saw","will see","seeing"],2,"next weekなのでwill seeです."]]],
  foundation_sentence: ["英文の語順", [["『私はリンゴが好きです』に合う英文は？",["I like apples.","Like I apples.","Apples like I.","I apples like."],0,"英語は主語I、動詞like、目的語applesの順です."],["『彼女は親切です』に合う英文は？",["She is kind.","Is she kind.","Kind she is.","She kind is."],0,"主語She、be動詞is、補語kindの順です."],["『私たちはサッカーをします』に合う英文は？",["We play soccer.","Play we soccer.","Soccer we play.","We soccer play."],0,"主語We、動詞play、目的語soccerの順です."]], [["『私は毎日英語を勉強します』の英文はどれですか。",["I study English every day.","I English study every day.","Study I English every day.","Every study I English day."],0,"主語・動詞・目的語・時をこの順に置きます."],["『彼は犬を飼っています』の英文はどれですか。",["He has a dog.","He a dog has.","Has he a dog.","A dog he has."],0,"He has a dogが正しい語順です."],["『私たちは京都に住んでいます』の英文はどれですか。",["We live in Kyoto.","We Kyoto live in.","Live we in Kyoto.","We live Kyoto in."],0,"主語We、動詞live、場所in Kyotoの順です."]]],
  vocabulary: ["基本語彙", [["libraryの意味はどれですか。",["病院","図書館","駅","公園"],1,"libraryは図書館です."],["borrowの意味はどれですか。",["借りる","貸す","買う","作る"],0,"borrowは借りるです."],["arriveの意味はどれですか。",["出発する","到着する","戻る","走る"],1,"arriveは到着するです."]], [["scheduleの意味はどれですか。",["予定","住所","質問","規則"],0,"scheduleは予定です."],["differentの意味はどれですか。",["同じ","難しい","異なる","早い"],2,"differentは異なるです."],["inviteの意味はどれですか。",["招待する","忘れる","閉じる","選ぶ"],0,"inviteは招待するです."]]],
};
// 残りの単元は既存の科目別教材を保持し、独立問題の拡張対象として明示する。
const independent = {
  "reading": [
    [
      "Mika planned to walk, but it rained, so she took a bus. Why did she take a bus?",
      [
        "雨が降ったから",
        "道を忘れたから",
        "早起きしたから"
      ],
      0,
      "butで予定が変わり、soの前の雨がバスを選んだ理由です。"
    ],
    [
      "The library has two study rooms. The larger one is upstairs. What does one refer to?",
      [
        "study room",
        "library",
        "floor"
      ],
      0,
      "oneは前に出た種類の物を指し、ここでは自習室です。"
    ],
    [
      "Ken borrowed a book on Monday and returned it on Thursday. When did he give it back?",
      [
        "木曜日",
        "月曜日",
        "金曜日"
      ],
      0,
      "returnは返すという意味で、返却日は木曜日と書かれています。"
    ],
    [
      "Yui wanted a quiet place to study. The café was crowded, but the park was quiet. Which place met her need?",
      [
        "公園",
        "カフェ",
        "駅"
      ],
      0,
      "必要なのは静かな場所で、本文で静かだと説明されるのは公園です。"
    ],
    [
      "I missed the train because I left home late. What happened first?",
      [
        "遅く家を出た",
        "電車に乗り遅れた",
        "駅に着いてから家を出た"
      ],
      0,
      "because以下が原因です。家を出るのが遅れ、その結果乗り遅れました。"
    ],
    [
      "The shop opens at nine, except on Sunday, when it opens at ten. When does it open on Sunday?",
      [
        "10時",
        "9時",
        "日曜は休み"
      ],
      0,
      "exceptは例外を示し、日曜の開店は後半にある10時です。"
    ]
  ],
  "tenses": [
    [
      "Look! The children are running. 走っているのはいつ？",
      [
        "今",
        "昨日",
        "明日"
      ],
      0,
      "are runningはbe動詞と-ingを使った進行形で、ここでは今の動作です。"
    ],
    [
      "I was reading when the phone rang. 電話が鳴った時の動作は？",
      [
        "読書をしていた",
        "電話をかけ続けていた",
        "読書を終えた直後だった"
      ],
      0,
      "was readingは過去のある時点で進行中だった動作を表します。"
    ],
    [
      "I have lived here since 2020. 住み始めた時点は？",
      [
        "2020年",
        "今朝",
        "来年"
      ],
      0,
      "sinceは起点を示します。現在完了は2020年から現在まで続く状態を表します。"
    ],
    [
      "「私はすでに宿題を終えています」に当たる文は？",
      [
        "I have already finished my homework.",
        "I am starting my homework now.",
        "I will finish my homework later."
      ],
      0,
      "alreadyと現在完了の組合せで、現在までに完了したことを表します。"
    ],
    [
      "She has worked here for two years. for two yearsの意味は？",
      [
        "2年間",
        "2年前に一度",
        "2年後に"
      ],
      0,
      "forは期間を示します。ここでは働き始めてから現在までの2年間です。"
    ],
    [
      "I usually walk, but today I am taking the bus. 今日の行動は？",
      [
        "バスに乗る",
        "いつも通り歩く",
        "家にいる"
      ],
      0,
      "usuallyの後は普段の習慣で、but todayの後が今日の行動です。"
    ]
  ],
  "auxiliary_verbs": [
    [
      "You must wear a helmet. 何を表す？",
      [
        "着用の義務",
        "着用の許可",
        "過去の習慣"
      ],
      0,
      "mustはここでは義務を表し、ヘルメット着用が必要だという意味です。"
    ],
    [
      "My sister can ___ fast.",
      [
        "run",
        "runs",
        "running"
      ],
      0,
      "canの直後には動詞の原形を置くので、runを選びます。"
    ],
    [
      "You should rest. どんな発言？",
      [
        "休むことを勧める",
        "休むことを禁止する",
        "休んだ事実を伝える"
      ],
      0,
      "shouldはこの場面では助言で、休んだほうがよいという意味です。"
    ],
    [
      "「ここに座ってもいいですか」は？",
      [
        "May I sit here?",
        "Must you sit here?",
        "Did I sit here?"
      ],
      0,
      "May Iは自分がする行為について相手の許可を求める表現です。"
    ],
    [
      "You must not enter. の意味は？",
      [
        "入ってはいけない",
        "入る必要はない",
        "入らなければならない"
      ],
      0,
      "must notは強い禁止を表します。必要がないという意味とは異なります。"
    ],
    [
      "You do not have to bring lunch. の意味は？",
      [
        "昼食を持参する必要はない",
        "持参してはいけない",
        "必ず持参する"
      ],
      0,
      "do not have toは義務がないことを表し、持参すること自体は禁止していません。"
    ]
  ],
  "comparison": [
    [
      "This bag is lighter than that one. 軽いのは？",
      [
        "このかばん",
        "あのかばん",
        "重さは同じ"
      ],
      0,
      "lighter thanは「〜より軽い」で、主語のかばんが軽いと分かります。"
    ],
    [
      "Ken is the tallest of the three. 何を意味する？",
      [
        "3人の中でケンが最も背が高い",
        "ケンは3番目に高い",
        "3人の身長は同じ"
      ],
      0,
      "the tallestは最上級で、of the threeが比較する範囲です。"
    ],
    [
      "This chair is as old as that one. 古さは？",
      [
        "同じ",
        "この椅子の方が古い",
        "あの椅子の方が古い"
      ],
      0,
      "as old asは二つの物が同じ程度に古いことを示します。"
    ],
    [
      "「この問題はあの問題より難しい」は？",
      [
        "This question is more difficult than that one.",
        "This question is as easy as that one.",
        "That question is more difficult than this one."
      ],
      0,
      "more difficult thanで「〜より難しい」と表し、主語が難しい方です。"
    ],
    [
      "My score today was better than my score yesterday. betterの元の形は？",
      [
        "good",
        "bad",
        "many"
      ],
      0,
      "goodの比較級は不規則に変化してbetterになります。"
    ],
    [
      "A is not as fast as B. 速いのは？",
      [
        "B",
        "A",
        "同じ"
      ],
      0,
      "not as fast asは「〜ほど速くない」で、AよりBが速いと読めます。"
    ]
  ],
  "infinitive": [
    [
      "I want to swim. 何を望む？",
      [
        "泳ぐこと",
        "泳いだことを忘れること",
        "泳ぐ人を迎えること"
      ],
      0,
      "wantの後のto swimは、したいことが泳ぐことだと示します。"
    ],
    [
      "I went to the shop to buy milk. 最後のto buy milkは何を示す？",
      [
        "買い物に行った目的",
        "店の所有者",
        "牛乳の値段"
      ],
      0,
      "後ろのto buy milkは「牛乳を買うために」で、行った目的を示します。"
    ],
    [
      "I need something to drink. 何が必要？",
      [
        "飲み物",
        "飲む時間を表す時計",
        "飲んだ記録"
      ],
      0,
      "to drinkはsomethingを説明し、「飲むための何か」という意味になります。"
    ],
    [
      "She decided to ___ early.",
      [
        "leave",
        "leaves",
        "left"
      ],
      0,
      "decideの後で不定詞を作るとき、toの次は原形leaveです。"
    ],
    [
      "To learn a language takes time. 主語に当たる部分は？",
      [
        "To learn a language",
        "takes",
        "time"
      ],
      0,
      "toで始まる語句全体が「言語を学ぶこと」という主語です。"
    ],
    [
      "He opened the window to get fresh air. 窓を開けたのはなぜ？",
      [
        "新鮮な空気を入れるため",
        "窓を買うため",
        "外を暗くするため"
      ],
      0,
      "to get fresh airは窓を開けた目的を示す語句です。"
    ]
  ],
  "gerund": [
    [
      "Swimming is fun. 何を楽しいと言っている？",
      [
        "泳ぐこと",
        "泳いでいる人の名前",
        "泳いだ時刻"
      ],
      0,
      "Swimmingが文の主語となり、泳ぐという活動を表しています。"
    ],
    [
      "She enjoys ___.",
      [
        "painting",
        "paint",
        "to painting"
      ],
      0,
      "enjoyの後では動名詞を使うので、paintingが適切です。"
    ],
    [
      "Thank you for helping me. 何へのお礼？",
      [
        "助けてくれたこと",
        "明日来ること",
        "席を取ったこと"
      ],
      0,
      "前置詞forの後のhelping meが、感謝の理由を示します。"
    ],
    [
      "He finished ___ the letter.",
      [
        "writing",
        "write",
        "to writing"
      ],
      0,
      "finishの後ろに動作を置くときは-ing形writingを使います。"
    ],
    [
      "「母は料理が好きです」は？",
      [
        "My mother likes cooking.",
        "My mother cooks now.",
        "My mother dislikes cooking."
      ],
      0,
      "likes cookingではcookingが、母が好きな活動を示します。"
    ],
    [
      "I am interested in learning Spanish. learningの前のinは何？",
      [
        "前置詞",
        "主語",
        "動詞の原形"
      ],
      0,
      "interested inのinは前置詞で、その後に動名詞learningが続きます。"
    ]
  ],
  "conversation": [
    [
      "A: Could you open the door? B: ___",
      [
        "Sure.",
        "At six.",
        "In the park."
      ],
      0,
      "相手はドアを開けてほしいと頼んでいるので、承諾するSureが自然です。"
    ],
    [
      "A: How was your trip? B: ___",
      [
        "It was great.",
        "It's on the desk.",
        "By Tuesday."
      ],
      0,
      "旅行の感想を聞かれたので、よかったと過去形で答えます。"
    ],
    [
      "A: Thanks for your help. B: ___",
      [
        "You're welcome.",
        "I don't know the time.",
        "It's next to the bank."
      ],
      0,
      "感謝への返事には「どういたしまして」という表現が合います。"
    ],
    [
      "A: Would you like some tea? B: ___",
      [
        "Yes, please.",
        "At the station.",
        "I went yesterday."
      ],
      0,
      "お茶を勧められているので、欲しいときはYes, pleaseと答えます。"
    ],
    [
      "A: I can't hear you well. B: ___",
      [
        "I'll speak louder.",
        "I'll turn the light off.",
        "It costs five dollars."
      ],
      0,
      "声が聞こえにくいという訴えに、もっと大きく話すという返事が合います。"
    ],
    [
      "A: Shall we meet at ten? B: I work until eleven. How about noon? Bの提案は？",
      [
        "正午に会う",
        "10時に会う",
        "11時に仕事を始める"
      ],
      0,
      "How about noon?は正午はどうかという代案を出しています。"
    ]
  ],
  "reordering": [
    [
      "「彼女は犬を2匹飼っています」は？",
      [
        "She has two dogs.",
        "She two dogs has.",
        "Has two dogs she."
      ],
      0,
      "主語She、動詞has、目的語two dogsの順に置きます。"
    ],
    [
      "「あなたはどこに住んでいますか」は？",
      [
        "Where do you live?",
        "Where you do live?",
        "Do where you live?"
      ],
      0,
      "疑問詞Whereに続けてdo、主語you、動詞liveを置きます。"
    ],
    [
      "「彼は窓を開けませんでした」は？",
      [
        "He did not open the window.",
        "He not opened the window.",
        "He did open not the window."
      ],
      0,
      "過去の否定はdid notの後ろに原形openを置きます。"
    ],
    [
      "「彼女はいま何をしていますか」は？",
      [
        "What is she doing now?",
        "What she is doing now?",
        "Is what she doing now?"
      ],
      0,
      "Whatの後ろにbe動詞、主語、-ing形の順で置きます。"
    ],
    [
      "「私は駅で彼に会いました」は？",
      [
        "I met him at the station.",
        "I met at him the station.",
        "I him met at the station."
      ],
      0,
      "metの目的語himを先に置き、場所の語句at the stationを続けます。"
    ],
    [
      "「テーブルの上に本が3冊あります」は？",
      [
        "There are three books on the table.",
        "There is three books on the table.",
        "Three there books are on the table."
      ],
      0,
      "複数のthree booksに合わせてThere areを使い、場所を後ろに置きます。"
    ]
  ],
  "notices_emails": [
    [
      "Notice: The class starts at 10 a.m. in Room 3. Where is it?",
      [
        "3号室",
        "10号室",
        "校庭"
      ],
      0,
      "in Room 3が場所を示し、10 a.m.は開始時刻です。"
    ],
    [
      "Email: Please bring a pencil. We will give you paper. 持参するものは？",
      [
        "鉛筆",
        "紙",
        "本"
      ],
      0,
      "bringの目的語が鉛筆で、紙は主催者から渡されます。"
    ],
    [
      "学習用時刻表。Bus A leaves at 9:10 and arrives at 9:40. 所要時間は？",
      [
        "30分",
        "10分",
        "40分"
      ],
      0,
      "arrivesの9:40からleavesの9:10を引くと30分です。"
    ],
    [
      "Notice: No swimming after 5 p.m. 禁止されるのは？",
      [
        "午後5時より後の遊泳",
        "午前5時の入場",
        "午後4時より前の遊泳"
      ],
      0,
      "No swimmingは遊泳禁止、after 5 p.m.は午後5時より後を指します。"
    ],
    [
      "Email: The picnic is on Saturday. If it rains, we will meet at the library instead. 雨ならどこへ行く？",
      [
        "図書館",
        "公園",
        "駅"
      ],
      0,
      "If it rainsが雨の場合の条件で、instead以下を含む文が代わりの予定を示します。"
    ],
    [
      "学習用時刻表。Train A arrives at 8:50. Train B arrives at 9:10. You need to arrive before 9:00. どれを選ぶ？",
      [
        "Aだけ",
        "Bだけ",
        "AとBの両方"
      ],
      0,
      "before 9:00は9時より前なので、8時50分着のAだけが条件を満たします。"
    ]
  ]
};
for (const [id, rows] of Object.entries(independent)) {
  specs[id] = [id, rows.slice(0, 3), rows.slice(3)];
}
export const englishReview = Object.fromEntries(Object.entries(specs).map(([topic, [name, practice, review]]) => [topic, { topic, topicName: name, practiceQuestions: practice.map((r,i)=>make(topic,i+1,"practice",...r)), reviewQuestions: review.map((r,i)=>make(topic,i+1,"review",...r)) }]));
