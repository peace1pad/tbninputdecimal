import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";
import { TbnInputDecimalPreviewProps } from "../typings/TbnInputDecimalProps";

export function preview({ sampleText }: TbnInputDecimalPreviewProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText} />;
}

export function getPreviewCss(): string {
    return require("./ui/TbnInputDecimal.css");
}
