import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';

export default function Contacto() {
  const [fontsLoaded] = useFonts({
    Lato: require('@expo-google-fonts/lato/400Regular/Lato_400Regular.ttf'),
  });

  return (
    <View style={styles.contenedor}>
      <Text style={[styles.texto, fontsLoaded]}>Connaught Place, Delhi, 110001</Text>
      <Text style={[styles.texto, fontsLoaded]}>08-00 to 22-00 ,  All days of week</Text>
      <Text style={[styles.texto, fontsLoaded]}>1800-420-8400</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  
  contenedor: {

    justifyContent: 'flex-start',
    marginTop: -40,

  },
  texto: {
    fontSize: 20,
    textAlign: 'start',
    justifyContent: 'center',
    fontFamily: 'Lato',
    marginTop: 30,
    marginLeft: 50,


  }
});