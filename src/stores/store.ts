import { makeAutoObservable } from 'mobx'

function getToken() {
  return localStorage.getItem('accessToken') || ''
}
class DistributorStore {
  token = getToken()
  constructor() {
    makeAutoObservable(this)
  }

  // 设置 token
  setToken(token: string) {
    this.token = token
    localStorage.setItem('accessToken', token)
  }

  // 清除 token
  clearToken() {
    this.token = ''
    localStorage.removeItem('accessToken')
  }

  // 重置状态
  reset() {
    this.clearToken()
  }
}

// 导出单例
export const distributorStore = new DistributorStore()
