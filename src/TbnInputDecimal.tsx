import { ReactElement, createElement, useEffect, useRef, useState } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { TbnInputDecimalContainerProps } from "../typings/TbnInputDecimalProps";

import "./ui/TbnInputDecimal.css";
import Big from "big.js";

export function TbnInputDecimal({
    sampleText, decimalAttribute, decimalPlaces, label, onChangeAction, class: className
}: TbnInputDecimalContainerProps): ReactElement {
    const [displayValue, setDisplayValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Format number with thousand separators and decimal places
    const formatNumber = (bigvalue: Big | undefined): string => {
        if (bigvalue === undefined) { return ""; }
        const stringValue = bigvalue.toFixed(decimalPlaces);
        const [integerPart, decimalPart] = stringValue.split(".");
        const withThousandSeparators = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return decimalPart ? `${withThousandSeparators}.${decimalPart}` : withThousandSeparators;
    };

    // Calculate cursor position after formatting
    const calculateCursorPosition = (oldValue: string, newValue: string, oldCursorPos: number): number => {
        const commasBefore = (oldValue.slice(0, oldCursorPos).match(/,/g) || []).length;
        const commasAfter = (newValue.slice(0, oldCursorPos).match(/,/g) || []).length;
        return oldCursorPos + (commasAfter - commasBefore);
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
        const cursorPos = event.target.selectionStart || 0;
        const unformatted = newValue.replace(/,/g, ""); // Remove thousand separators
        
        // Validate: numbers, decimal point only
        const regex = new RegExp(`^\\-?\\d*(\\.\\d{0,${decimalPlaces}})?$`);
        if (unformatted === "" || unformatted === "." || regex.test(unformatted)) {
            const oldValue = displayValue;
            setDisplayValue(newValue);

            // Restore cursor position
            const newCursorPos = calculateCursorPosition(oldValue, newValue, cursorPos);
            requestAnimationFrame(() => {
                if (inputRef.current) {
                    inputRef.current.setSelectionRange(newCursorPos, newCursorPos);
                }
            });

            if (unformatted === "" || unformatted === ".") {
                decimalAttribute.setValue(undefined);
                if (onChangeAction?.execute) {
                    onChangeAction.execute();
                }
            } else {
                const numValue = parseFloat(unformatted);
                if (!isNaN(numValue)) {
                    decimalAttribute.setValue(new Big(numValue));
                    if (onChangeAction?.execute) {
                        onChangeAction.execute();
                    }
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

    // Get validation from Mendix
    const validationFeedback = decimalAttribute?.validation;
    const hasError = validationFeedback !== undefined;

    return (
        <div className={`tbn-input-decimal ${className || ""} ${hasError ? "has-error" : ""}`}>
            {label && <label className="tbn-input-decimal-label">{label}</label>}
            <HelloWorldSample sampleText={sampleText}/>
            <input
                ref={inputRef}
                type="text"
                value={displayValue}
                onChange={handleChange}
                onBlur={handleBlur}
                onFocus={handleFocus}
                className="tbn-input-decimal-input"
                disabled={decimalAttribute?.readOnly}
            />
            {hasError && (
                <div className="alert alert-danger mx-validation-message" role="alert">
                    {validationFeedback}
                </div>
            )}
        </div>
    );
}
