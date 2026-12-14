import React from "react";
import { View, Text, StyleSheet } from "react-native";

export interface PasswordStrengthMeterProps {
    password: string;
    algorithm?: (password: string) => number;
    renderStrength?: (score: number, feedback: string[]) => React.ReactNode;
    feedbackAlgorithm?: (password: string) => string[];
}

export function defaultAlgorithm(password: string): number {
    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (password.length >= 12) {
        score++;
    }

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^a-zA-Z0-9\s]/.test(password)) {
        score++;
    }

    return score;
}

export function defaultFeedback(password: string): string[] {
    const feedback: string[] = [];

    if (password.length < 8) {
        feedback.push("Use at least 8 characters.");
    }

    if (password.length < 12) {
        feedback.push("Use at least 12 characters for a higher score.");
    }

    if (!/[A-Z]/.test(password)) {
        feedback.push("Add an uppercase letter.");
    }

    if (!/[a-z]/.test(password)) {
        feedback.push("Add a lowercase letter.");
    }

    if (!/[0-9]/.test(password)) {
        feedback.push("Add a number.");
    }

    if (!/[^a-zA-Z0-9\s]/.test(password)) {
        feedback.push("Add a special character.");
    }

    return feedback;
}

export default function PasswordStrengthMeter({
    password,
    algorithm = defaultAlgorithm,
    renderStrength,
    feedbackAlgorithm = defaultFeedback,
}: PasswordStrengthMeterProps) {

    const score = algorithm(password);
    const feedback = feedbackAlgorithm(password);

    let strength = " ";
    let color = "#D1D5DB";

    if (password.length == 0) {
        strength = ""
    }
    else if (score <= 2) {
        strength = "Weak";
        color = "#DC2626";
    }
    else if (score <= 3) {
        strength = "Medium"
        color = "#F59E0B";

    }
    else {
        strength = "Strong";
        color = "#16A34A";
    }

    if (renderStrength) {
        return (
            <View>
                {renderStrength(score, feedback)}
            </View>
        );
    }
    return (
        <View style={styles.container}>

            <Text style={{ color: color }}>
                {strength}
            </Text>

            <View style={styles.progressBar}>
                <View
                    style={[
                        styles.progressFill,
                        {
                            width: `${score / 5 * 100}%`,
                            backgroundColor: color
                        }
                    ]}
                />
            </View>

            <Text>
                Password strength: {score}/5
            </Text>
            {password.length > 0 && (
                <View style={styles.feedbackContainer}>

                    {feedback.map((message, index) => (
                        <Text key={index} style={styles.feedbackText}>
                            • {message}
                        </Text>
                    ))}

                    {feedback.length === 0 && (
                        <Text style={{ color: "green" }}>
                            ✓ All scoring conditions satisfied!
                        </Text>
                    )}

                </View>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 8,
    },

    progressBar: {
        width: "100%",
        height: 10,
        backgroundColor: "#E5E7EB",
        borderRadius: 5,
        overflow: "hidden",
    },

    progressFill: {
        height: "100%",
        borderRadius: 5,
    },
    feedbackContainer: {
        marginTop: 10,
        gap: 5,
    },

    feedbackText: {
        color: "#DC2626",
        fontSize: 13,
    },
});