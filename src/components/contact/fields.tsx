import { Check, ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const labelStyles = "mb-2 block text-sm font-medium";

const controlStyles =
  "w-full rounded-xl border border-line-strong bg-canvas px-4 py-[11px] text-base leading-[22px] text-fg transition-colors placeholder:text-faint hover:border-faint aria-invalid:border-danger";

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
};

function Hint({ children }: { children?: string }) {
  return children ? (
    <span className="font-normal text-faint"> {children}</span>
  ) : null;
}

function FieldLabel({ name, label, hint }: FieldProps) {
  return (
    <label htmlFor={name} className={labelStyles}>
      {label}
      <Hint>{hint}</Hint>
    </label>
  );
}

function FieldError({ name, error }: FieldProps) {
  return error ? (
    <p id={`${name}-error`} className="mt-2 text-sm text-danger">
      {error}
    </p>
  ) : null;
}

function controlProps({ name, optional, error }: FieldProps) {
  return {
    id: name,
    name,
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  };
}

export function TextField({
  name,
  label,
  hint,
  optional,
  error,
  ...props
}: FieldProps & ComponentProps<"input">) {
  const field = { name, label, hint, optional, error };
  return (
    <div>
      <FieldLabel {...field} />
      <input className={controlStyles} {...controlProps(field)} {...props} />
      <FieldError {...field} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  hint,
  optional,
  error,
  ...props
}: FieldProps & ComponentProps<"textarea">) {
  const field = { name, label, hint, optional, error };
  return (
    <div>
      <FieldLabel {...field} />
      <textarea
        rows={5}
        className={cn(controlStyles, "block resize-y")}
        {...controlProps(field)}
        {...props}
      />
      <FieldError {...field} />
    </div>
  );
}

type SelectFieldProps = { name: string; label: string; options: string[] };

export function SelectField({ name, label, options }: SelectFieldProps) {
  return (
    <div>
      <FieldLabel name={name} label={label} />
      <div className="relative">
        <select
          id={name}
          name={name}
          className={cn(controlStyles, "appearance-none pr-11")}
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          size={18}
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}

type ChipGroupProps = {
  name: string;
  legend: string;
  hint?: string;
  options: string[];
};

export function ChipGroup({ name, legend, hint, options }: ChipGroupProps) {
  return (
    <fieldset>
      <legend className={labelStyles}>
        {legend}
        <Hint>{hint}</Hint>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="group relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong px-[18px] py-2.5 text-sm leading-[22px] font-medium transition-colors hover:border-fg has-checked:border-accent has-checked:bg-accent has-checked:text-canvas has-focus-visible:outline-2 has-focus-visible:outline-offset-3"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              className="sr-only"
            />
            <Check
              aria-hidden
              size={15}
              strokeWidth={3}
              className="hidden group-has-checked:block"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
