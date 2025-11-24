import { ChevronDown } from "lucide-react";
import { useState } from "react";
import MenuItemLink from "./menu-item-link";

export default function MenuItemGroup({
  item,
  Icon,
  isChild,
  isCollapsed,
}: {
  item: any;
  Icon: any;
  isChild: boolean;
  isCollapsed: boolean;
}) {
  const [toggleExpanded, setToggleExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <>
      <button
        onClick={() => setToggleExpanded(!toggleExpanded)}
        className={`
                flex items-center gap-3 px-3 py-2.5 w-full
                text-white/80 rounded-lg
                hover:bg-white/10 hover:text-white
                transition-all duration-200
                group
                ${isCollapsed ? "justify-center" : ""}
                ${isChild ? "pl-11" : ""}
              `}
        title={isCollapsed ? item.label : ""}
      >
        {!isChild && (
          <Icon className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
        )}
        {!isCollapsed && (
          <>
            <span className="font-medium truncate flex-1 text-left">
              {item.label}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                toggleExpanded ? "rotate-180" : ""
              }`}
            />
          </>
        )}
      </button>
      {hasChildren && !isCollapsed && !toggleExpanded && (
        <div
          className={`
              overflow-hidden transition-all duration-300 ease-in-out
              ${!toggleExpanded ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"}
            `}
        >
          <ul className="space-y-1 pl-8.5">
            {item.children.map((child: any) => (
              <MenuItemLink
                Icon={null}
                isChild
                isCollapsed={isCollapsed}
                item={child}
                key={child.label}
              />
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
