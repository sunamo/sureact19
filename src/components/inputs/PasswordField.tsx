import { useState } from "react";
import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export type PasswordFieldProps = Omit<TextFieldProps, "type"> & {
  /** Tooltip and accessible label of the eye button while the text is hidden. */
  showLabel?: string;
  /** Tooltip and accessible label of the eye button while the text is visible. */
  hideLabel?: string;
};

/** Password (or secret) text field with an eye button that reveals and hides the typed text. */
export function PasswordField({ showLabel = "Show password", hideLabel = "Hide password", slotProps, ...rest }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const label = visible ? hideLabel : showLabel;
  const inputSlot = typeof slotProps?.input === "object" ? slotProps.input : {};
  return (
    <TextField
      {...rest}
      type={visible ? "text" : "password"}
      slotProps={{
        ...slotProps,
        input: {
          ...inputSlot,
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title={label}>
                <IconButton
                  size="small"
                  edge="end"
                  aria-label={label}
                  onClick={() => setVisible((v) => !v)}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  {visible ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
