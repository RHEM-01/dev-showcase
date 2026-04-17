import { Outlet } from "react-router";
import Navbar from "../components/web/Navbar";

export default function Layout() {
    return (
        <main className="min-h-screen w-full px-5 sm:px-10 md:px-20 lg:px-50">
            <div>
                <Navbar />
                <Outlet />
            </div>
        </main>
    )
}