import { useState } from "react";
import { Box, Button, CircularProgress, Typography, Pagination } from "@mui/material";
import { useRisks } from "../hooks/useRisks";
import { useAuth } from "../auth/useAuth";
import { RiskTable } from "../components/RiskTable";
import { RiskDialog } from "../components/RiskDialog";
import type { Risk } from "../types";

export default function RisksPage() {
  const { logout } = useAuth();
  const {
    risks,
    pages,
    loading,
    error,
    page,
    setPage,
    categories,
    createRisk,
    updateRisk,
    deleteRisk,
  } = useRisks(10);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Risk | null>(null);

  const handleOpenCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  const handleEdit = (risk: Risk) => {
    setEditing(risk);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setEditing(null);
    setOpen(false);
  };

  const handleSubmit = async (payload: {
    name: string;
    description: string;
    categoryId: string | null;
  }) => {
    if (editing) {
      await updateRisk(editing._id, payload);
    } else {
      await createRisk(payload);
    }
  };

  const handleDelete = (id: string) => {
    deleteRisk(id);
  };

  if (loading && !risks.length) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" mt={4}>
        Failed to load risks
      </Typography>
    );
  }

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Risks</Typography>
        <Button variant="outlined" onClick={logout}>
          Logout
        </Button>
      </Box>

      <Box mb={2}>
        <Button variant="contained" onClick={handleOpenCreate}>
          Create Risk
        </Button>
      </Box>

      <RiskTable risks={risks} onEdit={handleEdit} onDelete={handleDelete} />

      {pages > 1 && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={pages}
            page={page}
            onChange={(_, value) => setPage(value)}
          />
        </Box>
      )}

      <RiskDialog
        open={open}
        isEdit={Boolean(editing)}
        initial={editing ?? undefined}
        categories={categories}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
