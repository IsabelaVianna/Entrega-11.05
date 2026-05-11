import React from 'react';
import { View, Text } from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Cabecalho() {
    return (
        <View style={estilos1.cabecalho}>
            <Text style={estilos1.tituloCabecalho}>Padaria da Bela</Text>
            <Text style={estilos1.subtituloCabecalho}>Lista de Tarefas</Text>
        </View>
    );
}

export default Cabecalho;
