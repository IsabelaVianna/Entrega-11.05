import { useState } from 'react';
import {
    Alert,
    Platform,
    SectionList,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Conteudo({ tarefas, setTarefas }) {

    const [novaTarefa, setNovaTarefa] = useState('');
    const [novaData, setNovaData] = useState('');

    function montarSecoes() {
        const grupos = {};
        for (let i = 0; i < tarefas.length; i++) {
            const t = tarefas[i];
            if (!grupos[t.data]) {
                grupos[t.data] = [];
            }
            grupos[t.data].push(t);
        }

        const secoes = [];
        for (const data in grupos) {
            secoes.push({ title: data, data: grupos[data] });
        }

        secoes.sort(function (a, b) {
            const partesA = a.title.split('/');
            const partesB = b.title.split('/');
            const dataA = new Date(partesA[2], partesA[1] - 1, partesA[0]);
            const dataB = new Date(partesB[2], partesB[1] - 1, partesB[0]);
            return dataA - dataB;
        });

        return secoes;
    }

    function adicionarTarefa() {

        if (novaTarefa.trim() === '' || novaData.trim() === '') {
            if (Platform.OS === 'web') {
                alert('Preencha a tarefa e a data antes de adicionar!');
            } else {
                Alert.alert('Atenção', 'Preencha a tarefa e a data antes de adicionar!');
            }
            return;
        }

        const regexData = /^\d{2}\/\d{2}\/\d{4}$/;
        if (!regexData.test(novaData)) {
            if (Platform.OS === 'web') {
                alert('Use o formato de data dd/mm/aaaa. Ex: 10/05/2026');
            } else {
                Alert.alert('Atenção', 'Use o formato de data dd/mm/aaaa. Ex: 10/05/2026');
            }
            return;
        }

        const item = {
            id: Date.now().toString(),
            nome: novaTarefa,
            data: novaData
        };

        setTarefas([...tarefas, item]);
        setNovaTarefa('');
        setNovaData('');
    }

    function removerTarefa(item) {

        if (Platform.OS === 'web') {
            const resp = confirm('Deseja realmente excluir a tarefa "' + item.nome + '"?');
            if (resp) {
                excluir(item.id);
            }
        } else {
            Alert.alert(
                'Confirmar exclusão',
                'Deseja realmente excluir a tarefa "' + item.nome + '"?',
                [
                    { text: 'Não', style: 'cancel' },
                    { text: 'Sim', onPress: () => excluir(item.id) }
                ]
            );
        }
    }

    function excluir(id) {
        const lista = tarefas.filter(function (t) {
            return t.id !== id;
        });
        setTarefas(lista);
    }

    function mostraItem({ item }) {
        return (
            <TouchableOpacity
                style={estilos1.item}
                onPress={() => removerTarefa(item)}
                activeOpacity={0.6}
            >
                <Text style={estilos1.nomeTarefa}>{item.nome}</Text>
            </TouchableOpacity>
        );
    }

    function mostraCabecalhoLista({ section }) {
        return (
            <View style={estilos1.cabecalhoSecao}>
                <Text style={estilos1.cabTexto}>{section.title}</Text>
            </View>
        );
    }

    function extrairId(item) {
        return item.id;
    }

    return (
        <View style={estilos1.conteudo}>

            <TextInput
                style={estilos1.input}
                placeholder="Digite a tarefa"
                placeholderTextColor="#9B7B74"
                value={novaTarefa}
                onChangeText={setNovaTarefa}
            />

            <TextInput
                style={estilos1.input}
                placeholder="Data (ex: 10/05/2026)"
                placeholderTextColor="#9B7B74"
                value={novaData}
                onChangeText={setNovaData}
                keyboardType="numbers-and-punctuation"
            />

            <TouchableOpacity
                style={estilos1.botao}
                onPress={adicionarTarefa}
                activeOpacity={0.7}
            >
                <Text style={estilos1.txtBotao}>Adicionar</Text>
            </TouchableOpacity>

            <SectionList
                style={estilos1.lista}
                sections={montarSecoes()}
                keyExtractor={extrairId}
                renderItem={mostraItem}
                renderSectionHeader={mostraCabecalhoLista}
                showsVerticalScrollIndicator={false}
            />

        </View>
    );
}

export default Conteudo;
