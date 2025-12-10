import React from 'react';
import { Link, router } from '@inertiajs/react';

interface KurikulumTabsProps {
  active: string;
}

// Extend the Window interface to include the route function
declare global {
  interface Window {
    route: (name: string, params?: Record<string, unknown>) => string;
  }
}

const tabs = [
  { name: 'Kurikulum', routes: ['master-data.matakuliah.kurikulum.index'] },
  { name: 'Konsentrasi', routes: ['master-data.matakuliah.konsentrasi.index'] },
  { name: 'Jenis Mata Kuliah', routes: ['master-data.matakuliah.jenis-mk.index'] },
  { name: 'Pilihan Wajib', routes: ['master-data.matakuliah.pilihan-wajib.index'] },
  { name: 'Jenis Kurikulum', routes: ['master-data.matakuliah.jenis-kurikulum.index'] },
  { name: 'Master MK', routes: ['master-data.matakuliah.master-mk.index'] },
  { name: 'Mata Kuliah', routes: ['master-data.matakuliah.mata-kuliah.index', 'master-data.matakuliah.mata-kuliah.create','master-data.matakuliah.mata-kuliah.edit'] },
  { name: 'Mata Kuliah Kompetensi', routes: ['master-data.matakuliah.mata-kuliah-kompetensi.index'] },
  { name: 'Mata Kuliah Setara', routes: ['master-data.matakuliah.mata-kuliah-setara.index'] },
  { name: 'Nilai', routes: ['master-data.matakuliah.nilai.index'] },
  { name: 'MaxSKS', routes: ['master-data.matakuliah.max-sks.index'] },
  { name: 'Kehadiran SKS', routes: ['master-data.matakuliah.kehadiran-sks.index'] },
  { name: 'Paket Matakuliah', routes: ['master-data.matakuliah.paket-matakuliah.index'] },
  { name: 'Predikat', routes: ['master-data.matakuliah.predikat.index'] },
];

export default function KurikulumTabs({ active }: KurikulumTabsProps) {
  const getActiveTab = () => {
    return tabs.find(tab => tab.routes.includes(active))?.routes[0] || '';
  };

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="w-full">
        {/* Desktop View - 2 Rows Grid (lg and above) */}
        <div className="hidden lg:block">
          {/* First Row - 7 tabs */}
          <nav className="grid grid-cols-7 gap-0" aria-label="Tabs">
            {tabs.slice(0, 7).map(tab => (
              <Link
                key={tab.name}
                href={typeof window !== 'undefined' && window.route ? window.route(tab.routes[0]) : '#'}
                className={
                  'relative flex flex-col items-center justify-center px-2 py-3 text-xs font-medium min-h-[55px] transition-all duration-200 hover:bg-gray-50 border-r border-gray-200 last:border-r-0 ' +
                  (tab.routes.includes(active)
                    ? 'text-blue-700 font-semibold bg-blue-50 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-1 after:bg-blue-500'
                    : 'text-gray-700 hover:text-blue-700')
                }
                title={tab.name}
                preserveScroll
                preserveState
              >
                <span className="leading-tight text-center break-words line-clamp-2 px-1">
                  {tab.name}
                </span>
              </Link>
            ))}
          </nav>
          {/* Second Row - 7 tabs */}
          <nav className="grid grid-cols-7 gap-0 border-t border-gray-100" aria-label="Tabs">
            {tabs.slice(7, 14).map(tab => (
              <Link
                key={tab.name}
                href={typeof window !== 'undefined' && window.route ? window.route(tab.routes[0]) : '#'}
                className={
                  'relative flex flex-col items-center justify-center px-2 py-3 text-xs font-medium min-h-[55px] transition-all duration-200 hover:bg-gray-50 border-r border-gray-200 last:border-r-0 ' +
                  (tab.routes.includes(active)
                    ? 'text-blue-700 font-semibold bg-blue-50 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-1 after:bg-blue-500'
                    : 'text-gray-700 hover:text-blue-700')
                }
                title={tab.name}
                preserveScroll
                preserveState
              >
                <span className="leading-tight text-center break-words line-clamp-2 px-1">
                  {tab.name}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Tablet View - Horizontal Scrolling (md to lg) */}
        <div className="hidden md:block lg:hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <nav className="flex min-w-max" aria-label="Tabs">
              {tabs.map(tab => (
                <Link
                  key={tab.name}
                  href={typeof window !== 'undefined' && window.route ? window.route(tab.routes[0]) : '#'}
                  className={
                    'relative flex flex-col items-center justify-center px-4 py-3 text-sm font-medium min-h-[60px] transition-all duration-200 hover:bg-gray-50 border-r border-gray-200 last:border-r-0 min-w-[140px] ' +
                    (tab.routes.includes(active)
                      ? 'text-blue-700 font-semibold bg-blue-50 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-1 after:bg-blue-500'
                      : 'text-gray-700 hover:text-blue-700')
                  }
                  title={tab.name}
                  preserveScroll
                  preserveState
                >
                  <span className="leading-tight text-center break-words line-clamp-2 px-1">
                    {tab.name}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile View - Dropdown (below md) */}
        <div className="md:hidden">
          <div className="px-4 py-3">
            <select
              className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
              value={getActiveTab()}
              onChange={(e) => {
                if (e.target.value && typeof window !== 'undefined' && window.route) {
                  router.visit(window.route(e.target.value), { preserveScroll: true, preserveState: true });
                }
              }}
            >
              {tabs.map(tab => (
                <option key={tab.name} value={tab.routes[0]}>
                  {tab.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
