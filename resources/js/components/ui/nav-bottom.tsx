import React from "react";
import { Home, BookOpen, Users, Database, User } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";

function MobileNavBar() {
  const [isMobile, setIsMobile] = React.useState(false);
  const { url } = usePage(); // Pindahkan ke atas agar tidak conditional

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile) return null;

  // Helper untuk cek active, exact match jika pattern === '/dashboard', else startsWith
  const isActive = (pattern: string) => {
    if (pattern === '/dashboard') {
      return url === '/dashboard';
    }
    return url.startsWith(pattern);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-blue-800 via-blue-900 to-indigo-900 text-white z-50 block md:hidden">
      <div className="flex justify-between items-center p-4">
        <Link href={route('dashboard')} className={`flex-1 text-center flex flex-col items-center ${isActive('/dashboard') ? 'text-blue-300 font-bold' : ''}`} as="button">
          <Home className={`w-6 h-6 mx-auto ${isActive('/dashboard') ? 'text-blue-300' : ''}`} />
          <span className="text-xs">Beranda</span>
        </Link>
        <Link href={route('dashboard')} className={`flex-1 text-center flex flex-col items-center ${isActive('/kabaa') ? 'text-blue-300 font-bold' : ''}`} as="button">
          <BookOpen className={`w-6 h-6 mx-auto ${isActive('/kabaa') ? 'text-blue-300' : ''}`} />
          <span className="text-xs">KaBAA</span>
        </Link>
        <Link href={route('authorization.roles.index')} className={`flex-1 text-center flex flex-col items-center ${isActive('/dashboard/authorization/roles') ? 'text-blue-300 font-bold' : ''}`} as="button">
          <Users className={`w-6 h-6 mx-auto ${isActive('/dashboard/authorization/roles') ? 'text-blue-300' : ''}`} />
          <span className="text-xs">Role & Izin</span>
        </Link>
        <Link href={route('master-data.identitas.universitas.index')} className={`flex-1 text-center flex flex-col items-center ${isActive('/master-data') ? 'text-blue-300 font-bold' : ''}`} as="button">
          <Database className={`w-6 h-6 mx-auto ${isActive('/master-data') ? 'text-blue-300' : ''}`} />
          <span className="text-xs">Master Data</span>
        </Link>
        <Link href={route('dashboard')} className={`flex-1 text-center flex flex-col items-center ${isActive('/profile') ? 'text-blue-300 font-bold' : ''}`} as="button">
          <User className={`w-6 h-6 mx-auto ${isActive('/profile') ? 'text-blue-300' : ''}`} />
          <span className="text-xs">Profile</span>
        </Link>
      </div>
    </div>
  );
}

export default MobileNavBar;
