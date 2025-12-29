import { Layout } from 'antd'
import SwitchTheme from '@/components/SwitchTheme'
const { Header } = Layout

const AppHeader = () => {
  return (
    <Header className='text-primary flex items-center justify-between'>
      <div className='sidebar-header flex items-center'>
        <h1 className='text-xl font-bold mr-4 text-primary'>React Logo</h1>
        <span className='text-sm text-primary'>{import.meta.env.VITE_ENVIROMENT_NAME}</span>
      </div>
      <SwitchTheme />
    </Header>
  )
}

export default AppHeader
