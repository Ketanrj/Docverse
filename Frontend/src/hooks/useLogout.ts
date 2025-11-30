import useAuth from "./useAuth"
import axios from "../api/axios";


const LOGOUT_URL = "/api/auth/logout"


function useLogout() {
    const { setAuth } = useAuth();

    const logoutUser = async () => {
        try {
            setAuth({});
        const res = await axios.post(LOGOUT_URL,
            { withCredentials: true }
        )
        if (res.status === 200) {
            console.log(res.data.message);
        }
        } catch (error) {
            console.log('Error Logging out', error);
        }
    }

    return logoutUser;
}



export default useLogout