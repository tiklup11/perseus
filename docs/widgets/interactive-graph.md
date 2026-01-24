# Interactive Graph Widget

> Powerful graphing tool for plotting points, lines, and geometric shapes.

## Overview

The Interactive Graph widget enables students to:
- Plot points on a coordinate plane
- Draw lines, rays, and segments
- Create geometric shapes (circles, polygons)
- Graph functions
- Manipulate graphs to match specifications

## Use Cases

### 1. Point Plotting
Place points at specific coordinates.

```
Plot the point (-3, 4) on the coordinate plane.
```

### 2. Linear Graphing
Draw lines through given points or with specific slopes.

```
Graph the line y = 2x + 1
```

### 3. Geometric Construction
Create shapes like circles, triangles, and polygons.

```
Draw a circle with center (0, 0) and radius 5.
```

### 4. Function Matching
Match a given function by manipulating a graph.

```
Adjust the parabola to match f(x) = x² - 4
```

### 5. Inequalities
Shade regions that satisfy inequalities.

## Code Location

```
packages/perseus/src/widgets/interactive-graphs/
├── graphs/
│   ├── linear.tsx
│   ├── point.tsx
│   ├── circle.tsx
│   ├── polygon.tsx
│   └── ...
├── interactive-graph.tsx    # Main component
├── mafs-graph.tsx          # Mafs-based rendering
├── locked-figures/         # Static overlays
└── index.ts
```

## Package Connections

```mermaid
graph LR
    subgraph perseus
        IG[InteractiveGraph]
        MG[MafsGraph]
        LF[LockedFigures]
    end

    subgraph perseus-editor
        IGE[InteractiveGraphEditor]
        GS[GraphSettings]
    end

    subgraph External
        MAFS[Mafs Library]
    end

    IG --> MG
    MG --> MAFS
    IG --> LF
    IGE --> IG
    IGE --> GS
```

## Graph Types

| Type | Description | User Action |
|------|-------------|-------------|
| `point` | Single/multiple points | Click to place |
| `linear` | Straight lines | Drag endpoints |
| `ray` | One-directional line | Set start and direction |
| `segment` | Line segment | Set two endpoints |
| `circle` | Circle by center/radius | Drag center, resize |
| `polygon` | Multi-sided shapes | Place vertices |
| `angle` | Angle measurement | Adjust angle arms |

## Props API

```typescript
interface InteractiveGraphOptions {
    graph: {
        type: GraphType;       // "point", "linear", etc.
        numPoints?: number;    // For point type
        coords?: Coord[][];    // Initial positions
    };
    range: [[number, number], [number, number]];
    gridStep: [number, number];
    snapStep: [number, number];
    showProtractor?: boolean;
    showRuler?: boolean;
    lockedFigures?: LockedFigure[];
}
```

## Scoring Complexity

Interactive graphs have complex scoring based on:
- Point proximity to expected positions
- Line slope and intercept accuracy
- Shape vertex positions
- Geometric property verification

## Mobile Considerations

- Touch-friendly drag handles
- Pinch-to-zoom support
- Large tap targets for accessibility

## Related Files

| File | Package | Purpose |
|------|---------|---------|
| `interactive-graph.tsx` | perseus | Main widget |
| `interactive-graph-editor.tsx` | perseus-editor | Configuration |
| `score-interactive-graph.ts` | perseus-score | Validation |
| `mafs-graph.tsx` | perseus | Rendering engine |

## Todo

- [ ] Add graph type screenshots
- [ ] Document locked figures system
- [ ] Add touch interaction guide
- [ ] Create graph validation examples
