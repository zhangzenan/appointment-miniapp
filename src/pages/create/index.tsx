import { View, Input, Button } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { createAppointmentApi } from '../../api/appointment'

export default function Create() {

  const [serviceName, setServiceName] = useState('')
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')

  const create = async () => {

    const res = await createAppointmentApi({
      serviceName,
      date,
      timeSlot
    })
    if (res.code !== 200) {
      Taro.showToast({
        title: res?.message || '预约失败',
        icon: 'none',
        duration: 2000
      })
      return
    }

    Taro.showToast({
      title: 'Created'
    })

    Taro.navigateTo({
      url: '/pages/appointments/index'
    })
  }
  return (

    <View style={{ padding: '20px' }}>
      <View style={{ marginBottom: '15px' }}>
        <View style={{ marginBottom: '5px', fontWeight: 'bold' }}>服务名称</View>
        <Input
          placeholder="请输入服务名称"
          onInput={(e) => setServiceName(e.detail.value)}
        />
      </View>
      <View style={{ marginBottom: '15px' }}>
        <View style={{ marginBottom: '5px', fontWeight: 'bold' }}>日期</View>
        <Input
          placeholder="请输入日期 (2026-03-20)"
          onInput={(e) => setDate(e.detail.value)}
        />
      </View>
      <View style={{ marginBottom: '15px' }}>
        <View style={{ marginBottom: '5px', fontWeight: 'bold' }}>时间段</View>
        <Input
          placeholder="请输入时间段(1-23)"
          onInput={(e) => setTimeSlot(e.detail.value)}
        />
      </View>
      <Button
        style={{ marginTop: '20px' }}
        onClick={create}
      >
        提交
      </Button>
    </View>
  )

}