


export async function get(url: string, head? : { Authorization: string }) : Promise<Response> {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return await fetch(url, {
        method: "GET",
        headers: {
            'Access-Control-Allow-Origin' : '*',
            'Content-type' : 'application/json; charset=UTF-8',
            'Authorization' :  `${head?.Authorization}`,
            'TimeZone' : `${timeZone}`
        }
    });
}