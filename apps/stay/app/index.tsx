import { View, Text } from 'react-native';
import styles from 'styles';
import { Button } from 'ui';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Prueba de estilos con paquete compartido</Text>
      <Button appName="App1">Abrir App1</Button>
    </View>
  );
}
