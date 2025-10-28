/**
 * This file was generated from TbnInputDecimal.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { ActionValue, EditableValue } from "mendix";
import { Big } from "big.js";

export interface TbnInputDecimalContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    sampleText: string;
    decimalAttribute: EditableValue<Big>;
    decimalPlaces: number;
    label: string;
    onChangeAction?: ActionValue;
}

export interface TbnInputDecimalPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    sampleText: string;
    decimalAttribute: string;
    decimalPlaces: number | null;
    label: string;
    onChangeAction: {} | null;
}
