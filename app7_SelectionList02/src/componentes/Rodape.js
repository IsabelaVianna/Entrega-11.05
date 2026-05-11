import { Text, View } from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Rodape() {

    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    const dataFormatada = dia + '/' + mes + '/' + ano;

    return (
        <View style={estilos1.rodape}>
            <View style={estilos1.iconeRodape}>
                <Text style={estilos1.iconeTexto}>ib</Text>
            </View>
            <Text style={estilos1.txtRodape}>Isabela</Text>
            <Text style={estilos1.txtRodape}>{dataFormatada}</Text>
        </View>
    );
}

export default Rodape;
