import { TUserPath } from "@/types/sidebar.type";
import { DashboardOutlined, UserOutlined, SettingOutlined } from "@ant-design/icons";

export const adminPaths: TUserPath[] = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: DashboardOutlined,
  },
  {
    name: "User Management",
    icon: UserOutlined,
    children: [
      {
        name: "All Users",
        path: "users",
        icon: UserOutlined,
      },
      {
        name: "Create User",
        path: "users/create",
        icon: UserOutlined,
      },
    ],
  },
  {
    name: "Settings",
    path: "settings",
    icon: SettingOutlined,
  },
];
