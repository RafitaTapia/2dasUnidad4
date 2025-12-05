import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert} from 'react-native';
import {ref, set } from "firebase/database";
import { db } from './components/config';

export default function App() {


  function create() {
    set(ref(db, 'users/' + username), {
      username: username,
      email: email,
    }).then(() =>{
      //Data saved succesfully
      alert('data submitted');
    })
    .catch((error) => {
      //The write failed
      alert(error);
    });;
  };

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (!username || !email) {
      Alert.alert("Error", "Por favor llena todos los campos.");
      return;
    }
    Alert.alert("Datos enviados", `Username: ${username}\nEmail: ${email}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>

        <Text style={styles.title}>Firebase crud!</Text>

        <TextInput
          placeholder="Username"
          style={styles.inputTop}
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Email"
          style={styles.inputBottom}
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity style={styles.button} onPress={create}>
          <Text style={styles.buttonText}>Submit Data</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  innerContainer: {
    width: '85%',
    alignItems: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#000'
  },
  inputTop: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#cfa93e',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },
  inputBottom: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#999',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8
  },
  button: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    paddingVertical: 7,
    paddingHorizontal: 20,
    borderRadius: 5
  },
  buttonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500'
  }
});
