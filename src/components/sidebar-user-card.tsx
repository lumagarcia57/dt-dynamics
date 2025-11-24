"use client";

import { getCurrentUser, logout } from "@/lib/auth";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { LogOutIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function SidebarUserCard({
  isCollapsed,
}: {
  isCollapsed: boolean;
}) {
  const [user, setUser] = useState<any | null>(null);

  const getUserData = async () => {
    const userData = await getCurrentUser();
    setUser(userData);
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <Menu>
      <MenuButton className="p-4 border-t border-white/20">
        <div
          className={`
                  flex items-center gap-3 p-3 rounded-lg bg-white/10
                  ${isCollapsed ? "justify-center" : ""}
                `}
        >
          <div className="w-8 h-8 rounded-full bg-primary-950 flex items-center justify-center shrink-0">
            <span className="text-white text-sm/7 mt-0.5 font-semibold">
              {user && `${user.name}`.charAt(0)}
            </span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-medium text-white/90 truncate">
                {user && user.name}
              </p>
              <p className="text-xs text-white/75 truncate">
                {user && user.email}
              </p>
            </div>
          )}
        </div>
      </MenuButton>
      <MenuItems
        anchor="top"
        className="w-64 origin-top-right rounded-xl border border-white/5 bg-white/5 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(-1.5)] focus:outline-none data-closed:scale-95 data-closed:opacity-0 z-50 backdrop-blur"
      >
        <MenuItem>
          <button
            onClick={logout}
            className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
          >
            <LogOutIcon className="size-5 text-white/80" />
            <span className="my-0 text-base/0">Sair</span>
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}
