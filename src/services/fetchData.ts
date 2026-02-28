import { type APIResponse } from "../types/api";

export default async function fetchData(url: string): Promise<any> {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Error getting data');
        }

        const data = await response.json();
        
        return data;
    } catch (error) {
        throw error;
    }
}

export async function getData(url: string, head? : { Authorization: string }): Promise<{
    data: any | null;
    error: APIResponse | null 
}> {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                'Access-Control-Allow-Origin' : '*',
                'Content-type' : 'application/json; charset=UTF-8',
                'Authorization' :  `Bearer ${head?.Authorization}`,
                'TimeZone' : `${timeZone}`
            }
        });

        if (!response.ok) {
            const data = await response.json();

            const apiResponse: APIResponse = {
                statusCode: data?.statusCode,
                message: data?.message,
                time: new Date(data?.time),
            }

            return { data: null, error: apiResponse};
        }

        const data = await response.json();
        
        return { data: data, error: null};
    } catch (error) {
        const apiResponse: APIResponse = {
            statusCode: 500,
            message: "Service Error",
            time: new Date(),
        }

        return { data: null, error: apiResponse};
    }
}