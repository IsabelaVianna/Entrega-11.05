import React from 'react';
import { View, Text } from 'react-native';

export default function Cabecalho() {
  return (
    <View style={{ 
      padding: 10, 
      backgroundColor: '#4cea7e', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'center' 
    }}>
      {/* O emoji funciona como um texto normal */}
      <Text style={{ fontSize: 24, marginRight: 10 }}>🚗</Text>
      
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
        Melhores Carros
      </Text>
    </View>
  );
}