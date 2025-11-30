import Sidebar from "@/components/Sidebar/Sidebar"
// import NavBar from "@/components/NavBar"
import useAuth from "@/hooks/useAuth"
import { Outlet } from 'react-router'



type Props = {}

function Homepage({ }: Props) {
    const { auth } = useAuth();
    console.log(auth);

    return (
        <>
            <div className="flex flex-col h-screen overflow-hidden">
                <div className="flex flex-1 overflow-hidden">
                    <Sidebar />
                    <main className="flex-1 overflow-hidden">
                        <section className="w-full h-full flex justify-start">
                            <Outlet />
                        </section>
                    </main>
                </div>
            </div>
        </>
    )
}

export default Homepage