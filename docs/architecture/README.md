# Perseus Architecture

## Overview

Perseus is a monorepo containing 12 packages that work together to provide a complete educational content rendering system.

## Package Dependency Diagram

```mermaid
graph TB
    subgraph "Entry Points"
        P[perseus<br/>Main Renderer]
        PE[perseus-editor<br/>Authoring UI]
    end

    subgraph "Core Layer"
        PC[perseus-core<br/>Types & Utils]
        PS[perseus-score<br/>Scoring Engine]
        PL[perseus-linter<br/>Content Validation]
    end

    subgraph "Math System"
        MI[math-input<br/>Math Keypad]
        KC[keypad-context<br/>Keypad State]
        KM[kmath<br/>Math Utilities]
        KAS[kas<br/>Expression Parsing]
    end

    subgraph "Markdown System"
        SM[simple-markdown<br/>Markdown Parser]
        PM[pure-markdown<br/>Markdown Utils]
    end

    P --> PC
    P --> MI
    P --> KM
    P --> KAS
    P --> SM

    PE --> P
    PE --> PC

    PS --> PC
    PL --> PC

    MI --> KC
    MI --> KM

    PM --> SM
```

## Package Responsibilities

| Package | Responsibility | Depends On |
|---------|----------------|------------|
| `perseus` | Widget rendering, exercise display | perseus-core, math-input, kmath |
| `perseus-editor` | Widget editors, content authoring | perseus, perseus-core |
| `perseus-core` | Shared types, data schemas | - |
| `perseus-score` | Server-side answer validation | perseus-core |
| `perseus-linter` | Content quality checks | perseus-core |
| `math-input` | Touch-friendly math keypad | keypad-context, kmath |
| `keypad-context` | Keypad state management | - |
| `kmath` | Math parsing and utilities | - |
| `kas` | Answer expression parsing | - |
| `simple-markdown` | Markdown to React | - |
| `pure-markdown` | Pure markdown utilities | simple-markdown |

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Renderer
    participant Widget
    participant Score

    User->>Renderer: Load Exercise
    Renderer->>Widget: Initialize with Props
    Widget->>User: Display UI
    User->>Widget: Enter Answer
    Widget->>Renderer: onChange(value)
    User->>Renderer: Submit
    Renderer->>Score: Validate Answer
    Score->>Renderer: Result + Feedback
    Renderer->>User: Show Feedback
```

## Widget Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Initialize: Props received
    Initialize --> Ready: Component mounted
    Ready --> Interactive: User focus
    Interactive --> Changed: User input
    Changed --> Interactive: More input
    Interactive --> Submitted: User submits
    Submitted --> Scored: Validation complete
    Scored --> Ready: Reset for retry
    Scored --> [*]: Exercise complete
```

## Todo

- [ ] Add detailed package interaction diagrams
- [ ] Document API boundaries between packages
- [ ] Add performance considerations
- [ ] Document error handling flow
