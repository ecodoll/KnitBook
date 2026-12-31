import { getAllGuides, type GuideArticle } from "@/lib/knitbook/guides";
import { PUBLIC_TOOLS, type PublicToolMeta } from "@/lib/knitbook/tools-data";

export type GuideCategory = "beginner" | "yarn" | "pattern" | "project";

export const GUIDE_CATEGORY_LABELS: Record<GuideCategory, string> = {
  beginner: "입문 · 도구",
  yarn: "실 · 재고",
  pattern: "도안 · 게이지",
  project: "작품 · 기록",
};

const GUIDE_CATEGORY_MAP: Record<string, GuideCategory> = {
  "knitting-slang": "beginner",
  "beginner-kit": "beginner",
  "cast-on-first-stitches": "beginner",
  "easy-bind-off": "beginner",
  "choose-needles": "beginner",
  "fix-dropped-stitch": "beginner",
  "read-yarn-label": "yarn",
  "yarn-stash-reset": "yarn",
  "yarn-care-wash": "yarn",
  "yarn-substitution-math": "yarn",
  "gauge-swatch": "pattern",
  "pattern-pdf-care": "pattern",
  "english-pattern-basics": "pattern",
  "magic-loop-and-short-rows": "pattern",
  "project-journal": "project",
  "blocking-finish": "project",
  "top-down-vs-bottom-up": "project",
  "winter-scarf-start": "project",
  "cable-one-column": "pattern",
  "left-and-right-decreases": "pattern",
  "winter-yarn-choice": "yarn",
  "cardigan-buttons": "project",
  "gift-hand-warmers": "project",
  "pouch-zipper": "project",
  "simple-winter-beanie": "project",
  "pick-up-button-band": "pattern",
  "christmas-yarn-ornament": "project",
  "two-color-floats": "pattern",
  "finish-unfinished-scarf": "project",
  "three-needle-bind-off": "pattern",
  "set-in-sleeve": "project",
  "join-new-yarn": "yarn",
  "horizontal-buttonhole": "pattern",
  "stitch-markers": "beginner",
  "slip-stitch-texture": "pattern",
  "even-tension": "beginner",
  "pick-up-neckline": "pattern",
  "weave-in-ends": "project",
};

const GUIDE_TOOL_MAP: Record<string, PublicToolMeta["slug"][]> = {
  "knitting-slang": ["abbreviations"],
  "beginner-kit": ["needles", "abbreviations"],
  "cast-on-first-stitches": ["needles", "abbreviations"],
  "easy-bind-off": ["needles", "abbreviations"],
  "choose-needles": ["needles", "gauge"],
  "fix-dropped-stitch": ["needles"],
  "read-yarn-label": ["yarn", "needles"],
  "yarn-stash-reset": ["yarn"],
  "yarn-care-wash": ["yarn"],
  "yarn-substitution-math": ["yarn", "gauge"],
  "gauge-swatch": ["gauge", "needles"],
  "pattern-pdf-care": ["abbreviations", "gauge"],
  "english-pattern-basics": ["abbreviations", "needles"],
  "magic-loop-and-short-rows": ["needles", "abbreviations"],
  "project-journal": ["gauge", "yarn"],
  "blocking-finish": ["gauge"],
  "top-down-vs-bottom-up": ["gauge", "yarn"],
  "winter-scarf-start": ["needles", "yarn"],
  "cable-one-column": ["needles", "abbreviations"],
  "left-and-right-decreases": ["needles", "abbreviations"],
  "winter-yarn-choice": ["yarn", "needles"],
  "cardigan-buttons": ["needles", "yarn"],
  "gift-hand-warmers": ["needles", "gauge"],
  "pouch-zipper": ["yarn", "needles"],
  "simple-winter-beanie": ["gauge", "needles"],
  "pick-up-button-band": ["needles", "gauge"],
  "christmas-yarn-ornament": ["yarn"],
  "two-color-floats": ["yarn", "needles"],
  "finish-unfinished-scarf": ["yarn", "needles"],
  "three-needle-bind-off": ["needles", "abbreviations"],
  "set-in-sleeve": ["needles", "gauge"],
  "join-new-yarn": ["yarn", "needles"],
  "horizontal-buttonhole": ["needles", "abbreviations"],
  "stitch-markers": ["needles"],
  "slip-stitch-texture": ["needles", "abbreviations"],
  "even-tension": ["needles", "yarn"],
  "pick-up-neckline": ["needles", "gauge"],
  "weave-in-ends": ["yarn"],
};

export type GuideLevel = "beginner" | "intermediate";

export const GUIDE_LEVEL_LABELS: Record<GuideLevel, string> = {
  beginner: "초급",
  intermediate: "중급",
};

const GUIDE_LEVEL_MAP: Record<string, GuideLevel> = {
  "top-down-vs-bottom-up": "intermediate",
  "yarn-substitution-math": "intermediate",
  "magic-loop-and-short-rows": "intermediate",
  "cable-one-column": "intermediate",
  "left-and-right-decreases": "intermediate",
  "cardigan-buttons": "intermediate",
  "pouch-zipper": "intermediate",
  "pick-up-button-band": "intermediate",
  "two-color-floats": "intermediate",
  "three-needle-bind-off": "intermediate",
  "set-in-sleeve": "intermediate",
  "horizontal-buttonhole": "intermediate",
  "slip-stitch-texture": "intermediate",
  "pick-up-neckline": "intermediate",
};

/**
 * "YYYY-MM-DD" 날짜 문자열을 "YYYY년 M월 D일" 형태로 바꾼다.
 */
export const formatGuideDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${year}년 ${month}월 ${day}일`;
};

/**
 * 가이드 슬러그에 해당하는 난이도를 반환한다.
 */
export const getGuideLevel = (slug: string): GuideLevel => {
  return GUIDE_LEVEL_MAP[slug] ?? "beginner";
};

/**
 * 가이드 슬러그에 해당하는 카테고리를 반환한다.
 */
export const getGuideCategory = (slug: string): GuideCategory => {
  return GUIDE_CATEGORY_MAP[slug] ?? "beginner";
};

/**
 * 가이드와 연결된 공개 뜨개 도구 목록을 반환한다.
 */
export const getRelatedToolsForGuide = (slug: string): PublicToolMeta[] => {
  const toolSlugs = GUIDE_TOOL_MAP[slug] ?? ["gauge", "yarn"];
  return toolSlugs
    .map((toolSlug) => PUBLIC_TOOLS.find((tool) => tool.slug === toolSlug))
    .filter((tool): tool is PublicToolMeta => Boolean(tool));
};

/**
 * 같은 카테고리를 우선으로 관련 가이드 글을 반환한다.
 */
export const getRelatedGuides = (
  slug: string,
  limit = 3
): GuideArticle[] => {
  const currentCategory = getGuideCategory(slug);
  const others = getAllGuides().filter((guide) => guide.slug !== slug);

  const sameCategory = others.filter(
    (guide) => getGuideCategory(guide.slug) === currentCategory
  );
  const differentCategory = others.filter(
    (guide) => getGuideCategory(guide.slug) !== currentCategory
  );

  return [...sameCategory, ...differentCategory].slice(0, limit);
};
