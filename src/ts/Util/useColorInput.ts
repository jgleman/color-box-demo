import { useState } from "react";
import { Color, parseColor } from "@jgleman/color-box";

interface ColorInput {
  /** The text as typed, valid or not. */
  input: string;
  /** The last valid text, which `color` was parsed from. */
  validInput: string;
  /** The last valid color, so sliders keep their place during typing. */
  color: Color;
  isValid: boolean;
  updateInput: (value: string) => void;
}

/**
 * Tracks a typed color alongside the last valid one. `onNewColor` runs only when
 * the valid color changes, so a typo that gets corrected doesn't trigger it.
 */
function useColorInput(
  initial: string,
  onNewColor: () => void = () => {},
): ColorInput {
  const [input, setInput] = useState(initial);
  const [validInput, setValidInput] = useState(initial);

  function updateInput(value: string): void {
    setInput(value);
    if (value === validInput || parseColor(value) === null) return;
    setValidInput(value);
    onNewColor();
  }

  return {
    input,
    validInput,
    color: new Color(validInput),
    isValid: input === validInput,
    updateInput,
  };
}

export default useColorInput;
