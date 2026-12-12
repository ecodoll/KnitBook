import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { fetchAuth } from "@/lib/supabase/auth-fetch";

/**
 * 요청마다 Supabase 세션 쿠키를 갱신한다.
 * 인증 서버가 멈추면 비로그인으로 보고 페이지는 그대로 연다.
 */
const updateSession = async (request: NextRequest) => {
  let supabaseResponse = NextResponse.next({
    request,
  });

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        global: {
          fetch: fetchAuth,
        },
        cookies: {
          getAll: () => {
            return request.cookies.getAll();
          },
          setAll: (cookiesToSet) => {
            cookiesToSet.forEach(({ name, value }) => {
              request.cookies.set(name, value);
            });
            supabaseResponse = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) => {
              supabaseResponse.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    // getClaims()로 JWT를 로컬 검증한다. (getUser()보다 화면 전환이 빠르다)
    const { data, error } = await supabase.auth.getClaims();

    if (error && process.env.NODE_ENV === "development") {
      console.error("[세션 확인 실패]", error.message);
    }

    const userId =
      !error && typeof data?.claims?.sub === "string" ? data.claims.sub : null;

    return { supabaseResponse, user: userId ? { id: userId } : null };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("[세션 확인 실패]", error);
    }

    return { supabaseResponse, user: null };
  }
};

export { updateSession };
