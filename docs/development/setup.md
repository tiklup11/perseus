# Development Setup

> Get started developing with Perseus.

## Prerequisites

- **Node.js v20** or higher
- **pnpm** package manager
- **Git**

## Quick Start

```bash
# Clone the repository
git clone git@github.com:Khan/perseus.git
cd perseus

# Install dependencies
pnpm install

# Start Storybook
pnpm storybook
```

## Available Commands

| Command | Description |
|---------|-------------|
| `pnpm storybook` | Launch Storybook documentation |
| `pnpm test` | Run all tests |
| `pnpm lint` | Check for linting errors |
| `pnpm lint --fix` | Auto-fix linting issues |
| `pnpm tsc` | Type-check all packages |
| `pnpm tsc -w` | Type-check in watch mode |

## Package-Specific Testing

```bash
# Test main perseus package
pnpm --filter perseus test

# Test editor package
pnpm --filter perseus-editor test

# Test specific widget
pnpm test packages/perseus/src/widgets/radio
```

## Project Structure

```
perseus/
├── packages/               # All npm packages
│   ├── perseus/           # Main renderer + widgets
│   ├── perseus-editor/    # Content authoring
│   ├── perseus-core/      # Shared types
│   ├── perseus-score/     # Scoring logic
│   ├── math-input/        # Math keypad
│   └── ...
├── testing/               # Test utilities
├── config/                # Build configuration
├── docs/                  # This documentation
└── static/                # Static assets
```

## Development Workflow

```mermaid
graph LR
    A[Create Branch] --> B[Make Changes]
    B --> C[Run Tests]
    C --> D{Pass?}
    D -->|No| B
    D -->|Yes| E[Create Changeset]
    E --> F[Open PR]
    F --> G[Review & Land]
```

## Using Storybook

Storybook is the primary development environment:

1. `pnpm storybook` - Start the server
2. Browse widgets in the sidebar
3. Modify component code
4. See live updates

### Widget Stories
Each widget has Storybook stories at:
```
packages/perseus/src/widgets/[widget-name]/__docs__/
```

## Code Quality

Before committing:

```bash
# Format code
pnpm prettier . --write

# Lint and fix
pnpm lint --fix

# Type check
pnpm tsc

# Run tests
pnpm test
```

## Common Issues

### Module Resolution
- Use `@khanacademy/` prefixed imports
- No file extensions in imports
- No cross-package relative imports

### Testing
- Use `@testing-library/react` for component tests
- Use `jest.fn()` for mock functions
- Import test data from `__testdata__` folders

## Todo

- [ ] Add IDE setup recommendations
- [ ] Document debugging techniques
- [ ] Add performance profiling guide
- [ ] Create contribution workflow
