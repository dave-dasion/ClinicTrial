import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Image,
    TouchableOpacity,
    Alert,
    Platform,
    ScrollView,
    SafeAreaView,
    Dimensions,
} from "react-native";
import { Button } from "react-native-paper";
import Icon from "react-native-vector-icons/FontAwesome";
import { ImagesAssets } from "constant";
import { NavStatelessComponent } from "interfaces";
import { useNavigation } from "@react-navigation/native";
import { navigate } from "navigation";
import navigationOptions from "./SignUp.navigationOptions";
import { cognitoPool } from 'screens/cognito-pool';
import { Colors } from "style";
import { FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get('window');


const SignUp: NavStatelessComponent = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
    const navigation = useNavigation();
    const navigator = navigate(navigation);
    const [userType, setUserType] = useState("1"); // Renamed for clarity

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 8;
    };

    const onPressRegister = () => {
        // Input validation
        if (!email.trim()) {
            return Alert.alert('Error', 'Please enter your email address.');
        }

        if (!validateEmail(email)) {
            return Alert.alert('Error', 'Please enter a valid email address.');
        }

        if (!password.trim()) {
            return Alert.alert('Error', 'Please enter a password.');
        }

        if (!validatePassword(password)) {
            return Alert.alert('Error', 'Password must be at least 8 characters long.');
        }

        if (!confirmPassword.trim()) {
            return Alert.alert('Error', 'Please confirm your password.');
        }

        if (password !== confirmPassword) {
            return Alert.alert('Error', 'Passwords do not match.');
        }

        cognitoPool.signUp(email, password, [], null, (err, data) => {
            if (err) {
                switch (err.name) {
                    case 'InvalidParameterException':
                        return Alert.alert('Error', 'Please enter valid email');
                    case 'InvalidPasswordException':
                        return Alert.alert('Error', 'Please enter valid password');
                    case 'UsernameExistsException':
                        return Alert.alert('Error', 'Email already exists');
                    default:
                        return Alert.alert('Error', 'Something went wrong. Please try again.');
                }
            }

            Alert.alert('Success', 'Account created successfully!', [
                {
                    text: "Continue",
                    onPress: async () => {
                        navigation.navigate('OtpVerified', {
                            email: email,
                            userType: userType
                        });
                    },
                },
            ]);
        });
    };

    const renderUserTypeOption = (type, icon, label, iconName) => (
        <TouchableOpacity
            onPress={() => setUserType(type)}
            style={[
                styles.userTypeOption,
                userType === type && styles.userTypeOptionSelected
            ]}
            activeOpacity={0.7}
        >
            {icon === 'ionicons' ? (
                <Ionicons
                    name={iconName}
                    size={32}
                    color={userType === type ? Colors.white : Colors.AppColor}
                />
            ) : icon === 'materialicons' ? (
                <MaterialIcons
                    name={iconName}
                    size={32}
                    color={userType === type ? Colors.white : Colors.AppColor}
                />
            ) : icon === 'materialcommunity' ? (
                <MaterialCommunityIcons
                    name={iconName}
                    size={32}
                    color={userType === type ? Colors.white : Colors.AppColor}
                />
            ) : (
                <FontAwesome5
                    name={iconName}
                    size={28}
                    color={userType === type ? Colors.white : Colors.AppColor}
                />
            )}

            <Text
                style={[
                    styles.userTypeLabel,
                    userType === type && styles.userTypeLabelSelected
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.headerSection}>
                        <Image
                            style={styles.logo}
                            resizeMode="contain"
                            source={ImagesAssets.logos.nmf}
                        />
                        <Text style={styles.welcomeText}>Create Your Account</Text>
                        <Text style={styles.subtitleText}>Join DasionHand today</Text>
                    </View>

                    {/* User Type Selection */}
                    {/* <View style={styles.userTypeSection}>
                        <Text style={styles.sectionTitle}>I am a:</Text>
                        <View style={styles.userTypeContainer}>
                            {renderUserTypeOption("1", "materialcommunity", "HR Manager", "account-tie")}
                            {renderUserTypeOption("2", "fontawesome5", "Candidate", "user-graduate")}
                            {renderUserTypeOption("3", "materialicons", "Admin", "admin-panel-settings")}
                        </View>
                    </View> */}

                    <View style={{marginTop:'10%'}}/>

                    {/* Form Section */}
                    <View style={styles.formSection}>
                        {/* Email Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Email Address</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your email"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                placeholderTextColor="#999"
                            />
                        </View>

                        {/* Password Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Password</Text>
                            <View style={styles.passwordInputContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!isPasswordVisible}
                                    autoComplete="password"
                                    placeholderTextColor="#999"
                                />
                                <TouchableOpacity
                                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                                    style={styles.eyeIconContainer}
                                    activeOpacity={0.7}
                                >
                                    <Icon
                                        name={isPasswordVisible ? "eye-slash" : "eye"}
                                        size={18}
                                        color="#666"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Confirm Password Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Confirm Password</Text>
                            <View style={styles.passwordInputContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!isConfirmPasswordVisible}
                                    autoComplete="password"
                                    placeholderTextColor="#999"
                                />
                                <TouchableOpacity
                                    onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                                    style={styles.eyeIconContainer}
                                    activeOpacity={0.7}
                                >
                                    <Icon
                                        name={isConfirmPasswordVisible ? "eye-slash" : "eye"}
                                        size={18}
                                        color="#666"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Register Button */}
                        <Button
                            mode="contained"
                            onPress={onPressRegister}
                            style={styles.registerButton}
                            contentStyle={styles.registerButtonContent}
                            labelStyle={styles.registerButtonText}
                        >
                            Create Account
                        </Button>

                        {/* Login Link */}
                        <View style={styles.loginLinkContainer}>
                            <Text style={styles.loginLinkText}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <Text style={styles.loginLink}>Sign In</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

SignUp.navigationOptions = navigationOptions();

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    headerSection: {
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 30,
    },
    logo: {
        width: width * 0.6,
        height: 80,
        marginBottom: 20,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: "700",
        color: "#1a1a1a",
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitleText: {
        fontSize: 16,
        color: "#666",
        textAlign: 'center',
    },
    userTypeSection: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1a1a1a",
        marginBottom: 15,
        textAlign: 'center',
    },
    userTypeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 10,
        flexWrap: 'wrap',
        gap: 12,
    },
    userTypeOption: {
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 16,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#e1e5e9',
        minWidth: 100,
        flex: 1,
        maxWidth: 105,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    userTypeOptionSelected: {
        backgroundColor: Colors.AppColor || '#0F853B',
        borderColor: Colors.AppColor || '#0F853B',
        elevation: 4,
        shadowOpacity: 0.2,
    },
    userTypeLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.AppColor || '#0F853B',
        marginTop: 8,
        textAlign: 'center',
    },
    userTypeLabelSelected: {
        color: '#fff',
    },
    formSection: {
        flex: 1,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1a1a1a",
        marginBottom: 8,
    },
    input: {
        height: 50,
        borderColor: "#e1e5e9",
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: "#fff",
        fontSize: 16,
        color: "#1a1a1a",
    },
    passwordInputContainer: {
        position: "relative",
        flexDirection: 'row',
        alignItems: 'center',
    },
    passwordInput: {
        height: 50,
        borderColor: "#e1e5e9",
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingRight: 50,
        backgroundColor: "#fff",
        fontSize: 16,
        color: "#1a1a1a",
        flex: 1,
    },
    eyeIconContainer: {
        position: "absolute",
        right: 16,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        width: 30,
    },
    registerButton: {
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: Colors.AppColor || '#0F853B',
        borderRadius: 12,
        elevation: 3,
        shadowColor: Colors.AppColor || '#0F853B',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    registerButtonContent: {
        height: 52,
    },
    registerButtonText: {
        fontSize: 16,
        fontWeight: "600",
    },
    loginLinkContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    loginLinkText: {
        fontSize: 14,
        color: "#666",
    },
    loginLink: {
        fontSize: 14,
        color: Colors.AppColor || '#0F853B',
        fontWeight: "600",
    },
});

export default SignUp;