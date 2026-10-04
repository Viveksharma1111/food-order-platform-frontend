import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";
import { MenuItem, TextField, type TextFieldProps } from "@mui/material";

interface FormSelectFieldProps<T extends FieldValues> extends Omit<TextFieldProps, "name" | "select"> {
  control: Control<T>;
  name: Path<T>;
  options: ReadonlyArray<{ value: string; label: string }>;
}

export function FormSelectField<T extends FieldValues>({ control, name, options, ...props }: FormSelectFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField {...props} {...field} select error={Boolean(fieldState.error)} helperText={fieldState.error?.message ?? props.helperText}>
          {options.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
        </TextField>
      )}
    />
  );
}
