import { type FormEvent, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Button,
} from "@mui/material";
import { CategorySelect } from "./CategorySelect";
import type { Category, Risk } from "../types";

type RiskDialogProps = {
  open: boolean;
  isEdit: boolean;
  initial?: Risk;
  categories: Category[];
  onClose: () => void;
  onSubmit: (payload: {
    name: string;
    description: string;
    categoryId: string;
  }) => Promise<void>;
};

export function RiskDialog({
  open,
  isEdit,
  initial,
  categories,
  onClose,
  onSubmit,
}: RiskDialogProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [categoryId, setCategoryId] = useState(initial?.category?.id ?? "");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || (!isEdit && !categoryId)) return;

    await onSubmit({
      name,
      description,
      categoryId,
    });

    setName("");
    setDescription("");
    setCategoryId("");
    onClose();
  };

  const handleClose = () => {
    setName("");
    setDescription("");
    setCategoryId("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? "Edit Risk" : "Create Risk"}</DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              autoFocus
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />

            <CategorySelect
              value={categoryId}
              onChange={setCategoryId}
              categories={categories}
              margin="dense"
              disabled={isEdit}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!name.trim() || (!isEdit && !categoryId)}>
            {isEdit ? "Save" : "Create"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
