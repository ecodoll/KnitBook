import type { Metadata } from "next";
import Link from "next/link";
import GuideList from "@/components/site/GuideList";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

const START_HERE = [
  {
    href: "/guides/beginner-kit",
    title: "처음이라면 준비물부터",
    description: "첫 작품에 필요한 것과 아직 사지 않아도 되는 것을 나눕니다.",
  },
  {
    href: "/guides/cast-on-first-stitches",
    title: "첫 코를 올리는 법",
    description: "매듭과 엄지 코 올리기로 밑단이 조이지 않게 시작합니다.",
  },
  {
    href: "/guides/gauge-swatch",
    title: "게이지가 안 맞을 때",
    description: "스와치를 뜨고 재고, 바늘을 바꿀지 판단하는 순서입니다.",
  },
  {
    href: "/guides/read-yarn-label",
    title: "실을 사기 전에",
    description: "라벨의 무게, 길이, 바늘, LOT만 읽어도 추가 구매가 쉬워집니다.",
  },
] as const;

export const metadata: Metadata = withPublicCanonical("/guides", {
  title: "뜨개 가이드",
  description:
    "재미있는 뜨개 용어, 뜨개로 만들 수 있는 것들, 작품 관리, 바늘 종류와 사용법, 게이지, 실 라벨, 작품 기록, 재고 정리, 도안 보관, 블로킹, 바늘 고르기 등 뜨개를 이어 가기 위한 공개 가이드입니다.",
});

/**
 * 로그인 없이 읽을 수 있는 뜨개 가이드 목록이다.
 */
const GuidesPage = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          뜨개 가이드
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          코 올리기, 게이지, 실 고르기, 세탁처럼 작품을 이어 가다 막히는 지점을
          순서대로 적은 공개 글입니다. 로그인하지 않아도 원문을 끝까지 읽을 수
          있습니다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          처음이라면 입문 · 도구에서 바늘과 첫 코를, 사이즈가 걱정이면 도안 ·
          게이지에서 스와치와 영문 도안 읽는 법을 먼저 보세요. 계산이 필요하면{" "}
          <Link
            href="/tools/gauge"
            className="text-foreground underline-offset-4 hover:underline"
          >
            게이지 계산기
          </Link>
          와{" "}
          <Link
            href="/tools/yarn"
            className="text-foreground underline-offset-4 hover:underline"
          >
            필요 실 계산기
          </Link>
          를 글과 같이 쓰면 됩니다. 글의 숫자와 순서는 일반적인 손뜨개
          기준이며, 도안이 다른 방법을 지정하면 도안을 따릅니다.
        </p>
      </header>

      <section aria-labelledby="start-here-heading" className="space-y-3">
        <h2
          id="start-here-heading"
          className="font-heading text-xl font-semibold text-foreground"
        >
          처음이라면 이 순서로
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {START_HERE.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block h-full rounded-xl border border-border bg-card px-4 py-4 transition-colors hover:bg-muted/60"
              >
                <p className="font-heading text-base font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-guides-heading" className="space-y-3">
        <h2
          id="all-guides-heading"
          className="font-heading text-xl font-semibold text-foreground"
        >
          전체 가이드
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          입문, 실, 도안, 작품 기록으로 나눠 볼 수 있습니다. 글마다 따라 하는
          순서와 확인할 숫자를 적어 두었습니다.
        </p>
        <GuideList />
      </section>
    </div>
  );
};

export default GuidesPage;
