/**
 * 공개 뜨개 도구(계산기·변환표·약어 사전)의 메타와 참고 데이터를 보관한다.
 */

export type PublicToolMeta = {
  slug: "gauge" | "yarn" | "needles" | "abbreviations";
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
};

export const PUBLIC_TOOLS: PublicToolMeta[] = [
  {
    slug: "gauge",
    href: "/tools/gauge",
    title: "게이지·코수/단수 계산기",
    shortTitle: "게이지 계산기",
    description:
      "10cm 게이지로 목표 너비·길이에 필요한 코수와 단수를 계산하고, 내 게이지와 도안 게이지 차이를 비교합니다.",
    badge: "계산기",
  },
  {
    slug: "yarn",
    href: "/tools/yarn",
    title: "필요 실(볼·미터) 계산기",
    shortTitle: "필요 실 계산기",
    description:
      "도안 총 미터(또는 야드)와 사용할 실 1볼의 길이·무게를 입력해 여유분 포함 필요 볼 수를 구합니다.",
    badge: "계산기",
  },
  {
    slug: "needles",
    href: "/tools/needles",
    title: "대바늘·코바늘 호수 변환표",
    shortTitle: "바늘 호수 변환표",
    description:
      "mm, US, 한국/일본 호수를 한눈에 비교하고 검색할 수 있는 바늘 호수 변환표입니다.",
    badge: "변환표",
  },
  {
    slug: "abbreviations",
    href: "/tools/abbreviations",
    title: "영문 뜨개 도안 약어 사전",
    shortTitle: "영문 약어 사전",
    description:
      "k2tog, ssk, M1L, yo 등 영문 대바늘·코바늘 도안에서 자주 나오는 약어를 한글 뜻과 함께 찾습니다.",
    badge: "사전",
  },
];

export type NeedleSizeRow = {
  mm: string;
  us: string;
  jpKr: string;
  type: "knitting" | "crochet";
  yarnWeight: string;
};

export const NEEDLE_SIZES: NeedleSizeRow[] = [
  { mm: "2.0", us: "0", jpKr: "0호", type: "knitting", yarnWeight: "레이스(Lace)" },
  { mm: "2.25", us: "1", jpKr: "1호 (2.4mm)", type: "knitting", yarnWeight: "레이스~핑거링" },
  { mm: "2.5", us: "1.5", jpKr: "1~2호", type: "knitting", yarnWeight: "핑거링(Fingering)" },
  { mm: "2.75", us: "2", jpKr: "2호 (2.7mm)", type: "knitting", yarnWeight: "핑거링(양말실)" },
  { mm: "3.0", us: "2.5", jpKr: "3호", type: "knitting", yarnWeight: "핑거링~스포츠" },
  { mm: "3.25", us: "3", jpKr: "4호 (3.3mm)", type: "knitting", yarnWeight: "스포츠(Sport)" },
  { mm: "3.5", us: "4", jpKr: "5호 (3.6mm)", type: "knitting", yarnWeight: "스포츠~DK" },
  { mm: "3.75", us: "5", jpKr: "5~6호", type: "knitting", yarnWeight: "DK" },
  { mm: "4.0", us: "6", jpKr: "6호 (3.9mm)", type: "knitting", yarnWeight: "DK" },
  { mm: "4.5", us: "7", jpKr: "8호", type: "knitting", yarnWeight: "DK~워스티드" },
  { mm: "5.0", us: "8", jpKr: "10호 (5.1mm)", type: "knitting", yarnWeight: "워스티드(Worsted)" },
  { mm: "5.5", us: "9", jpKr: "11호 (5.4mm)", type: "knitting", yarnWeight: "워스티드~아란" },
  { mm: "6.0", us: "10", jpKr: "13호", type: "knitting", yarnWeight: "아란(Aran)" },
  { mm: "6.5", us: "10.5", jpKr: "15호 (6.6mm)", type: "knitting", yarnWeight: "벌키(Bulky)" },
  { mm: "7.0", us: "-", jpKr: "7mm", type: "knitting", yarnWeight: "벌키(Bulky)" },
  { mm: "8.0", us: "11", jpKr: "8mm", type: "knitting", yarnWeight: "벌키~수퍼벌키" },
  { mm: "9.0", us: "13", jpKr: "9mm", type: "knitting", yarnWeight: "수퍼벌키(Super Bulky)" },
  { mm: "10.0", us: "15", jpKr: "10mm", type: "knitting", yarnWeight: "수퍼벌키(Super Bulky)" },
  { mm: "2.0", us: "-", jpKr: "2/0호", type: "crochet", yarnWeight: "레이스~가느다란 면실" },
  { mm: "2.3", us: "B-1", jpKr: "3/0호", type: "crochet", yarnWeight: "레이스~핑거링" },
  { mm: "2.5", us: "C-2", jpKr: "4/0호", type: "crochet", yarnWeight: "핑거링(소품·인형)" },
  { mm: "3.0", us: "D-3", jpKr: "5/0호", type: "crochet", yarnWeight: "스포츠~면실" },
  { mm: "3.5", us: "E-4", jpKr: "6/0호", type: "crochet", yarnWeight: "DK(가방·수세미)" },
  { mm: "4.0", us: "G-6", jpKr: "7/0호", type: "crochet", yarnWeight: "DK~워스티드" },
  { mm: "4.5", us: "7", jpKr: "7.5/0호", type: "crochet", yarnWeight: "워스티드" },
  { mm: "5.0", us: "H-8", jpKr: "8/0호", type: "crochet", yarnWeight: "워스티드~아란" },
  { mm: "5.5", us: "I-9", jpKr: "9/0호", type: "crochet", yarnWeight: "아란" },
  { mm: "6.0", us: "J-10", jpKr: "10/0호", type: "crochet", yarnWeight: "아란~벌키" },
  { mm: "7.0", us: "-", jpKr: "7mm", type: "crochet", yarnWeight: "벌키(러그·가방)" },
  { mm: "8.0", us: "L-11", jpKr: "8mm", type: "crochet", yarnWeight: "수퍼벌키" },
];

