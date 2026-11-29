import { MdKeyboardArrowDown } from "react-icons/md";

export default function Header(){
    
     return (
     <header className="flex min-w-full bg-blue-200 items-center px-8 py-2 justify-between shadow-md">
            <div className="flex justify-between flex-wrap ">
            <p className="font-bold text-xl">NoteAI</p>
            </div>
            <div className="flex gap-3 items-center">
                <div className="bg-pink-500 w-8 h-8 rounded-full"></div>
                <p className="">Alex Morgan</p>
                <span className=""><MdKeyboardArrowDown size={20}/></span>
            </div>
        </header>
    )
}





