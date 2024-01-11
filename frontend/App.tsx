import React, { useState } from "react";
import { StyleSheet, View, Button, Text } from "react-native";
import HomePage from "./src/components/views/homePage";
import CreateCampaign from "./src/components/views/createCampaign";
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
} from '@expo-google-fonts/inter';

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

    const goToCreateCampaign = () => {
        setCurrentStep(2);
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
        return <Text>Loading...</Text>;
    }

    return (
        <View style={styles.container}>
            {currentStep === 1 && (
                <HomePage
                    firstName="Jacob"
                    projects={exampleProjects}
                    onNewCampaignPress={goToCreateCampaign}
                />
            )}
            {currentStep === 2 && <CreateCampaign />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1E2430",
        alignItems: "center",
        justifyContent: "center",
    },
    navigationContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        padding: 10,
    },
});
