import { useState } from "react";
import { useDialogState } from "./useDialogState";

export function useEditState<T extends { _id: string }>(
  initialItem: T | null = null
) {
  const { open, handleOpenDialog, handleCloseDialog } = useDialogState();
  const [editing, setEditing] = useState<T | null>(initialItem);

  const handleOpenCreate = () => {
    setEditing(null);
    handleOpenDialog();
  };

  const handleEdit = (item: T) => {
    setEditing(item);
    handleOpenDialog();
  };

  const handleClose = () => {
    setEditing(null);
    handleCloseDialog();
  };

  return {
    open,
    editing,
    handleOpenCreate,
    handleEdit,
    handleClose,
  };
}
