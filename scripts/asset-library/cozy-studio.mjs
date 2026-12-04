import { box, colors, rod, round, asset } from './industrial-layout.mjs';
import { writeFamily } from './render.mjs';

const palette = colors({
  plankBase: ['#855333', 'wood'],
  plankCaramel: ['#b87948', 'wood'],
  plankHoney: ['#c58b55', 'wood'],
  plankGold: ['#d49a60', 'wood'],
  grain: ['#a5683f', 'wood'],
  oak: ['#bb8759', 'wood'],
  darkOak: ['#734a35', 'wood'],
  linen: ['#e8ceb0'],
  linenShadow: ['#cdaa89'],
  russet: ['#b5664b'],
  russetLight: ['#d78767'],
  porcelain: ['#e5b478'],
  brass: ['#b89653', 'metal'],
  soil: ['#5b4132'],
  stem: ['#536644'],
  leaf: ['#6f8b53'],
  leafLight: ['#9db66a'],
  leafDark: ['#405d44'],
  bookGreen: ['#5c7b69'],
  bookRed: ['#9b4e46'],
  paper: ['#e1c69b'],
});

function makeAsset(id, category, ops, options = {}) {
  const names = new Set(ops.map(op => op.material));
  const materials = Object.fromEntries([...names].sort().map(name => [name, palette[name]]));
  return { ...asset(id, category, 32, materials, ops), ...options };
}

const plankRows = [
  ['plankCaramel', 9, 'plankHoney'],
  ['plankGold', 20, 'plankCaramel'],
  ['plankHoney', 13, 'plankGold'],
  ['plankCaramel', 24, 'plankHoney'],
];
const honeyPlanks = [
  box(0, 0, 0, 31, 31, 0, 'plankBase'),
  ...plankRows.flatMap(([left, seam, right], row) => {
    const y = row * 8 + 1;
    return [
      box(0, y, 0, seam - 1, y + 6, 0, left),
      box(seam + 1, y, 0, 31, y + 6, 0, right),
      rod(2 + row, y + 2, 0, seam - 3, y + 2, 0, 'grain'),
      rod(seam + 3, y + 4, 0, 29, y + 4, 0, 'grain'),
    ];
  }),
];

const linenPartition = [
  box(2, 13, 3, 29, 17, 37, 'linen'),
  box(2, 13, 3, 29, 17, 12, 'linenShadow'),
  ...[2, 28].map(x => box(x, 12, 0, x + 1, 18, 39, 'darkOak')),
  ...[4, 12, 38].map(z => box(2, 12, z, 29, 18, z + 1, 'oak')),
  ...[5, 25].map(x => box(x, 7, 0, x + 2, 22, 1, 'darkOak')),
  ...[8, 14, 20].map(x => box(x, 17, 13, x, 17, 36, 'linenShadow')),
];

const teaTable = [
  ...[6, 25].flatMap(x => [8, 23].map(y => rod(
    x + (x < 16 ? -1 : 1), y + (y < 16 ? -1 : 1), 0, x, y, 14, 'darkOak',
  ))),
  box(5, 7, 13, 26, 24, 14, 'darkOak'),
  box(4, 6, 15, 27, 25, 16, 'oak'),
  box(5, 5, 15, 26, 26, 16, 'oak'),
  rod(8, 9, 16, 19, 9, 16, 'grain'),
  rod(11, 22, 16, 24, 22, 16, 'plankGold'),
  box(12, 25, 15, 19, 26, 15, 'darkOak'),
];

const readingChair = [
  ...[7, 24].flatMap(x => [8, 23].map(y => rod(
    x + (x < 16 ? -1 : 1), y + (y < 16 ? -1 : 1), 0, x, y, 13, 'darkOak',
  ))),
  box(6, 7, 12, 25, 24, 14, 'oak'),
  box(8, 9, 15, 23, 23, 17, 'russet'),
  box(9, 10, 17, 22, 22, 17, 'russetLight'),
  ...[7, 24].map(x => rod(x, 8, 14, x, 6, 32, 'darkOak')),
  box(7, 6, 27, 24, 8, 32, 'oak'),
  box(9, 8, 23, 22, 10, 29, 'russet'),
  box(10, 10, 24, 21, 10, 28, 'russetLight'),
];

