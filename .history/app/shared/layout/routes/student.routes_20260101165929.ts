import { TUserPath } from "@/types/sidebar.type";
import { icons } from "@/constants/icons";

export const studentPath: TUserPath[] = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: icons.dashboard,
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
