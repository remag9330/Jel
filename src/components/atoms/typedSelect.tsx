import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useId } from "react";

export function TypedSelect<const T extends Record<string, string>>({
  label,
  value,
  entries,
  onChange,
}: {
  label: string;
  value: keyof T | undefined;
  entries: T;
  onChange: (newValue: keyof T) => void;
}) {
  const id = useId();

  return (
    <FormControl fullWidth>
      <InputLabel id={id}>{label}</InputLabel>
      <Select
        label={label}
        labelId={id}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value as keyof T)}
      >
        {Object.entries(entries).map(([value, label]) => (
          <MenuItem key={value} value={value}>
            {label as string}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
