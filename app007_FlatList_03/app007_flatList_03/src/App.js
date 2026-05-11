import React from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import Cabecalho from './componentes/Cabecalho';
import Conteudo from './componentes/Conteudo';
import Rodape from './componentes/Rodape';
import { styles } from './styleSheet/estilos';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
      
      {/* 1. Topo */}
      <Cabecalho />

      {/* 2. Meio (Lista) - O flex: 1 aqui garante que a lista ocupe o espaço central */}
      <View style={{ flex: 1 }}>
        <Conteudo />
      </View>

      {/* 3. Baixo */}
      <Rodape />
      
    </SafeAreaView>
  );
}