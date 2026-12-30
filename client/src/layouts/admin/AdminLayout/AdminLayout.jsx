import AdminHeader from '../header/Header/Header';
import AdminSidebar from '../sidebar/Sidebar/Sidebar';
import { useUIStore } from '@/store';
import { Outlet } from 'react-router-dom';
const AdminLayout = () => {
  const { isSidebarOpen } = useUIStore();
  return (
    <div className='relative h-screen'>
      <AdminSidebar />
      {isSidebarOpen && (
        <div className='fixed z-40 inset-0 bg-primary/50 lg:hidden'></div>
      )}
      <div className='lg:ml-72'>
        <AdminHeader />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
