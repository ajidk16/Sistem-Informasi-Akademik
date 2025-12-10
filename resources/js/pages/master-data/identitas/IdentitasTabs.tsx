import React from "react";
import { Link } from "@inertiajs/react";

interface IdentitasTabsProps {
  active: string;
}

const tabs = [
  { name: 'Universitas', routes: ['master-data.identitas.universitas.index', 'master-data.identitas.universitas.create', 'master-data.identitas.universitas.edit'] },
  { name: 'Sistem', routes: ['master-data.identitas.sistem'] },
  { name: 'Email', routes: ['master-data.identitas.email'] },
  { name: 'Google Captcha', routes: ['master-data.identitas.google-captcha'] },
  { name: 'Config', routes: ['master-data.identitas.config'] },
  { name: 'WAGateway', routes: ['master-data.identitas.wa-gateway'] },
  { name: 'PayemntGateway', routes: ['master-data.identitas.payment-gateway'] },
  { name: 'Info', routes: ['master-data.identitas.info'] },
];

export default function IdentitasTabs({ active }: IdentitasTabsProps) {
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
