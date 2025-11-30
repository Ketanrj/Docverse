import useAuth from "./useAuth";
import { axiosPrivate } from "../api/axios";

const REFRESH_URL =  "api/refresh/";

const useRefreshToken = () => {
    const { auth, setAuth } = useAuth();

    const refresh = async () => {
        try {
            const response = await axiosPrivate.get(REFRESH_URL,{
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true,

            });

            setAuth({ 
                    ...auth, 
                    token: response.data.accessToken, // Assuming your backend sends the email
                });


            return response.data.accessToken;
        } catch (error) {
            console.error('Refresh token failed:', error);
            throw error;
        }
    }

    return refresh;
}

export default useRefreshToken;