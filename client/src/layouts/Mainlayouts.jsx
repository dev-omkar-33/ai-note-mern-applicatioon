import Header from "../components/Header";
import Footer from "../components/Footer";
import DashboardLayout from '../layouts/DashboardLayout'

export default function Mainlayouts(){
    return (
        <div className="min-h-screen flex flex-col">
            <Header/>
            <main className="flex-1 w-full min-w-0">
                <DashboardLayout/>
            </main>
            <Footer/>

        </div>
    )
}



