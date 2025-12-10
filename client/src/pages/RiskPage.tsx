import { useState, type FormEvent } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Pagination,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
} from "@mui/material";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_RISKS } from "../graphql/queries";
import { CREATE_RISK } from "../graphql/mutations";
import { useAuth } from "../auth/useAuth";

export type Risk = {
  _id: string;
  name: string;
  description: string;
  category?: {
    _id: string;
    name: string;
  };
};

export type GetRisksResponse = {
  risks: {
    items: Risk[];
    total: number;
  };
};


export default function RisksPage() {
  const { logout } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 10;

  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const { data, loading, error } = useQuery<GetRisksResponse>(GET_RISKS, {
    variables: { page, limit },
    fetchPolicy: "cache-and-network",
  });

  const [createRisk, { loading: creating }] = useMutation(CREATE_RISK, {
    refetchQueries: [
      {
        query: GET_RISKS,
        variables: { page, limit },
      },
    ],
  });


  if (loading && !data) {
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

  const risks = data?.risks.items ?? [];
  const total = data?.risks.total ?? 0;
  const pages = Math.ceil(total / limit);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    await createRisk({
      variables: {
        input: {
          name,
          description,
          categoryId: null, // we will add real categories later
        },
      },
    });

    setName("");
    setDescription("");
    setOpen(false);
  };

  return (
    <Box p={3}>

      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Risks</Typography>

        <Button variant="outlined" onClick={logout}>
          Logout
        </Button>
      </Box>

      <Box mb={2}>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Create Risk
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell width="200px">Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell width="200px">Category</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {risks.map((risk: Risk) => (
              <TableRow key={risk._id}>
                <TableCell>{risk.name}</TableCell>
                <TableCell>{risk.description}</TableCell>
                <TableCell>{risk.category?.name ?? "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {pages > 1 && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={pages}
            page={page}
            onChange={(_, value) => setPage(value)}
          />
        </Box>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Create Risk</DialogTitle>

        <form onSubmit={handleCreate}>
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
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={!name.trim() || creating}
            >
              {creating ? "Creating..." : "Create"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
