import { TextField } from "@mui/material";
import type { Category } from "../types";

type CategorySelectProps = {
  value: string;
  onChange: (value: string) => void;
  categories: Category[];
  fullWidth?: boolean;
  margin?: "dense" | "normal";
  disabled?: boolean;
};

export function CategorySelect({
  value,
  onChange,
  categories,
  fullWidth = true,
  margin = "normal",
  disabled = false,
}: CategorySelectProps) {
  return (
    <TextField
      select
      label="Category"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      SelectProps={{ native: true }}
      fullWidth={fullWidth}
      margin={margin}
      disabled={disabled}
    >
      <option value="">Select category</option>
      {categories.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </TextField>
  );
}
