import { fn } from "@storybook/test";
import * as React from "react";

import BlurInput from "../blur-input";

export default {
    title: "PerseusEditor/Components/Blur Input",
};

export const Default = (): React.ReactElement => {
    const [value, setValue] = React.useState("");

    return (
        <BlurInput
            value={value}
            onChange={(newValue) => {
                fn()(newValue);
                setValue(newValue);
            }}
        />
    );
};
