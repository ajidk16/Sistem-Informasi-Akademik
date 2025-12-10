import { Link } from "@inertiajs/react";

interface BiayaTabsProps {
  active: string;
}

const tabs = [
  { name: 'Komposisi', routes: ['master-data.biaya-potongan.komposisi.index'] },
  { name: 'Biaya & Potongan', routes: ['master-data.biaya-potongan.biaya.index'] },
  { name: 'Biaya & Potongan Mahasiswa', routes: ['master-data.biaya-potongan.mahasiswa.index'] },
  { name: 'Setup Beasiswa', routes: ['master-data.biaya-potongan.beasiswa.index'] },
];

export default function BiayaTabs({ active }: BiayaTabsProps) {
  return (
    <nav className="flex space-x-6" aria-label="Tabs">
      {tabs.map(tab => (
        <Link
          key={tab.name}
          href={route(tab.routes[0])}
          className={
            "px-3 py-2 text-sm font-medium focus:outline-none rounded-t " +
            (tab.routes.includes(active)
              ? "border-b-2 border-blue-500 text-gray-900 bg-white "
              : "text-gray-900 bg-white ")
          }
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  );
}
