import React from 'react';
import { StyleSheet, View } from 'react-native';

const Acteur = ({ nom, age, film_principal, description, phrase_culte }) => {
  // Renommage en camelCase
  const filmPrincipal = film_principal;

const Acteurs = () => {
    return (
        <View>
            <text>{nom}</text>
            <text>{age}</text>
            <text>{filmPrincipal}</text>
            <text>{description}</text>
            <text>{phrase_culte}</text>
        </View>
    );
}
};
export default Acteur;
const styles = StyleSheet.create({})



