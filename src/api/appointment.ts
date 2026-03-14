import { request } from '../utils/request'

export const loginApi = (phone: string) => {

  return request('/api/auth/login','POST',{
    phone,
    code:'123456'
  })

}

export const createAppointmentApi = (data:any) => {

  return request('/api/appointments/create','POST',data)

}

export const getAppointmentsApi = () => {

  return request('/api/appointments/list','GET')

}