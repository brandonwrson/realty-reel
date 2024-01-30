import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import Button from "../input/buttons/Button";

interface InstructionsProps {
    onNextPress: () => void;
}

export default function Instructions({ onNextPress }: InstructionsProps) {
    const [currentInstruction, setCurrentInstruction] = useState(1);

    const handleNextStep = () => {
        if (currentInstruction < 4) {
            setCurrentInstruction(currentInstruction + 1);
        }
    };

    const handlePreviousStep = () => {
        if (currentInstruction > 1) {
            setCurrentInstruction(currentInstruction - 1);
        }
    };

    return (
        <View>
            {currentInstruction == 1 && (
                <View>
                    <Text>
                        Optimize Lighting: Ensure high-quality video by
                        maximizing natural light; open blinds and turn on all
                        lights to vividly showcase each area of the home.
                    </Text>
                </View>
            )}
            {currentInstruction == 2 && (
                <View>
                    <Text>
                        Steady and Smooth Filming: Maintain a professional look
                        by keeping the camera stable. Use slow, smooth movements
                        to create an engaging and fluid walkthrough experience.
                    </Text>
                </View>
            )}
            {currentInstruction == 3 && (
                <View>
                    <Text>
                        Focus on Composition: Highlight each section of the home
                        separately, such as the kitchen, bathroom, and living
                        room. This approach allows viewers to appreciate the
                        unique aspects of each space.
                    </Text>
                </View>
            )}
            {currentInstruction == 4 && (
                <View>
                    <Text>
                        Comprehensive Coverage: Don’t forget to include outdoor
                        spaces like the front and back yards. Showcase special
                        features that make your home unique, giving viewers a
                        complete picture of the property.
                    </Text>
                </View>
            )}
            <View>
                <TouchableOpacity
                    onPress={handlePreviousStep}
                    disabled={currentInstruction === 1}
                >
                    <Icon
                        name="arrow-left"
                        size={30}
                        color={currentInstruction === 1 ? "grey" : "black"}
                    />
                </TouchableOpacity>
                <View>
                    <View></View>
                    <View></View>
                    <View></View>
                    <View></View>
                </View>
                <TouchableOpacity
                    onPress={handleNextStep}
                    disabled={currentInstruction === 4}
                >
                    <Icon
                        name="arrow-right"
                        size={30}
                        color={currentInstruction === 4 ? "grey" : "black"}
                    />
                </TouchableOpacity>
            </View>
            <Button
                enabled={currentInstruction === 4}
                size="small"
                label="Next (1/3)"
                onPress={onNextPress}
            />
        </View>
    );
}
