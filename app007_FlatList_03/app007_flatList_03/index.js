import { registerRootComponent } from 'expo';

// Verifique se o seu arquivo App.js está na raiz. 
// Se ele estiver dentro de /src, mude para './src/App'
import App from './src/App';

// registerRootComponent garante que o app carregue corretamente
// seja no Expo Go ou em um build nativo.
registerRootComponent(App);