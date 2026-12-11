import { Box, Button, CircularProgress, Typography, Pagination } from "@mui/material";
import { useRisks } from "../hooks/useRisks";
import { useEditState } from "../hooks/useEditState";
import { useAuth } from "../auth/useAuth";
import { PageNav } from "../components/PageNav";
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

  const { open, editing, handleOpenCreate, handleEdit, handleClose } =
    useEditState<Risk>();

  const handleSubmit = async (payload: {
    name: string;
    description: string;
    categoryId: string;
  }) => {
    if (editing) {
      await updateRisk(editing, payload);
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
      <PageNav currentPage="risks" onLogout={logout} />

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
        key={editing?.id ?? "new"}
        open={open}
        isEdit={Boolean(editing)}
        initial={editing ?? undefined}
        categories={categories}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
