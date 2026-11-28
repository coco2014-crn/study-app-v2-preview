const SVG_NS = "http://www.w3.org/2000/svg";
function makeSvg(title, labels) { const svg = document.createElementNS(SVG_NS, "svg"); svg.setAttribute("viewBox", "0 0 360 150"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", title); const bg = document.createElementNS(SVG_NS, "rect"); bg.setAttribute("width", "360"); bg.setAttribute("height", "150"); bg.setAttribute("rx", "12"); bg.setAttribute("fill", "#eef6ff"); svg.append(bg); labels.forEach((label, i) => { const text = document.createElementNS(SVG_NS, "text"); text.setAttribute("x", String(20 + (i % 3) * 115)); text.setAttribute("y", String(45 + Math.floor(i / 3) * 45)); text.setAttribute("fill", "#183b56"); text.setAttribute("font-size", "16"); text.textContent = label; svg.append(text); }); return svg; }
export const diagrams = {
  numberLine: () => makeSvg("数直線", ["−1", "0", "1", "← 小さい", "大きい →"]), quadratic: () => makeSvg("二次関数", ["y", "x", "頂点", "軸", "放物線"]), trig: () => makeSvg("三角比", ["斜辺", "対辺", "隣辺", "sin", "cos"]), boxplot: () => makeSvg("箱ひげ図", ["最小", "Q1", "中央値", "Q3", "最大"]), englishText: () => makeSvg("案内文", ["日時", "場所", "対象", "持ち物", "注意"]), timetable: () => makeSvg("時刻表", ["8:00", "9:15", "10:30", "出発", "到着"]), civics: () => makeSvg("三権分立", ["立法", "行政", "司法", "相互に抑制", "国民"]), supplyDemand: () => makeSvg("需要と供給", ["価格", "需要", "供給", "均衡", "数量"]), geography: () => makeSvg("地図資料", ["北", "緯度", "経度", "凡例", "縮尺"]), climate: () => makeSvg("雨温図", ["気温", "降水量", "1月", "7月", "単位"]), population: () => makeSvg("人口ピラミッド", ["年少", "生産年齢", "老年", "男", "女"]), history: () => makeSvg("歴史年表", ["背景", "出来事", "結果", "変化", "継続"]), causality: () => makeSvg("因果関係", ["背景", "原因", "出来事", "結果", "影響"]), science: () => makeSvg("実験の流れ", ["問い", "条件", "測定", "結果", "考察"]), light: () => makeSvg("光の反射", ["入射光", "法線", "反射光", "入射角", "反射角"]), biology: () => makeSvg("生物の関係", ["DNA", "細胞", "体", "環境", "生態系"]), dna: () => makeSvg("DNA情報", ["DNA", "RNA", "アミノ酸", "タンパク質", "形質"]), cell: () => makeSvg("細胞", ["核", "細胞膜", "細胞質", "葉緑体", "ミトコンドリア"]), ecosystem: () => makeSvg("生態系", ["生産者", "消費者", "分解者", "物質循環", "エネルギー"])
};

function plot(title, marks) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 360 180");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", title);
  for (const [tag, attributes, label] of marks) {
    const mark = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attributes)) mark.setAttribute(key, String(value));
    if (label) mark.textContent = label;
    svg.append(mark);
  }
  return svg;
}
const line = (x1, y1, x2, y2) => ["line", { x1, y1, x2, y2, stroke: "#183b56", "stroke-width": 2 }];
const label = (x, y, text) => ["text", { x, y, fill: "#183b56", "font-size": 15, "text-anchor": "middle" }, text];
diagrams.numberLine = () => plot("数直線。2から6引くとマイナス4", [
  line(24, 92, 336, 92),
  ...Array.from({ length: 9 }, (_, i) => [line(36 + i * 36, 84, 36 + i * 36, 100), label(36 + i * 36, 124, String(i - 4))]).flat(),
  line(252, 64, 36, 64), line(36, 64, 46, 57), line(36, 64, 46, 71),
  label(144, 49, "2から左に6")
]);
diagrams.quadratic = () => plot("y＝2(x−4)²＋3 の放物線。頂点は(4,3)", [
  line(32, 148, 330, 148), line(40, 155, 40, 16), label(340, 153, "x"), label(40, 12, "y"),
  ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [line(40 + i * 44, 145, 40 + i * 44, 151), label(40 + i * 44, 170, String(i))]),
  ...[3, 5, 11].flatMap(y => [line(36, 148 - y * 10, 44, 148 - y * 10), label(20, 153 - y * 10, String(y))]),
  ["path", { d: "M128 38 Q216 198 304 38", fill: "none", stroke: "#1769aa", "stroke-width": 2 }],
  ["circle", { cx: 216, cy: 118, r: 4, fill: "#1769aa" }], label(255, 109, "(4, 3)")
]);
diagrams.trig = () => plot("直角三角形。角θの対辺5、隣辺12、斜辺13", [
  line(42, 126, 282, 126), line(282, 126, 282, 26), line(42, 126, 282, 26),
  line(268, 126, 268, 112), line(268, 112, 282, 112),
  label(162, 151, "隣辺 12"), label(319, 82, "対辺 5"), label(148, 64, "斜辺 13"), label(89, 120, "θ")
]);
diagrams.boxplot = () => plot("学習用箱ひげ図。最小0、第1四分位数2、中央値4、第3四分位数7、最大10点", [
  line(30, 123, 330, 123), label(312, 171, "得点（点）"),
  ...Array.from({ length: 11 }, (_, i) => [line(30 + i * 30, 119, 30 + i * 30, 128), label(30 + i * 30, 149, String(i))]).flat(),
  line(30, 62, 90, 62), line(240, 62, 330, 62), line(30, 52, 30, 72), line(330, 52, 330, 72),
  ["rect", { x: 90, y: 46, width: 150, height: 32, fill: "#eef6ff", stroke: "#183b56", "stroke-width": 2 }],
  line(150, 46, 150, 78), label(90, 35, "Q1"), label(150, 35, "中央値"), label(240, 35, "Q3")
]);
diagrams.geography = () => plot("学習用の公園地図。展望台は入口の東へ1 km。歩道は北へ回り込む", [
  ["path", { d: "M70 106 Q170 4 270 106", fill: "none", stroke: "#1769aa", "stroke-width": 3 }],
  ["path", { d: "M70 106 H270", stroke: "#183b56", "stroke-width": 2, "stroke-dasharray": "5 4" }],
  ...[70, 270].map(cx => ["circle", { cx, cy: 106, r: 4, fill: "#183b56" }]),
  label(70, 127, "入口"), label(270, 127, "展望台"), label(172, 50, "歩道"),
  line(320, 55, 320, 29), line(320, 29, 315, 35), line(320, 29, 325, 35), label(320, 23, "北"),
  line(70, 149, 170, 149), line(70, 145, 70, 153), line(170, 145, 170, 153),
  label(70, 170, "0"), label(170, 170, "500 m")
]);
diagrams.history = () => plot("1853年の来航から1859年の開港までの年表", [
  line(28, 87, 336, 87),
  ...[[42, "1853", "ペリー来航"], [88, "1854", "和親条約"], [272, "1858", "通商条約"], [318, "1859", "横浜など開港"]]
    .flatMap(([x, year, event], index) => [
      line(x, 82, x, 92), label(x, 111, year),
      label(index === 3 ? 310 : x, index % 2 === 0 ? 63 : 142, event)
    ])
]);
diagrams.cell = () => plot("植物細胞の模式図。外側は細胞壁、内側は細胞膜。内部に核、葉緑体とミトコンドリア", [
  ["rect", { x: 30, y: 24, width: 300, height: 128, rx: 15, fill: "#f1f5f9", stroke: "#183b56", "stroke-width": 4 }],
  ["rect", { x: 38, y: 32, width: 284, height: 112, rx: 12, fill: "#fff", stroke: "#1769aa", "stroke-width": 2 }],
  ["circle", { cx: 92, cy: 88, r: 24, fill: "#eef6ff", stroke: "#1769aa" }],
  ["ellipse", { cx: 181, cy: 88, rx: 37, ry: 20, fill: "#e0f2df", stroke: "#26734d" }],
  ["ellipse", { cx: 266, cy: 85, rx: 23, ry: 14, fill: "#fff2dc", stroke: "#97611a" }],
  label(92, 94, "核"), label(181, 94, "葉緑体"), label(264, 121, "ミトコンドリア"),
  label(74, 17, "細胞壁"), line(74, 19, 74, 24), label(232, 172, "細胞膜"), line(214, 160, 198, 144)
]);
