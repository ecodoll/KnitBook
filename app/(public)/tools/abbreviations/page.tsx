import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import AbbreviationDictionary from "@/components/site/tools/AbbreviationDictionary";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

export const metadata: Metadata = withPublicCanonical("/tools/abbreviations", {
  title: "영문 뜨개 도안 약어 사전",
  description:
    "k2tog, ssk, M1L, yo, sc, dc 등 영문 대바늘·코바늘 도안에 자주 나오는 약어를 한글 뜻과 설명으로 찾습니다.",
});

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

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          약어를 찾은 뒤 도안에서 확인할 것
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          사전의 뜻은 일반적인 용법입니다. 도안 앞쪽 Abbreviations 표가 다른
          손동작을 적어 두었다면 그 도안의 정의가 우선입니다. 예를 들어 ssk와
          k2tog는 둘 다 두 코를 한 코로 줄이지만, 새 코가 기우는 방향이
          다릅니다. 소매나 넥의 양쪽을 대칭으로 줄일 때는 약어의 방향까지
          맞춰야 선이 한쪽으로 쓰러지지 않습니다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          약어 옆에 숫자가 붙으면 그 동작을 몇 코 또는 몇 번 하는지를 봅니다.
          k2tog는 두 코를 모아 한 코로 만들고, k4는 겉뜨기를 네 코 합니다. 별표와
          괄호 안의 반복까지 같이 읽어야 한 줄이 끝납니다. 사이즈 괄호와 반복
          기호를 읽는 순서는 영문 도안 입문 가이드에 적어 두었습니다.
        </p>
      </section>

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
          <li>
            <Link
              href="/guides/english-pattern-basics"
              className="text-primary underline-offset-4 hover:underline"
            >
              영문 도안, 겁먹지 말고 딱 5가지만 먼저 읽어 봐요 →
            </Link>
          </li>
        </ul>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default AbbreviationsToolPage;
