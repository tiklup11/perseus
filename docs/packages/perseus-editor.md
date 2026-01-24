# Perseus Editor Package

> Content authoring interface for creating exercises and articles.

## Overview

The `perseus-editor` package provides a WYSIWYG editing interface for content creators to build interactive educational content without writing code.

## Use Cases

### 1. Exercise Authoring
Create interactive exercises with multiple question types.

```tsx
import {Editor} from "@khanacademy/perseus-editor";

<Editor
    content={exerciseContent}
    widgets={widgetConfig}
    onChange={(newContent) => save(newContent)}
/>
```

### 2. Widget Configuration
Configure widget properties through visual editors.

```tsx
import {RadioEditor} from "@khanacademy/perseus-editor";

<RadioEditor
    choices={choices}
    onChange={(newChoices) => updateWidget(newChoices)}
/>
```

### 3. Preview & Validation
Preview content as students will see it, with linting.

## Package Connections

```mermaid
graph LR
    PE[perseus-editor]

    PE -->|Uses| P[perseus]
    PE -->|Types| PC[perseus-core]
    PE -->|Validation| PL[perseus-linter]

    P -->|Renders Preview| PE
```

| Dependency | Purpose |
|------------|---------|
| `perseus` | Renders preview of content |
| `perseus-core` | Type definitions for widgets |
| `perseus-linter` | Content quality validation |

## Key Components

| Component | Purpose |
|-----------|---------|
| `Editor` | Main content editor |
| `EditorPage` | Full authoring page |
| `[Widget]Editor` | Widget-specific editors |
| `DevicePreview` | Mobile/desktop preview |

## Directory Structure

```
packages/perseus-editor/src/
├── __docs__/           # Storybook stories
├── widgets/            # Widget editors
│   ├── __docs__/       # Widget editor stories
│   ├── radio-editor.tsx
│   ├── numeric-input-editor.tsx
│   └── ...
├── editor.tsx          # Main editor
└── index.ts            # Public exports
```

## Widget Editors Available

| Widget | Editor | Priority |
|--------|--------|----------|
| Radio | ✅ RadioEditor | High |
| Numeric Input | ✅ NumericInputEditor | High |
| Expression | ✅ ExpressionEditor | High |
| Interactive Graph | ✅ InteractiveGraphEditor | High |
| Dropdown | ✅ DropdownEditor | Medium |
| Categorizer | ✅ CategorizerEditor | Medium |
| Sorter | ✅ SorterEditor | Medium |

## Todo

- [ ] Document editor configuration options
- [ ] Add widget editor screenshots
- [ ] Create authoring workflow guide
- [ ] Document keyboard shortcuts
