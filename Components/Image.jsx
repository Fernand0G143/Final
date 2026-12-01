import React from 'react';
import { StyleSheet, Image, View } from 'react-native';

// Imagen como variable
const image = require('../public/Help.png'); 

const Imagen = () => {
return (
    <View style={styles.container}>


      {/* Imagen desde variable */}
      <Image 
        source={image} 
        style={styles.image} 
      />


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  image: {
    width: 360,
    height: 360,
    
  },
});

export default Imagen;