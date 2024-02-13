import React from "react";
import {
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    ImageBackground,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import LinearGradient from "react-native-linear-gradient";
import { signin } from "../../utils/api/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";


const LoginBackground = require("../../../assets/LoginBackground.png");

interface LoginPageProps {
    toggleLoggedIn: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ toggleLoggedIn }) => {
    const handleLogin = async () => {
        // Perform your Google OAuth login logic here
        signin("google");

        toggleLoggedIn();
        
        // Store the updated authentication state
        try {
          await AsyncStorage.setItem('isLoggedIn', 'true');
        } catch (error) {
          console.error('Error storing authentication state:', error);
        }
      };

    return (
        <View style={styles.container}>
            <ImageBackground
                source={LoginBackground}
                style={styles.backgroundImage}
            >
                {/* <LinearGradient
                    colors={[
                        "rgba(30, 36, 48, 0.00)",
                        "rgba(30, 36, 48, 0.00)",
                        "rgba(30, 36, 48, 0.80)",
                    ]}
                    start={{ x: 0.5, y: 0.0 }}
                    end={{ x: 0.5, y: 1.0 }}
                    style={styles.gradient}
                /> */}
                <Svg style={styles.curve} viewBox="0 0 1440 320">
                    <Path
                        fill="#1E2430"
                        d="M0 320V2.77C0 2.77 12.19 160.66 724.82 170.36C1437.93 180.05 1444.36 320 1444.36 320H0Z
                        "
                    />
                </Svg>
            </ImageBackground>
            <View style={styles.loginSection}>
                <View style={styles.loginText}>
                    <Text style={styles.title}>Realty Reel</Text>
                    <Text style={styles.subtitle}>
                        Take professional quality videos of your property in
                        minutes.
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={() => {
                        handleLogin();
                    }}
                >
                    <Text style={styles.loginButtonText}>Log In</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.signupButton}>
                    <Text style={styles.signupButtonText}>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: "100%", //How do i make this 100% of the view height?
    },
    backgroundImage: {
        flex: 1,
        justifyContent: "center",
    },
    gradient: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    curve: {
        position: "absolute",
        width: "100%",
        marginBottom: -5,
        bottom: 0,
    },
    loginSection: {
        paddingHorizontal: 40,
        gap: 20,
        marginBottom: 70,
        maxWidth: 600,
        alignSelf: "center",
    },
    loginText: {
        marginVertical: 10,
        gap: 5,
    },
    title: {
        color: "#FFF",
        fontFamily: "Inter_800ExtraBold",
        fontSize: 30,
    },
    subtitle: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
    },
    loginButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10,
    },
    signupButton: {
        backgroundColor: "transparent",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "white",
    },
    loginButtonText: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
        alignSelf: "center",
    },
    signupButtonText: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
        alignSelf: "center",
    },
});

export default LoginPage;
