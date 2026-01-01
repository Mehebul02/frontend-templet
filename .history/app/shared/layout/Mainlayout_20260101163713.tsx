import { Button, Layout, } from 'antd';
const { Header, Content,  } = Layout;

import Sidebar from './Sidebar';

const MainLayout = ({ children }: { children: React.ReactNode }) => {

  const disPatch = useDispatch()
  const handleLogout =()=>{
disPatch(logout())
  }
  return (
    <div>
      <Layout style={{ height: '100vh' }}>
        <Sidebar />
        <Layout>
          <Header style={{ padding: 0, }} ><Button>Logout</Button></Header>
          <Content style={{ margin: '24px 16px 0' }}>
            <div style={{
              padding: 24,
              minHeight: 360,
            }}
            >
            </div>
                {children}
          </Content>
         
        </Layout>
      </Layout>
    </div>
  );
};

export default MainLayout;