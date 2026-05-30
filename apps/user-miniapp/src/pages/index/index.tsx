import { Text, View } from '@tarojs/components'

import { apiClient } from '../../api'

export default function Index() {
  const { data, isLoading, error } = apiClient.hello.getHello.useQuery(['hello'])

  return (
    <View className="index" style={{ padding: '20px' }}>
      <Text className="hello-text">
        {isLoading ? 'Loading...' : error ? 'Error' : data?.body.hello}
      </Text>
    </View>
  )
}
