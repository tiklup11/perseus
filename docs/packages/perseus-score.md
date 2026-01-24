# Perseus Score Package

> Server-side scoring and answer validation system.

## Overview

The `perseus-score` package provides scoring functions that run on the server to validate student answers securely. This separation ensures students cannot inspect scoring logic.

## Use Cases

### 1. Answer Validation
Validate student answers on the server.

```typescript
import {scoreWidget} from "@khanacademy/perseus-score";

const result = scoreWidget(
    widgetType,      // "radio", "numeric-input", etc.
    userAnswer,      // Student's response
    rubric,          // Expected answer config
    strings          // Localized strings
);
// result: { correct: true/false, message?: string }
```

### 2. Partial Credit
Calculate partial credit for complex answers.

```typescript
// For widgets like matrix or categorizer
const result = scoreWidget("matrix", matrixAnswer, rubric, strings);
// result.score: 0.0 to 1.0
```

### 3. Feedback Generation
Generate localized feedback messages.

## Package Connections

```mermaid
graph LR
    PS[perseus-score]

    PC[perseus-core] -->|Types| PS

    PS -->|Returns| RE[Score Result]

    subgraph "Scoring Flow"
        P[perseus] -->|User Answer| API[Backend API]
        API -->|Validates| PS
        PS -->|Result| API
        API -->|Feedback| P
    end
```

| Dependency | Purpose |
|------------|---------|
| `perseus-core` | Widget type definitions, rubric types |

## Supported Widget Scoring

| Widget | Scoring Type | Partial Credit |
|--------|--------------|----------------|
| radio | Binary | No |
| numeric-input | Binary | No |
| expression | Binary | No |
| matrix | Partial | Yes |
| categorizer | Partial | Yes |
| sorter | Binary | No |
| interactive-graph | Complex | Varies |

## Directory Structure

```
packages/perseus-score/src/
├── widgets/
│   ├── radio/
│   │   ├── score-radio.ts
│   │   └── score-radio.test.ts
│   ├── numeric-input/
│   └── ...
├── score.ts           # Main scoring function
└── widget-registry.ts # Widget registration
```

## Security Considerations

> ⚠️ **Important**: This package should only run server-side!

- Never expose scoring logic to the client
- Validate all inputs before scoring
- Use rubrics from trusted sources only

## Todo

- [ ] Document all widget scoring functions
- [ ] Add scoring accuracy benchmarks
- [ ] Create custom scorer guide
- [ ] Document error handling
