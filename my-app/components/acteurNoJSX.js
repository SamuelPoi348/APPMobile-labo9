import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Acteur = ({ nom, age, film_principal, description, phrase_culte }) => {
  const filmPrincipal = film_principal;

  return React.createElement(
    View,
    { style: styles.card },
    React.createElement(Text, { style: styles.nom }, nom),
    React.createElement(Text, null, `Âge : ${age}`),
    React.createElement(Text, null, `Film principal : ${filmPrincipal}`),
    React.createElement(Text, null, description),
    React.createElement(Text, { style: styles.phrase }, `"${phrase_culte}"`)
  );
};

export default Acteur;

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  phrase: {
    marginTop: 8,
    fontStyle: 'italic',
    color: '#555',
  },
});
