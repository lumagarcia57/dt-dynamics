export default function MenuItemLink({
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
  return (
    <a
      href={item.href}
      className={`
                flex items-center gap-3 px-3 py-2.5
                text-white/80 rounded-lg
                hover:bg-white/10 hover:text-white
                transition-all duration-200
                group
                ${isCollapsed ? "justify-center" : ""}
                ${isChild ? "pl-2.5" : ""}
              `}
      title={isCollapsed ? item.label : ""}
    >
      {!isChild && (
        <Icon className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
      )}
      {!isCollapsed && (
        <span className="font-medium truncate">{item.label}</span>
      )}
    </a>
  );
}
