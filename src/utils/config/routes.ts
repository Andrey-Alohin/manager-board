export const ROUTES = {
  login: "/login",
  dashboard: "/dashboard",
  turnover: "/turnover",
  locations: "/locations",
} as const;

export const NAV_ITEMS = [
  { href: ROUTES.dashboard, label: "Дашборд" },
  { href: ROUTES.turnover, label: "Пошук та оберт" },
  { href: ROUTES.locations, label: "Локації" },
];

export const PUBLIC_ROUTES: string[] = [ROUTES.login];

export const DEFAULT_AUTH_REDIRECT = ROUTES.dashboard;

export const LOGIN_REDIRECT = ROUTES.login;

export function matchesRoute(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(route + "/");
}

export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route));
}
