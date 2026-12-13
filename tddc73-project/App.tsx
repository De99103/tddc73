import React from "react";
import { View, StyleSheet } from "react-native";
import StepsDemo from "./examples/StepsDemo";

export default function App() {
    return (
        <View style={styles.container}>
            <StepsDemo />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#FFFFFF",
    },
});