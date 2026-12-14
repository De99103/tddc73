# TDDC73 – Interaction Patterns SDK

A reusable SDK developed using React Native, Expo and TypeScript for the TDDC73 Interaction Programming course.

## Steps Left

A reusable component that displays progress through a multi-step process.

### Features

- Customizable number of steps, titles and content.
- Visual progress indicator.
- Next, Back and Finish navigation.
- Customizable colors and button labels.
- Step change and completion callbacks.

### Usage

```tsx
<StepsLeft
    steps={steps}
    activeColor="#2563EB"
    nextLabel="Continue"
    onComplete={() => console.log("Completed")}
/>
```

## Password Strength Meter

A reusable component that evaluates and visualizes password strength.

### Features

- Dynamic password strength evaluation.
- Default and customizable algorithms.
- Default and customizable visualizations.
- Feedback messages for missing password conditions.
- Customizable feedback algorithm.

### Usage

```tsx
<PasswordStrengthMeter
    password={password}
    algorithm={customAlgorithm}
    feedbackAlgorithm={customFeedback}
    renderStrength={customRenderer}
/>
```

All customization properties are optional. The scoring algorithms are intended for educational purposes.

## Installation and Running

```bash
npm install
npx expo start
```

Press `w` to open the application in a browser or scan the QR code using Expo Go.

## Testing

Both components were manually tested. TypeScript validation passed without errors:

```bash
npx tsc --noEmit
```

## References

- [Steps Left](https://ui-patterns.com/patterns/StepsLeft)
- [Password Strength Meter](https://ui-patterns.com/patterns/PasswordStrengthMeter)
- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)