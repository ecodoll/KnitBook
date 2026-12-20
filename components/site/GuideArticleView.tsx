import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import GuideFigure from "@/components/site/GuideFigure";
import {
  getGuideHeroFigure,
  getGuideSectionFigure,
} from "@/lib/knitbook/guide-images";
import {
  formatGuideDate,
  getGuideCategory,
  getGuideLevel,
  getRelatedGuides,
  getRelatedToolsForGuide,
  GUIDE_CATEGORY_LABELS,
  GUIDE_LEVEL_LABELS,
} from "@/lib/knitbook/guide-meta";
import type { GuideArticle } from "@/lib/knitbook/guides";
import { Badge } from "@/components/ui/badge";

type GuideArticleViewProps = {
  guide: GuideArticle;
};

/**
 * 공개 가이드 원문과 관련 도구·관련 글·광고 영역을 렌더한다.
 */
const GuideArticleView = ({ guide }: GuideArticleViewProps) => {
  const hero = getGuideHeroFigure(guide.slug);
  const category = getGuideCategory(guide.slug);
  const relatedTools = getRelatedToolsForGuide(guide.slug);
  const relatedGuides = getRelatedGuides(guide.slug, 3);

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/guides" className="underline-offset-4 hover:underline">
            뜨개 가이드
          </Link>
          <span aria-hidden>/</span>
          <Badge variant="secondary">{GUIDE_CATEGORY_LABELS[category]}</Badge>
          <Badge variant="outline">
            {GUIDE_LEVEL_LABELS[getGuideLevel(guide.slug)]}
          </Badge>
          <span aria-hidden>·</span>
          <time dateTime={guide.publishedAt}>
            {formatGuideDate(guide.publishedAt)} 올림
          </time>
        </div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          {guide.title}
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          {guide.description}
        </p>
        <p className="text-xs text-muted-foreground">
          KnitBook 편집
          {guide.updatedAt !== guide.publishedAt ? (
            <>
              <span className="mx-1.5" aria-hidden>
                ·
              </span>
              수정{" "}
              <time dateTime={guide.updatedAt}>
                {formatGuideDate(guide.updatedAt)}
              </time>
            </>
          ) : null}
        </p>
      </header>

      {hero ? <GuideFigure figure={hero} priority /> : null}

      <div className="space-y-8">
        {guide.sections.map((section) => {
          const sectionFigure = getGuideSectionFigure(
            guide.slug,
            section.heading
          );

          return (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {section.heading}
              </h2>
              {sectionFigure ? <GuideFigure figure={sectionFigure} /> : null}
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          );
        })}
      </div>

      {relatedTools.length > 0 ? (
        <section
          aria-labelledby="related-tools-heading"
          className="space-y-3 rounded-xl border border-border bg-card p-5"
        >
          <h2
            id="related-tools-heading"
            className="font-heading text-base font-semibold text-foreground"
          >
            바로 써 보는 뜨개 도구
          </h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {relatedTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={tool.href}
                  className="block rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/60"
                >
                  <p className="text-sm font-medium text-primary">
                    {tool.title} →
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {tool.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {relatedGuides.length > 0 ? (
        <section aria-labelledby="related-guides-heading" className="space-y-3">
          <h2
            id="related-guides-heading"
            className="font-heading text-base font-semibold text-foreground"
          >
            이어서 읽으면 좋은 가이드
          </h2>
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {relatedGuides.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/guides/${item.slug}`}
                  className="flex items-baseline justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/60"
                >
                  <span className="text-sm font-medium text-foreground">
                    {item.title}
                  </span>
                  <time
                    dateTime={item.publishedAt}
                    className="shrink-0 text-xs text-muted-foreground"
                  >
                    {formatGuideDate(item.publishedAt)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <aside className="space-y-2 rounded-xl border border-border bg-card px-4 py-4">
        <h2 className="font-heading text-base font-semibold text-foreground">
          이 글을 읽을 때
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          여기 적은 순서와 숫자는 일반적인 손뜨개 기준입니다. 도안이 다른 코
          수, 바늘, 기법을 지정하면 도안을 따르세요. 설명이 헷갈리거나 틀린
          곳이 보이면{" "}
          <Link
            href="/contact"
            className="text-foreground underline-offset-4 hover:underline"
          >
            문의
          </Link>
          로 알려 주시면 확인한 뒤 수정일에 반영합니다.
        </p>
      </aside>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default GuideArticleView;
