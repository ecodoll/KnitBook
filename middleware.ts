import { NextResponse, type NextRequest } from "next/server";
import { isAuthPath } from "@/lib/supabase/auth-routes";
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
 * KnitBook 요청 미들웨어 진입점이다.
 */
const middleware = async (request: NextRequest) => {
  const markerRedirect = redirectCrawlerMarkerToHome(request);
  if (markerRedirect) {
    return markerRedirect;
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
