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
import type { Risk } from "../types";

type RiskTableProps = {
  risks: Risk[];
  onEdit: (risk: Risk) => void;
  onDelete: (id: string) => void;
};

export function RiskTable({ risks, onEdit, onDelete }: RiskTableProps) {
  const handleDelete = (id: string) => {
    if (!confirm("Are you sure?")) return;
    onDelete(id);
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell width="200px">Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell width="200px">Category</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Edit</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {risks.map((risk) => (
            <TableRow key={risk.id}>
              <TableCell>{risk.name}</TableCell>
              <TableCell>{risk.description}</TableCell>
              <TableCell>{risk.category?.name ?? "-"}</TableCell>
              <TableCell>{risk.status}</TableCell>
              <TableCell>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => onEdit(risk)}
                >
                  Edit
                </Button>
              </TableCell>
              <TableCell>
                <Button
                  size="small"
                  color="error"
                  variant="outlined"
                  onClick={() => handleDelete(risk.id)}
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
