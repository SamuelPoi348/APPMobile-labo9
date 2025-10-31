import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import acteurs from './data/acteur';
import Acteur from './components/Acteur'; 

export default function App() {
    console.log(acteurs); // Vérifie que les données s'affichent dans la console
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
