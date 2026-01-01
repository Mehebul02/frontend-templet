import { TUserPath } from "@/types/sidebar.type";
import { icons } from "antd/es/image/PreviewGroup";

export const adminPaths: TUserPath[] = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: icons.dashboard,
  },
  {
    name: "User Management",
    icon: icons.users,
    children: [
      {
        name: "All Users",
        path: "users",
        icon: icons.users,
      },
      {
        name: "Create User",
        path: "users/create",
        icon: icons.users,
      },
    ],
  },
  {
    name: "Settings",
    path: "settings",
    icon: icons.settings,
  },
];
