
"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Layout, Menu } from "antd";
import { sidebarItemGenerator } from "./sidebarItemsGenerator";
import { adminPaths } from "./routes/admin.routes";
import { studentPath } from "./routes/student.routes";

// import { adminPaths } from "../../routes/admin.routes";
// import { facultyPath } from "../../routes/faculty.routes";
// import { studentPath } from "../../routes/student.routes";
// import { useAppSelector } from "../../redux/features/hooks";
// import { selectCurrentUser } from "../../redux/features/auth/authSlice";

const { Sider } = Layout;

const USER_ROLE = {
  ADMIN: "admin",
  FACULTY: "faculty",
  STUDENT: "student",
};

const Sidebar = () => {
  const user ={ role: "admin" }; // Mocked user role
  let sidebarItems:any = [];

  switch (user?.role) {
    case USER_ROLE.ADMIN:
      sidebarItems = sidebarItemGenerator(adminPaths, USER_ROLE.ADMIN);
      break;

    case USER_ROLE.FACULTY:
      sidebarItems = sidebarItemGenerator(studentPath, USER_ROLE.FACULTY);
      break;
    default:
      sidebarItems = [];
  }

  return (
    <Sider
      breakpoint="lg"
      collapsedWidth="0"
      style={{
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
      }}
    >
      <div
        style={{
          color: "white",
          height: "3rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontWeight: "bold",
        }}
      >
        PH Management
      </div>

      <Menu
        theme="dark"
        mode="inline"
        items={sidebarItems}
      />
    </Sider>
  );
};

export default Sidebar;
