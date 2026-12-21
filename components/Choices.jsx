import { swatchBackground } from "@/data/colors";

// Both are radio buttons underneath, so they work with a keyboard and screen readers.
// The parent owns the chosen value and passes it down ("controlled" inputs).

export function ButtonChoices({ label, name, options, value, onChange, hideLabel }) {
  return (
    <fieldset aria-label={hideLabel ? label : undefined}>
      {!hideLabel && <legend>{label}</legend>}
      <div className="button-choices">
        {options.map((option) => (
          <label key={option.id}>
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ColorChoices({ label, name, colors, value, onChange, hideLabel }) {
  return (
    <fieldset aria-label={hideLabel ? label : undefined}>
      {!hideLabel && (
        <legend>
          {label}: <span>{value}</span>
        </legend>
      )}
      <div className="color-choices">
        {colors.map((color) => (
          <label key={color.name} title={color.name} style={{ background: swatchBackground(color) }}>
            <input
              type="radio"
              name={name}
              value={color.name}
              aria-label={color.name}
              checked={value === color.name}
              onChange={() => onChange(color.name)}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
