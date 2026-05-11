import React from 'react';
import { View, FlatList, Text, Image } from 'react-native';
import { styles } from '../styleSheet/estilos';
import carros from '../dados/carros.json';

const imagens = {
  "Civic.jpeg": require('../imagens/Civic.jpeg'),
  "Corolla.jpeg": require('../imagens/Corolla.jpeg'),
  "Gti.jpeg": require('../imagens/Gti.jpeg'),
  "Mustang.jpeg": require('../imagens/Mustang.jpeg'),
  "Camaro.jpeg": require('../imagens/Camaro.jpeg'),
  "Carrera.jpeg": require('../imagens/Carrera.jpeg'),
  "A3.jpeg": require('../imagens/A3.jpeg'),
  "bmw m3.jpeg": require('../imagens/bmw m3.jpeg'),
  "F8.jpeg": require('../imagens/F8.jpeg'),
  "model s.jpeg": require('../imagens/model s.jpeg'),
};

// ... seus imports e objeto de imagens continuam iguais ...

export default function Conteudo() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={imagens[item.foto]} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.detalhes}>{item.marca} - {item.detalhes}</Text>
      </View>
    </View>
  );

  return (
   <FlatList
  data={carros}
  keyExtractor={(item) => item.id.toString()}
  renderItem={renderItem}
  scrollEnabled={false} // Desativa o scroll para forçar a visão estática
  contentContainerStyle={{ paddingVertical: 2 }} 
/>
  );
}