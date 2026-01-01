import { Button, Layout } from "antd";
import { ReactNode } from "react";
const { Header, Content } = Layout;

import Sidebar from "./Sidebar";

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Layout style={{ height: "100vh" }}>
      <Sidebar />

      <Layout>
        <Header style={{ padding: "0 16px", display: "flex", justifyContent: "flex-end" }}>
          <Button>Logout</Button>
        </Header>

        <Content style={{ margin: "24px 16px 0" }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: "#fff",
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
