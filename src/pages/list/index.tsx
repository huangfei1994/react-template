import { useEffect, useState } from 'react'
import { Table, Pagination, Input, Button, Form, Card } from 'antd'
import { SearchOutlined, CopyOutlined } from '@ant-design/icons'
import { dataManageServer } from '@/apis'
import { SUCCESS_CODE } from '@/utils/constant'
import { STATUS } from '@/utils/enum'
import { copyToClipboard } from '@/utils'
import { useTableHeight } from '@/hooks/useTableHeight'

// 商品接口类型定义
interface Goods {
  id: string
  name: string
  price: number
  status: number
  description?: string
  createTime: string
}

// 接口响应类型
interface GoodsListResponse {
  code: string | number
  msg?: string
  data?: {
    total: number
    pageNum: number
    pageSize: number
    list: Goods[]
  }
}

const List = () => {
  const [form] = Form.useForm()
  const [tableData, setTableData] = useState<Goods[]>([])
  const [pageData, setPageData] = useState({
    current: 1,
    pageSize: 10,
  })
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [searchKeyword, setSearchKeyword] = useState('')
  
  // 使用 hook 获取表格高度（额外高度包括：Card padding、查询表单、分页器等）
  const tableHeight = useTableHeight({ extraHeight: 320 })

  // 状态映射函数
  const getStatusText = (status: number) => {
    switch (status) {
      case STATUS.ACTIVE:
        return 'Active'
      case STATUS.INACTIVE:
        return 'Inactive'
      case STATUS.DELETED:
        return 'Deleted'
      default:
        return 'Unknown'
    }
  }

  // 表格列定义
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (text: string) => <span className='text-primary'>{text}</span>,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span className='text-primary'>{text}</span>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number) => (
        <span className='text-primary'>${price?.toFixed(2) || '0.00'}</span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: number) => (
        <span className='text-primary'>{getStatusText(status) || '--'}</span>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (text: string) => (
        <div className='flex items-center'>
          <span className='text-primary mr-2'>{text || '--'}</span>
          {text && (
            <Button
              type='text'
              size='small'
              icon={<CopyOutlined />}
              onClick={() => copyToClipboard(text)}
              className='text-secondary hover:text-primary'
            />
          )}
        </div>
      ),
    },
    {
      title: 'Create Time',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
      render: (text: string) => <span className='text-primary'>{text || '--'}</span>,
    },
  ]

  // 处理查询
  const handleSearch = (values: { keyword?: string }) => {
    setSearchKeyword(values.keyword || '')
    setPageData({
      ...pageData,
      current: 1,
    })
  }

  // 处理分页变化
  const handlePageChange = (page: number) => {
    setPageData({
      ...pageData,
      current: page,
    })
  }

  // 重置查询
  const handleReset = () => {
    form.resetFields()
    setSearchKeyword('')
    setPageData({
      ...pageData,
      current: 1,
    })
  }
  // 获取商品列表
  const fetchData = async () => {
    setLoading(true)
    const filters: any[] = []

    // 如果有搜索关键词，添加到filters
    if (searchKeyword) {
      filters.push({
        field: 'name',
        value: searchKeyword,
        operator: 'like',
      })
    }

    const params = {
      pageNum: pageData.current,
      pageSize: pageData.pageSize,
      filters: filters.length > 0 ? filters : undefined,
    }

    const res = (await dataManageServer.getGoodsList(params)) as GoodsListResponse

    if (res?.code === SUCCESS_CODE) {
      setTableData(res.data?.list || [])
      setTotal(res.data?.total || 0)
    }

    setLoading(false)
  }
  // 当分页或搜索关键词变化时，重新获取数据
  useEffect(() => {
    fetchData()
  }, [pageData.current, pageData.pageSize, searchKeyword])

  return (
    <Card>
      {/* 查询表单 */}
      <div className='mb-4'>
        <Form form={form} layout='inline' onFinish={handleSearch} className='w-full'>
          <Form.Item name='keyword' className='flex-1 max-w-md'>
            <Input
              placeholder='Search by name...'
              prefix={<SearchOutlined className='text-secondary' />}
              allowClear
              className='rounded-lg bg-default border-border-primary text-primary hover:border-primary focus:border-primary'
            />
          </Form.Item>
          <Form.Item>
            <Button
              type='primary'
              htmlType='submit'
              icon={<SearchOutlined />}
              className='rounded-lg bg-primary border-primary font-medium hover:opacity-90 text-white dark:text-default'
            >
              Search
            </Button>
          </Form.Item>
          <Form.Item>
            <Button onClick={handleReset} className='rounded-lg border-border-primary text-primary'>
              Reset
            </Button>
          </Form.Item>
        </Form>
      </div>

      {/* 表格 */}
      <Table
        dataSource={tableData}
        rowKey='id'
        columns={columns}
        loading={loading}
        pagination={false}
        className='w-full text-sm tracking-wide text-primary'
        scroll={{ y: tableHeight }}
      />

      {/* 分页 */}
      {total > 0 && (
        <div className='mt-4 flex justify-end'>
          <Pagination
            current={pageData.current}
            pageSize={pageData.pageSize}
            total={total}
            onChange={handlePageChange}
            showTotal={total => `Total ${total} items`}
          />
        </div>
      )}
    </Card>
  )
}

export default List
