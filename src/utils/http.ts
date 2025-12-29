'use strict'

import axios from 'axios'
import { showError } from './message'
import { distributorStore } from '@/stores/store'
import { SUCCESS_CODE } from './constant'

const http = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 60000,
})
// 生成随机的 bizSeqNo
function generateBizSeqNo(length = 32) {
  const characters = '0123456789abcdef' // 可用字符
  let result = ''
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result // 返回生成的随机字符串
}

http.interceptors.request.use(
  config => {
    // 从 store 获取 accessToken
    const token = distributorStore.token
    config.headers.Authorization = token ? `Bearer ${token}` : ''
    config.headers.bizSeqNo = generateBizSeqNo()
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 请求网络失败 回调先走拦截器 => 再走 post.catch => 再走页面的 try-catch
// 请求返回code不对 进拦截器response后=> 直接走 post.catch => 再走页面的 try-catch
// 错误提示 统一处理 不需要 页面进行额外处理 包括token失效,断网

http.interceptors.response.use(
  response => {
    // 如果返回的状态码为200，说明接口请求成功，可以正常拿到数据
    const data = response.data
    const { code, message: responseMessage } = data // 重命名为 responseMessage

    // 检查是否跳过错误提示
    const skipError = response.config.headers?.skipError
    if (code && code !== SUCCESS_CODE) {
      console.log('code:', code)
      if (responseMessage && !skipError) {
        showError(responseMessage)
      }
    }
    return Promise.resolve(data)
  },
  // 网络请求失败会走这里
  error => {
    console.log('error:', error)
    console.log('error.response:', error.msg)
    // 兼容后台处理
    const data = error.response?.data
    const status = error.response?.status
    console.log('data:', data)
    const { msg: responseMessage } = data || {} // 重命名为 responseMessage

    switch (status) {
      case 401:
        showError('Your login has expired, please log in again')
        // 清除过期的token
        distributorStore.clearToken()
        window.location.href = '/login'
        break
      default:
        showError(responseMessage || 'Network request failed')
    }
    return Promise.reject(error)
  }
)
export default {
  get(url: any, params: any) {
    return new Promise(resolve => {
      // 标准做法：GET 请求使用查询参数（推荐）
      http
        .get(url, {
          params: { ...params },
        })
        .then(res => {
          resolve(res)
        })
        .catch(err => {
          resolve(err)
        })
    })
  },
  post(url: any, params: any, headers?: any) {
    return new Promise(resolve => {
      const config = headers ? { headers } : {}
      http
        .post(url, params, config)
        .then(res => {
          resolve(res)
        })
        .catch(err => {
          resolve(err)
        })
    })
  },
  put(url: any, params: any) {
    return new Promise(resolve => {
      http
        .put(url, params)
        .then(res => {
          resolve(res)
        })
        .catch(err => {
          resolve(err)
        })
    })
  },
  delete(url: any, params: any) {
    return new Promise(resolve => {
      http
        .delete(url, {
          params: { ...params },
        })
        .then(res => {
          resolve(res)
        })
        .catch(err => {
          resolve(err)
        })
    })
  },
}
