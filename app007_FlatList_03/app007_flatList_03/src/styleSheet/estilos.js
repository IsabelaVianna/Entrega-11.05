import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4cea7e',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#bcdf20',
    // Reduzimos a margem para quase nada para "puxar" os itens para cima
    marginBottom: 2, 
    marginTop: 2,
    marginHorizontal: 10,
    borderRadius: 6,
    padding: 6, // Padding interno reduzido
    height: 61, // FORÇAMOS uma altura fixa pequena para o card
    elevation: 1,
  },
  imagem: {
    width: 70, 
    height: '100%', // A imagem agora ocupa a altura total do card (55px)
    borderRadius: 4,
    resizeMode: 'cover',
  },
  info: {
    marginLeft: 10,
    justifyContent: 'center',
    flex: 1,
  },
  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 16, // Controla o espaço entre linhas
  },
  detalhes: {
    fontSize: 10,
    color: '#666',
  },
});