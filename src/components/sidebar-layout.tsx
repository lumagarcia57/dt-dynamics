"use client";
import {
  ChevronLeft,
  ClipboardList,
  Headset,
  Home,
  Menu,
  ScanEye,
  Tag,
  X,
} from "lucide-react";
import { PropsWithChildren, useState } from "react";
import MenuItemGroup from "./menu-item-group";
import MenuItemLink from "./menu-item-link";
import SidebarUserCard from "./sidebar-user-card";

const MENU_ITENS = [
  {
    icon: Home,
    label: "Dashboard",
    href: "/",
  },
  {
    icon: ClipboardList,
    label: "Ordens de Serviços",
    href: "/orders",
    children: [
      { label: "Para iniciar", href: "/orders/pending" },
      { label: "Em andamento", href: "/orders/in-progress" },
      { label: "Concluídas", href: "/orders/completed" },
      { label: "Todas", href: "/orders/all" },
    ],
  },
  {
    icon: ScanEye,
    label: "Instalações Monitoradas",
    href: "/facilities",
  },
  {
    icon: Tag,
    label: "Ident. de Componentes",
    href: "/components",
  },
  {
    icon: Headset,
    label: "Ajuda & Suporte",
    href: "/help",
  },
];

function SidebarLayout({ children }: PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <div className="flex h-screen bg-gray-50">
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          bg-primary-600 text-white border-r border-white/30
          transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-20" : "lg:w-72"}
          w-64
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            {!isCollapsed && (
              <h1 className="text-xl font-bold text-white\95 truncate">
                DT Dynamics
              </h1>
            )}
            <button
              onClick={isCollapsed ? toggleCollapse : toggleSidebar}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5 text-white/80" />
            </button>
            <button
              onClick={toggleCollapse}
              className={`hidden lg:block p-2 rounded-lg hover:bg-white/10 transition-all ${
                isCollapsed ? "rotate-180 mx-auto" : ""
              }`}
              aria-label={isCollapsed ? "Expandir menu" : "Colapsar menu"}
            >
              <ChevronLeft className="w-5 h-5 text-white/80" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {MENU_ITENS.map((item) => (
                <li key={item.label}>
                  <div>
                    {item.children && item.children.length > 0 ? (
                      <MenuItemGroup
                        Icon={item.icon}
                        isChild={false}
                        isCollapsed={isCollapsed}
                        item={item}
                      />
                    ) : (
                      <MenuItemLink
                        Icon={item.icon}
                        isChild={false}
                        isCollapsed={isCollapsed}
                        item={item}
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <SidebarUserCard isCollapsed={isCollapsed} />
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-4 py-1.5 lg:hidden flex items-center justify-between">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
        </header>

        <div className="px-6 py-4 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export default SidebarLayout;
