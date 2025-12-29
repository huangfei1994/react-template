import { useEffect } from 'react'
import { App as AntdApp, message } from 'antd'
import Layout from './components/Layout'
import { setGlobalMessage } from './utils/message'
import { ThemeProvider } from './contexts/ThemeContext'

function App() {
  // 创建全局 message 实例
  const [messageApi, contextHolder] = message.useMessage()

  useEffect(() => {
    // 设置全局 message 实例，供非组件文件使用
    setGlobalMessage([messageApi, contextHolder])
  }, [messageApi, contextHolder])

  return (
    <ThemeProvider>
      <AntdApp>
        {contextHolder}
        <Layout />
      </AntdApp>
    </ThemeProvider>
  )
}

export default App
