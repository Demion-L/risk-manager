import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useCategories } from "../hooks/useCategories";
import { useDialogState } from "../hooks/useDialogState";
import { useAuth } from "../auth/useAuth";
import { CategoryTable } from "../components/CategoryTable";
import { CategoryDialog } from "../components/CategoryDialog";

export default function CategoriesPage() {
  const { logout } = useAuth();
  const { categories, loading, error, createCategory, deleteCategory } =
    useCategories();

  const { open, handleOpenDialog, handleCloseDialog } = useDialogState();

  const handleSubmit = async (payload: { name: string }) => {
    await createCategory(payload);
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
  };

  if (loading && !categories.length) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" mt={4}>
        Failed to load categories
      </Typography>
    );
  }

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Categories</Typography>
        <Button variant="outlined" onClick={logout}>
          Logout
        </Button>
      </Box>

      <Box mb={2}>
        <Button variant="contained" onClick={handleOpenDialog}>
          Create Category
        </Button>
      </Box>

      <CategoryTable categories={categories} onDelete={handleDelete} />

      <CategoryDialog
        open={open}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
