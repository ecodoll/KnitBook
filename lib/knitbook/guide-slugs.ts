/**
 * 공개 가이드 슬러그 목록이다. 미들웨어에서 없는 글 주소를 가려낸다.
 */

export const GUIDE_SLUGS = [
  "knitting-slang",
  "gauge-swatch",
  "read-yarn-label",
  "project-journal",
  "yarn-stash-reset",
  "pattern-pdf-care",
  "beginner-kit",
  "blocking-finish",
  "choose-needles",
  "needle-types",
  "things-to-knit",
  "knitwear-care",
  "knitting-vs-crochet",
  "english-pattern-basics",
  "fix-dropped-stitch",
  "yarn-care-wash",
  "top-down-vs-bottom-up",
  "yarn-substitution-math",
  "magic-loop-and-short-rows",
  "winter-scarf-start",
  "cable-one-column",
  "winter-yarn-choice",
  "cardigan-buttons",
  "gift-hand-warmers",
  "pouch-zipper",
  "simple-winter-beanie",
  "pick-up-button-band",
  "christmas-yarn-ornament",
  "two-color-floats",
  "finish-unfinished-scarf",
  "three-needle-bind-off",
  "cast-on-first-stitches",
  "left-and-right-decreases",
  "easy-bind-off",
  "set-in-sleeve",
  "join-new-yarn",
  "horizontal-buttonhole",
  "stitch-markers",
  "slip-stitch-texture",
  "even-tension",
  "pick-up-neckline",
  "weave-in-ends",
] as const;

const GUIDE_SLUG_SET = new Set<string>(GUIDE_SLUGS);

/**
 * 사이트맵에 있는 가이드 슬러그인지 판별한다.
 */
export const isKnownGuideSlug = (slug: string) => {
  return GUIDE_SLUG_SET.has(slug);
};
