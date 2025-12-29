import { ReactNode, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { distributorStore } from '@/stores/store'

interface ProtectedRouteProps {
  children: ReactNode
  requireAuth?: boolean
}

function ProtectedRoute({ children, requireAuth = false }: ProtectedRouteProps) {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // 如果需要权限但 token 不存在，重定向到登录页
    if (requireAuth && !distributorStore.token) {
      navigate('/login', {
        replace: true,
        state: { from: location.pathname },
      })
    }
  }, [requireAuth, navigate, location.pathname])

  // 如果需要权限但没有 token，不渲染子组件
  if (requireAuth && !distributorStore.token) {
    return null
  }

  return <>{children}</>
}

export default ProtectedRoute

