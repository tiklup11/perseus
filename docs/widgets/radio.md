# Radio Widget (Multiple Choice)

> The most common question type: select one or more correct answers.

## Overview

The Radio widget displays a set of answer choices for multiple-choice questions. Students select one answer (single select) or multiple answers (multi-select).

## Use Cases

### 1. Single Answer Questions
Classic multiple choice with one correct answer.

```
What is the capital of France?
○ London
○ Berlin
● Paris
○ Madrid
```

### 2. Multiple Answer Questions
Select all that apply questions.

```
Which are prime numbers?
☑ 2
☐ 4
☑ 5
☑ 7
☐ 9
```

### 3. "None of the Above" Option
Special handling for negation options.

### 4. Randomized Order
Choices can be shuffled to prevent pattern memorization.

## Code Location

```
packages/perseus/src/widgets/radio/
├── __stories__/
│   ├── base-radio.stories.tsx
│   ├── choice.stories.tsx
│   └── choice-none-above.stories.tsx
├── radio.tsx              # Main component
├── choice.tsx             # Individual choice
├── base-radio.tsx         # Base implementation
├── score-radio.ts         # Scoring logic
└── index.ts
```

## Package Connections

```mermaid
graph LR
    subgraph perseus
        RW[Radio Widget]
        RC[Choice Component]
    end

    subgraph perseus-editor
        RE[RadioEditor]
    end

    subgraph perseus-score
        RS[scoreRadio]
    end

    PC[perseus-core] -->|RadioRubric| RS
    PC -->|RadioUserInput| RS

    RE -->|Configures| RW
    RW -->|Contains| RC
    RS -->|Validates| RW
```

## Props API

```typescript
interface RadioWidgetOptions {
    choices: Array<{
        content: string;      // Choice text (markdown)
        correct?: boolean;    // Is this correct?
        isNoneOfTheAbove?: boolean;
    }>;
    multipleSelect?: boolean; // Allow multiple selections
    randomize?: boolean;      // Shuffle choices
    hasNoneOfTheAbove?: boolean;
}
```

## Scoring

| Scenario | Result |
|----------|--------|
| Correct choice(s) selected | ✅ Correct |
| Wrong choice selected | ❌ Incorrect |
| Partial selection (multi) | ❌ Incorrect |
| "None of above" correct | ✅ Correct |

## Accessibility

- Uses `role="radiogroup"` for single select
- Uses `role="group"` with checkboxes for multi-select
- Keyboard navigation with arrow keys
- Screen reader announcements

## Related Files

| File | Package | Purpose |
|------|---------|---------|
| `radio.tsx` | perseus | Widget component |
| `radio-editor.tsx` | perseus-editor | Configuration UI |
| `score-radio.ts` | perseus-score | Answer validation |
| `radio.testdata.ts` | perseus | Test fixtures |

## Todo

- [ ] Add visual examples/screenshots
- [ ] Document styling options
- [ ] Add internationalization notes
- [ ] Create migration guide from legacy
