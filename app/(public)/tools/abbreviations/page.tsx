import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import AbbreviationDictionary from "@/components/site/tools/AbbreviationDictionary";

export const metadata: Metadata = {
  title: "영문 뜨개 도안 약어 사전",
  description:
    "k2tog, ssk, M1L, yo, sc, dc 등 영문 대바늘·코바늘 도안에 자주 나오는 약어를 한글 뜻과 설명으로 찾습니다.",
};

/**
 * 공개 영문 뜨개 도안 약어 사전 페이지다.
 */
const AbbreviationsToolPage = () => {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">
          <Link href="/tools" className="underline-offset-4 hover:underline">
            뜨개 도구
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          사전
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          영문 뜨개 도안 약어 사전
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          영문 서술형 도안을 읽다 막히는 약어를 빠르게 찾을 수 있는 사전입니다.
          기초·늘리기·줄이기·기법·코바늘 카테고리별로 나눠 두었습니다.
        </p>
      </header>

      <AbbreviationDictionary />

      <section className="space-y-2 rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading text-base font-semibold text-foreground">
          함께 읽으면 좋은 가이드
        </h2>
        <ul className="space-y-1.5 text-sm">
          <li>
            <Link
              href="/guides/knitting-slang"
              className="text-primary underline-offset-4 hover:underline"
            >
              푸르시오부터 얀치킨까지, 뜨개인이 몰래 쓰는 말들 →
            </Link>
          </li>
          <li>
            <Link
              href="/guides/pattern-pdf-care"
              className="text-primary underline-offset-4 hover:underline"
            >
              PDF 도안을 잃어버리지 않는 보관법 →
            </Link>
          </li>
        </ul>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default AbbreviationsToolPage;
