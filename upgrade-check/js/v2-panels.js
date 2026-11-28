import { activeEnvironment, readScoped } from "./core/storage.js";
import { studySubjects } from "./data/subjects.js";
import { syncGameProgress } from "./core/v2-game.js";

const root = document.querySelector(".v2-shell");
if (root) {
  const state = syncGameProgress();
  const subjects = Object.values(studySubjects);
  const theme = { math:["数学","遺跡の謎","#ffb84d"], english:["英語","風の旅路","#68d7ff"], public:["公共","ひかりの街","#c77dff"], geography:["地理","大陸の記憶","#65e6a1"], history:["歴史","時代の回廊","#ff7e9d"], science:["科学と人間生活","発見の研究所","#ffd166"], biology:["生物基礎","生命の森","#9be15d"] };
  const cards = subjects.map(subject => {
    const total = Object.keys(subject.curriculum || {}).length;
    const progress = readScoped(activeEnvironment(), `studyProgress_${subject.id}`, {});
    const learned = Object.values(progress || {}).filter(item => item?.attempts > 0).length;
    const percent = total ? Math.round(learned / total * 100) : 0;
    const t = theme[subject.id] || [subject.name, "冒険の地図", "#c8f45b"];
    return `<a class="map-node" href="./adventure.html?view=map&amp;subject=${encodeURIComponent(subject.id)}" style="--accent:${t[2]}"><span class="map-icon">✦</span><span><strong>${t[0]}</strong><small>${t[1]} · ${learned}/${total}単元</small></span><b>${percent}%</b></a>`;
  }).join("");
  const badges = [{id:"first-step",label:"はじめの一歩",icon:"◈"},{id:"first-review",label:"初めての復習",icon:"↺"},{id:"units-10",label:"10単元達成",icon:"◆"},{id:"first-mock",label:"初めての模試",icon:"★"},{id:"all-subjects",label:"全科目の旅",icon:"✦"}];
  const badgeHtml = badges.map(b => `<span class="badge-chip ${state.badges?.includes(b.id) ? "is-earned" : ""}"><i>${b.icon}</i>${b.label}</span>`).join("");
  const panel = document.createElement("section"); panel.className = "v2-adventure-panel"; panel.innerHTML = `<div class="panel-heading"><div><p class="eyebrow">ADVENTURE MAP</p><h2>7つの世界を旅する</h2></div><a href="#growth-record">記録を見る</a></div><div class="map-list">${cards}</div><div class="v2-lower-panels"><div id="growth-record" class="record-panel"><p class="eyebrow">GROWTH RECORD</p><strong>${state.completed || 0}</strong><span>完了した学習</span><div class="record-meta">獲得XP <b>${state.xp || 0}</b> ・ バッジ <b>${state.badges?.length || 0}</b></div></div><div class="record-panel"><p class="eyebrow">COLLECTION</p><strong>${state.collections?.length || 0}</strong><span>集めた旅のアイテム</span><div class="collection-dots">${(state.collections || []).slice(0,7).map(() => "✦").join("") || "まだ旅は始まったばかり"}</div></div></div><div class="badge-row"><p class="eyebrow">BADGES</p>${badgeHtml}</div></section>`;
  const nav = root.querySelector(".v2-bottom-nav");
  if (nav && nav.parentElement === root) root.insertBefore(panel, nav);
  else root.appendChild(panel);
}
