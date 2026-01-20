import { fn } from "@storybook/test";

import PhetSimulationEditor from "../phet-simulation-editor";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
    component: PhetSimulationEditor,
    title: "Widgets/PhET Simulation/Editor Demo",
    tags: ["!dev"],
} satisfies Meta<typeof PhetSimulationEditor>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {
    args: {
        onChange: fn(),
    },
};
