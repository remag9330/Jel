import { Box, Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

type AddNewEventButtonProps = {
  onClick: () => void;
};

export function AddNewEventButton({ onClick }: AddNewEventButtonProps) {
  return (
    <Box
      sx={(theme) => ({
        position: "fixed",
        bottom: theme.spacing(1),
        right: theme.spacing(1),
      })}
    >
      <Fab color="primary" aria-label="Add new event" onClick={onClick}>
        <AddIcon />
      </Fab>
    </Box>
  );
}
