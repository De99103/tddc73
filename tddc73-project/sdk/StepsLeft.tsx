import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export interface Step {
    title: string;
    content: React.ReactNode; // send the content of the step as a React node
}

export interface StepsLeftProps {
    steps: Step[];
    activeColor?: string; // ? valfri 
    completedColor?: string;
    inactiveColor?: string;
    nextLabel?: string;
    backLabel?: string;
    finishLabel?: string;
    onStepChange?: (stepIndex: number) => void;
    onComplete?: () => void;
}
export default function StepsLeft({
    steps,
    activeColor = "#2563EB",
    completedColor = "#16A34A",
    inactiveColor = "#D1D5DB",
    nextLabel = "Next",
    backLabel = "Back",
    finishLabel = "Finish",
    onStepChange,
    onComplete,
}: StepsLeftProps) {

    const [currentStep, setCurrentStep] = useState(0);

    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;

    const stepsRemaining = steps.length - currentStep - 1;
    if (steps.length === 0) {
        return null;
    }

    const handleNext = () => {
        if (!isLastStep) {
            const nextStep = currentStep + 1;
            setCurrentStep(nextStep);
            onStepChange?.(nextStep);
        } else {
            onComplete?.(); // Call onComplete when the last step is reached
        }
    };

    const handleBack = () => {
        if (!isFirstStep) {
            const previousStep = currentStep - 1;
            setCurrentStep(previousStep);
            onStepChange?.(previousStep);
        }
    }

    const renderStepIndicator = () => {
        return (
            <View style={styles.stepContainer}>
                {steps.map((step, index) => {

                    const isCompleted = index < currentStep;
                    const isActive = index === currentStep;

                    const color = isCompleted
                        ? completedColor
                        : isActive
                            ? activeColor
                            : inactiveColor;

                    return (
                        <View key={index} style={styles.stepItem}>

                            {/* connecting lines */}
                            {index < steps.length - 1 && (
                                <View
                                    style={[styles.line,
                                    {
                                        backgroundColor: isCompleted ?
                                            completedColor : inactiveColor
                                    }]
                                    }
                                />
                            )}

                            {/* step circle */}
                            <View style={[
                                styles.circle,
                                { backgroundColor: color }
                            ]}>
                                <Text style={styles.circleText}>
                                    {isCompleted ? "✓" : index + 1}
                                </Text>
                            </View>
                            {/* step title */}
                            <Text style={styles.stepTitle}>
                                {step.title}
                            </Text>

                        </View>
                    );
                })}
            </View>
        );
    };



    return (
        <View>
            {renderStepIndicator()}
            <Text>{steps[currentStep].title}</Text>

            <Text>Steps{currentStep + 1} of {steps.length}</Text>
            <Text> {stepsRemaining} steps left</Text>

            {steps[currentStep].content}

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginLeft: 20, marginRight: 20 }}>
                <Pressable
                    onPress={handleBack}
                    disabled={isFirstStep}
                >
                    <Text style={{
                        color: isFirstStep ? "#9CA3AF" : "#2563EB",
                        fontWeight: "bold"
                    }}>
                        {backLabel}
                    </Text>
                </Pressable>
                
                <Pressable onPress={handleNext} >
                    <Text>{isLastStep ? finishLabel : nextLabel}</Text>
                </Pressable>
            </View>
        </View>
    );

}

const styles = StyleSheet.create({
    stepContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },

    stepItem: {
        flex: 1,
        position: "relative",
        alignItems: "center",
    },

    circle: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
        justifyContent: "center",
        alignItems: "center",
    },

    circleText: {
        color: "white",
        fontWeight: "bold",
    },

    stepTitle: {
        fontSize: 10,
        marginTop: 5,
        textAlign: "center",
    },
    line: {
        position: "absolute",
        top: 16,
        left: "50%",
        width: "100%",
        height: 3,
    }
});
