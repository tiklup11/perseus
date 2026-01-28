# Perseus UI Tools & Interfaces Guide

The Perseus library provides a suite of interactive tools for developers to preview, debug, and edit interactive content.

## 1. Storybook: The Primary Playground
The most comprehensive way to explore Perseus is via **Storybook**. It contains stories for every widget, renderer, and editor.

- **How to Start**: Run `pnpm storybook` from the root directory.
- **Key Categories**:
    - **Widgets**: Individual pages for every Perseus widget (e.g., `Numeric Input`, `Radio`, `Interactive Graph`). You can test different configurations and see how they respond to input.
    - **Renderers**: Stories for `ServerItemRenderer`, `ArticleRenderer`, and the core `Renderer`.
    - **Editors**: Interactive versions of the `ItemEditor` and `ArticleEditor`.
    - **Dev Support**: Specialized tools like the `Preview` page used for iframe communication.

## 2. Debug Renderers & Live JSON Editing
Perseus includes "WithDebugUI" wrappers that provide essential debugging information directly in the UI.

- **[ServerItemRendererWithDebugUI](file:///Users/pulkit/projects/perseus/testing/server-item-renderer-with-debug-ui.tsx)**:
    - **Header Toggles**: Quickly switch between Mobile/Desktop and RTL/LTR modes.
    - **Debug Info Accordion**: Found at the bottom of the page.
    - **Live JSON Editor**: Open the "Perseus JSON" section in the accordion to directly modify the question's raw JSON. Clicking "Update JSON" will re-mount the renderer with your changes instantly.

## 3. Responsive Labs: Viewport & Device Tools
When playing with the layout, Perseus provides tools to simulate different environments:

- **[Viewport Resizer](file:///Users/pulkit/projects/perseus/packages/perseus-editor/src/components/viewport-resizer.tsx)**: A toolbar that lets you toggle between specific screen sizes (Phone, Tablet, Desktop).
- **[Device Framer](file:///Users/pulkit/projects/perseus/packages/perseus-editor/src/components/device-framer.tsx)**: Provides a visual phone/tablet frame around the renderer to test spatial constraints.

## 4. Math & CAS Exploration
For math-heavy widgets, the underlying systems have their own "sandboxes":

- **KAS (Computer Algebra System)**: In development mode, the `KAS` object is available in the browser console. You can run `KAS.parse("x+x").expr.simplify().print()` to test the math engine's logic.
- **Keypad Stories**: In Storybook, specifically under `Math Input`, you can test the **Navigation Pad** and specialized keypad pages in isolation.

## 5. Content Quality & Linting
- **Translation Linter**: Use the `TranslationLinter` context to catch bidirectional text issues or missing translations.
- **Visual Linting**: In the custom "JSON Editor" (via Debug UI), set `highlightLint: true` in the `linterContext` to see red highlights where content fails quality checks.

## 6. Runtime Inspection
If you open the browser dev tools, Perseus attaches a global object for inspection:
- **`window.__perseus_debug__`**: Stores version information for all loaded Perseus packages (`perseus`, `math-input`, etc.), which is critical when debugging version mismatches in production.

## Summary Table

| Tool | Access / Location | Best For |
| :--- | :--- | :--- |
| **Storybook** | `pnpm storybook` | Exploring every component in the monorepo. |
| **JSON Editor** | Bottom of Debug Renderers | Prototyping question content without an editor. |
| **Viewport Resizer** | `PerseusEditor / Components` | Testing responsive behavior and device layouts. |
| **KAS Console** | Browser Console | Debugging math expression parsing and logic. |
| **Cypress** | `pnpm cypress` | Interactive end-to-end component testing. |
