import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import Button from "../input/buttons/Button";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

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
                <View style={styles.instructionView}>
                    <Text style={styles.instructionTitle}>
                        Optimize Lighting
                    </Text>
                    <View style={styles.icon}>
                        <Icon name="lightbulb-o" size={200} color={"white"} />
                    </View>
                    <Text style={styles.instructionText}>
                        Ensure high-quality video by maximizing natural light;
                        open blinds and turn on all lights to vividly showcase
                        each area of the home.
                    </Text>
                </View>
            )}
            {currentInstruction == 2 && (
                <View style={styles.instructionView}>
                    <Text style={styles.instructionTitle}>
                        Steady and Smooth Filming
                    </Text>
                    <View style={styles.icon}>
                        <Icon name="camera" size={150} color={"white"} />
                    </View>
                    <Text style={styles.instructionText}>
                        Maintain a professional look by keeping the camera
                        stable. Use slow, smooth movements to create an engaging
                        and fluid walkthrough experience.
                    </Text>
                </View>
            )}
            {currentInstruction == 3 && (
                <View style={styles.instructionView}>
                    <Text style={styles.instructionTitle}>
                        Focus on Composition
                    </Text>
                    <View style={styles.squareContainer}>
                        <View style={styles.smallIcon}>
                            <MaterialCommunityIcons
                                name="fridge"
                                size={100}
                                color="white"
                            />
                        </View>
                        <View style={styles.smallIcon}>
                            <MaterialCommunityIcons
                                name="bathtub"
                                size={100}
                                color="white"
                            />
                        </View>
                        <View style={styles.smallIcon}>
                            <MaterialCommunityIcons
                                name="sofa"
                                size={100}
                                color="white"
                            />
                        </View>
                        <View style={styles.smallIcon}>
                            <MaterialCommunityIcons
                                name="bed"
                                size={100}
                                color="white"
                            />
                        </View>
                    </View>
                    <Text style={styles.instructionText}>
                        Highlight each section of the home separately, such as
                        the kitchen, bathroom, and living room. This approach
                        allows viewers to appreciate the unique aspects of each
                        space.
                    </Text>
                </View>
            )}
            {currentInstruction == 4 && (
                <View style={styles.instructionView}>
                    <Text style={styles.instructionTitle}>
                        Comprehensive Coverage
                    </Text>
                    <View style={styles.icon}>
                        <Icon name="home" size={200} color={"white"} />
                    </View>
                    <Text style={styles.instructionText}>
                        Don’t forget to include outdoor spaces like the front
                        and back yards. Showcase special features that make your
                        home unique, giving viewers a complete picture of the
                        property.
                    </Text>
                </View>
            )}
            <View style={styles.navigationContainer}>
                <TouchableOpacity
                    style={
                        currentInstruction === 1
                            ? styles.navDisabled
                            : styles.navEnabled
                    }
                    onPress={handlePreviousStep}
                    disabled={currentInstruction === 1}
                >
                    <Icon
                        name="arrow-left"
                        size={15}
                        color={currentInstruction === 1 ? "#828282" : "white"}
                    />
                </TouchableOpacity>
                <View style={styles.indicatorContainer}>
                    <View
                        style={
                            currentInstruction === 1
                                ? styles.indicatorActive
                                : styles.indicatorInactive
                        }
                    ></View>
                    <View
                        style={
                            currentInstruction === 2
                                ? styles.indicatorActive
                                : styles.indicatorInactive
                        }
                    ></View>
                    <View
                        style={
                            currentInstruction === 3
                                ? styles.indicatorActive
                                : styles.indicatorInactive
                        }
                    ></View>
                    <View
                        style={
                            currentInstruction === 4
                                ? styles.indicatorActive
                                : styles.indicatorInactive
                        }
                    ></View>
                </View>
                <TouchableOpacity
                    style={
                        currentInstruction === 4
                            ? styles.navDisabled
                            : styles.navEnabled
                    }
                    onPress={handleNextStep}
                    disabled={currentInstruction === 4}
                >
                    <Icon
                        name="arrow-right"
                        size={15}
                        color={currentInstruction === 4 ? "#828282" : "white"}
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    enabled={currentInstruction === 4}
                    size="small"
                    label="Film Video!"
                    onPress={onNextPress}
                />
                {currentInstruction !== 4 && (
                    <TouchableOpacity
                        style={styles.skipButton}
                        onPress={onNextPress}
                    >
                        <Text style={styles.skipButtonText}>Skip</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 50,
        alignItems: "center",
        flexGrow: 1,
    },
    instructionView: {
        gap: 20,
        maxWidth: 400,
        flexGrow: 1,
        justifyContent: "space-between",
    },
    instructionTitle: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 24,
    },
    instructionText: {
        color: "#FFF",
        fontFamily: "Inter_400Regular",
        fontSize: 16,
    },
    navigationContainer: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        alignSelf: "center",
    },
    navEnabled: {
        borderRadius: 50,
        backgroundColor: "#006EB8",
        paddingHorizontal: 5,
        paddingVertical: 4,
    },
    navDisabled: {
        borderRadius: 50,
        backgroundColor: "#4D4D4D",
        paddingHorizontal: 5,
        paddingVertical: 4,
    },
    indicatorContainer: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        alignContent: "center",
    },
    indicatorActive: {
        height: 7,
        width: 7,
        backgroundColor: "#006EB8",
        borderRadius: 7,
    },
    indicatorInactive: {
        height: 7,
        width: 7,
        backgroundColor: "white",
        borderRadius: 7,
    },
    squareContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-around",
    },
    icon: {
        alignSelf: "center",
    },
    smallIcon: {
        width: 150,
        height: 150,
        justifyContent: "center",
        alignItems: "center",
        margin: 10,
    },
    buttonContainer: {
        flexDirection: "column",
        alignItems: "center",
    },
    skipButton: {
        marginTop: 10,
        borderRadius: 10,
        backgroundColor: "transparent",
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: "white",
        marginHorizontal: "auto",
        minWidth: 150,
    },
    skipButtonText: {
        color: "white",
        fontFamily: "Inter_700Bold",
        fontSize: 15,
        textAlign: "center"
    },
});
