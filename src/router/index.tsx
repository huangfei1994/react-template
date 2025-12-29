import { createHashRouter, redirect } from 'react-router-dom'
import App from '../App'
import List from '@/pages/list'
import Login from '@/pages/login'
import Setting from '@/pages/setting'
import { distributorStore } from '@/stores/store'

// 路由守卫 loader 函数
function authLoader(requireAuth: boolean) {
  return () => {
    // 如果需要权限但 token 不存在，重定向到登录页
    if (requireAuth && !distributorStore.token) {
      return redirect('/login')
    }
    return null
  }
}

const router = createHashRouter([
  {
    path: '/login',
    element: <Login />,
    handle: {
      title: 'Login page',
      requireAuth: false,
    },
  },
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <List />,
        loader: authLoader(true),
        handle: {
          title: 'List page',
          requireAuth: true,
        },
      },
      {
        path: 'list',
        element: <List />,
        loader: authLoader(true),
        handle: {
          title: 'List page',
          requireAuth: true,
        },
      },
      {
        path: 'setting',
        element: <Setting />,
        loader: authLoader(true),
        handle: {
          title: 'Setting page',
          requireAuth: true,
        },
      },
    ],
  },
])

export default router
