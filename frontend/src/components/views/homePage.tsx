import React, { useState, useEffect, useRef } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import DashedButton from "../input/buttons/DashedButton";
import ProjectThumbnail from "../projectThumbnail/ProjectThumbnail";
import { deleteProject, getAllProjects } from "../../utils/api/projects";
import { downloadEditedVideo } from "../../utils/api/upload";
import VideoComponent from "../videoComponent/VideoComponent";
import Button from "../input/buttons/Button";
import FontAwesome from "react-native-vector-icons/FontAwesome";

interface Project {
    name: string;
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
    const [projectId, setProjectId] = useState("");
    const [projectName, setProjectName] = useState("");
    const [showProject, setShowProject] = useState(false);

    const shouldFetch = useRef(false);

    const fetchProjects = async () => {
        try {
            const fetchedProjects = await getAllProjects();
            console.log(fetchedProjects);
            const projectsMapped = fetchedProjects.map((project: any) => ({
                name: project.name,
                status: project.status,
                progress: project.progress, // Placeholder value, adjust as needed
                image: project.img_link, // Placeholder value, adjust as needed
                id: project.id,
            }));
            updateProjects(projectsMapped); // Update the state with the mapped projects
            console.log(projects);

            // Update shouldFetch based on the new projects
            shouldFetch.current = projectsMapped.some(
                (project: Project) => project.status !== "Complete"
            );
        } catch (error) {
            console.error("Failed to fetch projects:", error);
            // Handle error appropriately
        }
    };

    useEffect(() => {
        fetchProjects(); // Initial fetch when component mounts

        const interval = setInterval(() => {
            if (shouldFetch.current) {
                fetchProjects();
            }
        }, 5000); // 10000 milliseconds = 10 seconds

        // Cleanup interval on component unmount
        return () => clearInterval(interval);
    }, []);

    const handleProjectThumbnailPress = async (project_id: string) => {
        setShowProject(true);
        try {
            const videoUri = await downloadEditedVideo(project_id);
            const selectedProject = projects.find(
                (project) => project.id === project_id
            );
            if (selectedProject) {
                setVideoUri(videoUri);
                setProjectId(project_id);
                setProjectName(selectedProject.name);
            } else {
                // Handle the case where the project is not found
                console.error("Project not found:", project_id);
            }
        } catch (error) {
            console.error("Download failed:", error);
        }
    };

    const handleDownloadButtonPress = () => {
        if (videoUri) {
            const a = document.createElement("a");
            a.href = videoUri;
            a.download = "downloaded_video.mp4";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
    };

    const handleDeletePress = async (id: any) => {
        try {
            await deleteProject(id);
            await fetchProjects();
        } catch (error) {
            console.error("Deleted failed:", error);
        }
    };

    return (
        <View style={styles.container}>
            {!showProject ? (
                <>
                    <View>
                        <Text style={styles.greeting}>Hi {firstName},</Text>
                        <Text style={styles.intro}>
                            Let's Make A Promo Video!
                        </Text>
                        <View style={styles.projectContainer}>
                            {projects.length === 0 ? (
                                <View>
                                    <Image
                                        source={houseImage}
                                        style={styles.houseImage}
                                    />
                                    <Text style={styles.placeholderText}>
                                        Your projects will appear here.
                                    </Text>
                                </View>
                            ) : (
                                projects.map((project, index) => (
                                    <ProjectThumbnail
                                        key={index}
                                        id={project.id}
                                        onPress={() =>
                                            handleProjectThumbnailPress(
                                                project.id
                                            )
                                        }
                                        onDelete={() =>
                                            handleDeletePress(project.id)
                                        }
                                        image={
                                            project.image
                                                ? project.image
                                                : tempImage
                                        }
                                        title={project.name}
                                        status={project.status}
                                        progress={project.progress / 100}
                                    />
                                ))
                            )}
                        </View>
                    </View>
                    <View>
                        <DashedButton
                            enabled={true}
                            iconName="plus"
                            label="Create New Campaign"
                            onPress={onNewCampaignPress}
                        />
                    </View>
                </>
            ) : (
                videoUri && (
                    <View>
                        <View>
                            <TouchableOpacity
                                onPress={() => setShowProject(false)}
                                style={styles.backButton}
                            >
                                <FontAwesome
                                    name="angle-left"
                                    size={30}
                                    color="#FFF"
                                />
                            </TouchableOpacity>
                        </View>

                        <VideoComponent
                            title={projectName + " Edited Video"}
                            uri={videoUri}
                        />
                        <Button
                            label="Download Video"
                            onPress={handleDownloadButtonPress}
                            iconName="download"
                        />
                    </View>
                )
            )}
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
    backButton: {
        padding: 10, // Adjust padding as needed
        marginBottom: 10, // Adds some space below the button
        alignSelf: "flex-start", // Aligns the button to the start of the container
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
        flexDirection: "column",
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