export type AbbreviationEntry = {
  abbr: string;
  english: string;
  korean: string;
  category: "basic" | "increase" | "decrease" | "technique" | "crochet";
  note: string;
};

export const KNITTING_ABBREVIATIONS: AbbreviationEntry[] = [
  { abbr: "CO", english: "Cast On", korean: "코 잡기", category: "basic", note: "작품을 시작할 때 바늘에 첫 코를 만듭니다." },
  { abbr: "BO", english: "Bind Off", korean: "코 막기", category: "basic", note: "작품을 마무리하며 코가 풀리지 않게 덮어 씌웁니다." },
  { abbr: "k", english: "Knit", korean: "겉뜨기", category: "basic", note: "k4는 겉뜨기 4코를 뜻합니다." },
  { abbr: "p", english: "Purl", korean: "안뜨기", category: "basic", note: "p2는 안뜨기 2코를 뜻합니다." },
  { abbr: "st(s)", english: "Stitch(es)", korean: "코", category: "basic", note: "남은 코 수나 반복 코 수를 표기합니다." },
  { abbr: "RS / WS", english: "Right Side / Wrong Side", korean: "겉면 / 안면", category: "basic", note: "작품의 바깥쪽 면(RS)과 안쪽 면(WS)을 구분합니다." },
  { abbr: "BOR", english: "Beginning of Round", korean: "원통뜨기 시작점", category: "basic", note: "원통뜨기에서 한 단이 시작되는 마커 위치입니다." },
  { abbr: "pm / sm", english: "Place Marker / Slip Marker", korean: "마커 걸기 / 마커 넘기기", category: "basic", note: "무늬나 늘림 위치를 표시하기 위해 마커를 걸거나 그대로 옮깁니다." },
  { abbr: "rep", english: "Repeat", korean: "반복", category: "basic", note: "*...* 구간의 무늬를 지정 횟수만큼 반복합니다." },
  { abbr: "yo", english: "Yarn Over", korean: "바늘비우기(실 걸기)", category: "increase", note: "실을 바늘에 한 번 감아 구멍을 만들며 1코를 늘립니다." },
  { abbr: "M1L", english: "Make 1 Left", korean: "왼쪽으로 코 늘리기", category: "increase", note: "두 코 사이 가로실을 앞에서 뒤로 찔러 걸고 뒤쪽 다리로 겉뜨기합니다." },
  { abbr: "M1R", english: "Make 1 Right", korean: "오른쪽으로 코 늘리기", category: "increase", note: "두 코 사이 가로실을 뒤에서 앞으로 찔러 걸고 앞쪽 다리로 겉뜨기합니다." },
  { abbr: "kfb", english: "Knit Front and Back", korean: "한 코에서 두 코 늘리기", category: "increase", note: "한 코의 앞다리와 뒷다리를 차례로 겉뜨기해 1코를 늘립니다." },
  { abbr: "k2tog", english: "Knit 2 Together", korean: "오른쪽 2코 모아뜨기", category: "decrease", note: "두 코를 한꺼번에 겉뜨기해 오른쪽으로 기우는 줄임을 만듭니다." },
  { abbr: "ssk", english: "Slip, Slip, Knit", korean: "왼쪽 2코 모아뜨기", category: "decrease", note: "두 코를 각각 겉뜨기 방향으로 걸러 옮긴 뒤 함께 겉뜨기해 왼쪽으로 기웁니다." },
  { abbr: "p2tog", english: "Purl 2 Together", korean: "안뜨기 2코 모아뜨기", category: "decrease", note: "두 코를 한꺼번에 안뜨기해 1코를 줄입니다." },
  { abbr: "sk2p", english: "Slip 1, K2tog, Pass slipped stitch over", korean: "3코 모아뜨기(2코 줄임)", category: "decrease", note: "1코 거르고 2코 모아뜬 뒤 걸렀던 코를 덮어 씌워 2코를 줄입니다." },
  { abbr: "sl", english: "Slip", korean: "걸러뜨기", category: "technique", note: "뜨지 않고 왼쪽 바늘에서 오른쪽 바늘로 코를 그대로 옮깁니다." },
  { abbr: "wyif / wyib", english: "With Yarn in Front / Back", korean: "실을 앞으로 / 뒤로 두고", category: "technique", note: "걸러뜨기할 때 실이 위치해야 하는 방향을 지정합니다." },
  { abbr: "ktbl", english: "Knit Through Back Loop", korean: "꼬아뜨기(겉뜨기)", category: "technique", note: "코의 뒤쪽 다리를 찔러 겉뜨기해 코가 꼬이도록 만듭니다." },
  { abbr: "GSR", english: "German Short Rows", korean: "독일식 경사뜨기", category: "technique", note: "목둘레·어깨 등 입체감을 줄 때 되돌아가며 이중 코를 만드는 기법입니다." },
  { abbr: "PU", english: "Pick Up (and knit)", korean: "코 줍기", category: "technique", note: "넥밴드나 버튼밴드를 뜨기 위해 가장자리에서 새 코를 주워 올립니다." },
  { abbr: "ch", english: "Chain", korean: "사슬뜨기", category: "crochet", note: "코바늘의 기초가 되는 사슬 코입니다." },
  { abbr: "sc", english: "Single Crochet (US)", korean: "짧은뜨기", category: "crochet", note: "미국식 표기 기준 짧은뜨기입니다. 영국식(UK)에서는 dc로 씁니다." },
  { abbr: "hdc", english: "Half Double Crochet (US)", korean: "긴뜨기", category: "crochet", note: "짧은뜨기와 한길긴뜨기 사이의 높이입니다." },
  { abbr: "dc", english: "Double Crochet (US)", korean: "한길긴뜨기", category: "crochet", note: "미국식 표기 기준 한길긴뜨기입니다." },
  { abbr: "sl st", english: "Slip Stitch", korean: "빼뜨기", category: "crochet", note: "단을 이어 붙이거나 높이를 주지 않고 이동할 때 씁니다." },
  { abbr: "inc / dec", english: "Increase / Decrease", korean: "코 늘리기 / 코 줄이기", category: "crochet", note: "코바늘 인형·소품 도안에서 한 코에 2코 넣기(inc) 또는 2코 모아뜨기(dec)를 뜻합니다." },
];
