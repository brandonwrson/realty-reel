import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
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
        <View style={styles.container}>
            {currentInstruction == 1 && (
                <View style={styles.instructionContainer}>
                    <Text style={styles.subheader}>
                        Optimize Lighting:
                    </Text>
                    <Text style={styles.bodyText}>
                        Ensure high-quality video by maximizing natural light. Open blinds and turn on all
                        lights to vividly showcase each area of the home.
                    </Text>
                </View>
            )}
            {currentInstruction == 2 && (
                <View style={styles.instructionContainer}>
                    <Text style={styles.subheader}>
                        Steady and Smooth Filming:
                    </Text>
                    <Text style={styles.bodyText}>
                        Maintain a professional look by keeping the camera stable. Use slow, smooth movements
                        to create an engaging and fluid walkthrough experience.
                    </Text>
                </View>
            )}
            {currentInstruction == 3 && (
                <View style={styles.instructionContainer}>
                    <Text style={styles.subheader}>
                        Focus on Composition:
                    </Text>
                    <Text style={styles.bodyText}>
                        Highlight each section of the home separately, such as the kitchen, bathroom, and living
                        room. This approach allows viewers to appreciate the unique aspects of each space.
                    </Text>
                </View>
            )}
            {currentInstruction == 4 && (
                <View style={styles.instructionContainer}>
                    <Text style={styles.subheader}>
                        Comprehensive Coverage:
                    </Text>
                    <Text style={styles.bodyText}>
                        Don’t forget to include outdoor spaces like the front and back yards. Showcase special
                        features that make your home unique, giving viewers a complete picture of the property.
                    </Text>
                </View>
            )}
            <View style={styles.navigationContainer}>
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

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
    },
    instructionContainer: {
        marginHorizontal: 20,
        marginBottom: 30,
        width: "80%",
    },
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
    },
    bodyText: {
        color: "#FFF",
        fontFamily: "Inter_400Regular",
        fontSize: 18,
    },
    navigationContainer: {
        flexDirection: "row",
        width: 80,
        justifyContent: "space-between",
        marginVertical: 20
    },

});
