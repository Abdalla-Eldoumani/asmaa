// Which sheet of marbled paper a name has.
//
// Al-Halimi sorts the names under five beliefs, and al-Bayhaqi has chapters for each of them
// (al-Asma' was-Sifat 1/35, https://shamela.ws/book/9270/17). Every belief has its own pattern here.
// A name is written as [number, page, page on Shamela], in the order of those chapters.
import { namesData } from './names.js?v=6';

export const pigments = {
    lampblack: '#2a2a29',
    indigo: '#34506e',
    ochre: '#a64837',
    lac: '#8f2c37',
    orpiment: '#d9a83c',
    verdigris: '#6f9482',
    lead: '#ece4d4',
    // the ones above, thinned with white lead
    sky: '#819dab',
    blue: '#54748f',
    rose: '#c98d7f',
    mint: '#97bba6',
    buff: '#dcc08a',
    teal: '#3f6f80',
    orange: '#c4603f'
};

// The dyed papers the ink goes on. The name is written on the same paper.
export const papers = {
    sky: '#d3dcde',
    rose: '#ecd9cd',
    straw: '#ece0c2',
    pistachio: '#dbe0c8',
    smoke: '#dad6cc'
};

// A mix is the order in which the colours go on the water.
export const groups = [
    {
        id: 'exists',
        pattern: 'bulbul',
        leaf: 18,
        names: [[73, '1/37', 19], [74, '1/37', 19], [96, '1/43', 25], [51, '1/43', 25], [75, '1/44', 26], [97, '1/46', 27]],
        mixes: [['lampblack', 'orpiment', 'orange', 'teal'], ['lampblack', 'teal', 'orange', 'orpiment']]
    },
    {
        id: 'one',
        pattern: 'sal',
        leaf: 28,
        names: [[66, '1/48', 28], [36, '1/51', 31]],
        mixes: [['indigo', 'lead', 'blue', 'sky'], ['indigo', 'sky', 'lead', 'blue']]
    },
    {
        id: 'made',
        pattern: 'tarakli',
        leaf: 35,
        names: [
            [62, '1/56', 36], [69, '1/63', 39], [46, '1/64', 40], [41, '1/68', 42], [95, '1/68', 42], [12, '1/70', 43],
            [11, '1/72', 44], [13, '1/78', 49], [70, '1/80', 51], [3, '1/80', 51], [84, '1/87', 56], [9, '1/87', 56]
        ],
        mixes: [['lampblack', 'lead', 'lac', 'mint'], ['lampblack', 'mint', 'lead', 'lac'], ['lac', 'lead', 'lampblack', 'mint']]
    },
    {
        id: 'unlike',
        pattern: 'gelgit',
        leaf: 58,
        // al-Mâjid isn't in the chapters, so it follows al-Majîd, which has the same root
        names: [
            [67, '1/90', 58], [33, '1/92', 60], [8, '1/94', 61], [78, '1/96', 62], [76, '1/96', 62], [37, '1/98', 63],
            [5, '1/99', 64], [88, '1/101', 65], [4, '1/105', 69], [48, '1/110', 73], [65], [45, '1/114', 75],
            [64, '1/115', 76], [57, '1/115', 76], [53, '1/115', 76], [54, '1/115', 76], [26, '1/119', 79], [27, '1/121', 81],
            [19, '1/121', 81], [31, '1/125', 83], [50, '1/125', 83], [40, '1/126', 84]
        ],
        mixes: [
            ['lampblack', 'lead', 'indigo', 'verdigris'], ['indigo', 'lead', 'verdigris', 'orpiment'],
            ['lampblack', 'verdigris', 'lead', 'sky'], ['indigo', 'mint', 'lead', 'blue']
        ],
        sprinkled: true
    },
    {
        id: 'runs',
        pattern: 'battal',
        leaf: 85,
        names: [
            [63, '1/128', 85], [1, '1/132', 90], [2, '1/132', 90], [32, '1/141', 97], [42, '1/142', 98], [99, '1/147', 102],
            [82, '1/147', 102], [14, '1/150', 104], [34, '1/150', 105], [83, '1/153', 107], [68, '1/153', 107], [56, '1/159', 115],
            [15, '1/161', 116], [18, '1/161', 116], [30, '1/164', 118], [6, '1/164', 118], [7, '1/164', 118], [20, '1/168', 122],
            [21, '1/168', 122], [39, '1/170', 124], [17, '1/171', 125], [44, '1/172', 126], [55, '1/172', 126], [77, '1/172', 126],
            [38, '1/176', 128], [35, '1/178', 129], [79, '1/178', 129], [10, '1/181', 133], [58, '1/184', 135], [59, '1/184', 135],
            [60, '1/184', 135], [61, '1/184', 135], [91, '1/187', 137], [92, '1/187', 137], [16, '1/188', 138], [90, '1/190', 139],
            [22, '1/191', 140], [23, '1/191', 140], [43, '1/193', 141], [80, '1/193', 141], [47, '1/197', 144], [29, '1/198', 145],
            [28, '1/198', 145], [86, '1/198', 146], [93, '1/200', 147], [98, '1/201', 148], [94, '1/201', 148], [87, '1/208', 154],
            [49, '1/208', 154], [71, '1/208', 154], [72, '1/208', 154], [24, '1/211', 157], [25, '1/211', 157], [52, '1/211', 157],
            [81, '1/214', 162], [89, '1/214', 162], [85, '1/225', 170]
        ],
        mixes: [
            ['lampblack', 'orpiment', 'ochre', 'indigo'], ['lampblack', 'indigo', 'orpiment', 'ochre'],
            ['lampblack', 'ochre', 'orpiment', 'sky'], ['lampblack', 'lead', 'indigo', 'lac'],
            ['lampblack', 'indigo', 'ochre', 'lead'], ['lampblack', 'indigo', 'lead', 'rose'],
            ['lampblack', 'indigo', 'lac', 'buff']
        ]
    }
];

export const groupOf = number => groups.find(group => group.names.some(([n]) => n === number));

const PAPERS = Object.keys(papers);

// One sheet for each name, in the order of the list. Two names that are said together share a double one.
export const sheets = [];
{
    const used = new Set();
    const nth = {};
    for (const { number, pairedWith } of namesData) {
        if (used.has(number)) continue;
        const numbers = pairedWith?.number ? [number, pairedWith.number] : [number];
        numbers.forEach(n => used.add(n));
        const group = groupOf(number);
        const k = nth[group.id] = (nth[group.id] ?? -1) + 1;
        sheets.push({
            id: number,
            numbers,
            double: Boolean(pairedWith),
            group,
            mix: group.mixes[k % group.mixes.length],
            paper: PAPERS[(number * 3 + k) % PAPERS.length],
            sprinkle: group.sprinkled && k % 2 === 0 ? 1.1 : 0
        });
    }
}

// A phone shows two in a row. Where a double one comes too early for that, the sheet before it has the row to itself.
{
    let place = 0;
    sheets.forEach((sheet, i) => {
        place += sheet.double ? 2 : 1;
        sheet.wide = place % 2 === 1 && Boolean(sheets[i + 1]?.double);
        if (sheet.wide) place++;
    });
}

export const sheetOf = number => sheets.find(sheet => sheet.numbers.includes(number));
