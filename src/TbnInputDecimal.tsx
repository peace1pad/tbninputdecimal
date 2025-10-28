import { ReactElement, createElement, useEffect, useState } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { TbnInputDecimalContainerProps } from "../typings/TbnInputDecimalProps";

import "./ui/TbnInputDecimal.css";
import Big from "big.js";

export function TbnInputDecimal({
    sampleText, decimalAttribute, decimalPlaces, label
}: TbnInputDecimalContainerProps): ReactElement {
    const [displayValue, setDisplayValue] = useState("");

    // Sync with Mendix attribute value
    useEffect(() => {
        if (decimalAttribute?.value !== undefined) {
            setDisplayValue(decimalAttribute.value.toFixed(decimalPlaces));
        } else {
            setDisplayValue("");
        }
    }, [decimalAttribute?.value, decimalPlaces]);

    // Handle input changes
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = event.target.value;
        setDisplayValue(newValue);

        // Update Mendix attribute
        if (newValue === "") {
            decimalAttribute?.setValue(undefined);
        } else {
            const parsedValue = parseFloat(newValue);
            if (!isNaN(parsedValue)) {
                decimalAttribute?.setValue(new Big(parsedValue));
            }
        }
    };

    return (
        <div>
            <label>{label}</label><HelloWorldSample sampleText={sampleText}/>
            <input
                type="text"
                value={displayValue}
                onChange={handleChange}
                disabled={decimalAttribute?.readOnly}
            />
        </div>
    );
}
