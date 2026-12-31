/**
 * 공개 가이드에 쓰는 히어로·본문 그림 정보를 보관한다.
 */

export type GuideFigureData = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const HERO_SIZE = { width: 1280, height: 720 } as const;
const INLINE_SIZE = { width: 1152, height: 864 } as const;

/**
 * 히어로 그림 항목을 만든다.
 */
const hero = (file: string, alt: string, caption: string): GuideFigureData => {
  return {
    src: `/guides/${file}`,
    alt,
    caption,
    ...HERO_SIZE,
  };
};

/**
 * 본문 중간 그림 항목을 만든다.
 */
const inline = (file: string, alt: string, caption: string): GuideFigureData => {
  return {
    src: `/guides/${file}`,
    alt,
    caption,
    ...INLINE_SIZE,
  };
};

const GUIDE_HEROES: Record<string, GuideFigureData> = {
  "knitting-slang": hero(
    "knitting-slang-unravel-hero.jpg",
    "린넨 위에 풀리기 시작한 세이지 그린 뜨개와 나무 바늘",
    "푸르시오는 해리 포터의 크루시오를 희화화한 말입니다. 코를 풀고 다음 단을 다시 고르는 주문입니다."
  ),
  "gauge-swatch": hero(
    "gauge-swatch-hero.jpg",
    "린넨 위에 펼친 세이지 그린 게이지 스와치와 나무 자",
    "측정할 면적보다 크게 뜬 스와치. 가장자리가 아니라 안쪽을 재는 것이 기본입니다."
  ),
  "read-yarn-label": hero(
    "read-yarn-label-hero.jpg",
    "라벨이 달린 베리 핑크 실 타래와 나무 대바늘",
    "라벨에는 무게, 길이, 바늘, LOT가 있습니다. 타래에서 바로 떼지 않는 편이 좋습니다."
  ),
  "project-journal": hero(
    "project-journal-hero.jpg",
    "진행 중인 뜨개 작품과 옆에 펼쳐 둔 기록 수첩",
    "단수만이 아니라 실, 바늘, 도안과 다르게 처리한 부분을 같이 남깁니다."
  ),
  "yarn-stash-reset": hero(
    "yarn-stash-reset-hero.jpg",
    "바구니와 나무 상자에 나눠 담은 여러 색의 실 타래",
    "예쁨이 아니라 상태와 미터로 먼저 나누면 재고가 부담으로 남지 않습니다."
  ),
  "pattern-pdf-care": hero(
    "pattern-pdf-care-hero.jpg",
    "태블릿과 출력한 도안, 실이 놓인 작업 책상",
    "원본 파일 한 곳, 뜨는 중 보는 사본 한 곳으로 나누면 잃어버릴 일이 줄어듭니다."
  ),
  "beginner-kit": hero(
    "beginner-kit-hero.jpg",
    "대바늘, 가위, 코 마커, 자와 실이 가지런히 놓인 입문 준비물",
    "첫 작품에 필요한 것만 챙기면 됩니다. 세트부터 모을 필요는 없습니다."
  ),
  "cast-on-first-stitches": hero(
    "cast-on-first-stitches-hero.jpg",
    "린넨 위에서 나무 바늘에 크림색 첫 코를 올린 모습",
    "매듭 하나로 시작해 엄지로 실을 벌리면, 첫 줄의 코가 바늘에 앉습니다."
  ),
  "blocking-finish": hero(
    "blocking-finish-hero.jpg",
    "블로킹 매트 위에 핀으로 고정한 젖은 뜨개 패널",
    "코를 고르게 펴는 과정입니다. 게이지가 크게 어긋난 옷을 한 치수 바꾸는 마법은 아닙니다."
  ),
  "choose-needles": hero(
    "choose-needles-hero.jpg",
    "대바늘, 줄바늘, 코바늘과 실을 린넨 위에 나란히 둔 모습",
    "도구는 도안이 정한 호수와 뜨는 방식에 맞추어 한두 개부터 고릅니다."
  ),
  "english-pattern-basics": hero(
    "english-pattern-basics-hero.jpg",
    "뜨개 기호가 그려진 영문 도안 노트와 세이지 그린 실, 허브티 일러스트",
    "영문 도안은 영어 독해가 아니라 기호와 반복 규칙을 읽는 일에 가깝습니다."
  ),
  "fix-dropped-stitch": hero(
    "fix-dropped-stitch-hero.jpg",
    "코바늘로 빠진 코를 부드럽게 끌어올리는 수채화 일러스트",
    "코가 한두 개 빠졌다고 처음부터 풀 필요는 없어요. 코바늘 하나로 사다리 타듯 살릴 수 있습니다."
  ),
  "yarn-care-wash": hero(
    "yarn-care-wash-hero.jpg",
    "창가 대야에서 미지근한 물에 담가 손세탁하는 니트 스웨터 일러스트",
    "울과 알파카는 비비지 않고 눌러 빨아 눕혀 말리는 것만 지켜도 수명이 훨씬 길어집니다."
  ),
  "top-down-vs-bottom-up": hero(
    "top-down-vs-bottom-up-hero.jpg",
    "탑다운 래글런 스웨터와 바텀업 풀오버의 구조를 비교한 패션 스케치 일러스트",
    "어깨선과 이즈(Ease) 설계에 따라 탑다운과 바텀업 중 어떤 구조가 유리한지 달라집니다."
  ),
  "yarn-substitution-math": hero(
    "yarn-substitution-math-hero.jpg",
    "메리노 울, 모헤어, 면실 타래와 황동 저울, 게이지 스와치 일러스트",
    "대용 실은 무게(g)가 아니라 100g당 미터(m/100g)와 섬유 탄성·드레이프로 맞춰야 실패가 줄어듭니다."
  ),
  "magic-loop-and-short-rows": hero(
    "magic-loop-and-short-rows-hero.jpg",
    "긴 줄바늘로 매직루프를 뜨는 양말과 경사뜨기 곡선 일러스트",
    "매직루프의 래더링 방지와 독일식 경사뜨기(GSR)의 이중 코 처리가 옷과 양말의 완성도를 가릅니다."
  ),
  "needle-types": hero(
    "needle-types-hero.jpg",
    "실과 직선 대바늘, 줄바늘, 양끝바늘, 코바늘을 린넨 위에 나란히 둔 모습",
    "왼쪽부터 실, 직선 대바늘, 줄바늘, 양끝바늘, 코바늘. 생김새가 다른 만큼 잘하는 일도 다릅니다."
  ),
  "things-to-knit": hero(
    "things-to-knit-hero.jpg",
    "린넨 위에 접어 둔 세이지 그린 스웨터, 뜨개 가방, 비니와 장갑",
    "옷, 가방, 모자. 바늘 위의 코가 쌓이면 입고 메고 쓰는 것이 됩니다."
  ),
  "knitwear-care": hero(
    "knitwear-care-hero.jpg",
    "접어 둔 세이지 그린 스웨터와 크림색 비니, 옆에 둔 세제 병과 나무 블록",
    "다 뜬 뒤가 관리의 시작입니다. 접어 두고, 부드럽게 빨고, 눕혀 말립니다."
  ),
  "knitting-vs-crochet": hero(
    "knitting-vs-crochet-hero.jpg",
    "세이지 그린 대바늘 스와치와 코바늘 그래니 스퀘어를 린넨 위에 나란히 둔 모습",
    "왼쪽은 대바늘로 뜬 천, 오른쪽은 코바늘로 뜬 네모. 같은 계열의 실이라도 결이 다릅니다."
  ),
  "winter-scarf-start": hero(
    "winter-scarf-start-hero.jpg",
    "린넨 위에 놓인 크림색 목도리와 나무 대바늘, 작은 실뭉치",
    "바늘에 걸린 채로 목에 둘러 보면, 단을 세기 전에 길이가 충분한지 알 수 있습니다."
  ),
  "cable-one-column": hero(
    "cable-one-column-hero.jpg",
    "한 줄 케이블이 가운데 있는 세이지 그린 스와치와 나무 보조 바늘",
    "케이블은 새 뜨기법이 아니라, 몇 코의 순서를 잠시 바꾸는 일입니다."
  ),
  "winter-yarn-choice": hero(
    "winter-yarn-choice-hero.jpg",
    "린넨 위에 놓인 적갈색, 크림색, 숲녹색 실 타래와 작은 스와치",
    "굵기가 비슷해도 섬유가 다르면 따뜻함과 피부에 닿는 느낌이 달라집니다."
  ),
  "cardigan-buttons": hero(
    "cardigan-buttons-hero.jpg",
    "세이지 그린 가디건 앞단에 달린 나무 단추 세 개와 바느질 바늘",
    "단추는 앞단의 폭과 간격을 먼저 정한 뒤에 고릅니다."
  ),
  "gift-hand-warmers": hero(
    "gift-hand-warmers-hero.jpg",
    "린넨 위에 놓인 크림색 핸드워머 한 켤레와 실, 나무 바늘",
    "핸드워머는 손가락을 나누지 않습니다. 손목 둘레와 엄지 구멍만 맞으면 됩니다."
  ),
  "pouch-zipper": hero(
    "pouch-zipper-hero.jpg",
    "지퍼가 반쯤 열린 세이지 그린 뜨개 파우치와 바늘, 마커",
    "지퍼는 입구보다 조금 짧게 고르고, 이를 피해서 테이프에만 답니다."
  ),
  "simple-winter-beanie": hero(
    "simple-winter-beanie-hero.jpg",
    "린넨 위에 놓인 세이지 그린 비니와 줄자, 나무 바늘",
    "비니는 머리 둘레에서 조금 작게 떠서, 고무단이 앉아 있게 합니다."
  ),
  "pick-up-button-band": hero(
    "pick-up-button-band-hero.jpg",
    "세이지 그린 뜨개 가장자리에서 코를 주워 올리는 나무 바늘",
    "가장자리에서 한 코 안쪽에 바늘을 넣고, 새 코를 일정하게 올려 둡니다."
  ),
  "christmas-yarn-ornament": hero(
    "christmas-yarn-ornament-hero.jpg",
    "나무 탁자 위 리넨에 놓인 크림, 세이지, 적갈색 뜨개 장식 볼",
    "잔실로 뜬 작은 볼은 떨어져도 깨지지 않습니다. 리본 고리만 있으면 가지에 걸립니다."
  ),
  "two-color-floats": hero(
    "two-color-floats-hero.jpg",
    "적갈색과 크림색이 섞인 작은 무늬 스와치와 나무 바늘",
    "쓰지 않는 실은 천 뒤에 짧게 눕힙니다. 당겨 조이면 무늬의 폭이 줄어듭니다."
  ),
  "finish-unfinished-scarf": hero(
    "finish-unfinished-scarf-hero.jpg",
    "크림색 가터 뜨개에 실 끝을 숨기는 바늘과 나무 그릇의 실",
    "끝은 내일로 미루지 않습니다. 실 끝을 가장자리 코를 따라 넣으면 오늘 목도리가 됩니다."
  ),
  "left-and-right-decreases": hero(
    "left-and-right-decreases-hero.jpg",
    "린넨 위에 나무 바늘과 크림색 겉뜨기 스와치",
    "줄임의 기울기는 두 코를 포개는 손이 정합니다. 평평한 겉뜨기 위에서 방향을 먼저 확인하면 됩니다."
  ),
  "easy-bind-off": hero(
    "easy-bind-off-hero.jpg",
    "린넨 위에 코막음 사슬이 보이는 크림색 스와치와 나무 바늘",
    "코막음의 사슬은 천과 비슷한 너비로 늘어나야 합니다. 당겨도 따라오지 않으면 너무 조인 것입니다."
  ),
  "three-needle-bind-off": hero(
    "three-needle-bind-off-hero.jpg",
    "세 개의 나무 바늘이 세이지 그린 어깨 조각을 맞붙인 모습",
    "앞판과 뒷판의 어깨 코를 포개고, 세 번째 바늘로 같이 막습니다."
  ),
  "set-in-sleeve": hero(
    "set-in-sleeve-hero.jpg",
    "린넨 위에서 핀으로 고정한 세이지 그린 소매산과 암홀 가장자리, 이음선을 꿰매는 바늘",
    "핀으로 먼저 자리를 나누고, 한 구간씩 가장자리 한 코 안쪽을 따라 꿰맵니다."
  ),
  "join-new-yarn": hero(
    "join-new-yarn-hero.jpg",
    "린넨 위 크림색 스와치와 새 실뭉치, 가장자리에서 이어 둘 두 실 끝",
    "타래가 끝나기 전에 가장자리에서 새 실을 잇습니다. 매듭 없이 두고, 끝은 나중에 넣으면 됩니다."
  ),
  "horizontal-buttonhole": hero(
    "horizontal-buttonhole-hero.jpg",
    "린넨 위에 수평 단추구멍이 열린 세이지 그린 앞단과 단추, 나무 바늘",
    "한 단에서 코를 막고 다음 단에서 다시 올리면, 구멍이 옆으로 벌어집니다."
  ),
  "stitch-markers": hero(
    "stitch-markers-hero.jpg",
    "린넨 위 세이지 그린 스와치에 잠금 마커와 고리 마커가 꽂힌 모습",
    "열 코와 열 단만 표시해 두면, 코와 단을 처음부터 다시 세지 않아도 됩니다."
  ),
  "slip-stitch-texture": hero(
    "slip-stitch-texture-hero.jpg",
    "린넨 위에 짧은 가로 막대가 보이는 세이지 그린 슬립 스티치 스와치와 나무 바늘",
    "코를 뜨지 않고 넘기면, 같은 색 실이 짧은 막대로 남아 무늬가 됩니다."
  ),
  "even-tension": hero(
    "even-tension-hero.jpg",
    "린넨 위에서 세이지 그린 실을 검지에 걸고 나무 바늘로 뜨는 두 손",
    "실이 지나는 손가락을 정해 두면, 한 코씩 같은 힘으로 뜨기 쉬워집니다."
  ),
  "pick-up-neckline": hero(
    "pick-up-neckline-hero.jpg",
    "린넨 위 세이지 그린 스웨터의 목선에서 코를 주워 올린 줄바늘과 고무단",
    "목둘레를 따라 코를 주워 올리면, 넥이 몸판과 한 장으로 이어집니다."
  ),
  "weave-in-ends": hero(
    "weave-in-ends-hero.jpg",
    "린넨 위 세이지 그린 뜨개 안쪽에서 돗바늘로 실 끝을 넣는 모습과 가위",
    "실 끝은 안쪽 코를 따라 넣고, 반대로 한 번 더 돌아와야 잘 빠지지 않습니다."
  ),
};

