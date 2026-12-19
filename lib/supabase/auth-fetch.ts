/** Vercel 미들웨어 제한(25초)보다 짧게 인증 요청을 끊는다. */
const AUTH_FETCH_TIMEOUT_MS = 4000;

/**
 * 인증 서버에 닿지 못하면 재시도 없이 바로 실패로 끝낸다.
 * 네트워크 오류를 그대로 던지면 세션 갱신이 약 30초간 재시도되어 페이지가 504가 된다.
 */
const fetchAuth = async (
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> => {
  const timeoutSignal = AbortSignal.timeout(AUTH_FETCH_TIMEOUT_MS);
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeoutSignal])
    : timeoutSignal;

  try {
    return await fetch(input, { ...init, signal });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("[인증 서버 연결 실패]", error);
    }

    return new Response(
      JSON.stringify({
        error: "auth_unavailable",
        error_description: "인증 서버에 연결하지 못했습니다.",
      }),
      {
        status: 401,
        headers: { "content-type": "application/json" },
      }
    );
  }
};

export { fetchAuth, AUTH_FETCH_TIMEOUT_MS };
