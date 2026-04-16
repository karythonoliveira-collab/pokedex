import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  Button
} from 'react-native';

export default function App() {
  const [pokemon, setPokemon] = useState(null);
  const [id, setId] = useState(1);


  useEffect(() => {
    fetchPokemon();
  }, [id]);

  const fetchPokemon = async () => {
    try {
      

      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();

      const poke = {
        id: data.id,
        nome: data.name,
        imagem: data.sprites.front_default,
        tipo1: data.types[0]?.type.name,
        tipo2: data.types[1]?.type.name,
      };

      setPokemon(poke);


    } catch (error) {
      console.error(error);
    }
  };

    if (!pokemon) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokédex</Text>

      <View style={styles.card}>
        <Image source={{ uri: pokemon.imagem }} style={styles.image} />
        <Text style={styles.name}>{pokemon.nome.toUpperCase()}</Text>

        <Text style={styles.types}>
          Tipo 1: {pokemon.tipo1}
        </Text>

        {pokemon.tipo2 && (
          <Text style={styles.types}>
            Tipo 2: {pokemon.tipo2}
          </Text>
        )}
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <Button title="Anterior" onPress={() => setId(id - 1)} />
        <Button title="Próximo" onPress={() => setId(id + 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  image: {
    width: 120,
    height: 120,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  types: {
    fontSize: 14,
    color: 'gray',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});