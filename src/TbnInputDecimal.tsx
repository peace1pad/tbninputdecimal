import { ReactElement, createElement, useEffect, useState } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { TbnInputDecimalContainerProps } from "../typings/TbnInputDecimalProps";

import "./ui/TbnInputDecimal.css";
import Big from "big.js";

export function TbnInputDecimal({
    sampleText, decimalAttribute, decimalPlaces, label
}: TbnInputDecimalContainerProps): ReactElement {
    const [displayValue, setDisplayValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    // Format number with thousand separators and decimal places
    const formatNumber = (bigvalue: Big | undefined): string => {
        if (bigvalue === undefined) {
            return "";
        }
        const stringValue = bigvalue.toFixed(decimalPlaces);
        const [integerPart, decimalPart] = stringValue.split(".");
        const withThousandSeparators = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return decimalPart ? `${withThousandSeparators}.${decimalPart}` : withThousandSeparators;
    };

    // Sync with Mendix attribute value
    useEffect(() => {
        if (!isFocused) {
            if (decimalAttribute?.value !== undefined) {
                setDisplayValue(formatNumber(decimalAttribute.value));
            } else {
                setDisplayValue("");
            }
        }
    }, [decimalAttribute?.value, decimalPlaces, isFocused]);

    // Handle input changes
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = event.target.value;
        const unformatted = newValue.replace(/,/g, ""); // Remove thousand separators
        
        // Validate: numbers, decimal point only
        const regex = new RegExp(`^\\d*(\\.\\d{0,${decimalPlaces}})?$`);
        if (unformatted === "" || unformatted === "." || regex.test(unformatted)) {
            setDisplayValue(newValue);

            if (unformatted === "" || unformatted === ".") {
                decimalAttribute.setValue(undefined);
            } else {
                const numValue = parseFloat(unformatted);
                if (!isNaN(numValue)) {
                    decimalAttribute.setValue(new Big(numValue));
                }
            }
        }
    };

    const handleBlur = () => {
        setIsFocused(false);
    };
    
    const handleFocus = () => {
        setIsFocused(true);
    };

    return (
        <div>
            {label && <label>{label}</label>}<HelloWorldSample sampleText={sampleText}/>
            <input
                type="text"
                value={displayValue}
                onChange={handleChange}
                onBlur={handleBlur}
                onFocus={handleFocus}
                disabled={decimalAttribute?.readOnly}
            />
        </div>
    );
}
