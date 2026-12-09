import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import GaugeCalculator from "@/components/site/tools/GaugeCalculator";

export const metadata: Metadata = {
  title: "게이지·코수/단수 계산기",
  description:
    "10cm 게이지로 목표 너비와 길이에 필요한 코수·단수를 계산하고 도안 게이지와의 오차를 비교합니다.",
};

/**
 * 공개 게이지·코수/단수 계산기 페이지다.
 */
const GaugeToolPage = () => {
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
          계산기
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          게이지·코수/단수 계산기
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          10×10cm 스와치에서 잰 코수와 단수를 입력하면 원하는 너비(cm)와
          길이(cm)에 필요한 코수·단수를 계산해 줍니다. 도안 권장 게이지를 함께
          적으면 내 손땀으로 떴을 때 사이즈가 얼마나 달라지는지도 바로 확인할 수
          있습니다.
        </p>
      </header>

      <GaugeCalculator />

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          정확한 계산을 위한 측정 팁
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-muted-foreground">
          <li>
            스와치는 최소 15×15cm 이상으로 떠서 가장자리를 제외한 가운데 10cm를
            측정하세요.
          </li>
          <li>
            물세탁·스팀 등 도안이 안내하는 블로킹을 마친 뒤 완전히 건조된
            상태에서 재는 것이 정확합니다.
          </li>
          <li>
            무늬 반복(예: 4코 1무늬, 2코 고무단)이 있는 작품은 계산된 코수에서
            가장 가까운 배수로 조절해 코를 잡습니다.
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
              href="/guides/gauge-swatch"
              className="text-primary underline-offset-4 hover:underline"
            >
              게이지 스와치를 뜨는 이유와 실패를 줄이는 방법 →
            </Link>
          </li>
          <li>
            <Link
              href="/guides/blocking-finish"
              className="text-primary underline-offset-4 hover:underline"
            >
              블로킹으로 완성 모양을 잡는 현실적인 순서 →
            </Link>
          </li>
        </ul>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default GaugeToolPage;
