import { BookOutlined, DashboardOutlined, FileTextOutlined, ProfileOutlined } from '@ant-design/icons';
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
    icon: BookOutlined,
  },
  {
    name: "Results",
    path: "results",
    icon: FileTextOutlined,
  },
  {
    name: "Profile",
    path: "profile",
    icon: ProfileOutlined,
  },
];
