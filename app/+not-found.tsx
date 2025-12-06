import { styles } from '@/assets/css/main.css'
import { Link, Stack } from 'expo-router'
import React from 'react'
import { View } from 'react-native'

const NotFound = () => {
  return (
     <>
      <Stack.Screen options={{ title: 'Oops! Not Found' }} />
      <View style={styles.container}>
        <Link href={"/"} style={styles.links}>
          Go back to Home screen!
        </Link>
      </View>
    </>
  )
}

export default NotFound