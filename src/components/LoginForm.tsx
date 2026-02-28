import { useState } from 'react';
import Cookies from 'universal-cookie';

interface LoginData{
    username: string,
    password: string
}

export default function LoginForm(){
    const [data, setData] = useState<LoginData>();

    const fetchLogin = () => {
        fetch('http://localhost:8080/api/v1/auth/authenticate', {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                'Content-type' : 'application/json; charset=UTF-8'  
            }
        })
        .then((response) => response.json())
        .then((res) => {
            const cookies = new Cookies();

            cookies.set("AUTH_TOKEN", `${res?.accessToken}`, { path: '/' });
            cookies.set("REFRESH_TOKEN", `${res?.refreshToken}`, { path: '/' });

            console.log("Auth Token: " + cookies.get("AUTH_TOKEN"));
            console.log("Refresh Token: " + cookies.get("REFRESH_TOKEN"));

            window.location.href = '/';
        })
        .catch((err) => {console.log(err)})
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
        event.preventDefault();
        fetchLogin();
    }

    return(
        <form onSubmit={handleSubmit} className="flex flex-col gap-y-6 w-full">
            <h1 className="text-center text-[1.75em] font-bold"> 
                Login
            </h1>

            <div className="grid grid-cols-3 gap-y-4 w-full">
                <label className="flex items-center">Username</label>
                <input type="text" className="border-b-2 border-black col-span-2 p-1"
                    value={data?.username}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setData({
                            username: event.target.value,
                            password: data?.password == undefined ? '' : data?.password
                        });
                    }} />
                <label className="flex items-center">Password</label>
                <input type="password" className="border-b-2 border-black col-span-2 p-1"
                    value={data?.password}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setData({
                            username: data?.username == undefined ? '' : data?.username,
                            password: event.target.value
                        });
                    }} />
            </div>

            <div className="flex flex-col w-full gap-y-2">
                <button type="submit" className="bg-black text-white 
                    hover:bg-white hover:text-black
                    rounded border-2 border-black p-2
                    transition duration-100 delay-75">
                    Submit
                </button>
                <a href="" className="text-[0.85em] hover:text-gray-400">
                    {"forget your password?"}
                </a>
            </div>
        </form>
    );
}