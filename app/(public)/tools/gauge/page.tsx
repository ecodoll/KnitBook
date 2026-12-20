import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import GaugeCalculator from "@/components/site/tools/GaugeCalculator";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

export const metadata: Metadata = withPublicCanonical("/tools/gauge", {
  title: "게이지·코수/단수 계산기",
  description:
    "10cm 게이지로 목표 너비와 길이에 필요한 코수·단수를 계산하고 도안 게이지와의 오차를 비교합니다.",
});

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
          입력한 숫자가 뜻하는 것
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          내 게이지 코수가 10cm에 20코이고 목표 너비가 50cm라면, 필요한 코수는
          20 × 5 = 100코입니다. 단수도 같은 방식으로 10cm당 단 수에 목표 길이의
          10cm 개수를 곱합니다. 도안 권장 코수를 함께 넣으면, 내 손이 도안보다
          촘촘한지 헐거운지를 너비 비율로 보여 줍니다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          예를 들어 도안은 10cm에 22코인데 내 스와치가 20코라면, 도안 코 수
          그대로 떴을 때 너비는 약 10% 커집니다. 완성 가슴둘레가 100cm인
          스웨터라면 약 110cm가 될 수 있습니다. 이때는 바늘을 한 호수 줄여
          스와치를 다시 뜨거나, 도안에서 한 사이즈 작은 코 수를 고르는 쪽을
          비교해 보세요. 계산기는 반올림한 코 수를 보여 주므로, 고무단이나
          무늬 반복이 있으면 그 배수에 맞게 다시 조정해야 합니다.
        </p>
      </section>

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
