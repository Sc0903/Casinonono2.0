// screens/ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }) {
  const userData = {
    name: 'Usuario Demo',
    email: 'usuario@demo.com',
    level: 'Oro',
    balance: 12500.50,
    joinDate: '15 Nov 2024',
    verificationStatus: 'Pendiente',
    documents: {
      ine: false,
      fingerprint: false,
      facial: false
    }
  };

  const menuOptions = [
    { icon: 'person', title: 'Editar Perfil', screen: 'EditProfile' },
    { icon: 'wallet', title: 'Mi Cartera', screen: 'Wallet' },
    { icon: 'log-out', title: 'Cerrar Sesión', screen: 'Logout' },
  ];

  const verificationSteps = [
    { 
      icon: 'card', 
      title: 'Identificación Oficial (INE)', 
      description: 'Sube una foto de tu INE por ambos lados',
      completed: userData.documents.ine,
      screen: 'UploadINE'
    },
    { 
      icon: 'finger-print', 
      title: 'Huella Dactilar', 
      description: 'Registra tu huella dactilar para mayor seguridad',
      completed: userData.documents.fingerprint,
      screen: 'FingerprintScan'
    },
    { 
      icon: 'scan', 
      title: 'Escaneo Facial', 
      description: 'Completa el escaneo facial para verificación biométrica',
      completed: userData.documents.facial,
      screen: 'FacialScan'
    }
  ];

  // Estado para el modal personalizado
  const [modalVisible, setModalVisible] = useState(false);
  const [modalData, setModalData] = useState({ 
    title: '', 
    message: '', 
    type: 'info',
    onConfirm: null 
  });

  // Función para mostrar modales personalizados
  const showCustomAlert = (title, message, type = 'info', onConfirm = null) => {
    setModalData({ title, message, type, onConfirm });
    setModalVisible(true);
  };

  const handleMenuPress = (item) => {
    if (item.screen === 'Logout') {
      showCustomAlert(
        'Cerrar Sesión', 
        '¿Estás seguro de que quieres cerrar sesión?', 
        'warning',
        () => navigation.navigate('Login')
      );
    } else if (item.screen === 'EditProfile') {
      navigation.navigate('EditProfile');
    } else {
      showCustomAlert(
        item.title,
        'Esta funcionalidad estará disponible pronto.',
        'info'
      );
    }
  };

  const handleVerificationPress = (step) => {
    if (step.completed) {
      showCustomAlert(
        'Verificación Completada',
        `Ya has completado la verificación de ${step.title}`,
        'success'
      );
    } else {
      showCustomAlert(
        step.title,
        `Serás redirigido al proceso de ${step.title.toLowerCase()}`,
        'info',
        () => {
          showCustomAlert(
            'Proceso de Verificación',
            'Esta funcionalidad estará disponible pronto.',
            'info'
          );
        }
      );
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verificado': return '#32CD32';
      case 'En Revisión': return '#FFD700';
      case 'Pendiente': return '#FF6B6B';
      default: return '#888888';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verificado': return 'checkmark-circle';
      case 'En Revisión': return 'time';
      case 'Pendiente': return 'alert-circle';
      default: return 'help-circle';
    }
  };

  const completedSteps = verificationSteps.filter(step => step.completed).length;
  const totalSteps = verificationSteps.length;
  const progress = (completedSteps / totalSteps) * 100;

  // Modal personalizado
  const CustomModal = () => (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[
          styles.modalContainer,
          {
            backgroundColor: modalData.type === 'error' ? '#8B0000' : 
                            modalData.type === 'warning' ? '#8B7500' : 
                            modalData.type === 'success' ? '#006400' : '#800000',
            borderColor: modalData.type === 'error' ? '#FF6B6B' : 
                        modalData.type === 'warning' ? '#FFD700' : 
                        modalData.type === 'success' ? '#32CD32' : '#FFD700'
          }
        ]}>
          <View style={styles.modalHeader}>
            <Ionicons 
              name={
                modalData.type === 'error' ? 'close-circle' : 
                modalData.type === 'warning' ? 'warning' : 
                modalData.type === 'success' ? 'checkmark-circle' : 'information-circle'
              } 
              size={50} 
              color="#FFD700" 
            />
            <Text style={styles.modalTitle}>{modalData.title}</Text>
          </View>
          
          <Text style={styles.modalMessage}>{modalData.message}</Text>
          
          <View style={styles.modalButtonsContainer}>
            {modalData.type === 'warning' && (
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
            )}
            
            <TouchableOpacity 
              style={[
                styles.modalButton,
                modalData.type === 'success' ? styles.modalButtonSuccess :
                modalData.type === 'warning' ? styles.modalButtonWarning :
                modalData.type === 'error' ? styles.modalButtonError :
                styles.modalButtonInfo
              ]}
              onPress={() => {
                setModalVisible(false);
                if (modalData.onConfirm) {
                  modalData.onConfirm();
                }
              }}
            >
              <Text style={styles.modalButtonText}>
                {modalData.type === 'warning' ? 'Sí, Cerrar' : 'OK'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mi Perfil</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollContainer}>
        {/* Información del usuario */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={require('../assets/logologin.png')} 
              style={styles.avatar}
            />
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{userData.level}</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userEmail}>{userData.email}</Text>
          
          {/* Estado de Verificación */}
          <View style={styles.verificationStatus}>
            <Ionicons 
              name={getStatusIcon(userData.verificationStatus)} 
              size={20} 
              color={getStatusColor(userData.verificationStatus)} 
            />
            <Text style={[styles.statusText, { color: getStatusColor(userData.verificationStatus) }]}>
              Verificación: {userData.verificationStatus}
            </Text>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>${userData.balance.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
              <Text style={styles.statLabel}>Saldo</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Juegos</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Premios</Text>
            </View>
          </View>
        </View>

        {/* Sección de Verificación de Identidad */}
        <View style={styles.verificationSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Verificación de Identidad</Text>
            <Text style={styles.progressText}>{completedSteps}/{totalSteps} completados</Text>
          </View>
          
          <Text style={styles.sectionSubtitle}>
            Completa estos pasos para verificar tu identidad y acceder a todas las funciones del casino
          </Text>
          
          {/* Barra de progreso */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${progress}%` }
                ]} 
              />
            </View>
          </View>
          
          {verificationSteps.map((step, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.verificationStep,
                step.completed && styles.verificationStepCompleted
              ]}
              onPress={() => handleVerificationPress(step)}
            >
              <View style={styles.stepLeft}>
                <View style={[
                  styles.stepIconContainer,
                  step.completed && styles.stepIconCompleted
                ]}>
                  <Ionicons 
                    name={step.icon} 
                    size={20} 
                    color={step.completed ? '#fff' : '#FFD700'} 
                  />
                </View>
                <View style={styles.stepInfo}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                </View>
              </View>
              
              <View style={styles.stepRight}>
                {step.completed ? (
                  <Ionicons name="checkmark-circle" size={24} color="#32CD32" />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color="#FFD700" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menú de opciones */}
        <View style={styles.menuSection}>
          {menuOptions.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item)}
            >
              <View style={styles.menuLeft}>
                <Ionicons name={item.icon} size={22} color="#FFD700" />
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#FFD700" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Modal personalizado */}
      <CustomModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B0000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: '#800000',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 5,
  },
  placeholder: {
    width: 32,
  },
  scrollContainer: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#800000',
    margin: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  levelBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#8B0000',
  },
  levelText: {
    color: '#8B0000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userName: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 10,
    opacity: 0.8,
  },
  verificationStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B0000',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 15,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#8B0000',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#FFD700',
    opacity: 0.5,
  },
  // Estilos para la sección de verificación
  verificationSection: {
    margin: 15,
    backgroundColor: '#800000',
    borderRadius: 15,
    padding: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sectionSubtitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 15,
    opacity: 0.8,
    lineHeight: 20,
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#8B0000',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#32CD32',
    borderRadius: 4,
  },
  verificationStep: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#8B0000',
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  verificationStepCompleted: {
    backgroundColor: '#2E8B57',
  },
  stepLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#800000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  stepIconCompleted: {
    backgroundColor: '#32CD32',
    borderColor: '#32CD32',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  stepDescription: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
  },
  stepRight: {
    marginLeft: 10,
  },
  // Menú de opciones
  menuSection: {
    margin: 15,
    backgroundColor: '#800000',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#8B0000',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '500',
  },
  // Estilos para el modal personalizado
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
  },
  modalContainer: {
    width: '85%',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 3,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 15,
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  modalMessage: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
    fontWeight: '500',
  },
  modalButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 10,
  },
  modalButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
    minWidth: 100,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: '#8B0000',
  },
  modalButtonSuccess: {
    backgroundColor: '#006400',
  },
  modalButtonWarning: {
    backgroundColor: '#8B7500',
  },
  modalButtonError: {
    backgroundColor: '#8B0000',
  },
  modalButtonInfo: {
    backgroundColor: '#800000',
  },
  modalButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});