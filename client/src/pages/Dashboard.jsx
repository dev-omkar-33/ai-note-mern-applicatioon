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
            
            <div className="bg-blue-400 min-w-full flex flex-row justify-between items-center px-4 mt-5 rounded-lg ">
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

            <div className="">
                <div className="">
                    <h3 className="">Total notes</h3>
                    <h1 className="">128</h1>
                    <h3 className="">+12 this month</h3>
                </div>

                 <div className="">
                    <h3 className="">Total notes</h3>
                    <h1 className="">128</h1>
                    <h3 className="">+12 this month</h3>
                </div>

                 <div className="">
                    <h3 className="">Total notes</h3>
                    <h1 className="">128</h1>
                    <h3 className="">+12 this month</h3>
                </div>

                 <div className="">
                    <h3 className="">Total notes</h3>
                    <h1 className="">128</h1>
                    <h3 className="">+12 this month</h3>
                </div>
            </div>


            <div className="">
                <div className="">
                    <div className="">
                        <p className="">Recent notes</p>
                        <p className="">View all</p>
                    </div>

                    <div className="">
                        <h3 className="">Q3 Product Stratey</h3>
                        <p className="">work . 2 hours ago</p>
                        <div className="">...</div>
                    </div>

                     <div className="">
                        <h3 className="">Q3 Product Stratey</h3>
                        <p className="">work . 2 hours ago</p>
                        <div className="">...</div>
                    </div>

                     <div className="">
                        <h3 className="">Q3 Product Stratey</h3>
                        <p className="">work . 2 hours ago</p>
                        <div className="">...</div>
                    </div>

                </div>
                <div className="">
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



