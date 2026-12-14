import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { PasswordStrengthMeter } from "../sdk";

export default function PasswordDemo() {

    const [password, setPassword] = useState("");

    const customAlgorithm = (password: string): number => {
        return Math.min(5, Math.floor(password.length / 3));
    };
    const customFeedback = (password: string): string[] => {
        if (password.length < 15) {
            return ["Use at least 15 characters for the maximum score."];
        }

        return [];
    };
    return (
        <View>
            <Text style={styles.title}>
                Create a password
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
            />

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                    Custom algorithm
                </Text>

                <PasswordStrengthMeter
                    password={password}
                    algorithm={customAlgorithm}
                    feedbackAlgorithm={customFeedback}
                />
            </View>


            <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                    Default algorithm
                </Text>

                <Text style={styles.description}>
                    Character-based evaluation with custom visualization
                </Text>

                <PasswordStrengthMeter
                    password={password}
                    renderStrength={(score, feedback) => (
                        <View>
                            <View style={styles.progressBar}>
                                <View
                                    style={{
                                        height: "100%",
                                        width: `${score / 5 * 100}%`,
                                        backgroundColor: score <= 2
                                            ? "#DC2626"
                                            : score === 3
                                                ? "#F59E0B"
                                                : "#16A34A",
                                        borderRadius: 5,
                                    }}
                                />
                            </View>

                            <Text style={{ marginTop: 10 }}>
                                Your password score is {score} out of 5
                            </Text>

                            {password.length > 0 && feedback.map((message, index) => (
                                <Text key={index} style={{ color: "red", marginTop: 5 }}>
                                    • {message}
                                </Text>
                            ))}

                            {password.length > 0 && feedback.length === 0 && (
                                <Text style={{ color: "green", marginTop: 10 }}>
                                    ✓ All scoring conditions satisfied!
                                </Text>
                            )}
                        </View>
                    )}
                />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
    },

    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 15,
    },
    progressBar: {
        width: "100%",
        height: 10,
        backgroundColor: "#E5E7EB",
        borderRadius: 5,
        overflow: "hidden",
    },
    section: {
        marginTop: 20,
        padding: 15,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 10,
        gap: 8,
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "bold",
        marginBottom: 8,
    },
    description: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 8,
},
});