# Matrix Widget

> Input for matrix-based math problems with partial credit support.

## Overview

The Matrix widget displays a grid of input cells for entering matrix values. It supports:
- Variable-size matrices
- Partial credit scoring
- Multiple correct answers
- Decimal and fraction inputs

## Use Cases

### 1. Matrix Calculations
Enter the result of matrix operations.

```
Calculate A × B:
     ┌     ┐
     │ 2 3 │
A =  │ 1 4 │
     └     ┘

Answer: [ _ | _ ]
        [ _ | _ ]
```

### 2. System of Equations
Represent systems as augmented matrices.

```
Write the augmented matrix for:
2x + 3y = 5
x - y = 1

Answer: [ 2 | 3 | 5 ]
        [ 1 |-1 | 1 ]
```

### 3. Transformation Matrices
Enter transformation matrices for geometry.

### 4. Linear Algebra
Eigenvalues, determinants, inverse matrices.

## Code Location

```
packages/perseus/src/widgets/matrix/
├── matrix.tsx              # Main component
├── matrix-input.tsx        # Cell input component
├── score-matrix.ts         # Scoring logic
└── index.ts
```

## Package Connections

```mermaid
graph LR
    subgraph perseus
        MW[Matrix Widget]
        MI[MatrixInput]
        NI[NumberInput]
    end

    subgraph perseus-editor
        ME[MatrixEditor]
    end

    subgraph perseus-score
        SM[scoreMatrix]
    end

    MW --> MI
    MI --> NI
    ME --> MW
    SM -->|Partial Credit| MW
```

## Props API

```typescript
interface MatrixOptions {
    matrixBoardSize: [number, number]; // [rows, cols]
    answers: number[][];               // Expected values
    prefix?: string;                   // Label before matrix
    suffix?: string;                   // Label after matrix
    cursorPosition?: [number, number]; // Initial focus
}
```

## Scoring

Matrix scoring supports **partial credit**:

```mermaid
pie title "Scoring Example (3×3 Matrix)"
    "Correct cells (7)" : 77.8
    "Incorrect cells (2)" : 22.2
```

| Cells Correct | Score |
|---------------|-------|
| 9/9 | 100% |
| 7/9 | 77.8% |
| 5/9 | 55.6% |
| 0/9 | 0% |

## Cell Navigation

| Key | Action |
|-----|--------|
| Tab | Next cell |
| Shift+Tab | Previous cell |
| Arrow keys | Navigate grid |
| Enter | Submit |

## Accessibility

- Each cell is a labeled input
- Grid navigation with arrow keys
- Screen reader announcements for position

## Related Files

| File | Package | Purpose |
|------|---------|---------|
| `matrix.tsx` | perseus | Widget component |
| `matrix-editor.tsx` | perseus-editor | Size/answer config |
| `score-matrix.ts` | perseus-score | Partial credit scoring |

## Todo

- [ ] Add matrix operation examples
- [ ] Document size limits
- [ ] Create fraction input guide
- [ ] Add keyboard navigation demo
