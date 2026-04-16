# 📘 DESENVOLVENDO UMA POKÉDEX EM REACT NATIVE

**Curso:** Programação de Aplicativos
**Tema:** Consumo de API e Componentização
**Objetivo:** Construir uma Pokédex funcional com organização profissional
**Professor:** Karython Gomes

---

# 📌 1. INTRODUÇÃO

Nesta aula, você irá desenvolver um aplicativo que:

* Busca dados de um Pokémon na internet
* Exibe imagem, nome e tipos
* Permite navegar entre diferentes Pokémons

Além disso, você aprenderá a organizar o projeto de forma semelhante ao mercado de trabalho.

---

# 📖 2. CONCEITOS FUNDAMENTAIS

## 🔹 2.1 Componente

Um **componente** é um bloco de código que representa uma parte da tela.

📌 Exemplo:

* Um botão
* Um card (cartão)
* Um título

👉 Pense como peças de um quebra-cabeça.

---

## 🔹 2.2 Estado (useState)

O **estado** é uma informação que pode mudar durante o uso do aplicativo.

📌 Exemplo:

* O Pokémon atual
* O número do Pokémon

```javascript
const [id, setId] = useState(1);
```

✔ `id` → valor atual
✔ `setId` → função para alterar o valor

---

## 🔹 2.3 Efeito (useEffect)

O **efeito** executa uma ação automaticamente.

📌 Exemplo:
Buscar um Pokémon quando o número mudar.

```javascript
useEffect(() => {
  fetchPokemon();
}, [id]);
```

✔ Executa quando `id` muda

---

## 🔹 2.4 API

Uma **API** é um serviço que fornece dados pela internet.

📌 Neste projeto usamos:
https://pokeapi.co

---

## 🔹 2.5 fetch

O `fetch` é usado para buscar dados da API.

```javascript
const response = await fetch(url);
```

✔ Faz uma requisição para a internet

---

## 🔹 2.6 async / await

Permite trabalhar com ações que demoram (como internet).

```javascript
const data = await response.json();
```

✔ `await` → espera a resposta chegar

---

## 🔹 2.7 Hook

Um **hook** é uma função especial do React que adiciona funcionalidades.

📌 Exemplos:

* useState → guardar dados
* useEffect → executar ações

---

# 🧱 3. ESTRUTURA DO PROJETO

```plaintext
src/
  components/
  services/
  hooks/
```

## 📌 Organização

* **components/** → partes visuais
* **services/** → acesso à internet
* **hooks/** → lógica do app

---

# 🧱 4. DESENVOLVIMENTO PASSO A PASSO

---

## 🔹 4.1 Criando o serviço (API)

📁 `src/services/api.js`

```javascript
export async function getPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await response.json();

  return {
    id: data.id,
    nome: data.name,
    imagem: data.sprites.front_default,
    tipo1: data.types[0]?.type.name,
    tipo2: data.types[1]?.type.name,
  };
}
```

📖 Explicação:

* Busca dados da internet
* Retorna apenas as informações necessárias

---

## 🔹 4.2 Criando o Hook (lógica)

📁 `src/hooks/usePokemon.js`

```javascript
import { useState, useEffect } from 'react';
import { getPokemon } from '../services/api';

export default function usePokemon() {
  const [pokemon, setPokemon] = useState(null);
  const [id, setId] = useState(1);

  useEffect(() => {
    fetchPokemon();
  }, [id]);

  const fetchPokemon = async () => {
    const data = await getPokemon(id);
    setPokemon(data);
  };

  return { pokemon, id, setId };
}
```

📖 Explicação:

* Controla os dados do app
* Atualiza o Pokémon automaticamente

---

## 🔹 4.3 Componente de carregamento

📁 `src/components/Loading.js`

```javascript
import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

export default function Loading() {
  return (
    <View>
      <ActivityIndicator size="large" />
      <Text>Carregando...</Text>
    </View>
  );
}
```

📖 Explicação:

* Mostra uma mensagem enquanto carrega

---

## 🔹 4.4 Componente do Pokémon

📁 `src/components/PokemonCard.js`

```javascript
import React from 'react';
import { View, Text, Image } from 'react-native';

export default function PokemonCard({ pokemon }) {
  return (
    <View>
      <Image source={{ uri: pokemon.imagem }} style={{ width: 120, height: 120 }} />

      <Text>{pokemon.nome}</Text>

      <Text>Tipo 1: {pokemon.tipo1}</Text>

      {pokemon.tipo2 && (
        <Text>Tipo 2: {pokemon.tipo2}</Text>
      )}
    </View>
  );
}
```

📖 Explicação:

* Recebe dados
* Exibe na tela

---

## 🔹 4.5 Componente de navegação

📁 `src/components/Navigation.js`

```javascript
import React from 'react';
import { View, Button } from 'react-native';

export default function Navigation({ id, setId }) {
  return (
    <View>
      <Button title="Anterior" onPress={() => id > 1 && setId(id - 1)} />
      <Button title="Próximo" onPress={() => setId(id + 1)} />
    </View>
  );
}
```

📖 Explicação:

* Permite trocar o Pokémon

---

## 🔹 4.6 Montagem do App

📁 `App.js`

```javascript
import React from 'react';
import { View, Text } from 'react-native';

import PokemonCard from './src/components/PokemonCard';
import Loading from './src/components/Loading';
import Navigation from './src/components/Navigation';
import usePokemon from './src/hooks/usePokemon';

export default function App() {
  const { pokemon, id, setId } = usePokemon();

  if (!pokemon) {
    return <Loading />;
  }

  return (
    <View>
      <Text>Pokédex</Text>

      <PokemonCard pokemon={pokemon} />

      <Navigation id={id} setId={setId} />
    </View>
  );
}
```


---

## 🔴 Desafio
Adicionar botão "Voltar ao início"
Colocar o nome em letras maiúsculas
Criar campo para buscar Pokémon pelo nome
Exibir o ID do Pokémon

---



