import { useState } from "react";

export function useDialogState() {
  const [open, setOpen] = useState(false);

  const handleOpenDialog = () => {
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  return {
    open,
    handleOpenDialog,
    handleCloseDialog,
  };
}
