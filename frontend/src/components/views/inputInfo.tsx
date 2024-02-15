import React, { useState } from "react";
import { View } from "react-native";
import Form from "./form";
import TagSelection from "./tagSelection";

interface InputInfoProps {
    projectId: string;
    onNextPress: () => void;
    onHomePagePress: () => void;
}

export default function InputInfo({
    projectId, 
    onNextPress,
    onHomePagePress,
}: InputInfoProps) {
    const [currentStep, setCurrentStep] = useState(1);

    const handleNextStep = () => {
        if (currentStep < 2) {
            setCurrentStep(currentStep + 1);
        }
    };

    return (
        <>
            {currentStep === 1 && <Form projectId={projectId} onNextPress={handleNextStep} />}
            {currentStep === 2 && (
                <TagSelection projectId={projectId} onNextPress={onHomePagePress} />
            )}
        </>
    );
}
