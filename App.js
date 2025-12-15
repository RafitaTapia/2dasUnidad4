import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import { ref, set, update } from "firebase/database";
import { db } from './components/config';

export default function App() {

  const [screen, setScreen] = useState('add'); // add | edit

  const [contactId, setContactId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');

  // ===== CREATE (Figura 1) =====
  const createContact = () => {
    if (!firstName || !lastName || !phone || !email) {
      Alert.alert("Error", "Llena los campos obligatorios");
      return;
    }

    const id = Date.now().toString();
    setContactId(id);

    set(ref(db, 'contacts/' + id), {
      id,
      firstName,
      lastName,
      phone,
      email,
      company,
      state,
      city,
      street
    }).then(() => {
      Alert.alert("Contacto guardado");
      setScreen('edit'); // pasa a figura 2
    }).catch(error => Alert.alert("Error", error.message));
  };

  // ===== UPDATE (Figura 2) =====
  const updateContact = () => {
    update(ref(db, 'contacts/' + contactId), {
      firstName,
      lastName,
      phone,
      email,
      company,
      state,
      city,
      street
    }).then(() => {
      Alert.alert("Contacto actualizado");
    }).catch(error => Alert.alert("Error", error.message));
  };

  // ===== PANTALLA FIGURA 1 =====
  const AddScreen = () => (
    <View style={styles.card}>
      <Text style={styles.title}>Add new contact</Text>

      <TextInput style={styles.input} placeholder="First Name" value={firstName} onChangeText={setFirstName} />
      <TextInput style={styles.input} placeholder="Last Name" value={lastName} onChangeText={setLastName} />
      <TextInput style={styles.input} placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Company" value={company} onChangeText={setCompany} />
      <TextInput style={styles.input} placeholder="State" value={state} onChangeText={setState} />
      <TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} />
      <TextInput style={styles.input} placeholder="Street" value={street} onChangeText={setStreet} />

      <TouchableOpacity style={styles.button} onPress={createContact}>
        <Text style={styles.buttonText}>Save Contact</Text>
      </TouchableOpacity>
    </View>
  );

  // ===== PANTALLA FIGURA 2 =====
  const EditScreen = () => (
    <View style={styles.card}>
      <Text style={styles.title}>Edit contact</Text>

      <Text style={styles.name}>{firstName} {lastName}</Text>

      <View style={styles.actions}>
        <Text style={styles.action}>Message</Text>
        <Text style={styles.action}>Call</Text>
        <Text style={styles.action}>Mail</Text>
      </View>

      <TextInput style={styles.input} value={phone} onChangeText={setPhone} />
      <TextInput style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} value={company} onChangeText={setCompany} />
      <TextInput style={styles.input} value={city} onChangeText={setCity} />
      <TextInput style={styles.input} value={street} onChangeText={setStreet} />

      <TouchableOpacity style={styles.button} onPress={updateContact}>
        <Text style={styles.buttonText}>Update Contact</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setScreen('add')}>
        <Text style={styles.link}>← Back</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {screen === 'add' ? <AddScreen /> : <EditScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: '#fff' },
  card: { margin: 20, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: '#ddd' },
  title: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 10 },
  name: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 10 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
  action: { color: '#4f46e5', fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 8 },
  button: { backgroundColor: '#000', padding: 12, borderRadius: 8, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  link: { marginTop: 10, textAlign: 'center', color: '#4f46e5' }
});
