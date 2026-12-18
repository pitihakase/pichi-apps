// この工事の製品の一覧。黒板カメラ（index.html）と写真の集計（shukei.html）の両方が、ここを読む。
// d = 製品番号（黒板と写真の名前に使う）、z = 図面（検索と写真の中の情報にだけ使う）、need = 撮る枚数
// 本番では製品一覧（240本）に差し替える。いまは製品一覧の画面から写した10本
window.KOKUBAN_PROJECT = {
  name: 'サイトPC',
  drawings: [
    { d: '10CX28Y00A', z: 'C7', need: 3 }, { d: '10CX28Y00B', z: 'C7', need: 3 },
    { d: '10CX28Y01A', z: 'C6', need: 3 }, { d: '10CX28Y01B', z: 'C6', need: 3 },
    { d: '10CX28Y02A', z: 'C6', need: 3 }, { d: '10CX28Y02B', z: 'C6', need: 3 },
    { d: '10CX28Y03A', z: 'C6', need: 3 }, { d: '10CX28Y03B', z: 'C6', need: 3 },
    { d: '10CX28Y04A', z: 'C6', need: 3 }, { d: '10CX28Y04B', z: 'C6', need: 3 }
  ]
};
