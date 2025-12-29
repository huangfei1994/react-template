import { MockMethod } from 'vite-plugin-mock'
import { SUCCESS_CODE } from '../utils/constant'
import { STATUS } from '../utils/enum'

// 固定的商品列表数据
const goodsList = [
  {
    id: '1',
    name: '商品A',
    price: 99.99,
    status: STATUS.ACTIVE,
    description: '这是商品A的描述',
    createTime: '2024-01-01 10:00:00',
  },
  {
    id: '2',
    name: '商品B',
    price: 199.99,
    status: STATUS.ACTIVE,
    description: '这是商品B的描述',
    createTime: '2024-01-02 11:00:00',
  },
  {
    id: '3',
    name: '商品C',
    price: 299.99,
    status: STATUS.INACTIVE,
    description: '这是商品C的描述',
    createTime: '2024-01-03 12:00:00',
  },
  {
    id: '4',
    name: '商品D',
    price: 399.99,
    status: STATUS.DELETED,
    description: '这是商品D的描述',
    createTime: '2024-01-04 13:00:00',
  },
  {
    id: '5',
    name: '商品E',
    price: 499.99,
    status: STATUS.ACTIVE,
    description: '这是商品E的描述',
    createTime: '2024-01-05 14:00:00',
  },
  {
    id: '6',
    name: '商品F',
    price: 599.99,
    status: STATUS.ACTIVE,
    description: '这是商品F的描述',
    createTime: '2024-01-06 15:00:00',
  },
  {
    id: '7',
    name: '商品G',
    price: 699.99,
    status: STATUS.INACTIVE,
    description: '这是商品G的描述',
    createTime: '2024-01-07 16:00:00',
  },
  {
    id: '8',
    name: '商品H',
    price: 799.99,
    status: STATUS.DELETED,
    description: '这是商品H的描述',
    createTime: '2024-01-08 17:00:00',
  },
  {
    id: '9',
    name: '商品I',
    price: 899.99,
    status: STATUS.ACTIVE,
    description: '这是商品I的描述',
    createTime: '2024-01-09 18:00:00',
  },
  {
    id: '10',
    name: '商品J',
    price: 999.99,
    status: STATUS.ACTIVE,
    description: '这是商品J的描述',
    createTime: '2024-01-10 19:00:00',
  },
]

// Mock API配置
export default [
  // 用户登录接口
  {
    url: '/api/v1/auth/userLogin',
    method: 'post',
    response: () => {
      return {
        code: SUCCESS_CODE,
        msg: 'Login successful',
        data: {
          accessToken: 'mock-access-token-123456',
          token: 'mock-token-123456',
          userInfo: {
            id: '1',
            username: 'admin',
            email: 'admin@example.com',
          },
        },
      }
    },
  },

  // 获取商品列表接口
  {
    url: '/api/v1/goods/list',
    method: 'get',
    response: () => {
      return {
        code: SUCCESS_CODE,
        msg: 'success',
        data: {
          total: goodsList.length,
          pageNum: 1,
          pageSize: goodsList.length,
          list: goodsList,
        },
      }
    },
  },

  // 获取设置接口
  {
    url: '/api/v1/setting/getSetting',
    method: 'get',
    response: () => {
      return {
        code: SUCCESS_CODE,
        msg: 'success',
        data: {
          title: 'System Settings',
          description: 'This is the system settings configuration',
        },
      }
    },
  },

  // 更新设置接口
  {
    url: '/api/v1/setting/updateSetting',
    method: 'post',
    response: (req: any) => {
      const { title, description } = req.body

      if (!title || !description) {
        return {
          code: SUCCESS_CODE,
          msg: 'Title and description are required',
        }
      }

      return {
        code: SUCCESS_CODE,
        msg: 'Settings updated successfully',
        data: {
          title,
          description,
          updateTime: '2024-01-01 10:00:00',
        },
      }
    },
  },

  // 获取设置接口
  {
    url: '/api/v1/setting/get',
    method: 'get',
    response: () => {
      return {
        code: SUCCESS_CODE,
        msg: 'success',
        data: {
          name: '张三',
          age: 25,
          email: 'zhangsan@example.com',
          phone: '13800138000',
          gender: 'male',
          bio: '这是一个示例用户，热爱技术开发。',
        },
      }
    },
  },

  // 修改设置接口 (Mock - 不会实际修改数据)
  {
    url: '/api/v1/setting/update',
    method: 'post',
    response: ({ body }: any) => {
      // 记录收到的参数 (用于调试)
      console.log('Mock: 收到设置更新请求:', body)

      // Mock 接口: 不实际修改数据，只返回成功响应
      // 数据保持不变，下次获取时仍返回原始数据
      return {
        code: SUCCESS_CODE,
        msg: '设置更新成功 (Mock)',
        data: {
          name: '张三', // 始终返回原始数据
          age: 25,
          email: 'zhangsan@example.com',
          phone: '13800138000',
          gender: 'male',
          bio: '这是一个示例用户，热爱技术开发。',
          updateTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
        },
      }
    },
  },
] as MockMethod[]
