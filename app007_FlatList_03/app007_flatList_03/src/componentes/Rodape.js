import React from 'react';
import { View, Text } from 'react-native';

export default function Rodape() {
  return (
    <View style={{ padding: 7, backgroundColor: '#4cea7e', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#ddd' }}>
      <Text style={{ fontSize: 12, color: '#ffffff' }}>
        Desenvolvido por: Guilherme e Isabela
      </Text>
    </View>
  );
}