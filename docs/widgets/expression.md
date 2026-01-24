# Expression Widget

> Math expression input with symbolic validation.

## Overview

The Expression widget allows students to enter mathematical expressions using a specialized math keyboard. It validates answers symbolically, meaning `2x + 3` and `3 + 2x` are considered equivalent.

## Use Cases

### 1. Simplification
Simplify algebraic expressions.

```
Simplify: 3x + 2x
Answer: [__5x__]
```

### 2. Factoring
Factor polynomials.

```
Factor: x² - 9
Answer: [__(x+3)(x-3)__]
```

### 3. Equations
Enter equation solutions.

```
Solve for x: 2x = 10
Answer: x = [__5__]
```

### 4. Complex Expressions
Enter fractions, exponents, and roots.

```
Simplify: √(x² + 2x + 1)
Answer: [__|x + 1|__]
```

## Code Location

```
packages/perseus/src/widgets/expression/
├── __docs__/
│   └── expression.stories.tsx
├── expression.tsx         # Main component
├── score-expression.ts    # Scoring with KAS
└── index.ts
```

## Package Connections

```mermaid
graph LR
    subgraph perseus
        EX[Expression Widget]
        TEX[TeX Renderer]
    end

    subgraph math-input
        MK[Math Keypad]
        MI[MathInput]
    end

    subgraph External
        KAS[kas Package]
        MQ[MathQuill]
    end

    EX --> MI
    MI --> MK
    MI --> MQ
    EX --> TEX
    EX --> KAS

    KAS -->|Symbolic<br/>Comparison| EX
```

## Key Features

### Symbolic Equivalence
The `kas` package provides symbolic comparison:

```
2x + 3 = 3 + 2x  ✓ Equivalent
x² - 1 = (x-1)(x+1)  ✓ Equivalent
2/4 = 1/2  ✓ Equivalent
```

### Math Keypad Integration
On mobile, displays touch-friendly math keyboard.

### MathQuill Rendering
Expressions render as beautiful typeset math.

## Props API

```typescript
interface ExpressionOptions {
    answerForms: Array<{
        value: string;        // Expected expression
        form: boolean;        // Require specific form
        simplify: "required" | "optional" | "enforced";
        considered?: "correct" | "wrong" | "ungraded";
    }>;
    buttonSets?: string[];    // Available keypad buttons
    functions?: string[];     // Allowed functions (sin, cos, etc.)
    times?: boolean;          // Use × vs ·
}
```

## Scoring Flow

```mermaid
flowchart TD
    A[User Expression] --> B[Parse with KAS]
    B --> C{Valid Syntax?}
    C -->|No| D[Show Parse Error]
    C -->|Yes| E{Compare to Answers}
    E -->|Match Found| F{Check Form?}
    F -->|Required & Wrong| G[Incorrect Form]
    F -->|OK| H[Correct!]
    E -->|No Match| I[Incorrect]
```

## Available Button Sets

| Set | Buttons |
|-----|---------|
| basic | 0-9, +, -, ×, ÷ |
| basic+div | basic + fractions |
| trig | sin, cos, tan, etc. |
| logarithms | log, ln |
| prealgebra | variables, exponents |

## Related Files

| File | Package | Purpose |
|------|---------|---------|
| `expression.tsx` | perseus | Widget component |
| `expression-editor.tsx` | perseus-editor | Configuration |
| `kas` package | kas | Symbolic math |
| `math-input` package | math-input | Keypad interface |

## Todo

- [ ] Document all button sets
- [ ] Add KAS comparison examples
- [ ] Create form requirement guide
- [ ] Document function support
