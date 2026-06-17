'use client';

import Sidebar from '@/components/Sidebar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <main className="flex-1 p-8 bg-slate-50">{children}</main>
    </div>
  );
}
