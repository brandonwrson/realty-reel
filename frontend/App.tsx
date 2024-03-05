import React, { useState, useRef, useEffect } from "react";
import { StyleSheet, View, Animated, Dimensions, Text } from "react-native";
import HomePage from "./src/components/views/homePage";
import CreateCampaign from "./src/components/views/createCampaign";
import LoginPage from "./src/components/views/loginPage";
import { UploadProvider } from "./src/contexts/UploadContext";
import { getUser } from "./src/utils/api/auth";
import Cookies from 'js-cookie'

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

export default function App() {
    const [currentStep, setCurrentStep] = useState(1);
    const [loggedIn, setLoggedIn] = useState(false);
    const [loginPageVisibility, setLoginPageVisibility] = useState(true);
    const [currentUser, setCurrentUser] = useState('');

    // Refs for animated values
    const loginOffset = useRef(new Animated.Value(0)).current;
    const homeOffset = useRef(new Animated.Value(screenHeight)).current; // Start off-screen
    useEffect(() => {
        const checkCookie = async () => {
            const cookie = Cookies.get('name');
            if (cookie === undefined) {
                console.log("User is undefined");
                setCurrentUser('');
                setLoggedIn(false);
            } else {
                console.log("User is logged in");
                setCurrentUser(cookie);
                setLoggedIn(true);
            }

        }
        checkCookie();
    }, []);

    /*
    useEffect(() => {
        const fetchData = async () => {
          try {
            const result = await getUser();
            console.log("Result: ", result);
            if (result === undefined) {
                console.log("User is undefined");
                setCurrentUser('');
            } else if (Object.keys(result).length === 1) {
                console.log("User not logged in");
                setCurrentUser('');
            }
            else {
                console.log("User is logged in");
                setCurrentUser(result.name);
            }
            setCurrentUser(result);
          } catch (error) {
            console.log("Error fetching data: ", error);
          } finally {
            console.log("Current User: ", currentUser);
            if (currentUser === '') {
              setLoggedIn(false);
              console.log("setting logged in to false")
            }
            else {
              setLoggedIn(true);
              console.log("setting logged in to true")
            }
          }
        };
        
        fetchData();
        console.log(currentUser);
    }, []);
    */
    const goToCreateCampaign = () => {
        setCurrentStep(2);
    };

    const goToHomePage = () => {
        setCurrentStep(1);
    };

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
            {!loggedIn && (
                <Animated.View
                    style={[
                        styles.loginContainer,
                        {
                            transform: [{ translateY: loginOffset }],
                        },
                    ]}
                >
                    <LoginPage toggleLoggedIn={toggleLoggedIn} />
                </Animated.View>
            )}
            <Animated.View
                style={[
                    styles.pageContainer,
                    { transform: [{ translateY: homeOffset }] },
                ]}
            >
                {currentStep === 1 && (
                    <HomePage
                        firstName= {Cookies.get('name')}
                        userId={Cookies.get('user_id')}
                        onNewCampaignPress={goToCreateCampaign}
                    />
                )}
                {currentStep === 2 && (
                    <UploadProvider>
                        <CreateCampaign onHomePagePress={goToHomePage} />
                    </UploadProvider>
                )}
            </Animated.View>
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
