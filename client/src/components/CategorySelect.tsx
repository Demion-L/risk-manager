import { TextField } from "@mui/material";
import type { Category } from "../types";

type CategorySelectProps = {
  value: string;
  onChange: (value: string) => void;
  categories: Category[];
  fullWidth?: boolean;
  margin?: "dense" | "normal";
};

export function CategorySelect({
  value,
  onChange,
  categories,
  fullWidth = true,
  margin = "normal",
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
    >
      <option value="">No category</option>
      {categories.map((c) => (
        <option key={c._id} value={c._id}>
          {c.name}
        </option>
      ))}
    </TextField>
  );
}
