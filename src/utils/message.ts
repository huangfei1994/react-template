// 全局 message 实例存储
// 用于在非组件文件中使用 message
import { message } from 'antd'

// 存储全局 message 实例
let globalMessageInstance: ReturnType<typeof message.useMessage> | null = null

// 设置全局 message 实例
export const setGlobalMessage = (instance: ReturnType<typeof message.useMessage>) => {
  globalMessageInstance = instance
}

// 获取全局 message 实例
export const getGlobalMessage = () => {
  if (!globalMessageInstance) {
    // 如果实例不存在，返回静态方法作为兜底
    // 注意：这可能无法正确显示，但至少不会报错
    console.warn('Global message instance not initialized, using static method')
    return message
  }
  return globalMessageInstance[0] // messageApi
}

// 导出便捷方法
export const showError = (content: string) => {
  const msg = getGlobalMessage()
  if (typeof msg.error === 'function') {
    msg.error(content)
  } else {
    // 兜底：使用静态方法
    message.error(content)
  }
}

export const showSuccess = (content: string) => {
  const msg = getGlobalMessage()
  if (typeof msg.success === 'function') {
    msg.success(content)
  } else {
    // 兜底：使用静态方法
    message.success(content)
  }
}

export const showWarning = (content: string) => {
  const msg = getGlobalMessage()
  if (typeof msg.warning === 'function') {
    msg.warning(content)
  } else {
    // 兜底：使用静态方法
    message.warning(content)
  }
}

export const showInfo = (content: string) => {
  const msg = getGlobalMessage()
  if (typeof msg.info === 'function') {
    msg.info(content)
  } else {
    // 兜底：使用静态方法
    message.info(content)
  }
}
