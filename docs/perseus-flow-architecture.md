# Perseus Question Rendering & Interaction Flow

This document provides an in-depth technical overview of how Perseus processes a question JSON, renders it into the DOM, and handles user interactions such as checking answers and showing hints.

## 1. Component Hierarchy

The following tree represents the core component structure when rendering a Perseus item.

```mermaid
graph TD
    A[ServerItemRenderer] --> B[DependenciesContext]
    A --> C[UserInputManager]
    C --> D[Renderer]
    C --> E[HintsRenderer]
    D --> F[PerseusMarkdown]
    F --> G[WidgetContainer]
    G --> H[Specific Widget e.g., NumericInput]
    E --> I[HintRenderer]
    I --> J[Renderer]
```

### Core Components & File Paths
- **[ServerItemRenderer](file:///Users/pulkit/projects/perseus/packages/perseus/src/server-item-renderer.tsx)**: The top-level orchestrator. It manages the high-level state (assets, focus) and provides the overall layout for the question and hints.
- **[UserInputManager](file:///Users/pulkit/projects/perseus/packages/perseus/src/user-input-manager.tsx)**: A stateful wrapper that provides `userInput` state and the `handleUserInput` callback to its children.
- **[Renderer](file:///Users/pulkit/projects/perseus/packages/perseus/src/renderer.tsx)**: Responsible for rendering the question area. It uses markdown parsing and renders widgets.
- **[HintsRenderer](file:///Users/pulkit/projects/perseus/packages/perseus/src/hints-renderer.tsx)**: Manages the collection of hints.
- **[WidgetContainer](file:///Users/pulkit/projects/perseus/packages/perseus/src/widget-container.tsx)**: A wrapper for widgets that handles alignment, static modes, and common props. It acts as a bridge between the `Renderer` and specific widget implementations.

---

## 2. The Rendering Flow: JSON to DOM

When a Perseus item (JSON) is provided, the rendering flow follows these steps:

```mermaid
sequenceDiagram
    participant App
    participant SIR as ServerItemRenderer
    participant UIM as UserInputManager
    participant R as Renderer
    participant PMD as PerseusMarkdown
    participant WC as WidgetContainer
    participant W as Widget (e.g., NumericInput)

    App->>SIR: pass item JSON (PerseusItem)
    SIR->>UIM: render with widgets map
    UIM->>UIM: initializeUserInput()
    UIM->>R: render with userInput & handleUserInput
    R->>PMD: parse content string
    PMD->>R: identify [[☃ widget-id]]
    R->>WC: renderWidget(id)
    WC->>WC: get widget from Registry
    WC->>W: render with widgetProps
    W->>W: analytics.onAnalyticsEvent()
```

### Key Phases
1. **Initialization**: `UserInputManager` calls `sharedInitializeUserInput` to set up initial state (e.g., for shuffled options or static widgets).
2. **Parsing**: `Renderer` uses `PerseusMarkdown` to scan the `content` string. It replaces widget placeholders (like `[[☃ numeric-input 1]]`) with `WidgetContainer` instances using its `renderWidget` method.
3. **Widget Loading**: `WidgetContainer` looks up the widget component in the [Widgets Registry](file:///Users/pulkit/projects/perseus/packages/perseus/src/widgets.ts).

---

## 3. Interactive Handlers

### A. User Input Handling (`handleUserInput`)
When a user interacts with a widget (e.g., typing in a text box), the interaction follows this path:

1. **Widget Event**: The specific widget (e.g., [numeric-input.tsx](file:///Users/pulkit/projects/perseus/packages/perseus/src/widgets/numeric-input/numeric-input.tsx)) captures the change.
2. **Callback**: It calls `props.handleUserInput({ currentValue: newValue })`.
3. **Renderer Update**: `Renderer` (via `getWidgetProps`) receives this and calls the parent's `handleUserInput`.
4. **State Storage**: `UserInputManager` updates its `userInput` state.
5. **Re-render**: The updated state flows back down to widgets, reflecting the new input value.

### B. Scoring Flow (`checkAnswer` / `score`)
Scoring is usually triggered by an external "Check Answer" button:

1. **Score Trigger**: Parent calls `renderer.score()`.
2. **Functional Scoring**: `Renderer` calls [scoreWidgetsFunctional](file:///Users/pulkit/projects/perseus/packages/perseus-score/src/score.ts) from `@khanacademy/perseus-score`.
3. **Widget Delegation**: For each widget, Perseus looks up its **Scorer** (in `packages/perseus-score/src/widgets/`).
4. **Result**: The scorers return a `PerseusScore` (correct, incorrect, or empty), which is then flattened and returned to the caller.

### C. Hints Flow (`show-hints`)
1. **Hint Request**: User clicks "Get Hint".
2. **Prop Update**: The parent updates the `hintsVisible` prop on `ServerItemRenderer`.
3. **Incremental Rendering**: `HintsRenderer` slices the `hints` array based on `hintsVisible` and renders a [HintRenderer](file:///Users/pulkit/projects/perseus/packages/perseus/src/hint-renderer.tsx) for each visible hint.
4. **Auto-focus**: `HintsRenderer` automatically focuses the newly appeared hint.

---

## 4. Widget Separation & Registry

Perseus keeps widgets decoupled from the core renderer using a **Registry System**.

- **Registration**: Widgets are registered in [basic-widgets.ts](file:///Users/pulkit/projects/perseus/packages/perseus/src/basic-widgets.ts) or [extra-widgets.ts](file:///Users/pulkit/projects/perseus/packages/perseus/src/extra-widgets.ts).
- **Lookup**: [widgets.ts](file:///Users/pulkit/projects/perseus/packages/perseus/src/widgets.ts) provides `getWidget(type)` to retrieve the component class/function.
- **Independence**: This allows Perseus to load only necessary widgets and keep the core renderer package size smaller in environments that don't need all widget types.

---

## 5. Detailed Prop Flow Example: `numeric-input`

This section traces exactly how data and functions are passed down through the component tree for a `numeric-input` widget.

### A. Prop Flow Diagram

```mermaid
graph TD
    subgraph "Layer 1: Orchestration"
        SIR["ServerItemRenderer<br/>(File: server-item-renderer.tsx)"]
    end

    subgraph "Layer 2: State Management"
        UIM["UserInputManager<br/>(File: user-input-manager.tsx)"]
    end

    subgraph "Layer 3: Global Rendering"
        R["Renderer<br/>(File: renderer.tsx)"]
    end

    subgraph "Layer 4: Widget Isolation"
        WC["WidgetContainer<br/>(File: widget-container.tsx)"]
    end

    subgraph "Layer 5: Specific Implementation"
        NI["NumericInput<br/>(File: numeric-input.tsx)"]
    end

    SIR -- "item.question.widgets" --> UIM
    UIM -- "userInput, handleUserInput" --> R
    SIR -- "apiOptions" --> R

    R -- "widgetProps (Merged Props)" --> WC
    WC -- "{...widgetProps}" --> NI

    style SIR fill:#f9f,stroke:#333
    style UIM fill:#bbf,stroke:#333
    style R fill:#dfd,stroke:#333
    style WC fill:#ffd,stroke:#333
    style NI fill:#fdd,stroke:#333
```

### B. Technical Breakdown: Prop Passing

| Component | Props Received | Key Action / Transform | Props Passed Down |
| :--- | :--- | :--- | :--- |
| **ServerItemRenderer** | `item`, `apiOptions` | Wraps `UserInputManager` with `item.question.widgets`. | `widgets`, `apiOptions` |
| **UserInputManager** | `widgets`, `problemNum` | Manages `userInput` state via `useState`. | `userInput`, `handleUserInput` |
| **Renderer** | `userInput`, `handleUserInput`, `apiOptions`<sup>1</sup> | Scans content for widget placeholders. Calls `getWidgetProps(id)`. | `widgetProps` (see below) |
| **WidgetContainer** | `id`, `type`, `widgetProps` | Resolves widget type via registry. Wraps in `ErrorBoundary`. | `{...widgetProps}` |
| **NumericInput** | `answers`, `userInput`, `handleUserInput` | Renders `<SimpleKeypadInput>` or `<InputWithExamples>`. | N/A (Terminal Component) |

*<sup>1</sup>apiOptions defaults are merged in `Renderer.getApiOptions()`.*

### C. The `widgetProps` Object
In [Renderer.tsx:L512](file:///Users/pulkit/projects/perseus/packages/perseus/src/renderer.tsx#L512), the Renderer constructs a complex `widgetProps` object that includes:

- **Data**: `userInput`, `problemNum`, `alignment`, `static`.
- **Logic**: `handleUserInput` (wrapped to check for empty widgets), `onFocus`/`onBlur`, `trackInteraction`.
- **Registry**: `findWidgets` (allows widgets to find other widgets on the page).

**Example Input JSON Detail:**
```json
{
    "type": "numeric-input",
    "options": {
        "answers": [{ "value": 1252, "status": "correct" }],
        "labelText": "Answer here:"
    }
}
```
At **Layer 5**, the `NumericInput` receives `answers` and `labelText` directly as props, alongside the infrastructure props (`handleUserInput`, `apiOptions`) provided by the Renderer.
