import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import DashedButton from "../input/buttons/DashedButton";
import ProjectThumbnail from "../projectThumbnail/ProjectThumbnail";
import { getAllProjects } from "../../utils/api/projects";
import { downloadEditedVideo } from "../../utils/api/upload";
import VideoComponent from "../videoComponent/VideoComponent";

interface Project {
    address: string;
    status: string;
    progress: number;
    image: string;
    id: string;
}

interface HomePageProps {
    firstName: string;
    userId: string; // Assume you pass userId as a prop to HomePage
    onNewCampaignPress: () => void;
}

// Import the local image
const houseImage = require("../../../assets/House.png");
const tempImage = require("../../../assets/TempImage.png");

const HomePage = ({ firstName, userId, onNewCampaignPress }: HomePageProps) => {
    const [projects, updateProjects] = useState<Project[]>([]);
    const [videoUri, setVideoUri] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const fetchedProjects = await getAllProjects();
                console.log(fetchedProjects);
                const projectsMapped = fetchedProjects.map((project: any) => ({
                    address: project.address1, // Map address1 from the fetched project to address
                    status: "Placeholder", // Placeholder value
                    progress: 0, // Placeholder value, adjust as needed
                    image: "Placeholder", // Placeholder value, adjust as needed
                    id: project.id,
                }));
                updateProjects(projectsMapped); // Update the state with the mapped projects
                console.log(projects);
            } catch (error) {
                console.error("Failed to fetch projects:", error);
                // Handle the error appropriately
            }
        };

        fetchProjects();
    }, []);

    const handleDownloadPress = async (project_id: string) => {
        try {
            const videoUri = await downloadEditedVideo(project_id);
            setVideoUri(videoUri);
        } catch (error) {
            console.error("Download failed:", error);
        }
    };

    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.greeting}>Hi {firstName},</Text>
                <Text style={styles.intro}>Let's Make A Promo Video!</Text>
            </View>
            <View style={styles.projectContainer}>
                {projects.length === 0 ? (
                    <View>
                        <Image source={houseImage} style={styles.houseImage} />
                        <Text style={styles.placeholderText}>
                            Your projects will appear here.
                        </Text>
                    </View>
                ) : (
                    projects.map((project, index) => (
                        <ProjectThumbnail
                            key={index}
                            onPress={() =>
                                handleDownloadPress(project.id)
                            }
                            image={tempImage}
                            title={project.address}
                            status={"Processing"}
                            progress={0.5}
                        />
                    ))
                )}
            </View>
            {videoUri && (
                <VideoComponent
                    uri={videoUri}
                />
            )}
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
        flexDirection: "row", 
        flexWrap: "wrap", 
        justifyContent: "space-evenly", 
        marginHorizontal: 5, 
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
