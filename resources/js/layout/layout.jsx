import Navbar from '../layout/navbar.jsx';
import React from 'react';
import { useState } from 'react';
import Sidebar from '../layout/sidebar.jsx';
const Layout = ({children}) => {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
   

   

    return <>
    
        <div className='flex min-h-screen'>
           
          
            <div className='w-full flex flex-col'>
                  <Navbar toggleSidebar={ toggleSidebar} isSidebarOpen={isSidebarOpen} />
                 <div className='flex flex-row items-center '>
                        <Sidebar isOpen={isSidebarOpen} />
                        <div className={`w-full min-h-screen `}>
                             <main>{ children }</main>
                        </div>
                 </div>
               
            </div>
          
        </div>
    
    </>
}

export default Layout;