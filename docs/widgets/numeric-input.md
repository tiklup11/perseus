# Numeric Input Widget

> Allows students to enter numeric answers with automatic validation.

## Overview

The Numeric Input widget provides a text field for entering numbers, with support for:
- Integer and decimal validation
- Range checking
- Tolerance for approximate answers
- Multiple answer formats

## Use Cases

### 1. Exact Answer
Student must enter the precise value.

```
What is 15 × 7?
Answer: [___105___]
```

### 2. Approximate Answer
Allow tolerance for calculated results.

```
What is π to 2 decimal places?
Answer: [___3.14___] (accepts 3.13-3.15)
```

### 3. Unit Conversion
Accept answers in various forms.

```
Convert 5 km to meters.
Answer: [___5000___] m
```

### 4. Scientific Notation (Advanced)
For very large or small numbers.

## Code Location

```
packages/perseus/src/widgets/numeric-input/
├── __docs__/
│   └── input-with-examples.stories.tsx
├── numeric-input.tsx      # Main component
├── score-numeric-input.ts # Scoring logic
├── validate-numeric-input.ts
└── index.ts
```

## Package Connections

```mermaid
graph LR
    subgraph perseus
        NI[NumericInput Widget]
        TE[TeX Component]
    end

    subgraph perseus-editor
        NIE[NumericInputEditor]
    end

    subgraph perseus-score
        SNI[scoreNumericInput]
        VNI[validateNumericInput]
    end

    subgraph math-input
        MK[Math Keypad]
    end

    NI -->|Uses| MK
    NI -->|Renders Math| TE
    NIE -->|Configures| NI
    SNI -->|Validates| NI
    VNI -->|Pre-validates| SNI
```

## Props API

```typescript
interface NumericInputOptions {
    answers: Array<{
        value: number;        // Expected answer
        status: "correct" | "wrong";
        message?: string;     // Feedback message
        strict?: boolean;     // Require exact format
        maxError?: number;    // Tolerance (e.g., 0.01)
    }>;
    size: "normal" | "small";
    labelText?: string;       // Accessibility label
    coefficient?: boolean;    // Is this a coefficient?
}
```

## Scoring Logic

```mermaid
flowchart TD
    A[User Input] --> B{Is Number?}
    B -->|No| C[Invalid]
    B -->|Yes| D{Within Tolerance?}
    D -->|No| E[Incorrect]
    D -->|Yes| F{Format Correct?}
    F -->|Strict & No| G[Incorrect]
    F -->|Yes| H[Correct!]
```

## Answer Types

| Type | Example | Tolerance |
|------|---------|-----------|
| Integer | 42 | Exact |
| Decimal | 3.14 | ±0.01 |
| Negative | -7 | Exact |
| Fraction | 0.5 | Per config |

## Mobile Support

On mobile devices, the numeric keypad is shown instead of the full keyboard.

```mermaid
graph LR
    NI[NumericInput] --> KP{Device?}
    KP -->|Desktop| T[Text Input]
    KP -->|Mobile| M[math-input Keypad]
```

## Related Files

| File | Package | Purpose |
|------|---------|---------|
| `numeric-input.tsx` | perseus | Widget component |
| `numeric-input-editor.tsx` | perseus-editor | Answer configuration |
| `score-numeric-input.ts` | perseus-score | Validation logic |
| `input-with-examples.stories.tsx` | perseus | Storybook demos |

## Todo

- [ ] Add examples with different tolerance levels
- [ ] Document decimal precision handling
- [ ] Add scientific notation examples
- [ ] Create troubleshooting guide
