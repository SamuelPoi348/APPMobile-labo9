import React from 'react';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import acteurs from './data/acteur';
import Acteur from './components/acteurNoJSX';

export default function App() {
  const acteurElements = acteurs.map((acteur, index) =>
    React.createElement(Acteur, {
      key: index,
      nom: acteur.nom,
      age: acteur.age,
      film_principal: acteur.film_principal,
      description: acteur.description,
      phrase_culte: acteur.phrase_culte,
    })
  );

  return React.createElement(
    ScrollView,
    { style: styles.container },
    ...acteurElements,
    React.createElement(StatusBar, { style: 'auto' })
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
});
