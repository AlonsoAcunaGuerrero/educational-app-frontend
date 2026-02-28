import CookieManager from "../components/CookieManager";
import { get } from "../components/fetchAPI";
import { API_URL } from "../types/api";

export async function refreshAuth(refreshToken: string | null){
    if(refreshToken){
        await get(`${API_URL}/auth/refresh_token`, { Authorization: `Bearer ${refreshToken}` })
        .then(async (res) => {
            if(res.ok) {
                const data = await res.json();
                
                const newAccessToken: string = data?.accessToken;
                const newRefreshToken: string = data?.refreshToken;

                CookieManager.setAuthCookies(newAccessToken, newRefreshToken);

                window.location.reload();
            }else{
                window.location.href = '/login';
            }
        }).catch((e) => {
            window.location.href = '/login';
        })
    }else{
        window.location.href = '/login';
    }
}

export async function validateAuth(accessToken: string | null, refreshToken: string | null){    
    if(accessToken && refreshToken){
        await get(`${API_URL}/auth/validate`, { Authorization: `Bearer ${accessToken}` })
        .then((res) => {
            if(!res.ok) {
                refreshAuth(refreshToken);
            }
        })
        .catch((e) => {
            window.location.href = '/login';
        })
    }else{
        window.location.href = '/login';
    }
}

validateAuth(
    CookieManager.getAuthCookie(), 
    CookieManager.getRefreshCookie()
);