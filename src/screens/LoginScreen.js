import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  Animated,
  Modal,
  Dimensions
} from 'react-native';
import { Audio, Video } from 'expo-av';
import Ionicons from '@expo/vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [sound, setSound] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalData, setModalData] = useState({ title: '', message: '', type: '' });
  
  const videoRef = useRef(null);

  // Animaciones
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadSound();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    // Animaciones de entrada
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 100,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        })
      ]),
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();
  }, [isLoginView]);

  const loadSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/musicalogin.mp3')
      );
      setSound(sound);
    } catch (error) {
      console.log('Error cargando el sonido:', error);
    }
  };

  const showCustomAlert = (title, message, type = 'info') => {
    setModalData({ title, message, type });
    setModalVisible(true);
  };

  const handleLogin = async () => {
    if (username && password) {
      if (username === 'admin' && password === 'admin') {
        showCustomAlert('¡Éxito!', 'Inicio de sesión exitoso', 'success');
        setTimeout(() => {
          navigation.navigate('IdentityVerification');
        }, 1500);
      } else {
        showCustomAlert('Error', 'Usuario o contraseña incorrectos', 'error');
      }
    } else {
      showCustomAlert('Error', 'Por favor ingresa usuario y contraseña', 'error');
    }
  };

  const handleCreateAccount = () => {
    if (username && email && password) {
      if (password.length < 6) {
        showCustomAlert('Error', 'La contraseña debe tener al menos 6 caracteres', 'error');
        return;
      }
      showCustomAlert('¡Cuenta Creada!', 'Tu cuenta ha sido creada exitosamente', 'success');
      setTimeout(() => {
        setIsLoginView(true);
        setUsername('');
        setPassword('');
        setEmail('');
      }, 2000);
    } else {
      showCustomAlert('Error', 'Por favor completa todos los campos', 'error');
    }
  };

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
            backgroundColor: modalData.type === 'error' ? '#8B0000' : '#8B7500',
            borderColor: modalData.type === 'error' ? '#FFD700' : '#8B0000'
          }
        ]}>
          <View style={styles.modalHeader}>
            <Ionicons 
              name={modalData.type === 'error' ? 'close-circle' : 'checkmark-circle'} 
              size={50} 
              color="#FFD700" 
            />
            <Text style={styles.modalTitle}>{modalData.title}</Text>
          </View>
          
          <Text style={styles.modalMessage}>{modalData.message}</Text>
          
          <TouchableOpacity 
            style={[
              styles.modalButton,
              { backgroundColor: modalData.type === 'error' ? '#8B0000' : '#8B7500' }
            ]}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.modalButtonText}>Aceptar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.background}>
      <Video
        ref={videoRef}
        source={require('../assets/fondologin.mp4')}
        style={styles.videoBackground}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* LOGO GIGANTE EN EL CENTRO */}
        <Animated.View
          style={[
            styles.logoContainer,
            { 
              opacity: logoOpacity,
              transform: [{ scale: logoScale }] 
            }
          ]}
        >
          <Image
            source={require('../assets/logologin.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </Animated.View>

        {/* FORMULARIO FLOTANTE SIN CUADRO DE FONDO */}
        <Animated.View 
          style={[
            styles.formContainer,
            { 
              opacity: formOpacity,
            }
          ]}
        >
          {isLoginView ? (
            <>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Usuario"
                  placeholderTextColor="rgba(255,255,255,0.9)"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
                <Ionicons name="person-outline" size={24} color="#FFD700" style={styles.inputIcon} />
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor="rgba(255,255,255,0.9)"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={24}
                    color="#FFD700"
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.mainButton} onPress={handleLogin}>
                <Text style={styles.mainButtonText}>ENTRAR</Text>
                <Ionicons name="arrow-forward" size={22} color="#FFD700" />
              </TouchableOpacity>

              <View style={styles.linksRow}>
                <TouchableOpacity onPress={() => setIsLoginView(false)}>
                  <Text style={styles.linkText}>Crear cuenta</Text>
                </TouchableOpacity>
                
                <View style={styles.separator} />
                
                <TouchableOpacity>
                  <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Usuario"
                  placeholderTextColor="rgba(255,255,255,0.9)"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
                <Ionicons name="person-outline" size={24} color="#FFD700" style={styles.inputIcon} />
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="rgba(255,255,255,0.9)"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                />
                <Ionicons name="mail-outline" size={24} color="#FFD700" style={styles.inputIcon} />
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor="rgba(255,255,255,0.9)"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={24}
                    color="#FFD700"
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.mainButton} onPress={handleCreateAccount}>
                <Text style={styles.mainButtonText}>REGISTRARSE</Text>
                <Ionicons name="person-add" size={22} color="#FFD700" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => setIsLoginView(true)}
              >
                <Ionicons name="arrow-back" size={18} color="#FFD700" />
                <Text style={styles.backButtonText}>Volver al login</Text>
              </TouchableOpacity>
            </>
          )}
        </Animated.View>
      </KeyboardAvoidingView>
      
      <CustomModal />
    </View>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    width: '100%', 
    height: '100%' 
  },
  videoBackground: {
    position: 'absolute',
    top: 0, left: 0, bottom: 0, right: 0,
    width: '100%', height: '100%',
  },
  container: { 
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  // LOGO GIGANTE EN EL CENTRO
  logoContainer: { 
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  logoImage: { 
    width: width * 10,  // 70% del ancho de la pantalla
    height: width * 10, // Mantener proporción cuadrada
    maxWidth: 400,
    maxHeight: 800,
  },
  // FORMULARIO FLOTANTE
  formContainer: { 
    width: '100%', 
    alignItems: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
    backgroundColor: 'rgba(139, 0, 0, 0.6)',
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#8B0000',
    paddingHorizontal: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  input: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
    paddingRight: 10,
  },
  inputIcon: {
    marginLeft: 10,
  },
  eyeButton: {
    padding: 5,
    marginLeft: 10,
  },
  mainButton: {
    backgroundColor: '#8B0000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 25,
    width: '100%',
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  mainButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 18,
    marginRight: 12,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    letterSpacing: 1.5,
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  linkText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '500',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  separator: {
    width: 1,
    height: 16,
    backgroundColor: '#FFD700',
    marginHorizontal: 15,
    opacity: 0.6,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 20,
    width: '100%',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderWidth: 1,
    borderColor: '#FFD700',
    marginTop: 10,
  },
  backButtonText: {
    color: '#FFD700',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  // MODAL STYLES
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
  },
  modalContainer: {
    width: width * 0.85,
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
  modalButton: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
    minWidth: 140,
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