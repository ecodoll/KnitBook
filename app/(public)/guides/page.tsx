import type { Metadata } from "next";
import Link from "next/link";
import GuideList from "@/components/site/GuideList";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";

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
    <div className="space-y-6">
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
      <GuideList />
    </div>
  );
};

export default GuidesPage;
