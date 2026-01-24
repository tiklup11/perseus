# Perseus Package

> The main rendering package for exercises and educational content.

## Overview

The `perseus` package is the heart of the Perseus system. It contains:
- **Renderers**: Components that display exercises and articles
- **Widgets**: Interactive components for user input and display
- **Components**: Reusable UI elements

## Use Cases

### 1. Exercise Rendering
Display interactive math exercises with immediate feedback.

```tsx
import {ServerItemRenderer} from "@khanacademy/perseus";

<ServerItemRenderer
    item={exerciseData}
    apiOptions={ApiOptions}
    onSubmit={(result) => console.log(result)}
/>
```

### 2. Article Rendering
Display educational content with embedded widgets.

```tsx
import {ArticleRenderer} from "@khanacademy/perseus";

<ArticleRenderer
    json={articleData}
    apiOptions={ApiOptions}
/>
```

### 3. Widget Integration
Embed individual widgets for custom learning experiences.

## Package Connections

```mermaid
graph LR
    subgraph perseus
        R[Renderers]
        W[Widgets]
        C[Components]
    end

    PC[perseus-core] -->|Types & Utils| perseus
    MI[math-input] -->|Math Keypad| W
    KM[kmath] -->|Math Functions| W
    KAS[kas] -->|Expression Parsing| W
    PE[perseus-editor] -->|Uses| R
    PS[perseus-score] -->|Validates| W
```

| Dependency | Purpose |
|------------|---------|
| `perseus-core` | Data schemas, shared types |
| `math-input` | Touch-friendly math keyboard |
| `kmath` | Mathematical calculations |
| `kas` | Answer expression parsing |

## Directory Structure

```
packages/perseus/src/
├── __docs__/          # Storybook stories
├── components/        # Reusable UI components
├── widgets/           # Widget implementations
│   ├── radio/         # Multiple choice
│   ├── numeric-input/ # Number entry
│   ├── expression/    # Math expressions
│   └── ...            # 30+ widgets
├── renderer.tsx       # Main renderer
└── index.ts           # Public exports
```

## Key Exports

| Export | Description |
|--------|-------------|
| `ServerItemRenderer` | Exercise renderer |
| `ArticleRenderer` | Article content renderer |
| `Widgets` | Widget registry |
| `ApiOptions` | Configuration options |

## Todo

- [ ] Document all widget types
- [ ] Add renderer configuration options
- [ ] Create integration examples
- [ ] Document theming/styling
