import { Link as RouterLink, useLocation } from "react-router-dom";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";

function SuccessPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const submissionId = params.get("id") || "";
  const row = params.get("row") || "";

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 3, md: 10 }, px: { xs: 1.25, sm: 2 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.25, md: 4 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          textAlign: "center"
        }}
      >
        <Stack spacing={2} alignItems="center">
          <Box
            sx={{
              width: { xs: 68, md: 84 },
              height: { xs: 68, md: 84 },
              borderRadius: "50%",
              bgcolor: "success.light",
              color: "success.dark",
              display: "grid",
              placeItems: "center"
            }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: { xs: 42, md: 52 } }} />
          </Box>
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight={800}>
            Gửi thành công
          </Typography>
          <Typography color="text.secondary">
            Dữ liệu đã được lưu lên Google Sheet.
          </Typography>
          {row ? (
            <Typography variant="body2" color="text.secondary">
              Mã dòng trong sheet: <strong>{row}</strong>
            </Typography>
          ) : null}
          {submissionId ? (
            <Typography variant="body2" color="text.secondary">
              Mã phản hồi: <strong>{submissionId}</strong>
            </Typography>
          ) : null}
          <Button component={RouterLink} to="/" variant="contained" size="large" fullWidth={isMobile}>
            Gửi thêm phản hồi khác
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default SuccessPage;
