// ========================================
// 診断テスト問題
// questions.js
// ========================================
//
// 科目ごとの診断データをここで管理します。
//
// diagnosticSubjects.math
// diagnosticSubjects.english
// diagnosticSubjects.public
// diagnosticSubjects.geography
//
// のように取得できます。
//
// ========================================

import { historyCurriculum } from "./data/history.js";
import { scienceCurriculum } from "./data/science.js";
import { biologyCurriculum, biologyDiagnostic } from "./data/biology.js";
import { quarantineQuestions } from "./core/content-quality.js";

export const diagnosticSubjects = {
  biology: {
    id: "biology",
    name: "生物基礎",
    title: "生物基礎 実力診断テスト",
    description: "生物基礎の基本用語と関係を確認します。わからない問題は解説を読んで始める単元を決めます。",
    curriculum: biologyCurriculum,
    questions: biologyDiagnostic
  },
  science: {
    id: "science",
    name: "科学と人間生活",
    title: "科学と人間生活 実力診断テスト",
    description: "今の科学と人間生活の理解度を確認し、学び始める単元を探します。わからない問題は、無理に考えすぎなくて大丈夫です。",
    curriculum: scienceCurriculum,
    questions: [
      {
        "id": "science_diagnostic_01",
        "level": 1,
        "question": "日光が植物の成長に与える影響を調べます。同じ種類・同じ大きさの苗を2本用意し、一方は日当たりのよい場所、もう一方は暗い場所に置きました。日光以外の条件をそろえるために、最も適切な方法はどれですか。",
        "choices": [
          "2本に同じ量の水を与え、同じ温度で育てる。",
          "日当たりのよい苗だけに多くの水を与える。",
          "一方だけ別の種類の植物に取り替える。",
          "暗い場所の苗だけ大きな鉢に植える。"
        ],
        "answer": 0,
        "explanation": "正解は「2本に同じ量の水を与え、同じ温度で育てる」です。日光の有無による違いを調べるには、水の量、温度、植物の種類、鉢の大きさなど、日光以外の条件をできるだけ同じにします。複数の条件を同時に変えると、何が成長の差を生んだのか判断しにくくなります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "scientific_thinking_and_data",
        "topicName": "身近な科学と資料・実験の読み方",
        "skill": "science_experiment_conditions",
        "skillName": "実験の条件をそろえて比較する"
      },
      {
        "id": "science_diagnostic_02",
        "level": 1,
        "question": "水を加熱したところ、温度は0分で20℃、1分で28℃、2分で36℃、3分で44℃でした。この観測記録から読み取れることはどれですか。",
        "choices": [
          "水温は3分間ずっと20℃だった。",
          "2分から3分の間に水温は8℃下がった。",
          "水温は1分ごとに8℃ずつ上がった。",
          "3分後の水温は64℃だった。"
        ],
        "answer": 2,
        "explanation": "正解は「水温は1分ごとに8℃ずつ上がった」です。20→28→36→44℃と、1分ごとに8℃上がっています。表を読むときは、数値だけでなく、時間の単位は分、温度の単位は℃であることも確認します。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "scientific_thinking_and_data",
        "topicName": "身近な科学と資料・実験の読み方",
        "skill": "science_data_and_units",
        "skillName": "単位・表・グラフから変化を読む"
      },
      {
        "id": "science_diagnostic_03",
        "level": 2,
        "question": "同じ汚れた水を、ろ過装置AとBに同量ずつ通しました。通した後の汚れの量は、Aが1 L当たり2 mg、Bが1 L当たり7 mgでした。通す前は1 L当たり10 mgで、測定方法は同じです。この結果から最も適切にいえることはどれですか。",
        "choices": [
          "Bは汚れをまったく取り除かなかった。",
          "この測定では、Aの方が汚れを多く取り除いた。",
          "Aを通した水は、どのような目的にも必ず安全に使える。",
          "ろ過する前の水はAとBで異なる量だった。"
        ],
        "answer": 1,
        "explanation": "正解は「この測定では、Aの方が汚れを多く取り除いた」です。同じ条件で比べると、残った汚れが少ないAの方が多く取り除いたと判断できます。ただし、この測定だけで細菌など別の危険まで調べたことにはならないため、あらゆる用途で安全とはいえません。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "scientific_thinking_and_data",
        "topicName": "身近な科学と資料・実験の読み方",
        "skill": "science_evidence_and_technology",
        "skillName": "根拠から科学技術の働きを考える"
      },
      {
        "id": "science_diagnostic_04",
        "level": 1,
        "question": "熱いスープに金属のスプーンを入れておくと、しばらくして持ち手も熱くなりました。主な理由はどれですか。",
        "choices": [
          "持ち手が自分で熱をつくり続けたから。",
          "スープの温度が必ず100℃を超えたから。",
          "金属の重さがなくなったから。",
          "熱がスプーンの中を高温側から低温側へ伝わったから。"
        ],
        "answer": 3,
        "explanation": "正解は「熱がスプーンの中を高温側から低温側へ伝わったから」です。熱は温度の高い部分から低い部分へ移ります。金属は熱を伝えやすいため、スープに触れている部分から持ち手へ熱が伝わります。この伝わり方を熱伝導といいます。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "heat_and_energy",
        "topicName": "熱の性質とエネルギーの利用",
        "skill": "science_heat_transfer",
        "skillName": "熱の移動と身近な現象を結び付ける"
      },
      {
        "id": "science_diagnostic_05",
        "level": 1,
        "question": "同じ室温の水100 gと水200 gを、同じ強さのヒーターで同じ時間だけ加熱します。外へ逃げる熱はないものとします。温度の上がり方について適切なものはどれですか。",
        "choices": [
          "水100 gの方が温度が上がりやすい。",
          "水200 gの方が必ず2倍高い温度になる。",
          "どちらも水なので、温度変化は必ず同じになる。",
          "水の量は温度変化に関係しない。"
        ],
        "answer": 0,
        "explanation": "正解は「水100 gの方が温度が上がりやすい」です。同じ物質に同じ熱量を与える場合、量が少ない方が温度は大きく上がります。200 gの水は100 gの水より量が多いため、同じ時間の加熱では温度が上がりにくくなります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "heat_and_energy",
        "topicName": "熱の性質とエネルギーの利用",
        "skill": "science_heat_quantity",
        "skillName": "熱量と温まり方を比較する"
      },
      {
        "id": "science_diagnostic_06",
        "level": 2,
        "question": "太陽電池で発電し、その電気でモーターを回して扇風機を動かしました。エネルギーの主な変換の順序はどれですか。",
        "choices": [
          "運動エネルギー→光エネルギー→電気エネルギー",
          "熱エネルギー→化学エネルギー→光エネルギー",
          "光エネルギー→電気エネルギー→運動エネルギー",
          "電気エネルギー→光エネルギー→化学エネルギー"
        ],
        "answer": 2,
        "explanation": "正解は「光エネルギー→電気エネルギー→運動エネルギー」です。太陽電池は光のエネルギーを電気エネルギーに変え、モーターは電気エネルギーを羽根の運動エネルギーに変えます。実際には一部が熱や音にもなります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "heat_and_energy",
        "topicName": "熱の性質とエネルギーの利用",
        "skill": "science_energy_conversion",
        "skillName": "エネルギーの変換と利用を読む"
      },
      {
        "id": "science_diagnostic_07",
        "level": 1,
        "question": "銅が電気コードの内部の線に広く使われる理由として、最も適切なものはどれですか。",
        "choices": [
          "水に必ず浮き、透明だから。",
          "電気を通しやすく、細い線に加工できるから。",
          "電気をまったく通さず、燃えやすいから。",
          "どの金属よりも必ず軽く、さびないから。"
        ],
        "answer": 1,
        "explanation": "正解は「電気を通しやすく、細い線に加工できるから」です。銅は電気をよく通し、細く延ばして線に加工できます。その性質が電気コードに適しています。材料は、使う目的に合う性質を利用して選ばれます。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "materials_and_resources",
        "topicName": "身近な材料の性質と再利用",
        "skill": "science_metals_and_uses",
        "skillName": "金属の性質と利用を結び付ける"
      },
      {
        "id": "science_diagnostic_08",
        "level": 1,
        "question": "2種類のプラスチックPとQについて調べました。Pは軽くて水を通しにくい一方、高温では変形しやすく、QはPより重い一方、高温でも変形しにくいという資料が得られました。熱湯を入れる容器として、資料からより適していると判断できるものはどれですか。",
        "choices": [
          "軽いという性質だけを理由にPを選ぶ。",
          "どちらもプラスチックなので、性質を比べずに選ぶ。",
          "熱湯の温度は材料選びに関係しないため、PとQのどちらでも同じと考える。",
          "高温でも変形しにくいという資料をもとにQを選ぶ。"
        ],
        "answer": 3,
        "explanation": "正解は「高温でも変形しにくいという資料をもとにQを選ぶ」です。熱湯を入れる目的では、高温で変形しにくい性質が重要です。プラスチックは種類によって性質が異なるため、すべてを同じと考えず、資料に示された性質と使う目的を結び付けて判断します。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "materials_and_resources",
        "topicName": "身近な材料の性質と再利用",
        "skill": "science_plastics_and_properties",
        "skillName": "プラスチックの性質を比較する"
      },
      {
        "id": "science_diagnostic_09",
        "level": 2,
        "question": "回収した製品には、鉄、アルミニウム、プラスチックなどが使われています。これらを再利用する前に、材料ごとに分別する主な理由はどれですか。",
        "choices": [
          "材料によって性質や溶ける温度、加工方法などが異なり、それぞれに合う処理を選びやすくなるから。",
          "材料を分けると、すべて同じ温度・同じ方法で処理できるようになるから。",
          "どの材料も再利用の方法が完全に同じなので、見た目だけをそろえるため。",
          "鉄、アルミニウム、プラスチックは、分別するとすべて同じ材料に変わるから。"
        ],
        "answer": 0,
        "explanation": "正解は「材料によって性質や溶ける温度、加工方法などが異なり、それぞれに合う処理を選びやすくなるから」です。鉄、アルミニウム、プラスチックなどは性質が異なるため、材料ごとに分けることで再利用に適した処理を行いやすくなります。ただし、すべての材料で処理方法が必ず完全に異なるという意味ではありません。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "materials_and_resources",
        "topicName": "身近な材料の性質と再利用",
        "skill": "science_resource_reuse",
        "skillName": "材料に応じた再利用を考える"
      },
      {
        "id": "science_diagnostic_10",
        "level": 1,
        "question": "微生物についての説明として、最も適切なものはどれですか。",
        "choices": [
          "すべての微生物は人に病気だけを起こす。",
          "微生物はどれも動物と同じ大きさである。",
          "顕微鏡を使わないと見えにくい小さな生物が多く、細菌や酵母などが含まれる。",
          "食品づくりに利用される微生物は一つもない。"
        ],
        "answer": 2,
        "explanation": "正解は「顕微鏡を使わないと見えにくい小さな生物が多く、細菌や酵母などが含まれる」です。微生物には細菌、酵母、カビなどが含まれ、多くは肉眼では見えにくい大きさです。病気の原因になるものもありますが、食品づくりや環境中の物質の分解に役立つものもあります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "microorganisms_and_life",
        "topicName": "微生物の働きとその利用",
        "skill": "science_microbe_types",
        "skillName": "微生物の特徴を区別する"
      },
      {
        "id": "science_diagnostic_11",
        "level": 1,
        "question": "パン生地に酵母と糖を加えて適した温度に置くと、生地がふくらみました。生地をふくらませた主なものはどれですか。",
        "choices": [
          "酵母がすべて金属に変化してできた鉄",
          "酵母が糖を分解したときに生じた二酸化炭素",
          "生地の中で新しく生じた酸素だけ",
          "糖が冷えてできた氷"
        ],
        "answer": 1,
        "explanation": "正解は「酵母が糖を分解したときに生じた二酸化炭素」です。酵母は糖を分解する発酵によって二酸化炭素などを生じます。その気体が生地の中にたまり、パン生地をふくらませます。温度が高すぎたり低すぎたりすると、酵母の働きが弱くなることがあります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "microorganisms_and_life",
        "topicName": "微生物の働きとその利用",
        "skill": "science_fermentation",
        "skillName": "発酵と食品づくりを結び付ける"
      },
      {
        "id": "science_diagnostic_12",
        "level": 2,
        "question": "下水処理場では、微生物が水中の有機物を分解する働きを利用しています。この利用について適切な説明はどれですか。",
        "choices": [
          "微生物を加えると、どのような物質も一瞬ですべて消える。",
          "微生物は水処理には利用できず、必ず水を汚す。",
          "処理後の水は確認をしなくても必ず飲み水になる。",
          "微生物の働きによって、水中の汚れの原因となる有機物を減らす。"
        ],
        "answer": 3,
        "explanation": "正解は「微生物の働きによって、水中の汚れの原因となる有機物を減らす」です。下水処理では、微生物が有機物を分解する働きが利用されています。ただし、すべての物質が一瞬でなくなるわけではなく、処理後の水質を検査することも必要です。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "microorganisms_and_life",
        "topicName": "微生物の働きとその利用",
        "skill": "science_microbe_utilization",
        "skillName": "微生物の働きを環境・医療と結び付ける"
      },
      {
        "id": "science_diagnostic_13",
        "level": 1,
        "question": "川が山地から平地へ出る場所では、流れがゆるやかになり、運ばれてきた砂や小石がたまりやすくなります。この働きを何といいますか。",
        "choices": [
          "堆積",
          "蒸発",
          "燃焼",
          "発酵"
        ],
        "answer": 0,
        "explanation": "正解は「堆積」です。流水は土地をけずる侵食、土砂を運ぶ運搬、土砂を積もらせる堆積という働きをします。流れがゆるやかになる場所では、運ぶ力が弱まり、砂や小石がたまりやすくなります。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "natural_environment_and_disasters",
        "topicName": "自然景観の成り立ちと自然災害",
        "skill": "science_landscape_processes",
        "skillName": "流水などによる地形の変化を読む"
      },
      {
        "id": "science_diagnostic_14",
        "level": 1,
        "question": "海底付近で大きな地震が起こり、海底が広い範囲で急に上下しました。このあと沿岸で発生する可能性があり、注意すべき現象はどれですか。",
        "choices": [
          "日食",
          "干ばつ",
          "津波",
          "季節風"
        ],
        "answer": 2,
        "explanation": "正解は「津波」です。海底付近の地震などによって海底が大きく変動すると、その上の海水が動かされ、津波が発生することがあります。すべての地震で津波が発生するわけではなく、震源の場所や海底の変動などが関係します。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "natural_environment_and_disasters",
        "topicName": "自然景観の成り立ちと自然災害",
        "skill": "science_earth_activity",
        "skillName": "地震・火山と災害を結び付ける"
      },
      {
        "id": "science_diagnostic_15",
        "level": 2,
        "question": "ある地域の1時間雨量は、14時が10 mm、15時が20 mm、16時が60 mmでした。この資料から直接読み取れることはどれですか。",
        "choices": [
          "16時の1時間雨量は14時より少なく、雨は弱まっている。",
          "16時の1時間雨量は14時の6倍で、雨が急に強まっている。",
          "この地域では必ず浸水が起こる。",
          "この地域では必ず土砂災害が起こる。"
        ],
        "answer": 1,
        "explanation": "正解は「16時の1時間雨量は14時の6倍で、雨が急に強まっている」です。資料では1時間雨量が10→20→60 mmと増え、60÷10＝6なので、16時は14時の6倍です。一方、実際の災害リスクには地形、それまでの降雨、河川の状態、排水能力なども関係するため、この雨量資料だけから浸水や土砂災害が必ず起こるとは断定できません。",
        "subject": "science",
        "subjectName": "科学と人間生活",
        "topic": "natural_environment_and_disasters",
        "topicName": "自然景観の成り立ちと自然災害",
        "skill": "science_weather_and_disaster_data",
        "skillName": "気象と災害の資料を読み取る"
      }
    ]
  },
  history: {
    id: "history",
    name: "歴史",
    title: "歴史 実力診断テスト",
    description: "今の歴史の理解度を確認し、学び始める単元を探します。わからない問題は、無理に考えすぎなくて大丈夫です。",
    curriculum: historyCurriculum,
    questions: [
      {
        "id": "history_diagnostic_01",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "trade_and_industrialization",
        "topicName": "交易の広がりと産業革命・日本の開国",
        "skill": "hist_trade_connections",
        "skillName": "交易から日本と世界のつながりを読む",
        "level": 1,
        "question": "江戸時代の対外関係についての学習用資料です。『長崎には中国船やオランダ船が来航し、生糸などが輸入され、銅などが輸出された。』この資料から判断できることはどれですか。",
        "choices": [
          "日本は海外から品物を受け取るだけで、輸出はしていなかった。",
          "幕府が対外関係を制限する中でも、海外との交易は続いていた。",
          "日本各地の港で、どの国の船も自由に交易できた。",
          "日本の海外交易は、明治時代になって初めて始まった。"
        ],
        "answer": 1,
        "explanation": "長崎を通じた輸入と輸出の両方が示されています。江戸時代には対外関係に制限がありましたが、交流が完全になかったわけではありません。この資料は、すべての港が自由に開かれていたことも示していません。"
      },
      {
        "id": "history_diagnostic_02",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "trade_and_industrialization",
        "topicName": "交易の広がりと産業革命・日本の開国",
        "skill": "hist_industrial_change",
        "skillName": "産業革命と生産・生活の変化を結び付ける",
        "level": 1,
        "question": "産業革命では、手作業中心の生産に機械が導入され、工場で大量に品物を作るようになりました。この変化と結び付く社会の動きとして適切なものはどれですか。",
        "choices": [
          "工場で働く人が農村へ分散し、都市の人口が減る動きが中心になった。",
          "工業製品の生産量が減り、手作業の品物だけが市場に出回った。",
          "工場の仕事を求めて人が都市に集まり、長時間労働などの問題も生じた。",
          "機械の導入によって工場で働く必要がなくなり、賃金労働がなくなった。"
        ],
        "answer": 2,
        "explanation": "機械を使う工場の発達は生産量を増やし、仕事を求める人の都市への移動にもつながりました。一方で、長時間労働などの問題も生じました。機械化は、人の労働がすべて不要になったことを意味しません。"
      },
      {
        "id": "history_diagnostic_03",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "trade_and_industrialization",
        "topicName": "交易の広がりと産業革命・日本の開国",
        "skill": "hist_opening_and_treaties",
        "skillName": "開国と条約による変化を読み取る",
        "level": 2,
        "question": "日本の貿易についての比較資料です。開国前：長崎など限られた窓口で交易。1858年の通商条約締結後：横浜などが開港し、貿易が拡大。ただし日本は関税率を自由に決める権利を制限された。この変化の説明として適切なものはどれですか。",
        "choices": [
          "貿易の窓口は増えたが、日本が貿易の条件を自ら決める権利には制限があった。",
          "貿易の窓口が増えたことで、日本は関税率を自由に決められるようになった。",
          "関税率に制限があったため、開国後も外国との貿易は行われなかった。",
          "開国とは、従来あった海外との交易の窓口を閉じることだった。"
        ],
        "answer": 0,
        "explanation": "開港によって貿易が広がる一方、関税自主権には制限がありました。貿易量や窓口の変化と、条約上の権利の問題は区別して考えます。開国前にも交易はありました。"
      },
      {
        "id": "history_diagnostic_04",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "modern_states_and_imperialism",
        "topicName": "近代国家の形成と明治維新・帝国主義",
        "skill": "hist_citizenship_and_constitutions",
        "skillName": "革命・憲法と政治参加の変化を比べる",
        "level": 1,
        "question": "明治時代の日本では憲法が発布され、帝国議会が開かれました。最初の衆議院議員選挙について、政治参加の範囲を正しく説明しているものはどれですか。",
        "choices": [
          "成人した男女が、納税額にかかわらず投票できた。",
          "一定額以上の税を納める男女が、投票できた。",
          "25歳以上の男性なら、納税額にかかわらず投票できた。",
          "25歳以上の男性のうち、一定額以上の直接国税を納める人に限られていた。"
        ],
        "answer": 3,
        "explanation": "最初の衆議院議員選挙では、年齢・性別・納税額による制限がありました。憲法や議会ができても、すべての人がすぐに選挙へ参加できたわけではありません。納税要件の撤廃や女性の参政権は、その後の変化です。"
      },
      {
        "id": "history_diagnostic_05",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "modern_states_and_imperialism",
        "topicName": "近代国家の形成と明治維新・帝国主義",
        "skill": "hist_meiji_reforms",
        "skillName": "明治の改革と社会の変化を結び付ける",
        "level": 1,
        "question": "明治政府が行った廃藩置県では、藩に代わって府や県が置かれました。この改革による政治の変化として適切なものはどれですか。",
        "choices": [
          "各地の大名が、中央政府から独立した国をつくるようになった。",
          "中央政府が任命した役人を通じて、各地を治める仕組みが進んだ。",
          "各地の政治を担う府知事・県令は、住民全員の直接選挙で選ばれるようになった。",
          "土地を治める権限が、中央政府から江戸幕府へ移された。"
        ],
        "answer": 1,
        "explanation": "藩をなくして府県を置き、中央政府が地方を治める仕組みを整えました。これは政治の権限を中央に集める改革です。当時の府知事・県令は住民の直接選挙で選ばれたわけではありません。"
      },
      {
        "id": "history_diagnostic_06",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "modern_states_and_imperialism",
        "topicName": "近代国家の形成と明治維新・帝国主義",
        "skill": "hist_imperialism_and_asia",
        "skillName": "帝国主義とアジアの変化を関連付ける",
        "level": 2,
        "question": "19世紀末の中国についての学習用資料です。『列強は鉄道を敷く権利や鉱山を開発する権利を得て、影響力を広げた。一方、中国では外国勢力への抵抗や、国を立て直す改革の動きが起きた。』この資料のまとめとして適切なものはどれですか。",
        "choices": [
          "鉄道や鉱山への進出は経済だけの出来事で、政治的な影響力とは関係しなかった。",
          "外国への抵抗が起きたので、中国では改革を求める動きはなかった。",
          "列強の進出に対して、中国側でも抵抗や改革などの対応が生じた。",
          "中国側に改革の動きがあったことは、列強の進出をすべて受け入れたことを示す。"
        ],
        "answer": 2,
        "explanation": "鉄道や鉱山の権利は、列強の経済的・政治的な影響力の拡大に関係しました。中国側にも抵抗や改革など複数の動きがあり、社会全体が同じ対応をしたと考えることはできません。"
      },
      {
        "id": "history_diagnostic_07",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "world_war_one_and_mass_society",
        "topicName": "第一次世界大戦と大衆社会",
        "skill": "hist_total_war_and_economy",
        "skillName": "総力戦と経済・生活の変化を読む",
        "level": 1,
        "question": "第一次世界大戦中のヨーロッパの交戦国では、工場で軍需品の生産が増え、出征した男性に代わって女性が担う仕事も広がりました。この変化を説明するものはどれですか。",
        "choices": [
          "兵士だけでなく、生産や労働など社会全体が戦争を支える仕組みに組み込まれた。",
          "軍需品の生産は軍人だけが行い、市民の仕事は戦争と切り離されていた。",
          "女性の仕事が広がったことで、交戦国では男女の権利の差がすべてなくなった。",
          "軍需品が必要になったため、工業生産より手作業だけの生産が中心になった。"
        ],
        "answer": 0,
        "explanation": "総力戦では、軍隊だけでなく工業・物資・労働力なども動員され、市民生活に影響が及びました。女性の労働の変化は、その一例です。それだけで権利の差がすべて解消したとはいえません。"
      },
      {
        "id": "history_diagnostic_08",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "world_war_one_and_mass_society",
        "topicName": "第一次世界大戦と大衆社会",
        "skill": "hist_postwar_order_and_revolutions",
        "skillName": "大戦後の国際協調と革命の動きを区別する",
        "level": 1,
        "question": "第一次世界大戦前後の動きです。A：ロシアで革命が起こり、社会主義を目指す政権が成立した。B：大戦後、国際連盟が設立された。Bの目的に当たるものはどれですか。",
        "choices": [
          "ロシアの国内政治を変え、社会主義政権を樹立すること。",
          "すべての植民地を、設立と同時に独立させること。",
          "第二次世界大戦後の平和のために、国際連合を設立すること。",
          "国どうしが協調し、紛争を平和的に解決することを目指すこと。"
        ],
        "answer": 3,
        "explanation": "国際連盟は第一次世界大戦後の国際協調と平和を目指す組織です。ロシア革命による国内体制の変化とは区別します。民族自決が唱えられても、すべての植民地が独立したわけではありません。国際連合は第二次世界大戦後の組織です。"
      },
      {
        "id": "history_diagnostic_09",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "world_war_one_and_mass_society",
        "topicName": "第一次世界大戦と大衆社会",
        "skill": "hist_mass_society_and_participation",
        "skillName": "大衆社会と政治参加の広がりを読む",
        "level": 2,
        "question": "日本の選挙制度の比較です。1890年の衆議院議員選挙：25歳以上の男性で、一定額以上の直接国税を納める人。1925年の普通選挙法：25歳以上の男性で、納税額による制限なし。この比較からいえることはどれですか。",
        "choices": [
          "1925年には年齢による制限もなくなった。",
          "1925年には女性も衆議院議員選挙で投票できるようになった。",
          "納税額による制限がなくなり、男性の選挙権は広がったが、女性は対象外だった。",
          "納税額の制限がなくなっても、投票できる人の条件は1890年と同じだった。"
        ],
        "answer": 2,
        "explanation": "1925年の普通選挙法で男性の選挙権は広がりましたが、年齢や性別の制限は残りました。政治参加の拡大と、すべての制限の撤廃を混同しないことが大切です。"
      },
      {
        "id": "history_diagnostic_10",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "economic_crisis_and_world_war_two",
        "topicName": "世界恐慌と第二次世界大戦・戦後改革",
        "skill": "hist_depression_and_policies",
        "skillName": "世界恐慌と各国の対応を比較する",
        "level": 1,
        "question": "世界恐慌の影響を考えるための架空の数値資料です。ある国で、工業生産指数は100から70へ、失業者数は100万人から300万人へ変化しました。このような状況で、アメリカのニューディール政策に見られた対応はどれですか。",
        "choices": [
          "植民地との貿易を優先するブロック経済だけを、失業対策の中心にした。",
          "公共事業などを通じて、政府が仕事や需要をつくろうとした。",
          "政府の経済への関与を減らし、失業問題を市場だけに任せた。",
          "軍備の拡大と他国への領土拡張を、ニューディール政策の中心にした。"
        ],
        "answer": 1,
        "explanation": "生産の減少と失業の増加は、不況の深刻化を示します。ニューディール政策では公共事業など政府の関与を通じて回復を図りました。各国の対応は同じではなく、恐慌から自動的に戦争へ進んだわけではありません。数値は学習用で、実際のアメリカの統計ではありません。"
      },
      {
        "id": "history_diagnostic_11",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "economic_crisis_and_world_war_two",
        "topicName": "世界恐慌と第二次世界大戦・戦後改革",
        "skill": "hist_war_expansion_and_life",
        "skillName": "戦争の拡大と人々の生活を結び付ける",
        "level": 1,
        "question": "戦争が拡大した時期の日本では、食料などの配給や、工場への労働力の動員が行われました。これらが人々の生活に与えた影響として適切なものはどれですか。",
        "choices": [
          "買い物や働き方が、戦争に必要な物資・人手を確保する政策によって制約された。",
          "配給は品物が豊富になったために行われ、人々は必要な量を自由に購入できた。",
          "労働力の動員によって、政府が人々の働き方に関わることは少なくなった。",
          "物資統制は軍隊の内部だけで行われ、家庭での買い物には関係しなかった。"
        ],
        "answer": 0,
        "explanation": "戦争のための物資や労働力の確保は、家庭の買い物や働き方にも影響しました。配給は、品物を好きなだけ買える仕組みではありません。戦争と市民生活は切り離されていませんでした。"
      },
      {
        "id": "history_diagnostic_12",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "economic_crisis_and_world_war_two",
        "topicName": "世界恐慌と第二次世界大戦・戦後改革",
        "skill": "hist_postwar_reforms_and_peace",
        "skillName": "戦後改革と平和の仕組みを読み取る",
        "level": 2,
        "question": "日本の政治制度の比較資料です。戦前の大日本帝国憲法：天皇が統治権を総攬する。戦後の日本国憲法：主権が国民にある。また、1946年の衆議院議員選挙では女性も投票した。この資料から読み取れる変化はどれですか。",
        "choices": [
          "主権は国民へ移ったが、女性が投票できるようになったのは戦前だった。",
          "女性の政治参加は広がったが、主権の位置づけは戦前と同じだった。",
          "国民主権への変化によって、代表者を選ぶ議会の仕組みはなくなった。",
          "主権の位置づけが変わり、女性を含む国民の政治参加も広がった。"
        ],
        "answer": 3,
        "explanation": "戦後には国民主権を定める憲法が成立し、女性の参政権も実現しました。『総攬する』は、ここでは統治する権限をまとめて持つという意味です。女性が初めて投票した1946年の選挙と、日本国憲法の施行は同じ出来事ではなく、憲法の施行は翌年です。"
      },
      {
        "id": "history_diagnostic_13",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "cold_war_and_globalization",
        "topicName": "冷戦と経済成長・グローバル化",
        "skill": "hist_cold_war_and_decolonization",
        "skillName": "冷戦・独立と日本の国際関係を読む",
        "level": 1,
        "question": "第二次世界大戦後、米ソの対立が続く一方で、アジア・アフリカでは植民地から独立する国が増えました。この時期の説明として適切なものはどれですか。",
        "choices": [
          "冷戦とは、米軍とソ連軍が世界中で直接戦い続けた戦争の名称である。",
          "独立した国はすべて、米ソいずれかの陣営への参加を義務づけられた。",
          "米ソの対立の中でも、独立した国々には両陣営から距離を置こうとする動きがあった。",
          "米ソが直接の全面戦争を避けたため、朝鮮などでの地域的な戦争も起きなかった。"
        ],
        "answer": 2,
        "explanation": "冷戦は米ソを中心とする対立ですが、両国が直接全面戦争を続けたという意味ではありません。地域的な戦争は起こり、新しく独立した国々には非同盟の動きもありました。各国の立場を一つにまとめることはできません。"
      },
      {
        "id": "history_diagnostic_14",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "cold_war_and_globalization",
        "topicName": "冷戦と経済成長・グローバル化",
        "skill": "hist_growth_and_social_change",
        "skillName": "経済成長と生活・環境の変化を読む",
        "level": 1,
        "question": "日本の高度経済成長期には、家庭に電気製品が広がる一方、工業地域などで公害が深刻な問題になりました。この時期を調べる見方として適切なものはどれですか。",
        "choices": [
          "電気製品の普及が示されれば、人々の健康や環境も改善したと判断できる。",
          "生活の便利さの変化と、生産活動が健康・環境に及ぼす影響の両方を見る。",
          "公害が起きたことから、家庭での消費や生活には変化がなかったと判断できる。",
          "工業生産の増加だけを調べれば、生活や環境の変化もすべて判断できる。"
        ],
        "answer": 1,
        "explanation": "経済成長には消費や生活の変化が伴い、公害などの課題も生じました。一方の資料だけで時代全体を評価せず、生活と環境の両面を調べます。"
      },
      {
        "id": "history_diagnostic_15",
        "subject": "history",
        "subjectName": "歴史",
        "topic": "cold_war_and_globalization",
        "topicName": "冷戦と経済成長・グローバル化",
        "skill": "hist_globalization_and_rights",
        "skillName": "冷戦後のつながりと課題の変化を読む",
        "level": 2,
        "question": "冷戦終結後についての学習用資料です。A：企業が複数の国で部品生産や組立てを行う。B：インターネットで情報が国境を越えて伝わる。C：労働条件や環境への配慮について、国際的な話し合いが行われる。この三つを関連付けた説明として適切なものはどれですか。",
        "choices": [
          "生産と情報のつながりが広がる中で、働く人の権利や環境も国境を越えて考える課題になっている。",
          "生産が国際化したため、働く人の権利や環境の問題は各国と無関係になった。",
          "情報が広く伝わるようになったので、国や地域の立場の違いはなくなった。",
          "国際的な話し合いが行われることは、労働条件や環境の課題がすでに解決したことを示す。"
        ],
        "answer": 0,
        "explanation": "経済と情報のつながりが広がると、離れた地域の労働や環境も関係する課題になります。国際的な話し合いは解決に向けた取り組みであり、立場の違いや問題がなくなった証拠ではありません。"
      }
    ]
  },

  // ======================================
  // 数学
  // ======================================

  math: {

    id: "math",

    name: "数学",

    title: "数学 実力診断テスト",

    description:
      "今の数学の理解度を確認します。わからない問題は、無理に考えすぎなくて大丈夫です。",

    questions: [

      // ==================================
      // 正負の数
      // ==================================

      {
        id: "math_001",

        subject: "math",
        subjectName: "数学",

        topic: "positive_negative",
        topicName: "正負の数",

        level: 1,

        question:
          "5 - 8 の答えは？",

        choices: [
          "3",
          "-3",
          "13",
          "-13"
        ],

        answer: 1,

        explanation:
          "5から8を引くと、0を3こ通り越すので -3 です。"
      },

      {
        id: "math_002_v4",
        version: 4,

        subject: "math",
        subjectName: "数学",

        topic: "positive_negative",
        topicName: "正負の数",

        level: 1,

        question:
          "-4 + 7 の答えは？",

        choices: [
          "-11",
          "-3",
          "3",
          "11"
        ],

        answer: 2,

        explanation:
          "足す数が正なので、数直線で右へ進みます。−4から4進むと0、残り3進むと3です。"
      },

      {
        id: "math_003",

        subject: "math",
        subjectName: "数学",

        topic: "positive_negative",
        topicName: "正負の数",

        level: 2,

        question:
          "-6 - 3 の答えは？",

        choices: [
          "-9",
          "-3",
          "3",
          "9"
        ],

        answer: 0,

        explanation:
          "-6からさらに3小さくなるので -9 です。"
      },


      // ==================================
      // 四則計算
      // ==================================

      {
        id: "math_004",

        subject: "math",
        subjectName: "数学",

        topic: "calculation",
        topicName: "四則計算",

        level: 1,

        question:
          "3 + 4 × 2 の答えは？",

        choices: [
          "14",
          "11",
          "10",
          "7"
        ],

        answer: 1,

        explanation:
          "かけ算を先に計算します。4 × 2 = 8、3 + 8 = 11です。"
      },

      {
        id: "math_005",

        subject: "math",
        subjectName: "数学",

        topic: "calculation",
        topicName: "四則計算",

        level: 1,

        question:
          "18 ÷ 3 + 2 の答えは？",

        choices: [
          "5",
          "6",
          "8",
          "12"
        ],

        answer: 2,

        explanation:
          "わり算を先に計算します。18 ÷ 3 = 6、6 + 2 = 8です。"
      },

      {
        id: "math_006",

        subject: "math",
        subjectName: "数学",

        topic: "calculation",
        topicName: "四則計算",

        level: 2,

        question:
          "20 - 3 × 4 の答えは？",

        choices: [
          "8",
          "17",
          "68",
          "32"
        ],

        answer: 0,

        explanation:
          "3 × 4 = 12 を先に計算して、20 - 12 = 8です。"
      },


      // ==================================
      // 一次方程式
      // ==================================

      {
        id: "math_007",

        subject: "math",
        subjectName: "数学",

        topic: "linear_equation",
        topicName: "一次方程式",

        level: 1,

        question:
          "x + 4 = 10 のとき、xはいくつ？",

        choices: [
          "4",
          "6",
          "10",
          "14"
        ],

        answer: 1,

        explanation:
          "10 - 4 = 6なので、x = 6です。"
      },

      {
        id: "math_008_v4",
        version: 4,

        subject: "math",
        subjectName: "数学",

        topic: "linear_equation",
        topicName: "一次方程式",

        level: 1,

        question:
          "x - 5 = 7 のとき、xはいくつ？",

        choices: [
          "2",
          "5",
          "12",
          "35"
        ],

        answer: 2,

        explanation:
          "左辺の−5を打ち消すため両辺に5を足し、x＝7＋5＝12です。代入すると12−5＝7です。"
      },

      {
        id: "math_009",

        subject: "math",
        subjectName: "数学",

        topic: "linear_equation",
        topicName: "一次方程式",

        level: 2,

        question:
          "3x = 18 のとき、xはいくつ？",

        choices: [
          "3",
          "6",
          "15",
          "54"
        ],

        answer: 1,

        explanation:
          "両辺を3で割ります。18 ÷ 3 = 6なので、x = 6です。"
      },


      // ==================================
      // 割合
      // ==================================

      {
        id: "math_010",

        subject: "math",
        subjectName: "数学",

        topic: "percentage",
        topicName: "割合",

        level: 1,

        question:
          "200円の10％はいくら？",

        choices: [
          "10円",
          "20円",
          "100円",
          "180円"
        ],

        answer: 1,

        explanation:
          "200 × 0.1 = 20なので20円です。"
      },

      {
        id: "math_011",

        subject: "math",
        subjectName: "数学",

        topic: "percentage",
        topicName: "割合",

        level: 1,

        question:
          "300円の50％はいくら？",

        choices: [
          "30円",
          "50円",
          "150円",
          "250円"
        ],

        answer: 2,

        explanation:
          "50％は半分なので、300 ÷ 2 = 150円です。"
      },

      {
        id: "math_012",

        subject: "math",
        subjectName: "数学",

        topic: "percentage",
        topicName: "割合",

        level: 2,

        question:
          "800円の25％はいくら？",

        choices: [
          "100円",
          "200円",
          "400円",
          "600円"
        ],

        answer: 1,

        explanation:
          "25％は4分の1なので、800 ÷ 4 = 200円です。"
      },


      // ==================================
      // 確率
      // ==================================

      {
        id: "math_013",

        subject: "math",
        subjectName: "数学",

        topic: "probability",
        topicName: "確率",

        level: 1,

        question:
          "公平なさいころを1回振ったとき、3が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "1"
        ],

        answer: 0,

        explanation:
          "さいころの目は6通りあり、そのうち3は1通りなので1/6です。"
      },

      {
        id: "math_014",

        subject: "math",
        subjectName: "数学",

        topic: "probability",
        topicName: "確率",

        level: 1,

        question:
          "公平なさいころを1回振ったとき、偶数が出る確率は？",

        choices: [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],

        answer: 2,

        explanation:
          "偶数は2・4・6の3通りです。3 ÷ 6 = 1/2です。"
      },

      {
        id: "math_015",

        subject: "math",
        subjectName: "数学",

        topic: "probability",
        topicName: "確率",

        level: 2,

        question:
          "赤玉1個、白玉3個の袋をよく混ぜて無作為に1個取り出します。赤玉が出る確率は？",

        choices: [
          "1/4",
          "1/3",
          "1/2",
          "3/4"
        ],

        answer: 0,

        explanation:
          "全部で4個、そのうち赤玉は1個なので1/4です。"
      }

    ]

  },



  // ======================================
  // 英語
  // ======================================

  english: {

    id: "english",

    name: "英語",

    title: "英語 実力診断テスト",

    description:
      "英語の基礎力を確認します。中学校レベルの基本から、どこにつまずきがあるかを調べます。",

    questions: [

      // ==================================
      // be動詞
      // ==================================

      {
        id: "english_001",

        subject: "english",
        subjectName: "英語",

        topic: "be_verbs",
        topicName: "be動詞",

        level: 1,

        question:
          "I ___ a student.",

        choices: [
          "am",
          "is",
          "are",
          "be"
        ],

        answer: 0,

        explanation:
          "主語が I のとき、be動詞は am を使います。"
      },

      {
        id: "english_002",

        subject: "english",
        subjectName: "英語",

        topic: "be_verbs",
        topicName: "be動詞",

        level: 1,

        question:
          "She ___ busy.",

        choices: [
          "am",
          "is",
          "are",
          "be"
        ],

        answer: 1,

        explanation:
          "主語が She のとき、be動詞は is を使います。"
      },

      {
        id: "english_003",

        subject: "english",
        subjectName: "英語",

        topic: "be_verbs",
        topicName: "be動詞",

        level: 1,

        question:
          "They ___ from Japan.",

        choices: [
          "am",
          "is",
          "are",
          "does"
        ],

        answer: 2,

        explanation:
          "主語が They のとき、be動詞は are を使います。"
      },


      // ==================================
      // 一般動詞
      // ==================================

      {
        id: "english_004",

        subject: "english",
        subjectName: "英語",

        topic: "general_verbs",
        topicName: "一般動詞",

        level: 1,

        question:
          "I ___ tennis every Sunday.",

        choices: [
          "play",
          "plays",
          "playing",
          "played"
        ],

        answer: 0,

        explanation:
          "主語が I で現在の習慣を表すので play を使います。"
      },

      {
        id: "english_005",

        subject: "english",
        subjectName: "英語",

        topic: "general_verbs",
        topicName: "一般動詞",

        level: 1,

        question:
          "今の習慣を述べます。He ___ soccer after school every day.",

        choices: [
          "play",
          "plays",
          "playing",
          "played"
        ],

        answer: 1,

        explanation:
          "主語が He の現在形なので、動詞に s を付けて plays になります。"
      },

      {
        id: "english_006",

        subject: "english",
        subjectName: "英語",

        topic: "general_verbs",
        topicName: "一般動詞",

        level: 2,

        question:
          "現在の好みを述べます。My mother ___ coffee.",

        choices: [
          "like",
          "liking",
          "likes",
          "liked"
        ],

        answer: 2,

        explanation:
          "My mother は三人称単数なので、現在形では likes になります。"
      },


      // ==================================
      // 否定文・疑問文
      // ==================================

      {
        id: "english_007",

        subject: "english",
        subjectName: "英語",

        topic: "questions_negatives",
        topicName: "否定文・疑問文",

        level: 1,

        question:
          "I ___ not like math.",

        choices: [
          "am",
          "do",
          "does",
          "is"
        ],

        answer: 1,

        explanation:
          "一般動詞 like の否定文で、主語が I なので do not を使います。"
      },

      {
        id: "english_008",

        subject: "english",
        subjectName: "英語",

        topic: "questions_negatives",
        topicName: "否定文・疑問文",

        level: 1,

        question:
          "___ you play tennis?",

        choices: [
          "Do",
          "Does",
          "Are",
          "Is"
        ],

        answer: 0,

        explanation:
          "一般動詞 play の疑問文で主語が you なので、文頭に Do を置きます。"
      },

      {
        id: "english_009",

        subject: "english",
        subjectName: "英語",

        topic: "questions_negatives",
        topicName: "否定文・疑問文",

        level: 2,

        question:
          "Does he ___ English every day?",

        choices: [
          "studies",
          "study",
          "studied",
          "studying"
        ],

        answer: 1,

        explanation:
          "Does を使った疑問文では、後ろの動詞は原形 study に戻します。"
      },


      // ==================================
      // 時制
      // ==================================

      {
        id: "english_010",

        subject: "english",
        subjectName: "英語",

        topic: "tense",
        topicName: "時制",

        level: 1,

        question:
          "Yesterday I ___ to school.",

        choices: [
          "go",
          "goes",
          "went",
          "going"
        ],

        answer: 2,

        explanation:
          "Yesterday があるので過去形です。go の過去形は went です。"
      },

      {
        id: "english_011",

        subject: "english",
        subjectName: "英語",

        topic: "tense",
        topicName: "時制",

        level: 2,

        question:
          "She ___ TV now.",

        choices: [
          "watch",
          "is watching",
          "watched",
          "watches"
        ],

        answer: 1,

        explanation:
          "now があるので現在進行形です。She is watching となります。"
      },

      {
        id: "english_012",

        subject: "english",
        subjectName: "英語",

        topic: "tense",
        topicName: "時制",

        level: 2,

        question:
          "willを使って「次の日曜日に京都を訪ねます」と述べます。I ___ Kyoto next Sunday.",

        choices: [
          "visit",
          "visited",
          "will visit",
          "visiting"
        ],

        answer: 2,

        explanation:
          "next Sunday は未来なので、will visit が適切です。"
      },


      // ==================================
      // 基本文読解
      // ==================================

      {
        id: "english_013",

        subject: "english",
        subjectName: "英語",

        topic: "reading",
        topicName: "基本文読解",

        level: 1,

        question:
          "Ken has a dog. Its name is Pochi.\n\nKenは何を飼っていますか？",

        choices: [
          "猫",
          "犬",
          "鳥",
          "魚"
        ],

        answer: 1,

        explanation:
          "Ken has a dog. とあるので、Kenが飼っているのは犬です。"
      },

      {
        id: "english_014",

        subject: "english",
        subjectName: "英語",

        topic: "reading",
        topicName: "基本文読解",

        level: 1,

        question:
          "Emi gets up at seven and goes to school at eight.\n\nEmiは何時に起きますか？",

        choices: [
          "7時",
          "8時",
          "9時",
          "10時"
        ],

        answer: 0,

        explanation:
          "gets up at seven とあるので、起きる時間は7時です。"
      },

      {
        id: "english_015",

        subject: "english",
        subjectName: "英語",

        topic: "reading",
        topicName: "基本文読解",

        level: 2,

        question:
          "Tom likes science, but he doesn't like math.\n\nTomが好きな科目は？",

        choices: [
          "英語",
          "数学",
          "理科",
          "歴史"
        ],

        answer: 2,

        explanation:
          "Tom likes science. とあるので、好きな科目は理科です。"
      }

    ]

  },

  // 学習開始単元を選ぶための基礎診断。合否を判定するものではない。
  // skill は問題データの分類用。既存の診断保存処理は変更しない。
  public: {
    id: "public",
    name: "公共",
    title: "公共 実力診断テスト",
    description:
      "公共のどの単元から学ぶとよいかを確認する15問です。合否を判定するものではありません。今の考えで答え、自信度も選んでください。",
    questions: [
      // 社会の中の私たちと公共：基本理解 → 理由の区別 → 条件からの判断
      {
        id: "public_diagnostic_01",
        subject: "public",
        subjectName: "公共",
        topic: "public_foundations",
        topicName: "社会の中の私たちと公共",
        skill: "public_social_autonomy",
        skillName: "自立と社会との関わり",
        level: 1,
        question: "公共で学ぶ『自立』について、他者との関わりも含めた説明として適切なのはどれですか。",
        choices: [
          "必要な支援を受けながら、自分で考え、選んだ行動に責任をもつこと。",
          "助けを借りず、すべての仕事を必ず一人で完成させること。",
          "周囲との関係を断ち、自分の都合だけで行動すること。",
          "周囲に決定を任せ、自分は理由を考えないこと。"
        ],
        answer: 0,
        explanation: "1です。自分で考えて行動することと、支援を受けることは両立します。2は自立を一人で全部行うことに限り、3は社会との関わりを無視しています。4では自分で判断する部分を他者に任せています。"
      },
      {
        id: "public_diagnostic_02",
        subject: "public",
        subjectName: "公共",
        topic: "public_foundations",
        topicName: "社会の中の私たちと公共",
        skill: "public_ethical_reasoning",
        skillName: "倫理的な考え方の区別",
        level: 1,
        question: "図書室の係について、Aさんは『担当を決めるときに引き受けると約束したので、仕事をしよう』、Bさんは『係の仕事をすると、本を探す人の待ち時間が減るので、仕事をしよう』と言いました。二人が挙げた理由の違いはどれですか。",
        choices: [
          "Aさんは待ち時間という結果を、Bさんは約束を重視している。",
          "二人とも、仕事をすると自分がお金をもらえることだけを重視している。",
          "Aさんは約束を守ることを、Bさんは仕事によって生じる結果を重視している。",
          "同じ仕事をするので、二人が述べた理由にも違いはない。"
        ],
        answer: 2,
        explanation: "3です。Aさんの理由は約束を守ること、Bさんの理由は待ち時間が減るという結果です。1は対応が逆で、2のお金の話はありません。4も誤りで、同じ行動でも理由が違う場合があります。どちらの人が正しいかを決める問題ではありません。"
      },
      {
        id: "public_diagnostic_03",
        subject: "public",
        subjectName: "公共",
        topic: "public_foundations",
        topicName: "社会の中の私たちと公共",
        skill: "public_fair_agreement",
        skillName: "公正な合意形成",
        level: 2,
        question: "地域の交流会で、食事を一種類にする案が出ました。参加者の中には、アレルギーでその食事を食べられない人がいます。『全員が安全に食事を楽しめる方法を、本人の希望も聞いて探す』方針です。別の食事を用意する予算はあります。方針に合う進め方はどれですか。",
        choices: [
          "人数が少ないので、その人の事情は聞かずに決める。",
          "食べられないものと希望を確認し、安全な別メニューを相談する。",
          "同じ食事にそろえることだけを優先し、全員に食べてもらう。",
          "食事を決める担当者の好みだけで、別メニューも決める。"
        ],
        answer: 1,
        explanation: "2は安全と本人の希望を確認して調整する案です。1と3は食べられない事情を扱わず、4は本人の希望を聞く方針に合いません。人数だけで決めず、示された目的と条件を満たす方法を探します。"
      },
      // 人権・憲法と身近な法律
      {
        id: "public_diagnostic_04",
        subject: "public",
        subjectName: "公共",
        topic: "rights_and_law",
        topicName: "人権・憲法と身近な法律",
        skill: "public_constitution",
        skillName: "憲法の基本原理",
        level: 1,
        question: "日本国憲法は、国際紛争を解決する手段としての戦争を放棄すると定めています。この内容に最も直接対応する基本原理はどれですか。",
        choices: ["国民主権", "地方自治", "三権分立", "平和主義"],
        answer: 3,
        explanation: "4の平和主義です。1は政治の最終的な決定権が国民にあること、2は地域の政治のしくみ、3は国の権力を分けるしくみです。どの説明に対応する原理かを区別します。"
      },
      {
        id: "public_diagnostic_05",
        subject: "public",
        subjectName: "公共",
        topic: "rights_and_law",
        topicName: "人権・憲法と身近な法律",
        skill: "public_human_rights",
        skillName: "人権と具体例の対応",
        level: 1,
        question: "学習用資料：自由権は国家からの不当な干渉を防ぐ権利、社会権は人間らしい生活を支える権利です。教育を受ける権利が社会権に含まれる理由として、資料に合う説明はどれですか。",
        choices: [
          "学ぶ機会を保障することが、人間らしく生活する基盤を支えるから。",
          "国が、一人ひとりの信じる考えを決めるための権利だから。",
          "教育を受ければ、他の人の権利を制限できるから。",
          "学校で学ぶことと、社会のしくみには関係がないから。"
        ],
        answer: 0,
        explanation: "1です。学ぶ機会の保障を、生活の基盤を支える役割と結び付けています。2は考えを強制する説明で、3の他者の権利を制限する根拠にもなりません。4は資料が示す社会権の役割を捉えていません。"
      },
      {
        id: "public_diagnostic_06",
        subject: "public",
        subjectName: "公共",
        topic: "rights_and_law",
        topicName: "人権・憲法と身近な法律",
        skill: "public_consumer_contracts",
        skillName: "契約と消費者保護",
        level: 2,
        question: "資料：契約は、原則として申込みと承諾の意思が一致すると成立し、書面がなくても成立する場合があります。成人の客が店で『このパンを200円で買います』と言い、店員が『200円でお売りします』と答えました。この資料に照らした説明はどれですか。",
        choices: [
          "契約書がないので、客も店も約束を無視してよい。",
          "契約が成立すると、店は代金だけ受け取り、商品を渡す必要はない。",
          "購入と販売の意思が一致しており、書面がなくても契約は成立する。",
          "契約とは、店が一方的に客の希望を決めることである。"
        ],
        answer: 2,
        explanation: "3です。商品と代金について、買う意思と売る意思が一致しています。1は書面がないと成立しないという思い込みです。2は店側の義務を無視し、4は当事者の合意という説明と違います。"
      },
      // 民主政治と社会参加
      {
        id: "public_diagnostic_07",
        subject: "public",
        subjectName: "公共",
        topic: "democratic_politics",
        topicName: "民主政治と社会参加",
        skill: "public_separation_of_powers",
        skillName: "三権の役割",
        level: 1,
        question: "日本の国の予算について、『予算を作成して提出する機関』と『その予算を審議・議決する機関』の組合せはどれですか。",
        choices: [
          "作成・提出は裁判所、審議・議決は内閣",
          "作成・提出は内閣、審議・議決は国会",
          "作成・提出は国会、審議・議決は裁判所",
          "作成・提出も審議・議決も日本銀行"
        ],
        answer: 1,
        explanation: "2です。内閣が予算を作成して国会へ提出し、国会が審議・議決します。1と3は裁判所に予算の役割を当てはめています。4の日本銀行は中央銀行であり、国の予算を審議・議決する機関ではありません。"
      },
      {
        id: "public_diagnostic_08",
        subject: "public",
        subjectName: "公共",
        topic: "democratic_politics",
        topicName: "民主政治と社会参加",
        skill: "public_political_participation",
        skillName: "選挙と地方自治",
        level: 1,
        question: "地方自治では、住民は市長と市議会の議員をそれぞれ選挙で選びます。このしくみが住民と地域の政治を結び付ける理由として適切なのはどれですか。",
        choices: [
          "市議会の議員を選ぶと、市長選挙には参加できなくなるから。",
          "国の裁判官が、住民に代わって投票先を指定するから。",
          "選ばれた市長だけが、住民の意見を今後すべて決められるから。",
          "行政を担う市長と、議会で審議する議員の双方を選ぶ機会があるから。"
        ],
        answer: 3,
        explanation: "4です。役割の異なる市長と議員を住民が選ぶことで、地域の政治に関わります。1のように一方しか参加できるわけではなく、2の投票先の指定もありません。3は、選挙後も住民が意見をもつことを無視しています。"
      },
      {
        id: "public_diagnostic_09",
        subject: "public",
        subjectName: "公共",
        topic: "democratic_politics",
        topicName: "民主政治と社会参加",
        skill: "public_political_data",
        skillName: "政治資料の読み取り",
        level: 2,
        question: "架空の選挙資料です。A地域：有権者1000人、投票者600人。B地域：有権者500人、投票者400人。投票率は、有権者のうち投票した人の割合です。資料から分かることはどれですか。",
        choices: [
          "投票者数も投票率も、A地域の方が高い。",
          "投票者数も投票率も、B地域の方が高い。",
          "投票者数はA地域の方が多く、投票率はB地域の方が高い。",
          "A地域とB地域の投票率は等しい。"
        ],
        answer: 2,
        explanation: "3です。人数は600人のA地域が多い一方、投票率はA地域が600÷1000で60％、B地域が400÷500で80％です。1・2・4はこの対応と合いません。人数と割合は、分けて比較する必要があります。"
      },
      // 経済のしくみと私たちの生活
      {
        id: "public_diagnostic_10",
        subject: "public",
        subjectName: "公共",
        topic: "economy_and_life",
        topicName: "経済のしくみと私たちの生活",
        skill: "public_market_prices",
        skillName: "需要・供給と価格",
        level: 1,
        question: "パン市場で、ある価格で消費者が買いたい量をA、店が売りたい量をBとします。需要と供給の対応として適切なのはどれですか。",
        choices: ["Aが需要、Bが供給", "Aが供給、Bが需要", "AもBも税金", "AもBも政府の予算"],
        answer: 0,
        explanation: "1です。需要は買う側が欲しい量、供給は売る側が売りたい量です。2は対応が逆です。3と4は政府の収入や支出に関係する言葉で、この市場の二つの量を表していません。"
      },
      {
        id: "public_diagnostic_11",
        subject: "public",
        subjectName: "公共",
        topic: "economy_and_life",
        topicName: "経済のしくみと私たちの生活",
        skill: "public_fiscal_financial_roles",
        skillName: "財政と金融の役割",
        level: 1,
        question: "家計が銀行に預金し、銀行が集めた資金を事業に必要なお金として企業へ貸し出しています。この資金の流れが果たす役割はどれですか。",
        choices: [
          "裁判所が企業の争いを解決する役割。",
          "政府が法律で税額を決める役割。",
          "国会が来年度の国の予算を議決する役割。",
          "お金に余裕がある側から必要とする側へ資金を融通する金融の役割。"
        ],
        answer: 3,
        explanation: "4です。預金と貸出を通じて、資金が必要な企業へ届いています。1は司法、2と3は税や予算に関わる政府・国会の仕事です。銀行を通じた金融と、政府の収入・支出である財政を区別します。"
      },
      {
        id: "public_diagnostic_12",
        subject: "public",
        subjectName: "公共",
        topic: "economy_and_life",
        topicName: "経済のしくみと私たちの生活",
        skill: "public_work_and_welfare",
        skillName: "労働と社会保障",
        level: 2,
        question: "資料：雇用保険には、一定の条件を満たす失業者の生活を支え、再就職を助ける給付があります。失業した人が、求職活動をしながら受給条件を窓口で確認しています。この資料に合う説明はどれですか。",
        choices: [
          "仕事を辞めた人は、条件に関係なく必ず同じ給付を受ける。",
          "働く人の失業時の不安に、社会の制度で対応するしくみの一つである。",
          "給付を受ければ、再就職は必ず禁止される。",
          "雇用保険は、企業が商品の値段を決める制度である。"
        ],
        answer: 1,
        explanation: "2です。資料は生活と再就職を支える役割を示しています。1は一定の条件を無視し、3は再就職を助ける目的と逆です。4は失業への支援と商品価格を混同しています。細かな受給条件の暗記ではなく、制度の目的を読み取ります。"
      },
      // 国際社会と持続可能な社会
      {
        id: "public_diagnostic_13",
        subject: "public",
        subjectName: "公共",
        topic: "international_society",
        topicName: "国際社会と持続可能な社会",
        skill: "public_international_cooperation",
        skillName: "国際協力のしくみ",
        level: 1,
        question: "複数の国で感染症が広がり、各国の状況に関する情報が必要になりました。『国境を越える課題に協力して対応する』という国際協力の考え方に合う取組はどれですか。",
        choices: [
          "各国が情報を隠し、他国の経験は参考にしない。",
          "感染症は国境を越えないと決めつける。",
          "国際機関などを通じて情報や専門知識を共有し、対策に役立てる。",
          "一つの国の対策を、その国の事情を調べず全世界に同じように当てはめる。"
        ],
        answer: 2,
        explanation: "3です。国を越えて情報を共有すると、他国の状況や経験を対策に生かせます。1は協力の材料を減らし、2は問題文の状況と違います。4も、各国の事情を確かめて対応する姿勢が不足しています。"
      },
      {
        id: "public_diagnostic_14",
        subject: "public",
        subjectName: "公共",
        topic: "international_society",
        topicName: "国際社会と持続可能な社会",
        skill: "public_global_interdependence",
        skillName: "国際的な相互依存",
        level: 1,
        question: "A国の飲食店はB国産のコーヒー豆を仕入れ、B国の生産者はA国への販売から収入を得ています。この関係を『相互依存』と説明できる理由はどれですか。",
        choices: [
          "A国の店は商品の供給に、B国の生産者は販売先からの収入につながりをもつから。",
          "B国の生産者は販売しても、A国から何の影響も受けないから。",
          "国同士が取引すると、両国の政府が必ず一つになるから。",
          "外国との取引では、品物も代金も移動しないから。"
        ],
        answer: 0,
        explanation: "1です。店は豆を必要とし、生産者は販売による収入を得るため、双方が取引で結び付いています。2は販売先との関係を無視し、3は貿易と国家の統合を混同しています。4も品物と代金を交換する説明に反しています。"
      },
      {
        id: "public_diagnostic_15",
        subject: "public",
        subjectName: "公共",
        topic: "international_society",
        topicName: "国際社会と持続可能な社会",
        skill: "public_sustainability",
        skillName: "持続可能性と課題解決",
        level: 2,
        question: "架空の森林管理資料です。毎年、成長して利用可能になる木は100本、現在切っている木は150本です。他の増減はないものとします。『将来も森林を利用できるよう、利用可能な木を減らさない』目標に合う案はどれですか。",
        choices: [
          "毎年200本に増やして切り、成長する本数は確認しない。",
          "150本ずつ切れば、100本ずつ成長するので木は減らないと考える。",
          "本数を記録せず、今と同じ量を切り続ける。",
          "切る量を毎年100本以下に調整し、森林の状態を確かめる。"
        ],
        answer: 3,
        explanation: "4です。増える100本以下に切る量を抑えれば、示された条件では利用可能な木は減りません。現在の150本では毎年50本減るため、2は誤りです。1は減少を大きくし、3は現在の減少を続けます。ここでは資料の条件と目標に沿って判断します。"
      }
    ]
  },

  // 地理：各単元の3技能を、基礎2問と資料判断1問で確認する。
  geography: {
    id: "geography",
    name: "地理",
    title: "地理 実力診断テスト",
    description: "今の地理の理解度を確認し、学び始める単元を探します。わからない問題は、無理に考えすぎなくて大丈夫です。",
    questions: [
      {
        id: "geography_diagnostic_01",
        subject: "geography",
        subjectName: "地理",
        topic: "maps_and_gis",
        topicName: "地図・GISと地理情報",
        skill: "geo_map_basics",
        skillName: "地図・方位・縮尺",
        level: 1,
        question: "上が北の地図で、図書館は駅の真右にあります。縮尺は1：25,000で、駅と図書館の直線距離は地図上で4cmです。駅から見た図書館の方位と、実際の直線距離の組合せはどれですか。",
        choices: ["東・100m", "西・1km", "東・1km", "西・10km"],
        answer: 2,
        explanation: "3です。上が北なら右は東です。実際の距離は4×25,000＝100,000cmで、1,000m、つまり1kmです。方位と、cmからmへの単位の変換をそれぞれ確認します。"
      },
      {
        id: "geography_diagnostic_02",
        subject: "geography",
        subjectName: "地理",
        topic: "maps_and_gis",
        topicName: "地図・GISと地理情報",
        skill: "geo_topographic_reading",
        skillName: "地形図・等高線の読み取り",
        level: 1,
        question: "等高線は、標高が同じ地点を結ぶ線です。同じ地形図で、標高100mから150mまでの等高線を横切る距離を比べると、P地点付近では短く、Q地点付近では長くなっています。平均的な斜面の傾きについて正しい説明はどれですか。",
        choices: ["Pの方が急である。", "Qの方が急である。", "標高差が同じなので傾きも必ず同じである。", "どちらも平らである。"],
        answer: 0,
        explanation: "1です。同じ50mの高さの変化が、短い水平距離で起きるPの方が急です。等高線の間隔が狭い場所ほど急な斜面を表します。標高差が同じでも、距離が違えば傾きは異なります。"
      },
      {
        id: "geography_diagnostic_03",
        subject: "geography",
        subjectName: "地理",
        topic: "maps_and_gis",
        topicName: "地図・GISと地理情報",
        skill: "geo_data_gis",
        skillName: "統計・地理情報の読み取り",
        level: 2,
        question: "GIS（地理情報システム）では、位置をもつ複数の情報を地図上で重ねられます。市が『高齢者が多く、バス停から遠い地区』を調べたいと考えています。目的に最も合う使い方はどれですか。",
        choices: ["全国の人口合計だけを一つの数字で表示する。", "地区名を五十音順に並べる。", "バスの車体の色だけを比較する。", "地区別の高齢者数と、バス停の位置・周辺からの距離を重ねる。"],
        answer: 3,
        explanation: "4です。高齢者数とバス停への距離を同じ地図で確認すれば、二つの条件を満たす地区を探せます。全国の合計、地区名の順序、車体の色だけでは、必要な地区の位置を判断できません。"
      },
      {
        id: "geography_diagnostic_04",
        subject: "geography",
        subjectName: "地理",
        topic: "natural_environment",
        topicName: "自然環境と防災",
        skill: "geo_landforms",
        skillName: "地形の特徴",
        level: 1,
        question: "川が海に注ぐ河口付近に、川が運んだ土砂が積もって、低く平らな土地が広がっています。この説明に当てはまる地形はどれですか。",
        choices: ["火山の噴火口", "三角州", "氷河が削った谷", "山地の尾根"],
        answer: 1,
        explanation: "2の三角州です。河口付近で川が運ぶ土砂が積もってできる低地です。ほかの選択肢は、噴火、氷河による侵食、山地の高い部分に関係し、河口での土砂の堆積という条件に合いません。"
      },
      {
        id: "geography_diagnostic_05",
        subject: "geography",
        subjectName: "地理",
        topic: "natural_environment",
        topicName: "自然環境と防災",
        skill: "geo_climate",
        skillName: "気候と自然環境",
        level: 1,
        question: "資料：冬、大陸からの季節風が海を渡る間に水蒸気を受け取り、日本の山地にぶつかって上昇します。空気は上昇すると冷え、雲ができやすくなります。この資料から、日本海側で冬に雪が多くなる理由として適切なのはどれですか。",
        choices: ["海を渡る風が水蒸気をすべて失ってから山地に届くため。", "山地が空気の上昇をまったく起こさないため。", "水蒸気を含んだ空気が上昇して冷え、雪を降らせる雲ができるため。", "冬には山地付近の空気が上昇しても必ず暖まるため。"],
        answer: 2,
        explanation: "3です。海からの水蒸気の供給と、山地での上昇・冷却をつなげて考えます。1は水蒸気を受け取る説明と逆で、2と4は資料が示す空気の動きや温度変化と合いません。"
      },
      {
        id: "geography_diagnostic_06",
        subject: "geography",
        subjectName: "地理",
        topic: "natural_environment",
        topicName: "自然環境と防災",
        skill: "geo_disaster_prevention",
        skillName: "自然災害と防災",
        level: 2,
        question: "架空の洪水ハザードマップの資料です。候補地Aは想定浸水深2〜3mの区域内、候補地Bは想定浸水区域外です。この資料の読み取りとして適切なのはどれですか。",
        choices: ["今回の洪水想定ではAに浸水が示されているが、Bでもあらゆる災害が起きないとはいえない。", "Bでは地震も含め、どの災害も絶対に起きない。", "Aでは必ず毎年2〜3mの洪水が起きる。", "この資料だけでAとBの津波の高さが分かる。"],
        answer: 0,
        explanation: "1です。ハザードマップは一定の条件で想定した災害の範囲などを示します。区域外をあらゆる災害に安全と断定したり、想定浸水深から発生頻度を決めたりはできません。洪水の資料から津波の高さも分かりません。"
      },
      {
        id: "geography_diagnostic_07",
        subject: "geography",
        subjectName: "地理",
        topic: "population_and_settlement",
        topicName: "人口・都市と生活",
        skill: "geo_population",
        skillName: "人口分布と人口問題",
        level: 1,
        question: "学習用の架空資料です。ある地域の人口構成は、15歳未満が10％、15〜64歳が55％、65歳以上が35％です。この資料から直接分かることはどれですか。",
        choices: ["15歳未満が人口の半分以上を占める。", "65歳以上の人数は15歳未満より少ない。", "この地域の人口は前年より必ず増えている。", "65歳以上の割合は15歳未満より高く、高齢者の生活を支える需要を考える材料になる。"],
        answer: 3,
        explanation: "4です。35％は10％より高く、年齢構成は福祉や交通などの需要を考える材料です。1と2は数値と逆です。前年の人口が示されていないため、3の人口増加は判断できません。"
      },
      {
        id: "geography_diagnostic_08",
        subject: "geography",
        subjectName: "地理",
        topic: "population_and_settlement",
        topicName: "人口・都市と生活",
        skill: "geo_urbanization",
        skillName: "都市化と都市問題",
        level: 1,
        question: "ある都市には仕事を求めて周辺から人が移り住んでいます。人口の増加に住宅建設が追いつかず、道路の混雑も増えています。この事例に合う説明はどれですか。",
        choices: ["都市の人口が減ったために住宅不足が起きている。", "人口の集中に、住まいや交通の整備が追いついていない。", "周辺からの人口移動は都市の人口に影響しない。", "住宅建設が人口増加より速いことが示されている。"],
        answer: 1,
        explanation: "2です。人口の集中によって、住宅や交通への需要が増えています。1と4は問題文の増加や整備の状況と逆です。3も、移り住む人が都市の人口を増やす関係を捉えていません。"
      },
      {
        id: "geography_diagnostic_09",
        subject: "geography",
        subjectName: "地理",
        topic: "population_and_settlement",
        topicName: "人口・都市と生活",
        skill: "geo_human_life",
        skillName: "生活・文化と地域差",
        level: 2,
        question: "架空の生活調査です。A地区では家が広く点在し、最寄りの商店まで平均8km、買物で自動車を使う人が80％です。B地区では家と商店が集まり、商店まで平均0.5km、徒歩で買物をする人が70％です。資料に合う説明はどれですか。",
        choices: ["A地区はB地区より商店までの距離が短い。", "すべての住民が同じ交通手段で買物をしている。", "住居や商店の分布の違いと、買物の移動手段の違いが見られる。", "B地区の住民は全員、自動車を所有していない。"],
        answer: 2,
        explanation: "3です。家や商店の位置、距離、移動手段を結び付けて比較できます。1は距離と逆です。割合が100％ではないので2は誤りで、徒歩で買物をすることから自動車の所有の有無までは判断できません。"
      },
      {
        id: "geography_diagnostic_10",
        subject: "geography",
        subjectName: "地理",
        topic: "industry_and_globalization",
        topicName: "産業・交通と世界の結びつき",
        skill: "geo_agriculture_industry",
        skillName: "農業・工業の特色",
        level: 1,
        question: "農業では気温や水、工業では原料や輸送などが立地に関係します。大量の鉄鉱石を船で輸入する製鉄所が、港に近い土地を選ぶ理由として適切なのはどれですか。",
        choices: ["重い原料を港から工場へ運ぶ距離を短くできるため。", "港に近ければ原料を使わずに鉄を作れるため。", "船から降ろした原料を内陸へ長く運ぶ必要が必ず増えるため。", "港の近くでは輸入した原料の重さがなくなるため。"],
        answer: 0,
        explanation: "1です。大量で重い原料を扱うため、港からの輸送距離を短くすることが立地上の利点になります。2と4のように原料や重さが不要になるわけではありません。3は港に近づく利点と逆です。"
      },
      {
        id: "geography_diagnostic_11",
        subject: "geography",
        subjectName: "地理",
        topic: "industry_and_globalization",
        topicName: "産業・交通と世界の結びつき",
        skill: "geo_trade_transport",
        skillName: "貿易・交通",
        level: 1,
        question: "架空の輸送条件で考えます。ある農産物を外国へ輸出します。この輸送では、船は1kg当たり100円で10日、航空機は1kg当たり500円で1日かかります。品質を保てる期間内であり、どちらも納期に間に合うものとします。輸送費を小さくしたい場合の選択と理由はどれですか。",
        choices: ["航空機。船より1kg当たりの輸送費が安いから。", "船。航空機より到着までの日数が短いから。", "どちらでも同じ。1kg当たりの輸送費が等しいから。", "船。納期を満たし、1kg当たりの輸送費が安いから。"],
        answer: 3,
        explanation: "4です。両方とも品質と納期の条件を満たすので、100円と500円を比べます。船の方が安い一方、到着は遅いため、2の理由は違います。実際には品物や納期などに応じて輸送手段を選びます。"
      },
      {
        id: "geography_diagnostic_12",
        subject: "geography",
        subjectName: "地理",
        topic: "industry_and_globalization",
        topicName: "産業・交通と世界の結びつき",
        skill: "geo_global_connections",
        skillName: "世界の結びつき",
        level: 2,
        question: "ある製品は、A国で部品を作り、B国で組み立て、C国で販売しています。B国の工場はA国の部品だけを使い、予備の在庫もありません。A国からの部品供給が止まった場合、示された生産のつながりから考えられる影響はどれですか。",
        choices: ["B国の組立てには影響しない。", "B国の組立てが止まり、C国への製品供給にも影響しうる。", "C国で販売する限り、B国では部品が不要になる。", "A国からの供給停止によって、B国の部品在庫は自動的に増える。"],
        answer: 1,
        explanation: "2です。役割を国ごとに分ける国際分業では、生産が国境を越えてつながります。この条件では代わりの部品も在庫もないため、供給停止は組立てと、その後の販売先への供給に伝わります。"
      },
      {
        id: "geography_diagnostic_13",
        subject: "geography",
        subjectName: "地理",
        topic: "regional_issues",
        topicName: "世界の地域と持続可能な社会",
        skill: "geo_regional_comparison",
        skillName: "地域の比較",
        level: 1,
        question: "同じ年の架空の地域資料です。A地域は人口20万人・面積100平方km、B地域は人口30万人・面積300平方kmです。人口密度は人口を面積で割った値です。正しい比較はどれですか。",
        choices: ["人口も人口密度もAの方が大きい。", "人口も人口密度もBの方が大きい。", "人口はBの方が多く、人口密度はAの方が高い。", "AとBの人口密度は等しい。"],
        answer: 2,
        explanation: "3です。人口はBが多い一方、人口密度はAが1平方km当たり2,000人、Bが1,000人です。地域の広さが異なるときは、人数だけでなく面積当たりの値でも比較します。"
      },
      {
        id: "geography_diagnostic_14",
        subject: "geography",
        subjectName: "地理",
        topic: "regional_issues",
        topicName: "世界の地域と持続可能な社会",
        skill: "geo_environmental_issues",
        skillName: "地球・地域環境問題",
        level: 1,
        question: "資料：森林の落ち葉や下草は地表を覆い、雨が直接土に当たる力を弱めています。ある斜面で森林を伐採し、落ち葉や下草も取り除いて裸地にしました。同じ強さの雨が降る場合、この変化によって起こりやすくなることはどれですか。",
        choices: ["地表が雨の影響を受け、土が流れ出やすくなる。", "地表を覆うものが増え、雨が土に当たりにくくなる。", "その斜面では今後、雨が降らなくなる。", "斜面の傾きが必ずなくなり、平地になる。"],
        answer: 0,
        explanation: "1です。土を覆っていた落ち葉や下草がなくなることで、雨の影響を受けやすくなります。2は除去した条件と逆です。3と4の降雨の停止や地形の変化は、この資料からはいえません。"
      },
      {
        id: "geography_diagnostic_15",
        subject: "geography",
        subjectName: "地理",
        topic: "regional_issues",
        topicName: "世界の地域と持続可能な社会",
        skill: "geo_sustainability",
        skillName: "持続可能な地域づくり",
        level: 2,
        question: "架空の地域では、地下水が自然に補われる量は年100万立方m、くみ上げ量は年140万立方mです。他の増減はありません。『農業を続けながら地下水を減らさない』ことが目標です。節水設備を使えば同じ収穫量でくみ上げを年90万立方mにできると確認され、導入費も確保されています。目標に合う案はどれですか。",
        choices: ["年140万立方mのくみ上げを続ける。", "くみ上げを年160万立方mに増やす。", "くみ上げを年120万立方mに減らせば、地下水は減らないと考える。", "節水設備を導入して年90万立方mに抑え、水量を確認する。"],
        answer: 3,
        explanation: "4です。農業を続けつつ、補われる100万立方m以下にくみ上げを抑える条件を満たします。ほかの案はいずれも補充量を上回るため、地下水が減ります。地域の水収支と、実行できる対策を合わせて判断します。"
      }
    ]
  }
};

for (const subject of Object.values(diagnosticSubjects)) {
  const result = quarantineQuestions(subject.questions || []);
  subject.questions = result.eligible;
  subject.quarantinedQuestions = result.quarantined;
}



// ========================================
// 科目データ取得
// ========================================

export function getDiagnosticSubject(
  subjectId
) {

  return (
    diagnosticSubjects[
      subjectId
    ] ||
    null
  );

}
