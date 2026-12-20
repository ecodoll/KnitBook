import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Ruler, BookText, Scale } from "lucide-react";
import ContentAd from "@/components/adsense/ContentAd";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";
import { PUBLIC_TOOLS } from "@/lib/knitbook/tools-data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = withPublicCanonical("/tools", {
  title: "뜨개 도구 · 계산기",
  description:
    "로그인 없이 바로 쓰는 게이지 계산기, 필요 실 계산기, 바늘 호수 변환표, 영문 뜨개 약어 사전입니다.",
});

const TOOL_ICONS = {
  gauge: Calculator,
  yarn: Scale,
  needles: Ruler,
  abbreviations: BookText,
} as const;

/**
 * 로그인 없이 바로 쓸 수 있는 공개 뜨개 도구 허브 페이지다.
 */
const ToolsPage = () => {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          뜨개 도구 · 계산기
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          회원가입이나 로그인 없이 바로 쓸 수 있는 뜨개 계산기와 참고표입니다.
          도안을 고르거나 실을 주문하기 전에 필요한 숫자를 빠르게 확인해 보세요.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          계산 결과는 입력한 게이지와 실 길이를 바탕으로 한 출발점입니다. 스와치를
          세탁해 다시 잰 숫자, 도안이 지정한 바늘, 실제 타래의 라벨이 계산보다
          우선합니다. 각 도구 페이지에는 무엇을 입력하는지와, 결과를 작품에
          옮길 때 확인할 점을 함께 적어 두었습니다.
        </p>
      </header>

      <section aria-label="뜨개 도구 목록" className="grid gap-4 sm:grid-cols-2">
        {PUBLIC_TOOLS.map((tool) => {
          const Icon = TOOL_ICONS[tool.slug];
          return (
            <Link key={tool.slug} href={tool.href} className="group block">
              <Card className="h-full transition-shadow group-hover:shadow-sm">
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <Badge variant="secondary">{tool.badge}</Badge>
                  </div>
                  <CardTitle className="text-base">{tool.title}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          계산한 결과를 작품 기록으로 남기고 싶다면
        </h2>
        <p className="text-sm leading-7 text-muted-foreground">
          계산기에서 확인한 게이지, 바늘 호수, 실 소요량은 KnitBook에 로그인해
          작품과 실 재고에 연결해 둘 수 있습니다. 몇 달 뒤 같은 실로 새 작품을
          시작할 때도 이전 기록을 바로 꺼내 볼 수 있습니다.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/guides"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            뜨개 가이드 함께 보기 →
          </Link>
          <Link
            href="/signup"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            무료로 기록장 시작하기
          </Link>
        </div>
      </section>

      <ContentAd slot="guide" className="py-2" />
    </div>
  );
};

export default ToolsPage;
