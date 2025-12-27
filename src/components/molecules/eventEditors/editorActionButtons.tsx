import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";

export function EditorActionButtons({
  isValid,
  completeButtonText,
  onComplete,
  onCancel,
}: {
  isValid: boolean;
  completeButtonText: string;
  onComplete: () => void;
  onCancel: () => void;
}) {
  return (
    <Grid container gap={1}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Button
          variant="contained"
          fullWidth
          disabled={!isValid}
          onClick={onComplete}
        >
          {completeButtonText}
        </Button>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Button variant="outlined" fullWidth onClick={onCancel}>
          Cancel
        </Button>
      </Grid>
    </Grid>
  );
}
