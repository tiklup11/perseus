# Renderer System Overview

> Components that display Perseus content to learners.

## What are Renderers?

Renderers are React components that take Perseus JSON data and display it as interactive content. They:
- Parse Perseus Markdown with embedded widgets
- Initialize and mount widget components
- Handle user interactions and state
- Coordinate answer submission and scoring

## Renderer Types

```mermaid
graph TD
    subgraph "Entry Points"
        SIR[ServerItemRenderer<br/>Exercises]
        AR[ArticleRenderer<br/>Articles]
        HR[HintRenderer<br/>Hints]
    end

    subgraph "Internal"
        R[Renderer<br/>Core Logic]
        WC[WidgetContainer<br/>Widget Host]
    end

    SIR --> R
    AR --> R
    HR --> R
    R --> WC
```

## Use Cases

### 1. Exercise Rendering
Display interactive exercises with submission and feedback.

```tsx
import {ServerItemRenderer} from "@khanacademy/perseus";

<ServerItemRenderer
    item={exerciseData}
    apiOptions={{
        isMobile: false,
        onFocusChange: (path) => console.log(path)
    }}
    problemNum={1}
    reviewMode={false}
/>
```

### 2. Article Rendering
Display educational content with embedded widgets.

```tsx
import {ArticleRenderer} from "@khanacademy/perseus";

<ArticleRenderer
    json={articleData}
    apiOptions={ApiOptions.defaults}
/>
```

### 3. Hint Rendering
Display progressive hints during exercises.

## Package Connections

```mermaid
graph LR
    subgraph perseus
        SIR[ServerItemRenderer]
        AR[ArticleRenderer]
        R[Renderer]
        W[Widgets]
    end

    PC[perseus-core] -->|Types| SIR
    PC -->|Types| AR

    SIR --> R
    AR --> R
    R --> W

    PS[perseus-score] -.->|Server-side| SIR
```

## Data Flow

```mermaid
sequenceDiagram
    participant App
    participant SIR as ServerItemRenderer
    participant R as Renderer
    participant W as Widget
    participant S as Score Service

    App->>SIR: item JSON
    SIR->>R: question content
    R->>W: Initialize widgets

    Note over W: User interacts

    W->>R: onChange(value)
    R->>SIR: State updated

    App->>SIR: getSerializedState()
    SIR->>App: user answers
    App->>S: Validate (server-side)
    S->>App: Score result
    App->>SIR: showRationales(result)
```

## Key Renderers

| Renderer | Purpose | Content Type |
|----------|---------|--------------|
| `ServerItemRenderer` | Full exercises | Questions + hints |
| `ArticleRenderer` | Educational content | Articles |
| `HintRenderer` | Hint sequences | Progressive hints |
| `Renderer` | Core rendering | Raw perseus content |

## API Options

All renderers accept `apiOptions` for configuration:

```typescript
interface APIOptions {
    isMobile: boolean;           // Mobile mode
    satStyling: boolean;         // SAT exam styling
    onFocusChange?: Function;    // Focus tracking
    customKeypad?: boolean;      // Use math keypad
    readOnly?: boolean;          // Disable input
}
```

## Related Documents

- [Server Item Renderer](./server-item-renderer.md)
- [Article Renderer](./article-renderer.md)

## Todo

- [ ] Add renderer configuration examples
- [ ] Document theming options
- [ ] Create integration guide
- [ ] Document error handling
