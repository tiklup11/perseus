# Widget System Overview

> Interactive components that power Perseus exercises.

## What are Widgets?

Widgets are custom React components that enable learners to interact with educational content. They appear in exercises and articles, and can:
- Accept user input (answers)
- Validate responses
- Provide feedback
- Display interactive visualizations

## Widget Categories

```mermaid
graph TD
    subgraph "Input Widgets"
        RI[radio<br/>Multiple Choice]
        NI[numeric-input<br/>Number Entry]
        EX[expression<br/>Math Expression]
        DD[dropdown<br/>Selection]
        MA[matrix<br/>Matrix Input]
    end

    subgraph "Interactive Widgets"
        IG[interactive-graph<br/>Graphing]
        NL[number-line<br/>Number Line]
        SO[sorter<br/>Ordering]
        CA[categorizer<br/>Classification]
        MT[matcher<br/>Matching]
    end

    subgraph "Content Widgets"
        IM[image<br/>Images]
        VI[video<br/>Videos]
        EXP[explanation<br/>Hints]
        DEF[definition<br/>Terms]
    end
```

## Widget Catalog

### Core Input Widgets
| Widget | Purpose | Use Case |
|--------|---------|----------|
| [radio](./radio.md) | Multiple choice | "What is 2+2?" with options |
| [numeric-input](./numeric-input.md) | Number entry | "Calculate the area" |
| [expression](./expression.md) | Math expressions | "Simplify: 2x + 3x" |
| [dropdown](./dropdown.md) | Selection menu | Fill-in-the-blank |

### Interactive Widgets
| Widget | Purpose | Use Case |
|--------|---------|----------|
| [interactive-graph](./interactive-graph.md) | Graph manipulation | "Plot the function" |
| [sorter](./sorter.md) | Drag to order | "Arrange in sequence" |
| [categorizer](./categorizer.md) | Classification | "Sort into categories" |
| [matcher](./matcher.md) | Pair matching | "Match terms to definitions" |

### Display Widgets
| Widget | Purpose | Use Case |
|--------|---------|----------|
| image | Show images | Diagrams, photos |
| video | Play videos | Instructional content |
| explanation | Expandable hints | "Show solution" |
| definition | Term popups | Vocabulary help |

## Widget Lifecycle

```mermaid
sequenceDiagram
    participant R as Renderer
    participant W as Widget
    participant S as Score
    participant U as User

    R->>W: Initialize(props)
    W->>U: Display UI
    U->>W: Input answer
    W->>R: onChange(value)
    U->>R: Submit
    R->>S: scoreWidget(answer, rubric)
    S->>R: {correct, message}
    R->>W: Update feedback
    W->>U: Show result
```

## Package Connections

Each widget connects to multiple Perseus packages:

```mermaid
graph LR
    W[Widget]

    PC[perseus-core] -->|Types| W
    PS[perseus-score] -->|Scoring| W
    PE[perseus-editor] -->|Editor| W
    MI[math-input] -->|Keypad| W
```

## Creating New Widgets

See [Widget Creation Guide](../development/widget-creation.md)

1. Create widget directory in `packages/perseus/src/widgets/`
2. Implement widget component
3. Add scoring in `packages/perseus-score/`
4. Create editor in `packages/perseus-editor/`
5. Register in widget registries

## Todo

- [ ] Add screenshots for each widget
- [ ] Document accessibility requirements
- [ ] Add mobile interaction notes
- [ ] Create widget selection guide
