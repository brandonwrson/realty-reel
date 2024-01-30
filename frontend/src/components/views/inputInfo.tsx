import React, { useState } from "react";
import { View } from "react-native";
import Form from "./form";
import TagSelection from "./tagSelection";

interface InputInfoProps {
    onNextPress: () => void;
    onHomePagePress: () => void;
}

export default function InputInfo({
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
        <View>
            <View></View>
            <View>
                {currentStep === 1 && <Form onNextPress={handleNextStep} />}
                {currentStep === 2 && (
                    <TagSelection onNextPress={onHomePagePress} />
                )}
            </View>
        </View>
    );
}
