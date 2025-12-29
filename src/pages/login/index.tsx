import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Form, Input, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { authManageServer } from '@/apis'
import { distributorStore } from '@/stores/store'
import { SUCCESS_CODE } from '@/utils/constant'

interface LoginResponse {
  code: string | number
  message?: string
  data?: {
    accessToken?: string
    token?: string
  }
}

const Login = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  const handleLogin = async () => {
    try {
      const values = await form.validateFields()
      setLoading(true)

      const res = (await authManageServer.userLogin({
        username: values.username,
        password: values.password,
      })) as LoginResponse

      setLoading(false)

      if (res?.code === SUCCESS_CODE) {
        // 存储 token 到 store
        const token = res?.data?.accessToken || res?.data?.token
        if (token) {
          distributorStore.setToken(token)
          messageApi.success('Login successful')
          // 跳转到主页
          navigate('/')
        } else {
          messageApi.error('Token not found in response')
        }
      }
    } catch (error) {
      console.log(error)
      return
    }
  }

  return (
    <>
      {contextHolder}
      <div className='w-full h-screen flex items-center justify-center bg-default'>
        <div className='w-full max-w-md px-6'>
          <div className='bg-container rounded-lg p-8 shadow-lg'>
            <h1 className='text-primary text-2xl font-medium text-center mb-8'>Login</h1>
            <Form form={form} layout='vertical' onFinish={handleLogin} autoComplete='off'>
              <Form.Item
                name='username'
                label={<span className='text-primary'>Username</span>}
                rules={[{ required: true, message: 'Please enter your username' }]}
              >
                <Input
                  prefix={<UserOutlined className='text-secondary' />}
                  placeholder='Please enter your username'
                  size='large'
                  className='rounded-lg bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
                />
              </Form.Item>

              <Form.Item
                name='password'
                label={<span className='text-primary'>Password</span>}
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined className='text-secondary' />}
                  placeholder='Please enter your password'
                  size='large'
                  className='rounded-lg bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
                />
              </Form.Item>

              <Form.Item className='mb-0'>
                <Button
                  type='primary'
                  htmlType='submit'
                  loading={loading}
                  block
                  size='large'
                  className='rounded-lg bg-primary border-primary text-default font-medium h-12 mt-6 hover:opacity-90'
                >
                  Login
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login
