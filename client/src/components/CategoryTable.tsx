import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Button,
} from "@mui/material";
import type { Category } from "../types";

type CategoryTableProps = {
  categories: Category[];
  onDelete: (id: string) => void;
};

export function CategoryTable({ categories, onDelete }: CategoryTableProps) {
  const handleDelete = (id: string) => {
    if (!confirm("Delete category?")) return;
    onDelete(id);
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell width="300px">Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Created by</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {categories.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.description}</TableCell>
              <TableCell>{c.createdBy}</TableCell>
              <TableCell>
                <Button
                  size="small"
                  color="error"
                  variant="outlined"
                  onClick={() => handleDelete(c.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
