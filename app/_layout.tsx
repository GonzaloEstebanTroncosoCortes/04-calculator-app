import { View, Text, Platform } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import {useFonts} from 'expo-font'
import { StatusBar } from 'expo-status-bar'
import { globalStyles } from '@/styles/global-styles'

import * as NavigationBar from 'expo-navigation-bar';



const isAndroid=Platform.OS==='android';

if(isAndroid){
  NavigationBar.setBackgroundColorAsync('black');
}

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
    <View style={globalStyles.background}>
      <Slot/>
      <StatusBar style='light'/>
    </View>
  )
}

export default RootLayout