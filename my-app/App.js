import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ScrollView } from 'react-native';
import acteurs from './data/acteur';
import Acteur from './components/Acteur';

export default function App() {
  console.log(acteurs);

  return (
    <ScrollView style={styles.container}>
      {acteurs.map((acteur, index) => (
        <Acteur
          key={index}
          nom={acteur.nom}
          age={acteur.age}
          film_principal={acteur.film_principal}
          description={acteur.description}
          phrase_culte={acteur.phrase_culte}
        />
      ))}
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
});