const parchmentLamp = [
  round(14, 16, 0, 2, 7, 'brass'),
  round(14, 16, 2, 37, 1, 'darkOak'),
  rod(14, 16, 36, 21, 16, 42, 'brass'),
  rod(21, 16, 42, 23, 15, 42, 'brass'),
  round(23, 15, 32, 34, 7, 'linenShadow'),
  round(23, 15, 35, 37, 6, 'linen'),
  round(23, 15, 38, 40, 5, 'linen'),
  round(23, 15, 41, 42, 4, 'linen'),
  round(23, 15, 43, 44, 2, 'brass'),
  box(8, 17, 3, 10, 18, 3, 'darkOak'),
];

const windowPlanter = [
  box(7, 10, 0, 24, 22, 1, 'darkOak'),
  box(6, 9, 2, 25, 23, 8, 'russet'),
  box(5, 8, 8, 26, 24, 9, 'russetLight'),
  box(7, 10, 9, 24, 22, 9, 'soil'),
  rod(10, 17, 9, 8, 18, 27, 'stem'),
  rod(17, 15, 9, 19, 11, 32, 'stem'),
  rod(22, 20, 9, 24, 20, 24, 'stem'),
  rod(9, 18, 20, 6, 20, 25, 'leafDark'),
  rod(10, 17, 17, 14, 19, 23, 'leaf'),
  rod(18, 13, 24, 13, 12, 29, 'leaf'),
  rod(19, 13, 26, 24, 10, 31, 'leafLight'),
  rod(22, 20, 17, 26, 23, 23, 'leafDark'),
  round(7, 20, 23, 24, 2, 'leafDark'),
  round(13, 19, 21, 22, 2, 'leaf'),
  round(13, 12, 28, 29, 2, 'leaf'),
  round(24, 10, 30, 31, 2, 'leafLight'),
  round(26, 23, 21, 22, 2, 'leafDark'),
  round(8, 18, 26, 28, 2, 'leafLight'),
  round(19, 11, 30, 32, 2, 'leaf'),
  round(24, 20, 23, 25, 2, 'leaf'),
];

const bookCaddy = [
  box(4, 7, 0, 27, 24, 2, 'darkOak'),
  box(4, 7, 3, 6, 24, 27, 'oak'),
  box(25, 7, 3, 27, 24, 27, 'oak'),
  box(7, 7, 3, 24, 8, 26, 'darkOak'),
  ...[3, 13, 27].map(z => box(4, 7, z, 27, 24, z + 1, 'oak')),
  box(8, 11, 5, 10, 21, 11, 'bookGreen'),
  box(11, 11, 5, 14, 22, 12, 'bookRed'),
  box(15, 12, 5, 17, 21, 10, 'linenShadow'),
  box(19, 11, 5, 23, 22, 8, 'porcelain'),
  box(8, 12, 15, 16, 21, 17, 'bookRed'),
  box(9, 13, 17, 15, 21, 19, 'paper'),
  round(21, 17, 15, 21, 3, 'porcelain'),
  round(21, 17, 21, 21, 1, 'darkOak'),
];

await writeFamily('cozy-studio', [
  makeAsset('floor-cozy-studio-honey-planks', 'architecture', honeyPlanks,
    { layer: 'floor', outlineMode: 'none' }),
  makeAsset('cozy-studio-linen-partition', 'architecture', linenPartition),
  makeAsset('table-cozy-studio-tea-table', 'furniture', teaTable),
  makeAsset('cozy-studio-reading-chair', 'furniture', readingChair),
  makeAsset('cozy-studio-parchment-lamp', 'decor', parchmentLamp),
  makeAsset('cozy-studio-window-planter', 'decor', windowPlanter),
  makeAsset('cozy-studio-book-caddy', 'furniture', bookCaddy),
]);
