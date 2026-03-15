import Taro from '@tarojs/taro'

const BASE_URL = 'http://localhost:8080'

// 需要登录的接口路径列表，可以根据实际情况调整
const NEED_AUTH_PATHS = ['/api/appointment', '/api/user']

// 检查当前页面是否是登录页
const isLoginPage = () => {
  const pages = Taro.getCurrentPages()
  const currentPage = pages[pages.length - 1]
  return currentPage && currentPage.route && currentPage.route.includes('login')
}

// 跳转到登录页
const redirectToLogin = () => {
  if (!isLoginPage()) {
    Taro.removeStorageSync('token')
    Taro.reLaunch({
      url: '/pages/login/index'
    })
  }
}

export const request = async (
  url: string,
  method: any,
  data?: any
) => {
  const token = Taro.getStorageSync('token')

  try {
    const res = await Taro.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    // 拦截响应：401 未授权
    if (res.statusCode === 401) {
      redirectToLogin()
      throw new Error('未授权，请重新登录')
    }

    return res.data
  } catch (error: any) {
    // 网络错误或其他错误处理
    if (error.errMsg && error.errMsg.includes('timeout')) {
      Taro.showToast({
        title: '请求超时',
        icon: 'none'
      })
    }

    // 如果是 401 错误，已经在上层处理了
    if (error.message === '未授权，请重新登录') {
      throw error
    }

    throw error
  }
}