import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import DashedButton from "../input/buttons/DashedButton";
import ProjectThumbnail from "../projectThumbnail/ProjectThumbnail";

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
            <View>
                <Text style={styles.greeting}>Hi {firstName},</Text>
                <Text style={styles.intro}>Lets Make A Promo Video!</Text>
            </View>
            <View>
                {projects.length === 0 ? (
                    <Image source={houseImage} style={styles.houseImage} />
                ) : (
                    projects.map((project, index) => (
                        <View style={styles.projectContainer}>
                            <ProjectThumbnail
                                key={index}
                                image={project.image}
                                title={project.title}
                                status={project.status}
                                progress={project.progress}
                            />
                        </View>
                    ))
                )}
                <Text style={styles.placeholderText}>
                    Your projects will appear here.
                </Text>
            </View>
            <View>
                <DashedButton
                    enabled={true}
                    iconName="plus"
                    label="Create New Campaign"
                    onPress={onNewCampaignPress}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginVertical: 70,
        marginHorizontal: 20,
        justifyContent: "space-between",
    },
    greeting: {
        color: "#FFF",
        fontFamily: "Inter_800ExtraBold",
        fontSize: 30,
        fontStyle: "normal",
        lineHeight: undefined,
    },
    intro: {
        color: "#FFF",
        fontFamily: "Inter_800ExtraBold",
        fontSize: 30,
        fontStyle: "normal",
        lineHeight: undefined,
        marginBottom: 20,
    },
    houseImage: {
        marginTop: 83,
        width: 140,
        height: 82,
        resizeMode: "contain",
        alignSelf: "center",
        marginBottom: 10,
    },
    projectContainer: {
        marginBottom: 16,
        alignItems: "center",
        flexDirection: "row",
    },
    projectImage: {
        width: 100,
        height: 100,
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
        fontFamily: "Inter_300Light",
        fontSize: 14,
        marginBottom: 70,
    },
});

export default HomePage;
