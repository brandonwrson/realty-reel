import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Formik } from "formik";
import TextInput from "../input/text/TextInput";
import Button from "../input/buttons/Button";
import * as Yup from "yup";
import Form from "./form"; // Import your other forms
import TagSelection from "./tagSelection";
import TakeVideo from "./takeVideo";

// Define the validation schema for the first step
const projectSchema = Yup.object().shape({
    projectName: Yup.string()
        .required("A project name is required")
        .min(2, "Project name must be at least 2 characters")
        .max(50, "Project name can't be longer than 50 characters"),
});

const CreateCampaign = () => {
    const [title, setTitle] = useState("My Project");
    const [currentStep, setCurrentStep] = useState(1);

    const handleNextStep = () => {
        setCurrentStep(currentStep + 1);
    };

    return (
        <>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>{title}</Text>
                </View>
                {currentStep === 1 && (
                    <Formik
                        initialValues={{ projectName: "" }}
                        validationSchema={projectSchema}
                        onSubmit={(values) => {
                            setTitle(values.projectName);
                            handleNextStep();
                        }}
                    >
                        {(formik) => (
                            <View style={styles.container}>
                                <Text style={styles.subheader}>
                                    Name Your New Campaign
                                </Text>
                                <TextInput
                                    title="Project Name"
                                    required
                                    hint="Enter your project name"
                                    error={formik.errors.projectName}
                                    touched={formik.touched.projectName}
                                    onChangeText={formik.handleChange(
                                        "projectName"
                                    )}
                                />
                                <Button
                                    enabled={formik.isValid && formik.dirty}
                                    size="small"
                                    label="Next (1/3)"
                                    onPress={formik.handleSubmit}
                                />
                            </View>
                        )}
                    </Formik>
                )}
                {currentStep === 2 && <Form onNextPress={handleNextStep} />}
                {currentStep === 3 && (
                    <TagSelection onNextPress={handleNextStep} />
                )}
                {currentStep === 4 && (
                    <TakeVideo onNextPress={handleNextStep} />
                )}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        width: "90%",
        marginBottom: 20,
        alignItems: "center",
    },
    container: {
        width: "90%",
        gap: 20,
        alignItems: "center",
    },
    subheader: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 20,
        fontWeight: "700",
        marginHorizontal: 10,
    },
    header: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 30,
        fontWeight: "800",
        alignSelf: "center",
    },
});

export default CreateCampaign;
