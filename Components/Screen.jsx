import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Titulo from './Titulo';
import Imagen from './Image';
import Contacto from './Contacto';
import Redes from './Redes';



export default function Screen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.contenido}
    >
      <View style={styles.contenedor}>
        <Titulo />
        <Imagen />
        <Contacto />
        <Redes />
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    width: '100%',
  },
  contenido: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenedor: {
    width: '100%',
    maxWidth: 375,
    padding: 7,
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: 812,
  }});