import { fn } from "@storybook/test";
import * as React from "react";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import GeometryInputPage from "./geometry-page";
import NumbersPage from "./numbers-page";
import PrealgebraInputPage from "./operators-page";

export default {
    title: "Math Input/Components/Keypad pages",
    tags: ["!dev"],
    parameters: {
        backgrounds: {
            values: [{name: "light background", value: "white", default: true}],
        },
        viewport: {defaultViewport: "iphone6", viewports: INITIAL_VIEWPORTS},
    },
};

export const NumericInput = (): React.ReactElement => (
    <NumbersPage onClickKey={fn()} />
);

export const PreAlgebraInput = (): React.ReactElement => (
    <PrealgebraInputPage
        onClickKey={fn()}
        preAlgebra={true}
        logarithms={true}
        basicRelations={true}
        advancedRelations={true}
    />
);

export const TrigonometryInput = (): React.ReactElement => (
    <GeometryInputPage onClickKey={fn()} />
);
