export const art = (group, id) => new URL(`../assets/v2/${group}/${id}.webp`, import.meta.url).href;
export const icon = name => `<svg class="ui-icon" width="24" height="24" aria-hidden="true" focusable="false"><use href="./assets/v2/icons/ui.svg#${name}"></use></svg>`;
export const officialCat = "./assets/adventurer-cat.png";
export const worldColors = {
  math: "#FFE477", english: "#75CCFF", public: "#B9ADEE", geography: "#5FE3BA",
  history: "#FF91A6", science: "#F9CF6B", biology: "#A4D97D"
};
export const treasures = {
  math: ["crystal", "星のクリスタル"], english: ["compass", "羅針盤"], public: ["coins", "金貨の袋"],
  geography: ["key", "宝石の鍵"], history: ["hourglass", "時の砂時計"],
  science: ["potion", "魔法の薬瓶"], biology: ["book", "魔法の書"]
};
