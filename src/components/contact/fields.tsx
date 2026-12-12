import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-xl border border-line-strong bg-canvas px-4 py-3 text-base text-fg transition-colors placeholder:text-faint hover:border-faint aria-invalid:border-danger";

type FieldProps = {
  name: string;
  label: string;
  optional?: boolean;
  error?: string;
};

function FieldLabel({ name, label, optional }: FieldProps) {
  return (
    <label htmlFor={name} className="mb-2 block text-[15px] font-medium">
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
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
  optional,
  error,
  ...props
}: FieldProps & ComponentProps<"input">) {
  const field = { name, label, optional, error };
  return (
    <div>
      <FieldLabel {...field} />
      <input className={control} {...controlProps(field)} {...props} />
      <FieldError {...field} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  optional,
  error,
  ...props
}: FieldProps & ComponentProps<"textarea">) {
  const field = { name, label, optional, error };
  return (
    <div>
      <FieldLabel {...field} />
      <textarea
        rows={5}
        className={cn(control, "block resize-y")}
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
          className={cn(control, "appearance-none pr-11")}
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

type ChipGroupProps = { name: string; legend: string; options: string[] };

export function ChipGroup({ name, legend, options }: ChipGroupProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-[15px] font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label
            key={option}
            className="relative cursor-pointer rounded-full border border-line-strong px-5 py-2.5 text-[15px] leading-[22px] text-secondary transition-colors hover:border-fg hover:text-fg has-checked:border-fg has-checked:bg-fg has-checked:text-canvas has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
