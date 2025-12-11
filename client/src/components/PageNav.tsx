import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

type PageNavProps = {
  currentPage: "risks" | "categories";
  onLogout: () => void;
};

export function PageNav({ currentPage, onLogout }: PageNavProps) {
  const navigate = useNavigate();

  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
      <Box display="flex" gap={1}>
        <Button
          variant={currentPage === "risks" ? "contained" : "outlined"}
          onClick={() => navigate("/risks")}
        >
          Risks
        </Button>
        <Button
          variant={currentPage === "categories" ? "contained" : "outlined"}
          onClick={() => navigate("/categories")}
        >
          Categories
        </Button>
      </Box>
      <Button variant="outlined" onClick={onLogout}>
        Logout
      </Button>
    </Box>
  );
}
