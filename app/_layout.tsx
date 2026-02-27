import { View, Text } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import {useFonts} from 'expo-font'
import { Colors } from '@/constants/Colors'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
  const [loaded]= useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),    
  });
  if (!loaded) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Cargando...</Text>
    </View>
  );
}
  
  return (
    <View style={{backgroundColor:Colors.background, flex:1}}>
      <Slot/>
      <StatusBar style='light'/>
    </View>
  )
}

export default RootLayout