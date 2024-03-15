import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import RNPickerSelect from "react-native-picker-select";

interface SelectProps {
    title: string;
    required?: boolean;
    hint?: string;
    default?: string;
    unit?: string;
    money?: boolean;
    error?: any;
    touched?: any;
    items: { label: string; value: string }[];
    onValueChange: (text: string) => void;
}

const Select: React.FC<SelectProps> = ({
    title,
    required = false,
    hint,
    default: defaultValue,
    unit,
    money,
    error,
    touched,
    items,
    onValueChange,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title}{" "}
                {required && (
                    <Text
                        style={[
                            styles.required,
                            error && touched ? styles.errorAsterisk : null,
                        ]}
                    >
                        *
                    </Text>
                )}
            </Text>
            <View style={styles.inputContainer}>
                <RNPickerSelect
                    onValueChange={(value) => onValueChange(value)}
                    items={items}
                    style={pickerStyle}
                    value={defaultValue} // Pass the current value here
                    placeholder={{ label: "Select one", value: "" }}
                />
            </View>
            {error && touched && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        width: "100%",
    },
    title: {
        color: "#FFF",
        fontFamily: "Inter_600SemiBold",
        fontSize: 15,
        marginLeft: 10,
        marginBottom: 5,
    },
    required: {
        color: "#006EB8",
        fontWeight: "600",
        fontSize: 20,
        position: "relative",
        top: 5,
    },
    inputContainer: {
        flexDirection: "row",
        borderRadius: 10,
        paddingRight: 10,
        backgroundColor: "rgba(0, 0, 0, 0.40)",
        boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.07) inset",
    },
    input: {
        flex: 1,
        fontSize: 15,
        padding: 10,
        backgroundColor: "rgba(0, 0, 0, 0)",
        border: "none",
        color: "#FFF",
        outlineStyle: "none",
        outlineWidth: 0,
        minHeight: 30,
    },
    inputError: {
        borderColor: "red",
    },
    errorAsterisk: {
        color: "#F00",
    },
    errorText: {
        color: "red",
        marginTop: 2,
        fontSize: 12,
        marginHorizontal: 10,
    },
});

const pickerStyle = StyleSheet.create({
    inputIOS: {
        color: "white",
        padding: 10,
    },
    inputAndroid: {
        color: "white",
    },
    inputWeb: {
        flex: 1,
        fontSize: 15,
        padding: 10,
        backgroundColor: "#12161D",
        border: "none",
        color: "#FFF",
        outlineStyle: "none",
        outlineWidth: 0,
        borderRadius: 10,
    },
    placeholder: {
        color: "#696969",
    },
    viewContainer: {
        flex: 1,
    },
});

export default Select;
