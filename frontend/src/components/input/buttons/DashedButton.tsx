import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

interface DashedButtonProps {
    label: string;
    iconName?: string;
    enabled?: boolean;
    error?: any;
    onPress: () => void;
}

const DashedButton: React.FC<DashedButtonProps> = ({
    label,
    iconName,
    enabled = true,
    error,
    onPress,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={enabled ? onPress : () => {}}
                activeOpacity={enabled ? 0.4 : 1}
                style={[
                    styles.buttonContainer,
                    enabled ? styles.enabledButton : styles.disabledButton,
                ]}
            >
                {iconName && (
                    <Icon
                        name={iconName}
                        style={[
                            styles.icon,
                            enabled ? styles.enabledIcon : styles.disabledIcon,
                        ]}
                    ></Icon>
                )}
                <Text
                    style={[
                        styles.label,
                        enabled ? styles.enabledLabel : styles.disabledLabel,
                    ]}
                >
                    {label}
                </Text>
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },
    errorText: {
        color: "red",
        marginTop: 4,
        fontSize: 12,
    },
    label: {
        fontFamily: "Inter",
        fontSize: 15,
        fontStyle: "normal",
        fontWeight: "600",
        alignSelf: "center",
    },
    enabledLabel: {
        color: "#006EB8",
    },
    disabledLabel: {
        color: "#828282",
    },
    enabledButton: {
        backgroundColor: "transparent",
    },
    disabledButton: {
        backgroundColor: "#4D4D4D",
    },
    buttonContainer: {
        padding: 10,
        borderRadius: 10,
        alignContent: "center",
        justifyContent: "center",
        flexDirection: "column",
        borderStyle: "dashed",
        borderColor: "#006EB8",
        borderWidth: 2,
        alignItems: "flex-start",
    },
    icon: {
        alignSelf: "center",
        fontSize: 20,
    },
    enabledIcon: {
        color: "#006EB8",
    },
    disabledIcon: {
        color: "#828282",
    },
});

export default DashedButton;
