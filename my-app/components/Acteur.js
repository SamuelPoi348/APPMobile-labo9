import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

const Acteur = ({ nom, age, film_principal, description, phrase_culte }) => {
  const filmPrincipal = film_principal;

  return (
    <View style={styles.card}>
      <Text style={styles.nom}>{nom}</Text>
      <Text>Âge : {age}</Text>
      <Text>Film principal : {filmPrincipal}</Text>
      <Text>{description}</Text>
      <Text style={styles.phrase}>"{phrase_culte}"</Text>
    </View>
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