const GUIDE_SECTION_FIGURES: Record<string, Record<string, GuideFigureData>> = {
  "knitting-slang": {
    "스타시, 얀치킨, 얀바프 — 실을 둘러싼 말들": inline(
      "knitting-slang-yarn-chicken.jpg",
      "거의 다 뜬 크림색 편물과 옆에 남은 작은 실뭉치",
      "몸판이 거의 끝났는데 실이 주먹만 하게 남으면, 그게 얀치킨입니다. 이기면 완성, 지면 배색입니다."
    ),
  },
  "gauge-swatch": {
    "재는 방법과 숫자를 기록하는 습관": inline(
      "gauge-swatch-measure.jpg",
      "스와치 안쪽에 핀과 자를 대고 10센티미터 구간을 재는 모습",
      "가장자리에서 2cm 이상 들어간 지점을 잽니다. 한 곳이 아니라 두세 군데를 재 평균 내는 편이 안전합니다."
    ),
  },
  "read-yarn-label": {
    "라벨을 잃어버린 뒤에 할 수 있는 일": inline(
      "read-yarn-label-keep.jpg",
      "남은 실과 종이 라벨을 지퍼백에 넣고 저울 옆에 둔 모습",
      "쓰기 시작한 타래도 라벨과 같이 넣으세요. 사진을 재고에 붙이면 상자를 다 비우지 않아도 됩니다."
    ),
  },
  "project-journal": {
    "한 줄로도 충분한 일지 예시": inline(
      "project-journal-note.jpg",
      "코 표시 마커가 꽂힌 진행 중 작품과 옆에 둔 연필·수첩",
      "위치, 변경, 실 상태만 있으면 다음 세션을 열 수 있습니다. 감상보다 숫자가 다시 집을 때 도움이 됩니다."
    ),
  },
  "yarn-stash-reset": {
    "한 번에 끝내지 않는 4단계": inline(
      "yarn-stash-reset-sort.jpg",
      "새 타래, 시작된 실, 잔실, 선물 실로 나눠 놓은 네 더미",
      "꺼내기, 상태 분류, 숫자 기록, 다음 작품 연결. 처음부터 색상 정렬까지 할 필요는 없습니다."
    ),
  },
  "pattern-pdf-care": {
    "파일 이름만 바꿔도 찾는 시간이 줄어듭니다": inline(
      "pattern-pdf-care-files.jpg",
      "노트북과 출력 도안, 실이 정리된 보관 책상",
      "디자이너명과 작품명을 파일명에 넣는 규칙만 유지해도 검색이 쉬워집니다."
    ),
  },
  "beginner-kit": {
    "첫 주말에 하면 좋은 작은 연습": inline(
      "beginner-kit-square.jpg",
      "대바늘 옆에 놓인 작은 연습용 뜨개 네모",
      "본작품 전에 10cm 네모를 떠 보면 코와 단을 세는 리듬을 같이 익힐 수 있습니다."
    ),
  },
  "blocking-finish": {
    "물 블로킹의 기본 순서": inline(
      "blocking-finish-pins.jpg",
      "블로킹 매트 가장자리를 따라 핀으로 고정한 뜨개천",
      "직선이 필요한 가장자리만 고정해도 됩니다. 완전히 마를 때까지 옮기지 마세요."
    ),
  },
  "choose-needles": {
    "소재와 형태는 손의 피로를 바꿉니다": inline(
      "choose-needles-materials.jpg",
      "대나무 대바늘과 금속 대바늘을 실과 함께 비교해 둔 모습",
      "나무는 덜 미끄럽고, 금속은 빠릅니다. 한 작품을 끝낸 뒤 불편했던 지점만 바꾸면 됩니다."
    ),
  },
  "needle-types": {
    "직선 대바늘과 줄바늘, 넓게 뜨거나 둥글게": inline(
      "needle-types-circular.jpg",
      "줄바늘에 걸린 세이지 그린 원통 뜨개와 옆에 둔 실타래",
      "줄바늘은 두 끝과 줄만으로 목도리도, 모자도 뜹니다. 코는 줄에 쉬고, 손은 끝만 움직이면 됩니다."
    ),
    "양끝바늘은 작은 텐트를 칩니다": inline(
      "needle-types-dpn.jpg",
      "양끝바늘 네 개에 나눠 걸린 작은 세이지 그린 뜨개",
      "양끝바늘은 짧은 막대 여럿이 코를 나눠 듭니다. 빈 바늘로 다음 면을 뜨면 작은 원통이 됩니다."
    ),
    "코바늘은 한 손으로 집을 짓습니다": inline(
      "needle-types-crochet.jpg",
      "나무 코바늘과 세이지 그린 그래니 스퀘어, 옆에 둔 실타래",
      "코바늘은 갈고리 하나로 코를 걸어 올립니다. 완성된 코는 바늘이 아니라 천에 남습니다."
    ),
  },
  "things-to-knit": {
    "옷 — 내가 뜬 것을 입는 일": inline(
      "things-to-knit-clothes.jpg",
      "접어 둔 세이지 그린 손뜨개 스웨터와 나무 대바늘",
      "직접 뜬 스웨터를 입는 일은, 내가 센 단이 팔에 앉는 일입니다."
    ),
    "가방 — 손에 들고 어깨에 메는 일": inline(
      "things-to-knit-bag.jpg",
      "세이지 그린 코바늘 토트백 안에 크림색 실타래가 담긴 모습",
      "다음에 뜰 실을 담는 가방도, 한때는 실이었습니다."
    ),
    "악세서리와 작은 쓰임 — 매일 손이 가는 온기": inline(
      "things-to-knit-accessories.jpg",
      "세이지 그린 비니와 크림색 넥워머, 옆에 둔 실과 바늘",
      "모자와 넥워머는 몸에서 가장 가까운 악세서리입니다. 끝나는 속도가 빨라, 다음 날부터 쓸 수 있습니다."
    ),
  },
  "knitwear-care": {
    "세탁은 자주보다 부드럽게": inline(
      "knitwear-care-wash.jpg",
      "대야에 미지근한 물을 받고 담근 세이지 그린 손뜨개 스웨터",
      "비비거나 비틀지 마세요. 펼쳐 담그고, 대야를 기울여 물을 뺍니다."
    ),
    "말릴 때는 걸지 말고 눕히기": inline(
      "knitwear-care-dry.jpg",
      "수건 위에 소매와 몸판을 가지런히 눕혀 말리는 세이지 그린 스웨터",
      "젖은 스웨터를 옷걸이에 거는 일은 어깨를 한 치수 키우는 일입니다."
    ),
    "다음 계절까지 두는 법": inline(
      "knitwear-care-store.jpg",
      "나무 서랍에 접어 둔 손뜨개 옷과 삼나무 블록, 라벤더",
      "손뜨개 옷은 접어 둡니다. 삼나무와 라벤더는 보조이고, 깨끗한 채로 완전히 말리는 일이 먼저입니다."
    ),
  },
  "knitting-vs-crochet": {
    "대바늘은 코를 줄에 앉혀 둡니다": inline(
      "knitting-vs-crochet-knit.jpg",
      "나무 대바늘에 걸린 세이지 그린 코와 아래로 늘어진 편물",
      "대바늘은 살아있는 코를 바늘 위에 올려 둡니다. 천은 늘어나고, 코가 빠지면 아래로 이어집니다."
    ),
    "코바늘은 지금 이 코만 갈고리에 있습니다": inline(
      "knitting-vs-crochet-hook.jpg",
      "나무 코바늘에 걸린 한 코와 촘촘한 세이지 그린 코바늘 구, 짧은 띠",
      "코바늘은 갈고리에 지금 뜨는 한 코만 있습니다. 완성된 면은 바늘 밖, 천 쪽에 남습니다."
    ),
    "작품에서 먼저 보이는 차이": inline(
      "knitting-vs-crochet-works.jpg",
      "대바늘로 뜬 세이지 스웨터와 코바늘 토트백, 작은 새 인형",
      "흐르는 옷은 대바늘이, 형태가 남는 가방과 인형은 코바늘이 자주 맡습니다."
    ),
  },
};

/**
 * 가이드 히어로 그림을 반환한다.
 */
export const getGuideHeroFigure = (slug: string) => {
  return GUIDE_HEROES[slug] ?? null;
};

/**
 * 해당 절에 붙는 본문 그림을 반환한다.
 */
export const getGuideSectionFigure = (slug: string, heading: string) => {
  return GUIDE_SECTION_FIGURES[slug]?.[heading] ?? null;
};
