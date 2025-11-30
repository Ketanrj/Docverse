import Logo from "../assets/Logo"
import { Avatar } from "./Avatar"
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
import axios from "../api/axios";
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import useAuth from "../hooks/useAuth";
type Props = {}

const MEURL = '/api/auth/me';
interface User {
    name: string;
    email: string;
}

function NavBar({ }: Props) {
    const [user, setUser] = useState<User | null>(null);
    const { auth } = useAuth();
    // const axiosPrivate = useAxiosPrivate();


    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchUserData = async () => {
            try {
                const response = await axios.get(MEURL, {
                    signal: controller.signal,
                    headers: {
                        Authorization: `${auth.token}`,
                    },
                    withCredentials: true
                });
                isMounted && setUser(response.data);
                if (response.status === 200) {
                    console.log(response.data);
                    setUser(response.data);
                }
            } catch (error) {
                if (isAxiosError(error)) {
                    console.error("Unable to load user data:", error.response?.data || error.message);
                }
            }
        };

        fetchUserData();

        return () => {
            isMounted = false;
            controller.abort();
        }
    }, []); // ✅ dependency


    return (
        <div className="flex w-full h-16 px-2 py-2 border-b border-slate-200">
            <div className="flex justify-between mx-2 w-full px-2 items-center">
                <div className="flex items-center gap-1">
                    <span className="inline-block"><Logo width="24" height="28"   /></span>
                    <h3 className="font-satoshi text-xl text-slate-800 font-semibold font-stretch-50%">Docverse</h3>
                </div>
                <div className="items-center">
                    <Avatar
                        size="sm"
                        src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80"
                        alt={user?.name || ''}
                        title={user?.name || ''}
                        subtitle={user?.email}
                    />
                </div>
            </div>
        </div>
    )
}

export default NavBar