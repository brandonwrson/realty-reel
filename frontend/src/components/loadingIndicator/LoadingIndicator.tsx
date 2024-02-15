// LoadingIndicator.tsx
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface LoadingIndicatorProps {
    text: string;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ text }) => {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" />
            <Text style={styles.text}>{text}</Text>
        </View>
  );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        margin: 10
    },
    text: {
        color: "#FFF",
        margin: 10,
        fontSize: 20,
        fontFamily: "Inter_600SemiBold",
    },
});

export default LoadingIndicator;
