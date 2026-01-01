import { DashboardOutlined } from '@ant-design/icons';
import { TUserPath } from "@/types/sidebar.type";

export const studentPath: TUserPath[] = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: DashboardOutlined,
  },
  {
    name: "My Courses",
    path: "courses",
    icon: icons.courses,
  },
  {
    name: "Results",
    path: "results",
    icon: icons.results,
  },
  {
    name: "Profile",
    path: "profile",
    icon: icons.profile,
  },
];
