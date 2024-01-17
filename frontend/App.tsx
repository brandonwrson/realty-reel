import React, { useState } from "react";
import { StyleSheet, View, Button } from "react-native";
import HomePage from "./src/components/views/homePage";
import CreateCampaign from "./src/components/views/createCampaign";
import LoginPage from "./src/components/views/loginPage";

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

    return (
        <View style={styles.container}>
            {/* {currentStep === 1 && (
                <HomePage
                    firstName="Jacob"
                    projects={exampleProjects}
                    onNewCampaignPress={goToCreateCampaign}
                />
            )}
            {currentStep === 2 && <CreateCampaign />} */}
            <LoginPage />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1E2430",
        justifyContent: "center",
    },
    navigationContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        padding: 10,
    },
});
