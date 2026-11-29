import { Outlet } from "react-router";
import { NavLink } from "react-router";

const items = [
    {label: "Dashboard", path: '/dashboard'},
    {label: "Notes", path: '/notes'},
    {label: "AI Assistant", path: '/assistant'},
    {label: "Search", path: '/search'},
]

export default function DashboardLayout(){
    return(
        <div className="min-w-full" style={{ display: "grid", gridTemplateColumns: "250px 1fr" }}>
            <aside className="min-h-screen bg-blue-200 ">
                <nav className="flex flex-col">
                    {items.map((item)=> (
                        <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({isActive})=>`flex w-full items-center py-1 px-2 ${isActive ? 'bg-blue-300 min-w-full': 'text-black min-w-full'}`}
                        >
                        {item.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
            <main className="w-full">
                <Outlet/>
            </main>
        </div>
    )
}




