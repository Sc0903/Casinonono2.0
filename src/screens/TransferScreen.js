// src/screens/TransferScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ImageBackground
} from 'react-native';

export default function TransferScreen() {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [balance, setBalance] = useState(1250.50);

  const recentContacts = [
    { id: 1, name: 'Juan Pérez', username: '@juanp' },
    { id: 2, name: 'María García', username: '@mariag' },
    { id: 3, name: 'Carlos López', username: '@carlosl' },
  ];

  const handleTransfer = () => {
    const transferAmount = parseFloat(amount);
    
    if (!recipient) {
      Alert.alert('Error', 'Ingresa el usuario del destinatario');
      return;
    }

    if (!transferAmount || transferAmount <= 0) {
      Alert.alert('Error', 'Ingresa un monto válido');
      return;
    }

    if (transferAmount > balance) {
      Alert.alert('Error', 'Fondos insuficientes');
      return;
    }

    Alert.alert(
      'Confirmar Transferencia',
      `¿Enviar $${transferAmount} a ${recipient}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Confirmar', 
          onPress: () => {
            setBalance(prev => prev - transferAmount);
            Alert.alert('Éxito', `Transferencia de $${transferAmount} enviada a ${recipient}`);
            setRecipient('');
            setAmount('');
            setMessage('');
          }
        },
      ]
    );
  };

  return (
    <ImageBackground 
      source={require('../assets/PAC1SINFONDO.png')} 
      style={styles.background}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.title}>💸 Transferir Dinero</Text>

        {/* Saldo actual */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo Disponible</Text>
          <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>
        </View>

        {/* Formulario de transferencia */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Nueva Transferencia</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Usuario del destinatario (@usuario)"
            placeholderTextColor="#999"
            value={recipient}
            onChangeText={setRecipient}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Monto a transferir"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          
          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Mensaje opcional"
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity style={styles.transferButton} onPress={handleTransfer}>
            <Text style={styles.transferButtonText}>Transferir Dinero</Text>
          </TouchableOpacity>
        </View>

        {/* Contactos recientes */}
        <View style={styles.contactsCard}>
          <Text style={styles.contactsTitle}>Contactos Recientes</Text>
          {recentContacts.map(contact => (
            <TouchableOpacity 
              key={contact.id}
              style={styles.contactItem}
              onPress={() => setRecipient(contact.username)}
            >
              <View style={styles.contactAvatar}>
                <Text style={styles.contactAvatarText}>
                  {contact.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactUsername}>{contact.username}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Información de comisiones */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Información Importante</Text>
          <Text style={styles.infoText}>
            • Transferencias mínimas: $10{'\n'}
            • Comisión: 0% (Sin cargos){'\n'}
            • Tiempo de procesamiento: Instantáneo{'\n'}
            • Límite diario: $5,000
          </Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 20,
  },
  balanceCard: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  balanceLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
  balanceAmount: {
    color: '#FFD700',
    fontSize: 28,
    fontWeight: 'bold',
  },
  formCard: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  formTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    color: 'white',
    borderWidth: 1,
    borderColor: '#444',
  },
  messageInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  transferButton: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  transferButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactsCard: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  contactsTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  contactAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  contactAvatarText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  contactUsername: {
    color: '#ccc',
    fontSize: 14,
  },
  infoCard: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
  },
  infoTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
  },
});