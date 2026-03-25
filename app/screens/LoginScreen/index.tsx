import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  Dimensions,
} from "react-native";
import { Button } from "react-native-paper";
import Icon from "react-native-vector-icons/FontAwesome";
import { ImagesAssets } from "constant";
import { NavStatelessComponent } from "interfaces";
import navigationOptions from "./LoginScreen.navigationOptions";
import { useNavigation } from "@react-navigation/native";
import { navigate } from "navigation";
import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { cognitoPool } from "screens/cognito-pool";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "style";
import { FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get('window');

const LoginScreen: NavStatelessComponent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [ispatient, setIspatient] = useState("1");
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();
  const navigator = navigate(navigation);

  const onPressLogin = async () => {
    // Validation
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    setIsLoading(true);

    const user = new CognitoUser({
      Username: email.trim(),
      Pool: cognitoPool,
    });

    const authDetails = new AuthenticationDetails({
      Username: email.trim(),
      Password: password,
    });

    user.authenticateUser(authDetails, {
      onSuccess: async res => {
        console.log(res, 'res#@@');
        const token = res?.refreshToken?.token;
        const userEmail = res?.idToken?.payload?.email;

        await AsyncStorage.setItem('REFRESH_TOKEN', JSON.stringify(token));
        await AsyncStorage.setItem('emailId', userEmail);
        await AsyncStorage.setItem('isAdmin', ispatient);

        setTimeout(() => {
          if (ispatient === '3') {
            navigation.reset({
              index: 0,
              routes: [{ name: 'AdminPage' }],
            });
          } else {
            navigation.reset({
              index: 0,
              routes: [{ name: 'BottomTab' }],
            });
          }
          console.log('Login Successful');
        }, 350);
        setIsLoading(false);
      },
      onFailure: err => {
        setIsLoading(false);
        switch (err.name) {
          case 'UserNotConfirmedException':
            return Alert.alert('Error', 'Please confirm your email');
          case 'NotAuthorizedException':
            return Alert.alert('Error', 'Incorrect credentials. Please try again.');
          default:
            return Alert.alert('Error', 'Something went wrong. Please try again.');
        }
      },
    });
  };

  const UserTypeCard = ({ type, icon, label, isSelected, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.userTypeCard,
        isSelected && styles.userTypeCardSelected
      ]}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, isSelected && styles.iconContainerSelected]}>
        {icon}
      </View>
      <Text style={[styles.userTypeLabel, isSelected && styles.userTypeLabelSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image
            style={styles.logo}
            resizeMode="contain"
            source={ImagesAssets.logos.nmf}
          />
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subtitleText}>Sign in to continue</Text>
        </View>
<View style={{marginTop:'5%'}}/>
        {/* Form Section */}
        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Icon name="envelope" size={16} color="#888" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              placeholderTextColor="#888"
            />
          </View>

          <View style={styles.inputContainer}>
            <Icon name="lock" size={16} color="#888" style={styles.inputIcon} />
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!isPasswordVisible}
              autoCapitalize="none"
              placeholderTextColor="#888"
            />
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={styles.eyeIcon}
              activeOpacity={0.7}
            >
              <Icon
                name={isPasswordVisible ? "eye-slash" : "eye"}
                size={18}
                color="#888"
              />
            </TouchableOpacity>
          </View>

          <Button
            mode="contained"
            onPress={onPressLogin}
            style={styles.loginButton}
            contentStyle={styles.loginButtonContent}
            labelStyle={styles.loginButtonLabel}
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('SignUp')}
            activeOpacity={0.7}
          >
            <Text style={styles.createAccountText}>
              Don't have an account? <Text style={styles.createAccountLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

LoginScreen.navigationOptions = navigationOptions();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 30,
  },
  logo: {
    width: width * 0.6,
    height: 80,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  userTypeContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
    textAlign: 'center',
  },
  userTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    flexWrap: 'wrap',
    gap: 12,
  },
  userTypeCard: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'white',
    minWidth: 100,
    flex: 1,
    maxWidth: 110,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  userTypeCardSelected: {
    backgroundColor: Colors.AppColor,
    borderColor: Colors.AppColor,
    shadowColor: Colors.AppColor,
    shadowOpacity: 0.3,
    elevation: 8,
  },
  iconContainer: {
    marginBottom: 8,
  },
  iconContainerSelected: {
    // Icon color changes handled in component
  },
  userTypeLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  userTypeLabelSelected: {
    color: 'white',
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e1e5e9',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#fafbfc',
    height: 52,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 0,
  },
  passwordInput: {
    paddingRight: 40,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    padding: 4,
  },
  loginButton: {
    marginTop: 8,
    borderRadius: 12,
    shadowColor: Colors.AppColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonContent: {
    height: 52,
    backgroundColor: Colors.AppColor,
  },
  loginButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  createAccountText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },
  createAccountLink: {
    color: Colors.AppColor,
    fontWeight: '600',
  },
});

export default LoginScreen;