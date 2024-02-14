import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Formik } from "formik";
import TextInput from "../input/text/TextInput";
import Button from "../input/buttons/Button";
import * as Yup from "yup";
import Instructions from "./instructions";
import InputInfo from "./inputInfo";
import TakeVideo from "./takeVideo";
import { createProject, ProjectData } from "../../utils/api/projects";

// Define the validation schema for the first step
const campaignSchema = Yup.object().shape({
    campaignName: Yup.string()
        .required("A campaign name is required")
        .min(2, "Campaign name must be at least 2 characters")
        .max(50, "Campaign name can't be longer than 50 characters"),
});

interface CreateCampaignProps {
    onHomePagePress: () => void;
}

const CreateCampaign = ({ onHomePagePress }: CreateCampaignProps) => {
    const [title, setTitle] = useState("My Campaign");
    const [currentStep, setCurrentStep] = useState(1);
    const [projectId, setProjectId] = useState("");

    const handleNextStep = () => {
        setCurrentStep(currentStep + 1);
    };

    const handleInitialProjectCreation = async () => {
        try {
            // Call createProject with no values to retrieve project ID
            const projectResponse = await createProject();
            const { message, proj_id, user_id } = projectResponse;
            setProjectId(proj_id);
            console.log("Project Id:", proj_id);
        } catch (error) {
            console.error("Error creating initial project:", error);
            // Handle error as needed
        }
    };

    return (
        <>
            <View style={styles.container}>
                <View>
                    <Text style={styles.header}>{title}</Text>
                </View>
                {currentStep === 1 && (
                    <Formik
                        initialValues={{ campaignName: "" }}
                        validationSchema={campaignSchema}
                        onSubmit={(values) => {
                            setTitle(values.campaignName);
                            handleInitialProjectCreation();
                            handleNextStep();
                        }}
                    >
                        {(formik) => (
                            <View style={styles.inputContainer}>
                                <View></View>
                                <View>
                                    <Text style={styles.subheader}>
                                        Name Your New Campaign
                                    </Text>
                                    <TextInput
                                        title="Campaign Name"
                                        required
                                        hint="Enter your campaign name"
                                        error={formik.errors.campaignName}
                                        touched={formik.touched.campaignName}
                                        onChangeText={formik.handleChange(
                                            "campaignName"
                                        )}
                                    />
                                </View>
                                <Button
                                    enabled={formik.isValid && formik.dirty}
                                    size="small"
                                    label="Next"
                                    onPress={formik.handleSubmit}
                                />
                            </View>
                        )}
                    </Formik>
                )}
                {currentStep === 2 && (
                    <Instructions onNextPress={handleNextStep} />
                )}
                {currentStep === 3 && (
                    <TakeVideo projectId={projectId} onNextPress={handleNextStep} />
                )}
                {currentStep === 4 && (
                    <InputInfo
                        projectId={projectId}
                        onNextPress={handleNextStep}
                        onHomePagePress={onHomePagePress}
                    />
                )}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: 20,
        marginVertical: 70,
        paddingHorizontal: 20,
        flex: 1,
        width: "100%",
    },
    inputContainer: {
        justifyContent: "space-between",
        flexGrow: 1,
        width: "100%",
    },
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
    },
    header: {
        color: "#FFF",
        fontFamily: "Inter_800ExtraBold",
        fontSize: 30,
    },
});

export default CreateCampaign;
