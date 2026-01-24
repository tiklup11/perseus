# Perseus Documentation

Welcome to the Perseus documentation! Perseus is Khan Academy's open-source exercise rendering system that powers all interactive exercises and articles.

## What is Perseus?

Perseus is a specialized **Markdown to React/HTML renderer** with powerful educational features:
- **Interactive Widgets**: Custom React components for learner interaction (multiple choice, graphing, math input)
- **Math Rendering**: MathJax integration for beautiful mathematical expressions
- **Scoring System**: Validates answers and provides immediate feedback
- **Hint System**: Step-by-step guidance for students

## Quick Navigation

| Section | Description |
|---------|-------------|
| [Architecture](./architecture/README.md) | System design and package relationships |
| [Packages](./packages/) | Core package documentation |
| [Widgets](./widgets/) | Interactive widget components |
| [Renderers](./renderers/) | Content rendering system |
| [Development](./development/) | Setup and contribution guides |

## Package Overview

```mermaid
graph TD
    subgraph "Core Packages"
        PC[perseus-core] --> P[perseus]
        PC --> PE[perseus-editor]
        PC --> PS[perseus-score]
    end

    subgraph "Rendering"
        P --> MI[math-input]
        P --> PL[perseus-linter]
    end

    subgraph "Supporting"
        KM[kmath] --> P
        KAS[kas] --> P
        SM[simple-markdown] --> P
    end
```

## Use Cases

### 1. Interactive Exercise Delivery
Create and present math, science, and programming exercises with immediate feedback.

### 2. Personalized Learning
Students work at their own pace with adaptive hints and feedback.

### 3. Content Authoring
Educators build engaging exercises using the Perseus Editor without coding.

### 4. Teacher Analytics
Track student progress and identify knowledge gaps.

## Getting Started

- **Users**: See [Renderers](./renderers/) for integration
- **Developers**: See [Development Setup](./development/setup.md)
- **Content Creators**: See [Perseus Editor](./packages/perseus-editor.md)

---

📊 **Progress Tracking**: See [todo.md](./todo.md) for documentation progress.
