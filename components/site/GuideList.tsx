"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/components/knitbook/shared/EmptyState";
import { getGuideHeroFigure } from "@/lib/knitbook/guide-images";
import {
  formatGuideDate,
  getGuideCategory,
  getGuideLevel,
  GUIDE_CATEGORY_LABELS,
  GUIDE_LEVEL_LABELS,
  type GuideCategory,
} from "@/lib/knitbook/guide-meta";
import { getAllGuides } from "@/lib/knitbook/guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CATEGORIES: GuideCategory[] = ["beginner", "yarn", "pattern", "project"];

/**
 * 공개 가이드 글 목록과 카테고리 필터를 렌더한다.
 */
const GuideList = () => {
  const allGuides = useMemo(() => getAllGuides(), []);
  const [selectedCategory, setSelectedCategory] = useState<"all" | GuideCategory>(
    "all"
  );

  const filteredGuides = useMemo(() => {
    if (selectedCategory === "all") {
      return allGuides;
    }
    return allGuides.filter(
      (guide) => getGuideCategory(guide.slug) === selectedCategory
    );
  }, [allGuides, selectedCategory]);

  if (allGuides.length === 0) {
    return (
      <EmptyState
        title="아직 공개된 가이드가 없어요"
        description="뜨개 준비와 기록에 도움이 되는 글을 준비하고 있어요."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="가이드 카테고리"
      >
        <Button
          type="button"
          size="sm"
          variant={selectedCategory === "all" ? "default" : "outline"}
          onClick={() => setSelectedCategory("all")}
        >
          전체 ({allGuides.length})
        </Button>
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            type="button"
            size="sm"
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
          >
            {GUIDE_CATEGORY_LABELS[category]}
          </Button>
        ))}
      </div>

      <ul className="space-y-3">
        {filteredGuides.map((guide) => {
          const hero = getGuideHeroFigure(guide.slug);
          const category = getGuideCategory(guide.slug);

          return (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="block overflow-hidden rounded-xl border border-border bg-card transition-colors hover:bg-muted/60"
              >
                {hero ? (
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image
                      src={hero.src}
                      alt={hero.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48rem"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {GUIDE_CATEGORY_LABELS[category]}
                    </Badge>
                    <Badge variant="outline">
                      {GUIDE_LEVEL_LABELS[getGuideLevel(guide.slug)]}
                    </Badge>
                    <time
                      dateTime={guide.publishedAt}
                      className="text-xs text-muted-foreground"
                    >
                      {formatGuideDate(guide.publishedAt)} 올림
                    </time>
                  </div>
                  <h2 className="mt-2 font-heading text-lg font-semibold text-foreground">
                    {guide.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {guide.description}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default GuideList;
