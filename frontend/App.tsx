import React, { useState } from "react";
import { StyleSheet, View, Button } from "react-native";
import HomePage from "./src/components/views/homePage";
import CreateCampaign from "./src/components/views/createCampaign";

export default function App() {
    const [currentStep, setCurrentStep] = useState(1);

    const goToCreateCampaign = () => {
        setCurrentStep(2);
    };

    return (
        <View style={styles.container}>
            {currentStep === 1 && (
                <HomePage
                    firstName="Jacob"
                    projects={[]}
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
