import { fn } from "@storybook/test";

import SimpleKeypadInput from "../simple-keypad-input";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
    title: "Components/Simple Keypad Input",
    component: SimpleKeypadInput,
    args: {
        onChange: fn(),
        onFocus: fn(),
        onBlur: fn(),
    },
};
export default meta;

type Story = StoryObj<typeof SimpleKeypadInput>;

export const EmptyPropsObject: Story = {};

export const CustomValue: Story = {
    args: {value: "Test value"},
};
