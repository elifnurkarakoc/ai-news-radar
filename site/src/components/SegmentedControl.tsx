import { useId } from "react";
import styles from "./SegmentedControl.module.css";

export interface SegmentOption<Value extends string> {
  value: Value;
  label: string;
}

interface SegmentedControlProps<Value extends string> {
  legend: string;
  options: ReadonlyArray<SegmentOption<Value>>;
  selectedValue: Value;
  onChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({ legend, options, selectedValue, onChange }: SegmentedControlProps<Value>) {
  const radioGroupName = useId();
  return (
    <fieldset className={styles.switcher}>
      <legend className="visually-hidden">{legend}</legend>
      <div className={styles.segments}>
        {options.map((option) => (
          <label key={option.value} className={styles.segment}>
            <input
              className={styles.radio}
              type="radio"
              name={radioGroupName}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className={styles.segmentLabel}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
