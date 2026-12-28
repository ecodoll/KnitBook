import { NextResponse, type NextRequest } from "next/server";
import { isAuthPath } from "@/lib/supabase/auth-routes";
import { isKnownGuideSlug } from "@/lib/knitbook/guide-slugs";
import { isProtectedPath } from "@/lib/knitbook/public-routes";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * Supabase 세션 쿠키를 다른 응답에 그대로 옮긴다.
 */
const copySessionCookies = (from: NextResponse, to: NextResponse) => {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie);
  });
  return to;
};

/**
 * 비로그인 홈을 공개 랜딩(/welcome)으로 내부 연결한다. 주소는 / 로 유지한다.
 */
const rewriteGuestHome = (request: NextRequest, from?: NextResponse) => {
  const url = request.nextUrl.clone();
  url.pathname = "/welcome";
  const rewritten = NextResponse.rewrite(url);

  return from ? copySessionCookies(from, rewritten) : rewritten;
};

/**
 * 로그인 화면으로 보낸다.
 */
const redirectToLogin = (request: NextRequest, from?: NextResponse) => {
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  const redirected = NextResponse.redirect(url);

  return from ? copySessionCookies(from, redirected) : redirected;
};

/**
 * 리액트 부트스트랩이 HTML에 남기는 표식 경로다.
 * 구글봇이 스크립트의 "/&" 를 링크로 수집한다.
 */
const CRAWLER_MARKER_PATHS = new Set(["/&", "/$"]);

/**
 * 퍼센트 인코딩된 경로를 한 번 풀어 표식과 비교한다.
 */
const decodePathname = (pathname: string) => {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
};

/**
 * 크롤러가 표식으로 오인한 주소를 홈으로 보낸다.
 */
const redirectCrawlerMarkerToHome = (request: NextRequest) => {
  const pathname = decodePathname(request.nextUrl.pathname);
  if (!CRAWLER_MARKER_PATHS.has(pathname)) {
    return null;
  }

  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url, 308);
};

/**
 * 공개 랜딩은 / 만 쓰도록 /welcome 을 홈으로 보낸다.
 */
const redirectWelcomeToHome = (request: NextRequest, from?: NextResponse) => {
  const url = request.nextUrl.clone();
  url.pathname = "/";
  const redirected = NextResponse.redirect(url, 308);

  return from ? copySessionCookies(from, redirected) : redirected;
};

/**
 * Supabase 공개 키가 준비됐는지 확인한다.
 */
const hasSupabaseConfig = () => {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
};

/**
 * 없는 가이드 주소는 로딩 화면 없이 바로 404로 보낸다.
 */
const rejectUnknownGuide = (request: NextRequest) => {
  const pathname = request.nextUrl.pathname;
  if (!pathname.startsWith("/guides/")) {
    return null;
  }

  const slug = pathname.slice("/guides/".length);
  if (!slug || slug.includes("/") || isKnownGuideSlug(slug)) {
    return null;
  }

  const html = `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>가이드를 찾을 수 없어요 | KnitBook</title>
    <style>
      body { margin: 0; background: #f6f4f1; color: #2c2a28; font-family: sans-serif; line-height: 1.7; }
      header, main { max-width: 48rem; margin: 0 auto; padding: 0 1rem; }
      header { display: flex; align-items: center; height: 3.5rem; border-bottom: 1px solid #e4e0da; }
      header a { color: #2c2a28; text-decoration: none; font-weight: 600; }
      main { padding-top: 2.5rem; padding-bottom: 3rem; }
      h1 { font-size: 1.75rem; line-height: 1.3; margin: 0 0 0.75rem; }
      p { margin: 0 0 1rem; color: #5c5854; }
      .actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
      .actions a { display: inline-flex; align-items: center; border-radius: 0.6rem; padding: 0.45rem 0.85rem; text-decoration: none; }
      .primary { background: #5f7a66; color: #fff; }
      .secondary { border: 1px solid #d9d4cc; color: #2c2a28; background: #fff; }
    </style>
  </head>
  <body>
    <header><a href="/">KnitBook</a></header>
    <main>
      <h1>가이드를 찾을 수 없어요</h1>
      <p>주소가 바뀌었거나 아직 없는 글일 수 있어요. 뜨개 가이드 목록에서 다시 찾아 보세요.</p>
      <div class="actions">
        <a class="primary" href="/guides">뜨개 가이드 보기</a>
        <a class="secondary" href="/">홈으로</a>
      </div>
    </main>
  </body>
</html>`;

  return new NextResponse(html, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};

/**
 * KnitBook 요청 미들웨어 진입점이다.
 */
const middleware = async (request: NextRequest) => {
  const markerRedirect = redirectCrawlerMarkerToHome(request);
  if (markerRedirect) {
    return markerRedirect;
  }

  const unknownGuide = rejectUnknownGuide(request);
  if (unknownGuide) {
    return unknownGuide;
  }

  const pathname = request.nextUrl.pathname;
  const onAuthPage = isAuthPath(pathname);

  if (!hasSupabaseConfig()) {
    if (pathname === "/welcome") {
      return redirectWelcomeToHome(request);
    }

    if (pathname === "/") {
      return rewriteGuestHome(request);
    }

    if (isProtectedPath(pathname)) {
      return redirectToLogin(request);
    }

    return NextResponse.next();
  }

  const { supabaseResponse, user } = await updateSession(request);

  // 내부 렌더 경로인 /welcome 을 직접 열면 홈으로 보낸다.
  if (pathname === "/welcome") {
    return redirectWelcomeToHome(request, supabaseResponse);
  }

  // 비로그인 기본 화면은 공개 랜딩이다. 주소는 / 로 두고 본문만 /welcome 을 쓴다.
  if (!user && pathname === "/") {
    return rewriteGuestHome(request, supabaseResponse);
  }

  // 기록장·도안·실 같은 보호 경로는 로그인 화면으로 보낸다.
  if (!user && isProtectedPath(pathname)) {
    return redirectToLogin(request, supabaseResponse);
  }

  // 로그인된 사용자는 인증 페이지 접근 시 메인으로 보낸다.
  if (user && onAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return copySessionCookies(supabaseResponse, NextResponse.redirect(url));
  }

  return supabaseResponse;
};

export default middleware;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
