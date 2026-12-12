import { Database } from "@/types/database.types";
import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { SUPABASE_CONFIG } from "../config/supabase";
import {
  DEFAULT_AUTH_REDIRECT,
  isPublicRoute,
  LOGIN_REDIRECT,
  matchesRoute,
  ROUTES,
} from "../config/routes";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });
  let cacheHeaders: Record<string, string> = {};

  const supabase = createServerClient<Database>(
    SUPABASE_CONFIG.url,
    SUPABASE_CONFIG.key,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
          cacheHeaders = headers ?? {};
          Object.entries(cacheHeaders).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value),
          );
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const pathname = request.nextUrl.pathname;

  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    const response = NextResponse.redirect(url);
    supabaseResponse.cookies
      .getAll()
      .forEach(({ name, value, ...options }) =>
        response.cookies.set(name, value, options),
      );
    Object.entries(cacheHeaders).forEach(([key, value]) =>
      response.headers.set(key, value),
    );
    return response;
  };

  if (!claims && !isPublicRoute(pathname)) return redirectTo(LOGIN_REDIRECT);
  if (claims && (matchesRoute(pathname, ROUTES.login) || pathname === "/")) {
    return redirectTo(DEFAULT_AUTH_REDIRECT);
  }

  return supabaseResponse;
}
