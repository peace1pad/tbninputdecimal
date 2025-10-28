import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { TbnInputDecimalContainerProps } from "../typings/TbnInputDecimalProps";

import "./ui/TbnInputDecimal.css";

export function TbnInputDecimal({ sampleText }: TbnInputDecimalContainerProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText ? sampleText : "World"} />;
}
