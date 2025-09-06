import React, { useEffect, useState} from "react";
import { View, Text, ScrollView, StyleSheet, Button, TextInput, FlatList } from "react-native";
import axios from "axios";

// Declarar a função componente principal
export default function App(){
// Definimos a variavel de estado users
const [users, setUsers] = useState([]);

// Definimos a variavel de estado name e email
const [newName, setNewName] = useState("");
const [newEmail, setNewEmail] = useState("");

// Definer a URL da API que será usada para buscar os usuários
const API = "http://10.110.12.27:3000/users";

// Declarar a função assincrona para adicionar um novo usuário
const addUser = async () =>{
  try{
    // Faz uma requisição post para a API
    // axios diretamente
    const response = await axios.post(API, {
      name: newName,
      email: newEmail
    });
    console.log(response.data);
    setUsers([...users, response.data]);
    setNewName("");
    setNewEmail("");
  }catch(error){
    console.log("Error POST:", error.message);
  }
};
return(
  <View style={styles.container}>
    <Text style={styles.title}>POST - Adicionar Usuário</Text>
    {/* Definimos a entrada do nome */}
    <TextInput
      style={styles.input}
      placeholder="Nome"
      value={newName}
      onChangeText={setNewName}
    />

    {/* Definimos a entrada do email */}
        <TextInput
      style={styles.input}
      placeholder="email@dominio.com"
      value={newEmail}
      onChangeText={setNewEmail}
    />

    {/* Definir um Button para envio dos dados */}
    <Button
     title="Adicionar Usuário"
     onPress={addUser}
    />

    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({item}) => (
        //Para cada item exibe o nome e o email.
        <Text>{item.name} - {item.email}</Text>
      )}
    />
  </View>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 10 },
});