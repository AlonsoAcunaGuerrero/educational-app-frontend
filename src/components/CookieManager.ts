import Cookies from "universal-cookie";

const AUTH_TOKEN_COOKIE_LOCATION: string = "AUTH_TOKEN";
const REFRESH_TOKEN_COOKIE_LOCATION: string = "REFRESH_TOKEN";

export default class CookieManager{
    static setAuthCookies(newAccessToken: string, newRefreshToken: string) {
        const cookies = new Cookies();

        cookies.set(AUTH_TOKEN_COOKIE_LOCATION, `${newAccessToken}`, { path: '/' });
        cookies.set(REFRESH_TOKEN_COOKIE_LOCATION, `${newRefreshToken}`, { path: '/' });
    }

    static getAuthCookie(): string | null{
        const cookies = new Cookies();

        return cookies.get(AUTH_TOKEN_COOKIE_LOCATION) || null;
    }

    static getRefreshCookie(): string | null {
        const cookies = new Cookies();

        return cookies.get(REFRESH_TOKEN_COOKIE_LOCATION) || null;
    }

    static clearCookies(): void {
        const cookies = new Cookies();

        cookies.remove(AUTH_TOKEN_COOKIE_LOCATION,  { path: '/' });
        cookies.remove(REFRESH_TOKEN_COOKIE_LOCATION,  { path: '/' });
    }
}