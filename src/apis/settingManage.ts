import http from '../utils/http'

interface SettingFormData {
  name: string
  age: number
  email: string
  phone: string
  gender: string
  bio: string
}

const getSettings = () => http.get(`/api/v1/setting/get`, {})

const updateSettings = (params: SettingFormData) => http.post(`/api/v1/setting/update`, params)

export default {
  getSettings,
  updateSettings,
}
