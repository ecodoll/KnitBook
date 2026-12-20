import type { Metadata } from "next";
import Link from "next/link";
import ContentAd from "@/components/adsense/ContentAd";
import YarnCalculator from "@/components/site/tools/YarnCalculator";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

export const metadata: Metadata = withPublicCanonical("/tools/yarn", {
  title: "필요 실(볼·미터) 계산기",
  description:
    "도안 총 미터(또는 야드)와 사용할 실 1볼의 길이로 여유분 포함 필요한 볼 수와 총 무게를 계산합니다.",
});

/**
 * 공개 필요 실(볼·미터) 계산기 페이지다.
 */
const YarnToolPage = () => {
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
          필요 실(볼·미터) 계산기
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          도안에서 안내하는 총 소요 미터(또는 야드)와 내가 사용할 실 1볼의
          길이를 입력하면 필요한 볼 수와 예상 총 무게를 계산해 줍니다. 대용 실을
          고를 때 타래 수 대신 미터 기준으로 비교하는 데 유용합니다.
        </p>
      </header>

      <YarnCalculator />

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          볼 수보다 총 미터를 먼저 봅니다
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          도안이 지정 실 9볼만 적어 두었다면, 한 볼의 미터를 곱해 총 미터로
          바꿉니다. 한 볼이 115m이면 9 × 115 = 1,035m입니다. 대용 실이 한 볼에
          200m라면 1,035 ÷ 200 = 5.175이므로, 올림하면 6볼이 필요합니다. 무게가
          같아도 한 볼의 미터가 다르면 필요한 볼 수가 달라집니다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          여유분은 소매를 길게 하거나 게이지가 조금 헐거워질 때를 위한
          몫입니다. 스웨터처럼 면적이 넓은 작품은 10% 안팎을 더하는 경우가
          많습니다. 계산 결과에 여유분이 포함되어 있어도, 같은 색의 다른 LOT를
          섞으면 몸판에 단차가 보일 수 있으니 가능하면 한 번에 준비하세요. 대용
          실의 미터 환산은 대용 실 치환 글에서 이어서 볼 수 있습니다.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          실 주문 전 확인하면 좋은 것
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-muted-foreground">
          <li>
            대용 실은 무게(g)가 같아도 1볼당 미터(m)가 다를 수 있으므로 반드시
            총 미터 기준으로 계산하세요.
          </li>
          <li>
            스웨터처럼 면적이 넓은 작품은 10% 안팎의 여유분을 두고 같은 LOT
            번호로 한 번에 구매하는 편이 안전합니다.
          </li>
          <li>
            배색 작품이나 모헤어 합사 작품은 실 종류별로 각각 계산해 두면
            부족함을 줄일 수 있습니다.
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
              href="/guides/read-yarn-label"
              className="text-primary underline-offset-4 hover:underline"
            >
              실 라벨 읽는 법: 무게, 길이, 바늘, LOT 번호 →
            </Link>
          </li>
          <li>
            <Link
              href="/guides/yarn-stash-reset"
              className="text-primary underline-offset-4 hover:underline"
            >
              집에 쌓인 실을 죄책감 없이 정리하는 순서 →
            </Link>
          </li>
          <li>
            <Link
              href="/guides/yarn-substitution-math"
              className="text-primary underline-offset-4 hover:underline"
            >
              대용 실 치환 실전: m/100g, 합사, 섬유 드레이프 계산법 →
            </Link>
          </li>
        </ul>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </article>
  );
};

export default YarnToolPage;
