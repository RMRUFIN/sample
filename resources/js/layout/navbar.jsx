
import {Link} from '@inertiajs/react'
import { IoMenu,IoNotificationsCircleSharp,IoImage,IoClose } from "react-icons/io5";
 
const Navbar = ({ isSidebarOpen, toggleSidebar }) =>{
    
  
       


    return <>
        <div className="flex justify-between w-full items-center  bg-white shadow">

            <div className='flex items-center w-70  justify-between'>
                    <button onClick={toggleSidebar} className='p-6 cursor-pointer text-white bg-[#444444] text-3xl'>{isSidebarOpen ? <IoMenu/> : <IoClose/>}</button>
                <h1 className='text-3xl font-bold'>WetPackS</h1>
            </div>
           
                
          
            <div className="me-5 md:me-10">
                
                <div className=' flex space-x-5 items-center justify-center'>
                    <div className=' hidden md:block'>
                        <IoNotificationsCircleSharp className='text-3xl '/>
                    </div>
                   <div className=' hidden md:block'>
                        <div className='text-center'>
                            <p className='font-bold text-right'>Rejallejon M. Rufin</p>
                            <p className='text-sm text-gray-500 text-right'>Administrator</p>
                        </div>
                   </div>
                   <div className=' '>
                        <IoImage className='text-4xl text-[#444444] rounded-full border-2 border-gray-300'/>
                   </div>
                </div>
               
            </div>
        </div>
    </>

}
export default Navbar;