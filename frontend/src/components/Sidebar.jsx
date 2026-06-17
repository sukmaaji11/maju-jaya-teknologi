'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
  LayoutDashboard,
  Users,
  Briefcase,
  ClipboardList,
  LogOut,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('user'));

    setUser(currentUser);
  }, []);

  const menus = [
    ...(user?.role === 'admin'
      ? [
          {
            title: 'Dashboard',
            href: '/dashboard',
            icon: LayoutDashboard,
          },
          {
            title: 'Jabatan',
            href: '/jabatan',
            icon: Briefcase,
          },

          {
            title: 'Pegawai',
            href: '/pegawai',
            icon: Users,
          },
        ]
      : []),

    {
      title: 'Presensi',
      href: '/presensi',
      icon: ClipboardList,
    },
  ];

  const logout = () => {
    localStorage.removeItem('token');

    localStorage.removeItem('user');

    router.push('/login');
  };

  return (
    <aside className="w-64 bg-white border-r min-h-screen">
      <div className="p-6">
        <h1 className="text-xl font-bold">PT Maju Jaya</h1>

        <p className="text-sm text-slate-500">{user?.role}</p>
      </div>

      <div className="space-y-2 px-4">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                pathname === menu.href
                  ? 'bg-black text-white'
                  : 'hover:bg-slate-100'
              }`}
            >
              <Icon size={18} />

              {menu.title}
            </Link>
          );
        })}

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
