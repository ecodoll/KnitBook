import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import NeedleConverter from "@/components/site/tools/NeedleConverter";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

export const metadata: Metadata = withPublicCanonical("/tools/needles", {
  title: "대바늘·코바늘 호수 변환표",
  description:
    "해외 영문 도안의 US 호수와 mm, 한국·일본 호수를 한눈에 비교하고 검색하는 대바늘·코바늘 변환표입니다.",
});

/**
 * 공개 대바늘·코바늘 호수 변환표 페이지다.
 */
const NeedlesToolPage = () => {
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
          변환표
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          대바늘·코바늘 호수 변환표
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          해외 도안은 주로 mm 또는 US 호수로, 국내·일본 도안은 호수(예: 대바늘
          6호, 코바늘 5/0호)로 표기합니다. 아래 표에서 원하는 규격을 검색해 바로
          비교해 보세요.
        </p>
      </header>

      <NeedleConverter />

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          도안의 호수를 mm로 맞추는 순서
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          영문 도안에 “US 6”만 있으면 표에서 대바늘 US 6을 찾아 mm를 확인합니다.
          대바늘 US 6은 보통 4.0mm입니다. 같은 US 숫자라도 코바늘은 다른 굵기를
          가리키므로, 도안이 대바늘인지 코바늘인지 먼저 구분하세요. 한국·일본
          호수는 제조사에 따라 0.1~0.2mm 차이가 날 수 있어, 게이지가 중요한
          옷은 mm를 기준으로 바늘을 고르는 편이 안전합니다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          변환표는 호수 이름을 맞춰 줄 뿐, 그 바늘로 도안 게이지가 나온다는
          보장은 아닙니다. 4.0mm로 바꿔도 손이 조이면 코 수가 도안보다 많아지고
          옷이 작아집니다. 호수를 확인한 뒤에는 스와치를 떠서 게이지를 재고,
          필요하면 한 호수 위아래로 조정하세요.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          변환표를 볼 때 참고할 점
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-muted-foreground">
          <li>
            제조사마다 한국/일본 호수의 실제 mm가 0.1~0.2mm 정도 다를 수 있어,
            정확한 게이지가 중요할 때는 mm 표기를 우선 기준으로 삼으세요.
          </li>
          <li>
            같은 mm라도 나무·대나무 바늘은 마찰이 있어 코가 촘촘해지고, 금속
            바늘은 미끄러워 코가 다소 헐거워지는 경향이 있습니다.
          </li>
        </ul>
      </section>

      <section className="space-y-2 rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading text-base font-semibold text-foreground">
          함께 읽으면 좋은 가이드
        </h2>
        <ul className="space-y-1.5 text-sm">
          <li>
            <Link
              href="/guides/choose-needles"
              className="text-primary underline-offset-4 hover:underline"
            >
              대바늘·코바늘·줄바늘, 첫 작품에 맞게 고르는 법 →
            </Link>
          </li>
          <li>
            <Link
              href="/guides/beginner-kit"
              className="text-primary underline-offset-4 hover:underline"
            >
              처음 뜨개를 시작할 때 사야 할 것과 아직 안 사도 되는 것 →
            </Link>
          </li>
        </ul>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default NeedlesToolPage;
