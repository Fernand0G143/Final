import React from 'react';
import { StyleSheet, Image, View } from 'react-native';

// Imagen como variable
const twiter = require('../public/twitter.png'); 
const facebook = require('../public/facebook.png');
const instagram = require('../public/instagram.png');

const Redes = () => {
return (
    <View style={styles.container}>


      {/* Imagen desde variable */}
      <Image 
        source={twiter} 
        style={styles.image} 
      />
      <Image
        source={facebook}
        style={styles.image}
      />    
      <Image
        source={instagram}
        style={styles.image}
      />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    height:50,
    marginLeft:20,
    flexDirection: 'row',
    gap: 30,
    marginTop: 50,

  },
  image: {
    width: 30,
    height: 30,
    
  },
});

export default Redes;