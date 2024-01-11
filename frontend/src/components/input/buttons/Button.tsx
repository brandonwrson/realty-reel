import React from "react";
import {
    View,
    TouchableOpacity,
    Text,
    StyleSheet,
    Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const windowWidth = Dimensions.get("window").width;

interface ButtonProps {
    label: string;
    size?: string;
    iconName?: string;
    enabled?: boolean;
    error?: any;
    onPress: () => void;
}

const Button: React.FC<ButtonProps> = ({
    label,
    size,
    iconName,
    enabled = true,
    error,
    onPress,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={enabled ? onPress : () => {}}
                activeOpacity={enabled ? 0.4 : 1} // This line changes the opacity behavior
                style={[
                    styles.buttonContainer,
                    enabled ? styles.enabledButton : styles.disabledButton,
                    size === "big" ? styles.bigButton : styles.smallButton,
                ]}
            >
                <Text
                    style={enabled ? styles.enabledLabel : styles.disabledLabel}
                >
                    {label}
                </Text>
           
                {iconName && (
                    <View 
                        style= {
                            enabled ? styles.enabledIcon : styles.disabledIcon
                        }
                    >
                        <Icon
                            name={iconName}
                            color={ enabled ? "white" : "#828282"}
                        ></Icon>
                    </View>
                )}
                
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
    smallButton: {
        width: "fit-content",
        marginHorizontal: "auto",
        minWidth: 150,
    },
    bigButton: {
        width: "100%",
    },
    enabledButton: {
        backgroundColor: "#006EB8",
    },
    disabledButton: {
        backgroundColor: "#4D4D4D",
    },
    buttonContainer: {
        padding: 10,
        borderRadius: 10,
        alignContent: "center",
        justifyContent: "center",
        flexDirection: "row",
    },
    enabledIcon: {
        alignSelf: "center",
        marginLeft: 10,
    },
    disabledIcon: {
        alignSelf: "center",
        marginLeft: 10,
    },
    enabledLabel: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 15,
        fontStyle: "normal",
    },
    disabledLabel: {
        color: "#828282",
        fontFamily: "Inter_700Bold",
        fontSize: 15,
        fontStyle: "normal",
    },
});

export default Button;
