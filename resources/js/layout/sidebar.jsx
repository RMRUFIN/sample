import { Link } from "@inertiajs/react";
import { IoMenu, IoSearch, IoHome,IoFlag,IoPieChart,IoMail,IoImage,IoCalendar,IoPersonAdd,IoSettings,IoClose } from "react-icons/io5";
import { route } from "ziggy-js";

const Sidebar = ({ isOpen })=>{


    return <>
    
    
             <div className= {`w-20.5 pe-2 h-screen   bg-[#EBEBEB] shadow-lg flex flex-col items-center pt-10 transition-transform  duration-300 ${isOpen ? " -translate-x-64  " : "translate-x-0 "} `} > 
                            
                    <div className="" > 
                        <div className='cursor-pointer  mb-6 p-2.5 text-2xl text-[#444444]'><IoSearch className='ms-3'/></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'> <Link href={route('dashboard')} ><IoHome className='ms-3' /></Link></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><Link href={route('home')} ><IoFlag className='ms-3' /></Link></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><Link href={route('home')}><IoPieChart className='ms-3'/></Link></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><button><IoMail className='ms-3'/></button></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><IoImage className='ms-3'/></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><IoCalendar className='ms-3'/></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><IoPersonAdd className='ms-3'/></div>
                        <div className='cursor-pointer mb-6 p-2.5 text-2xl text-[#444444]'><IoSettings className='ms-3'/></div>
                    </div>
                    
            </div>
    
    </>
}
export default Sidebar;