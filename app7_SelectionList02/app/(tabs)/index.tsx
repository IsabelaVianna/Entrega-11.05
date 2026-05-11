import { useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { estilos1 } from '../../src/styleSheet/estilos1';

import Cabecalho from '../../src/componentes/Cabecalho';
import Conteudo from '../../src/componentes/Conteudo';
import Rodape from '../../src/componentes/Rodape';

export default function App() {

  const [tarefas, setTarefas] = useState([
    { id: '1', nome: 'Fazer massa do pão francês', data: '10/05/2026' },
    { id: '2', nome: 'Comprar farinha de trigo', data: '10/05/2026' },
    { id: '3', nome: 'Preparar bolo de fubá para encomenda', data: '11/05/2026' },
  ]);

  return (
    <SafeAreaView style={estilos1.fundo}>
      <StatusBar barStyle="dark-content" />
      <Cabecalho />
      <Conteudo tarefas={tarefas} setTarefas={setTarefas} />
      <Rodape />
    </SafeAreaView>
  );
}
