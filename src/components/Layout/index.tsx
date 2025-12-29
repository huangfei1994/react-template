import { Layout } from 'antd'
import { Outlet } from 'react-router-dom'
import AppHeader from '@/components/Header'
import AppSider from '@/components/Sider'
const { Content } = Layout

const App = () => {
  return (
    <Layout className='h-full max-h-screen'>
      <AppHeader />
      <Layout className='h-[calc(100vh-64px)] box-border max-h-screen text-primary overflow-hidden'>
        <AppSider />
        <Content className='h-full max-h-screen text-primary p-[24px] overflow-y-auto'>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
