import { TSidebarItem, TUserPath } from "@/types";
import Link from "next/link";

export const sidebarItemGenerator = (
  items: TUserPath[],
  role: string
): TSidebarItem[] => {
  return items.reduce<TSidebarItem[]>((acc, item) => {
    // Single menu item
    if (item.path && item.name && !item.children) {
      acc.push({
        key: `/${role}/${item.path}`,
        icon: item.icon,
        label: (
          <Link href={`/${role}/${item.path}`}>
            {item.name}
          </Link>
        ),
      });
    }

    // Parent menu with children
    if (item.children && item.name) {
      acc.push({
        key: item.name,
        icon: item.icon,
        label: item.name,
        children: item.children
          .filter(child => child.name && child.path)
          .map(child => ({
            key: `/${role}/${child.path}`,
            icon: child.icon,
            label: (
              <Link href={`/${role}/${child.path}`}>
                {child.name}
              </Link>
            ),
          })),
      });
    }

    return acc;
  }, []);
};
