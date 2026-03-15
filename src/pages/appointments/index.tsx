import { View, Button, ScrollView } from '@tarojs/components'
import { useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { getAppointmentsApi } from '../../api/appointment'

export default function Appointments() {

  const [list, setList] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  const loadData = async (isRefresh = false) => {
    if (loading) return

    setLoading(true)
    try {
      const currentPage = isRefresh ? 1 : page
      const res = await getAppointmentsApi(currentPage, pageSize)

      if (isRefresh) {
        setList(res.data || [])
        setPage(2)
      } else {
        setList(prev => [...prev, ...(res.data || [])])
        setPage(prev => prev + 1)
      }

      setHasMore((res.data || []).length === pageSize)
    } catch (error) {
      Taro.showToast({
        title: '加载失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const onScrollToLower = () => {
    if (hasMore && !loading) {
      loadData()
    }
  }

  const onRefresh = () => {
    setList([])
    setPage(1)
    setHasMore(true)
    loadData(true)
  }

  useEffect(() => {

    loadData()

  }, [])

  return (
    <View style={{ padding: '20px' }}>
      <Button
        onClick={() => {
          Taro.navigateTo({
            url: '/pages/create/index'
          })
        }}
      >
        创建预约
      </Button>

      <ScrollView
        style={{ marginTop: '20px', height: '500px' }}
        scrollY
        lowerThreshold={50}
        onScrollToLower={onScrollToLower}
        refresherEnabled
        refresherTriggered={loading}
        onRefresherRefresh={onRefresh}
      >
        {list.map((item, index) => {
          return (
            <View
              key={index}
              style={{
                padding: '10px',
                borderBottom: '1px solid #eee'
              }}
            >
              <View>服务名称：{item.serviceName}</View>
              <View>日期：{item.date}</View>
              <View>时间段：{item.timeSlot}</View>
            </View>
          )
        })}

        {loading && (
          <View style={{ textAlign: 'center', padding: '10px' }}>
            加载中...
          </View>
        )}

        {!hasMore && list.length > 0 && (
          <View style={{ textAlign: 'center', padding: '10px', color: '#999' }}>
            没有更多数据了
          </View>
        )}
      </ScrollView>
    </View>
  )
}