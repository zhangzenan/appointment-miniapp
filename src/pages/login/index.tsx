import { View, Input, Button } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { loginApi } from '../../api/appointment'
import { setToken } from '../../store/userStore'

export default function Login() {

  const [phone, setPhone] = useState('')

  const login = async () => {

    const res = await loginApi(phone)
    if (res.code !== 200) {
      Taro.showToast({
        title: (res && res.message) || '登录失败',
        icon: 'none',
        duration: 2000
      })
      return
    }

    const token = res.data.token

    setToken(token)

    Taro.navigateTo({
      url: '/pages/appointments/index'
    })

  }

  return (
    <View style={{ padding: '20px' }}>
      <Input
        placeholder="请输入手机号"
        onInput={(e) => setPhone(e.detail.value)}
      />
      <Button
        style={{ marginTop: '20px' }}
        onClick={login}
      >
        登录
      </Button>
    </View>
  )
}