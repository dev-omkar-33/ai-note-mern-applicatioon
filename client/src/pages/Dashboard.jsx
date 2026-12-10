import { FaGreaterThan } from "react-icons/fa6";
import { TiPencil } from "react-icons/ti";
export default function Dashboard(){
    return (
        <div className="mx-4">
            <h3 className="w-full border text-sm flex items-center"> <FaGreaterThan  className="h-3 pr-1"/> Dashboard</h3>

            <div className="">
                <h1 className="text-2xl font-bold">Good Morning, Alex</h1>
                <p className="text-sm font-bold text-gray-400">Here is what happing with your notes today</p>
            </div>
            
            <div className="bg-blue-400 min-w-full flex flex-row justify-between items-center px-4 mt-5 rounded-lg py-7 ">
                <div className="px-3 py-3">
                    <h2 className="text-white font-bold text-2xl">What are you thinking about?</h2>
                    <p className="text-[14px] font-bold text-black">Capture an idea before it slips away.</p>
                </div>
                <div className="flex min-w-[400px] max-h-[30px] justify-end">
                    <input type="text" className="border rounded-sm pl-2 w-full text-sm bg-gray-100" placeholder="write your wish..." />
                    <button className="bg-blue-500 px-2 ml-1 rounded-sm py-1 flex items-center min-w-[100px] cursor-pointer">
                        <span className=""><TiPencil className="mr-2"/></span>
                        <span className="text-sm flex">New note</span>
                    </button>
                </div>
            </div>

            <div className="min-w-full my-4 flex flex-row gap-1justify-between">
                <div className="flex flex-col justify-center items-start border border-gray-200 rounded-sm w-[200px] px-4 py-5 shadow">
                    <h3 className="text-sm text-gray-400">Total notes</h3>
                    <h1 className="text-xl font-bold my-3">128</h1>
                    <h3 className="text-sm text-blue-500">+12 this month</h3>
                </div>

               <div className="flex flex-col justify-center items-start border border-gray-200 rounded-sm w-[200px] px-4 py-5 shadow">
                    <h3 className="text-sm text-gray-400">Total notes</h3>
                    <h1 className="text-xl font-bold my-3">128</h1>
                    <h3 className="text-sm text-blue-500">+12 this month</h3>
                </div>

                <div className="flex flex-col justify-center items-start border border-gray-200 rounded-sm w-[200px] px-4 py-5 shadow">
                    <h3 className="text-sm text-gray-400">Total notes</h3>
                    <h1 className="text-xl font-bold my-3">128</h1>
                    <h3 className="text-sm text-blue-500">+12 this month</h3>
                </div>

                <div className="flex flex-col justify-center items-start border border-gray-200 rounded-sm w-[200px] px-4 py-5 shadow">
                    <h3 className="text-sm text-gray-400">Total notes</h3>
                    <h1 className="text-xl font-bold my-3">128</h1>
                    <h3 className="text-sm text-blue-500">+12 this month</h3>
                </div>
            </div>


            <div className="min-w-full grid grid-cols-2 h-auto gap-3">

                <div className="border border-gray-200 rounded-lg">
                    <div className="border-b  rounded-sm border-gray-300 h-auto py-6 flex justify-between px-4">
                        <p className="font-bold text-md">Recent notes</p>
                        <a href="/login" className="text-blue-600 text-sm ">View all</a>
                    </div>

                    <div className="border-b  rounded-sm border-gray-300 h-auto py-6 flex justify-between px-3">
                        <div className="flex flex-col">
                        <h3 className="text-sm">Q3 Product Strategy</h3>
                        <p className="text-sm text-gray-600 font-light">work . 2 hours ago</p>
                        </div>
                        <div className="text-2xl">...</div>
                    </div>

                    <div className="border-b  rounded-sm border-gray-300 h-auto py-6 flex justify-between px-3">
                        <div className="flex flex-col">
                        <h3 className="text-sm">Q3 Product Strategy</h3>
                        <p className="text-sm text-gray-600 font-light">work . 2 hours ago</p>
                        </div>
                        <div className="text-2xl">...</div>
                    </div>

                     <div className="border-b  rounded-sm border-gray-300 h-auto py-6 flex justify-between px-3">
                        <div className="flex flex-col">
                        <h3 className="text-sm">Q3 Product Strategy</h3>
                        <p className="text-sm text-gray-600 font-light">work . 2 hours ago</p>
                        </div>
                        <div className="text-2xl">...</div>
                    </div>

                </div>         




                <div className="border border-gray-200 ">
                    <span className="">logo</span>
                    <h2 className="">AI Insights</h2>

                    <p className="">Your notes mention product strategy 14 times this month.</p>

                    <button className="">Explore Insights </button>
                </div>
            </div>
            
            <div className="">
                <h1 className="">Continue where you left off</h1>

                <div className="">
                    <span className="">Logo</span>
                    <div className="">...</div>

                    <h3 className="">Q3 Product Strategy</h3>
                    <p className="">Edited 2 hours ago</p>
                </div>


                 <div className="">
                    <span className="">Logo</span>
                    <div className="">...</div>

                    <h3 className="">Q3 Product Strategy</h3>
                    <p className="">Edited 2 hours ago</p>
                </div>

                 <div className="">
                    <span className="">Logo</span>
                    <div className="">...</div>

                    <h3 className="">Q3 Product Strategy</h3>
                    <p className="">Edited 2 hours ago</p>
                </div>

            </div>
        </div>
    )
}



