import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                background: "#0f1225",
                color: "#e2e8f0",
            }}
        >
            <Sidebar />
            <main
                style={{
                    flex: 1,
                    overflow: "auto",
                    padding: 28,
                }}
            >
                <Outlet />
            </main>
        </div>
    );
}
