import React, { useState } from "react";
import { View } from "react-native";
import Form from "./form";
import TagSelection from "./tagSelection";

interface InputInfoProps {
    onNextPress: () => void;
}

export default function InputInfo({ onNextPress }: InputInfoProps) {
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
                <Form onNextPress={handleNextStep}></Form>
                <TagSelection onNextPress={onNextPress}></TagSelection>
            </View>
        </View>
    );
}
