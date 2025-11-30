import { Outlet } from "react-router";
import useAuth from "../hooks/useAuth";
import useRefreshToken from "../hooks/useRefreshToken";
import { useState, useEffect } from "react";


type Props = {}

function PersistLogin({ }: Props) {
    const [isLoading, setIsLoading] = useState(true);
    const { auth } = useAuth();
    const refresh = useRefreshToken();

    useEffect(() => {
        const verifyRefreshToken = async () => {
            try {
                const token = await refresh();
                console.log(token);
            } catch (error) {
                console.error('Failed to refresh token:', error);
            } finally {
                setIsLoading(false);
            }
        }

        !auth.token ? verifyRefreshToken() : setIsLoading(false);

    }, [auth.token]) 

    useEffect(() => {
        console.log(`{isLoading: ${isLoading} }`)
        console.log('Access Token:', auth.token)
    }, [isLoading])

    return (
        <>
            {isLoading 
            ?  <p>Loading...</p>
            : <Outlet/>}
        </>
    )
}

export default PersistLogin