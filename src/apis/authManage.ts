import http from '../utils/http'

interface loginParams {
  username: string
  password: string
}

const userLogin = (params: loginParams) => http.post(`/api/v1/auth/userLogin`, params)

export default {
  userLogin,
}
