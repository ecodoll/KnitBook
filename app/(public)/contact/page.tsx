import type { Metadata } from "next";
import ContactForm from "@/components/site/ContactForm";
import { withPublicCanonical } from "@/lib/knitbook/public-metadata";
import { getContactEmail } from "@/lib/knitbook/site";

export const metadata: Metadata = withPublicCanonical("/contact", {
  title: "문의",
  description:
    "KnitBook 이용, 개인정보, 광고에 관한 문의 방법을 안내합니다.",
});

/**
 * 운영자에게 연락할 수 있는 공개 문의 페이지다.
 */
const ContactPage = () => {
  const contactEmail = getContactEmail();

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          문의하기
        </h1>
        <p className="text-base leading-7 text-muted-foreground">
          서비스 이용, 개인정보, 계정, 공개 가이드, 광고 표시에 관한 질문은
          아래 이메일로 보내 주세요. 영업일 기준 수일 안에 답장을 드리도록
          노력합니다.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold">이런 내용을 받습니다</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-muted-foreground">
          <li>로그인, 비밀번호 재설정, 계정 삭제처럼 기록장 이용 중 막힌 일</li>
          <li>개인정보 열람·정정·삭제 요청</li>
          <li>가이드 글의 잘못된 순서, 빠진 주의 사항, 깨진 링크</li>
          <li>공개 페이지에 표시되는 광고나 쿠키 안내에 대한 질문</li>
        </ul>
        <p className="text-sm leading-7 text-muted-foreground">
          도안을 대신 해석해 드리거나, 다른 사람이 올린 파일을 찾아 드리지는
          않습니다. 구매한 상용 도안은 각 판매처의 이용 조건을 따릅니다.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-semibold">보내 주시면 좋은 내용</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          어떤 화면에서 문제가 생겼는지, 기대한 결과와 실제로 본 내용을 적어
          주세요. 가이드 수정 요청이면 글 제목과 해당 문단을 함께 적어 주시면
          확인이 빠릅니다. 계정 관련 요청은 가입에 쓴 이메일에서 보내 주셔야
          본인 확인이 됩니다.
        </p>
      </section>

      <section className="rounded-xl border border-border bg-card px-4 py-4 text-sm leading-7">
        <p className="text-muted-foreground">이메일</p>
        <a
          href={`mailto:${contactEmail}`}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          {contactEmail}
        </a>
      </section>

      <ContactForm contactEmail={contactEmail} />
    </article>
  );
};

export default ContactPage;
