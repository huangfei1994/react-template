import { useState, useEffect } from 'react'
import { Form, Input, Button, Card, InputNumber, Select, Modal, Descriptions } from 'antd'
import TextArea from 'antd/es/input/TextArea'
import { showSuccess } from '@/utils/message'
import { settingManageServer } from '@/apis'
import { SUCCESS_CODE } from '@/utils/constant'

interface SettingFormData {
  name: string
  age: number
  email: string
  phone: string
  gender: string
  bio: string
}

interface SettingResponse {
  code: number
  msg: string
  data: SettingFormData
}

const Setting = () => {
  const [form] = Form.useForm<SettingFormData>()
  const [modalVisible, setModalVisible] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [currentData, setCurrentData] = useState<SettingFormData | null>(null)

  // 获取设置数据
  const fetchSettings = async () => {
    const res = (await settingManageServer.getSettings()) as SettingResponse
    if (res?.code === SUCCESS_CODE) {
      setCurrentData(res.data)
      form.setFieldsValue(res.data)
    }
  }

  // 组件加载时获取设置数据
  useEffect(() => {
    fetchSettings()
  }, [])

  // 处理编辑按钮点击
  const handleEdit = () => {
    setModalVisible(true)
  }

  // 处理 Modal 中的表单提交
  const handleModalSubmit = async (values: SettingFormData) => {
    setConfirmLoading(true)
    const res = (await settingManageServer.updateSettings(values)) as SettingResponse
    if (res?.code === SUCCESS_CODE) {
      showSuccess('设置保存成功')
      setModalVisible(false)
      // 重新获取设置数据
      fetchSettings()
    }
    setConfirmLoading(false)
  }

  // 处理保存设置按钮点击
  const handleSaveSettings = async () => {
    try {
      const values = await form.validateFields()
      handleModalSubmit(values)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='w-full'>
      <h1 className='text-primary text-2xl font-medium mb-8'>Setting</h1>

      <Card
        className='w-full'
        title='个人设置'
        extra={
          <Button
            type='primary'
            onClick={handleEdit}
            className='bg-primary border-primary text-default font-medium hover:opacity-90'
          >
            编辑
          </Button>
        }
      >
        {currentData ? (
          <Descriptions
            bordered
            column={2}
            size='middle'
            labelStyle={{ background: 'var(--color-bg-secondary)', fontWeight: 'bold' }}
            contentStyle={{ background: 'var(--color-bg-container)' }}
          >
            <Descriptions.Item label={<span className='text-primary'>名字</span>}>
              <span className='text-primary'>{currentData.name}</span>
            </Descriptions.Item>
            <Descriptions.Item label={<span className='text-primary'>年龄</span>}>
              <span className='text-primary'>{currentData.age} 岁</span>
            </Descriptions.Item>
            <Descriptions.Item label={<span className='text-primary'>邮箱</span>} span={2}>
              <span className='text-primary'>{currentData.email}</span>
            </Descriptions.Item>
            <Descriptions.Item label={<span className='text-primary'>手机号</span>}>
              <span className='text-primary'>{currentData.phone}</span>
            </Descriptions.Item>
            <Descriptions.Item label={<span className='text-primary'>性别</span>}>
              <span className='text-primary'>
                {currentData.gender === 'male'
                  ? '男'
                  : currentData.gender === 'female'
                    ? '女'
                    : '其他'}
              </span>
            </Descriptions.Item>
            <Descriptions.Item label={<span className='text-primary'>个人简介</span>} span={2}>
              <span className='text-primary'>{currentData.bio || '暂无简介'}</span>
            </Descriptions.Item>
          </Descriptions>
        ) : (
          <div className='text-center py-8 text-secondary'>加载中...</div>
        )}
      </Card>

      <Modal
        title='编辑个人设置'
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
        destroyOnClose
      >
        <Form
          form={form}
          layout='vertical'
          onFinish={handleModalSubmit}
          initialValues={
            currentData || {
              name: '',
              age: undefined,
              email: '',
              phone: '',
              gender: '',
              bio: '',
            }
          }
        >
          <Form.Item
            label={<span className='text-primary'>名字</span>}
            name='name'
            rules={[
              { required: true, message: '请输入名字' },
              { min: 2, message: '名字至少2个字符' },
              { max: 20, message: '名字最多20个字符' },
            ]}
          >
            <Input
              placeholder='请输入您的名字'
              className='bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>

          <Form.Item
            label={<span className='text-primary'>年龄</span>}
            name='age'
            rules={[
              { required: true, message: '请输入年龄' },
              { type: 'number', min: 1, max: 120, message: '年龄必须在1-120之间' },
            ]}
          >
            <InputNumber
              placeholder='请输入您的年龄'
              min={1}
              max={120}
              className='w-full bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>

          <Form.Item
            label={<span className='text-primary'>邮箱</span>}
            name='email'
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input
              placeholder='请输入您的邮箱'
              className='bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>

          <Form.Item
            label={<span className='text-primary'>手机号</span>}
            name='phone'
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
            ]}
          >
            <Input
              placeholder='请输入您的手机号'
              className='bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>

          <Form.Item
            label={<span className='text-primary'>性别</span>}
            name='gender'
            rules={[{ required: true, message: '请选择性别' }]}
          >
            <Select
              placeholder='请选择性别'
              className='bg-default'
              options={[
                { value: 'male', label: '男' },
                { value: 'female', label: '女' },
                { value: 'other', label: '其他' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label={<span className='text-primary'>个人简介</span>}
            name='bio'
            rules={[{ max: 200, message: '个人简介最多200个字符' }]}
          >
            <TextArea
              placeholder='请介绍一下自己...'
              rows={4}
              showCount
              maxLength={200}
              className='bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>
        </Form>
        <div className='flex justify-end gap-2 pt-4'>
          <Button
            onClick={() => setModalVisible(false)}
            className='border-border-primary text-primary'
          >
            取消
          </Button>
          <Button
            type='primary'
            onClick={handleSaveSettings}
            loading={confirmLoading}
            className='bg-primary border-primary text-default font-medium hover:opacity-90'
          >
            保存设置
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default Setting
