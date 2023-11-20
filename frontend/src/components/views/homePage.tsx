import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import Button from "../input/buttons/Button";
interface Project {
    title: string;
    status: string;
    progress: number;
    image: string;
}

interface HomePageProps {
    firstName: string;
    projects: Project[];
}

// Import the local image
const houseImage = require("../../../assets/House.png");

const HomePage = ({
    firstName,
    projects,
    onNewCampaignPress,
}: HomePageProps & { onNewCampaignPress: () => void }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.greeting}>Hi {firstName},</Text>
            <Text style={styles.intro}>Lets Make A Promo Video!</Text>
            {projects.length === 0 ? (
                <Image source={houseImage} style={styles.houseImage} />
            ) : (
                projects.map((project, index) => (
                    <View key={index} style={styles.projectContainer}>
                        <Image
                            source={
                                project.image.startsWith("http")
                                    ? { uri: project.image }
                                    : require(project.image)
                            }
                            style={styles.projectImage}
                        />
                        <Text style={styles.projectTitle}>{project.title}</Text>
                        <Text style={styles.projectStatus}>
                            {project.status}
                        </Text>
                        <Text style={styles.projectProgress}>
                            {String(project.progress)}
                        </Text>
                    </View>
                ))
            )}
            <Text style={styles.placeholderText}>
                Your projects will appear here.
            </Text>
            <Button
                enabled={true}
                iconName="plus"
                size="big"
                label="Create New Campaign"
                onPress={onNewCampaignPress}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginVertical: 70,
        marginHorizontal: 20,
    },
    greeting: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 30,
        fontStyle: "normal",
        fontWeight: "800",
        lineHeight: undefined,
    },
    intro: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 30,
        fontStyle: "normal",
        fontWeight: "800",
        lineHeight: undefined,
        marginBottom: 20,
    },
    houseImage: {
        marginTop: 83,
        width: 140, // Adjust the size as needed
        height: 82, // Adjust the size as needed
        resizeMode: "contain",
        alignSelf: "center",
        marginBottom: 10,
    },
    projectContainer: {
        marginBottom: 16,
        alignItems: "center",
    },
    projectImage: {
        width: 100, // Adjust the size as needed
        height: 100, // Adjust the size as needed
        resizeMode: "contain",
    },
    projectTitle: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    projectStatus: {
        color: "#FFF",
        fontSize: 14,
    },
    projectProgress: {
        color: "#FFF",
        fontSize: 12,
    },
    placeholderText: {
        color: "#FFF",
        textAlign: "center",
        fontFamily: "Inter",
        fontSize: 14,
        fontWeight: "300",
        marginBottom: 70,
    },
});

export default HomePage;
