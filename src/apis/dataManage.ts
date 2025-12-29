import http from '../utils/http'

interface getGoodsListParams {
  pageNum: number
  pageSize: number
  filters: any
}

const getGoodsList = (params: getGoodsListParams) => http.get(`/api/v1/goods/list`, params)

export default {
  getGoodsList,
}
