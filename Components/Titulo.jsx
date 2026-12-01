import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';

export default function Titulo() {
  const [fontsLoaded] = useFonts({
     Lato: require('@expo-google-fonts/lato/700Bold/Lato_700Bold.ttf')
  });

  return (
    <View style={styles.contenedor}>
        <View style={styles.atras}>‹</View>
      <Text style={[styles.titulo, fontsLoaded]}>Contact Us</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  
  contenedor: {
   flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 40,

  },
  titulo: {
    height: 50,
    marginTop: 20,
    fontSize: 24,
    textAlign: 'start',
    justifyContent: 'center',
    fontFamily: 'Lato',
    marginLeft: 80,

  },
  atras:{
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#ffffff',
    backgroundColor: '#AD6CF5',
    marginLeft: 20,

    
  }
});