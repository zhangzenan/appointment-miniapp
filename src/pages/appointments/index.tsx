import { View, Button } from '@tarojs/components'
import { useEffect,useState } from 'react'
import Taro from '@tarojs/taro'
import { getAppointmentsApi } from '../../api/appointment'

export default function Appointments(){

  const [list,setList] = useState<any[]>([])

  const loadData = async () => {
    const res = await getAppointmentsApi()
    setList(res.data)
  }

  useEffect(()=>{

    loadData()

  },[])

  return (
    <View style={{padding:'20px'}}>
      <Button
        onClick={()=>{
          Taro.navigateTo({
            url:'/pages/create/index'
          })
        }}
      >
       创建预约
      </Button>

      <View style={{marginTop:'20px'}}>

        {list.map((item,index)=>{

          return(
            <View
              key={index}
              style={{
                padding:'10px',
                borderBottom:'1px solid #eee'
              }}
            >
              <View>服务名称：{item.serviceName}</View>
              <View>日期：{item.date}</View>
              <View>时间段：{item.timeSlot}</View>
            </View>
          )
        })}
      </View>
    </View>
  )
}