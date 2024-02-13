import React, { useState, useRef, useEffect } from "react";
import { StyleSheet, View, Animated, Dimensions, Text } from "react-native";
import HomePage from "./src/components/views/homePage";
import CreateCampaign from "./src/components/views/createCampaign";
import LoginPage from "./src/components/views/loginPage";
import AsyncStorage from "@react-native-async-storage/async-storage";

const screenHeight = Dimensions.get("window").height; // Get the screen height
import {
    useFonts,
    Inter_100Thin,
    Inter_200ExtraLight,
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
} from "@expo-google-fonts/inter";

const exampleProjects: any = [
    // {
    //   title: "Project 1",
    //   status: "Processing",
    //   progress: 0.8,
    //   image: "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2ZsMTk1MTAyNjQ5NDktaW1hZ2Uta3liZW1xZnMuanBn.jpg",
    // },
    // Add more projects as needed...
];

export default function App() {
    const [currentStep, setCurrentStep] = useState(1);
    const [loggedIn, setLoggedIn] = useState(false);
    const [loginPageVisibility, setLoginPageVisibility] = useState(true);

    // Refs for animated values
    const loginOffset = useRef(new Animated.Value(0)).current;
    const homeOffset = useRef(new Animated.Value(screenHeight)).current; // Start off-screen

    const goToCreateCampaign = () => {
        setCurrentStep(2);
    };

    const goToHomePage = () => {
        setCurrentStep(1);
    };

    useEffect(() => {
        const asyncWrap = async () => {
           const value = await AsyncStorage.getItem('isLoggedIn');
           if (value !== null) {
            setLoggedIn(JSON.parse(value));
          }
        }
        asyncWrap();
    }, []);


    const toggleLoggedIn = () => {
        // Determine the direction of the animation based on the logged-in state
        const loginToValue = loggedIn ? 0 : -screenHeight;
        const homeToValue = loggedIn ? screenHeight : 0;

        // Start the slide animation for both login and home
        Animated.parallel([
            Animated.timing(loginOffset, {
                toValue: loginToValue,
                duration: 500,
                useNativeDriver: false,
            }),
            Animated.timing(homeOffset, {
                toValue: homeToValue,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start(() => {
            setLoginPageVisibility(loggedIn);
        });

        setLoggedIn(!loggedIn);
    };

    const [fontsLoaded] = useFonts({
        Inter_100Thin,
        Inter_200ExtraLight,
        Inter_300Light,
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
        Inter_800ExtraBold,
        Inter_900Black,
    });

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            {!loggedIn ? (
                <LoginPage 
                    toggleLoggedIn={toggleLoggedIn} 
                />
            ) : (
            <>
                {currentStep === 1 && (
                    <HomePage
                        firstName="Jacob"
                        projects={exampleProjects}
                        onNewCampaignPress={goToCreateCampaign}
                    />
                )}
                {currentStep === 2 && (
                    <CreateCampaign onHomePagePress={goToHomePage} />
                )}
            </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1E2430",
        overflow: "hidden",
        flexGrow: 1,
        alignItems: "center",
    },
    loginContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "center",
        overflow: "hidden",
    },
    pageContainer: {
        justifyContent: "center",
        overflow: "hidden",
        alignItems: "center",
        flexGrow: 1,
        maxWidth: 800,
    },
});
