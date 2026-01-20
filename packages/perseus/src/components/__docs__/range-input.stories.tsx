import { fn } from "@storybook/test";

import RangeInput from "../range-input";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
    title: "Components/Range Input",
    component: RangeInput,
    args: {
        value: [],
        onChange: fn(),
    },
};
export default meta;

type Story = StoryObj<typeof RangeInput>;

export const EmptyValueArray: Story = {};

export const SimpleWithSmallValueRanges: Story = {
    args: {
        value: [-10, 10],
    },
};

export const Placeholders: Story = {
    args: {
        placeholder: ["?", "!"],
    },
};
