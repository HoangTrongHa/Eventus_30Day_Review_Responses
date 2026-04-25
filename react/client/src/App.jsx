import { useState } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  FormLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";
const MIN_SHORT_TEXT = 2;
const MIN_LONG_TEXT = 10;
const MAX_LONG_TEXT = 2000;

const confidenceOptions = [
  "Rất confident - có thể làm độc lập",
  "Khá confident - cần support đôi khi",
  "Bình thường - vẫn đang học hỏi",
  "Chưa confident - cần guidance nhiều"
];

const teamOptions = [
  "Team Production (Quay/Chụp)",
  "Team Dựng phim",
  "Account/Business Development",
  "Marketing",
  "Không có team nào khác"
];

const initialFormData = {
  fullName: "",
  position: "",
  manager: "",
  startDate: "",
  q5_learnings: "",
  q6_goodTasks: "",
  q7_hardTasks: "",
  q8_confidence: "",
  q9_bestThing: "",
  q10_commonDifficulties: "",
  q11_improvementIdeas: "",
  q12_eventusDifference: "",
  q13_questionedProcess: "",
  q14_firstStory: "",
  q15_expectationGap: "",
  q16_partnerImpression: "",
  q17_customerWish: "",
  q18_nextSkill: "",
  q19_interestedTeams: [],
  q20_next60Days: "",
  q21_otherSharing: ""
};

const validators = {
  fullName: (value) => {
    const text = normalizeText(value);
    if (!text) return "Họ tên là trường bắt buộc.";
    if (text.length < MIN_SHORT_TEXT) return "Họ tên cần ít nhất 2 ký tự.";
    return "";
  },
  position: (value) => {
    const text = normalizeText(value);
    if (!text) return "Vị trí là trường bắt buộc.";
    if (text.length < MIN_SHORT_TEXT) return "Vị trí cần ít nhất 2 ký tự.";
    return "";
  },
  manager: (value) => {
    const text = normalizeText(value);
    if (!text) return "Manager trực tiếp là trường bắt buộc.";
    if (text.length < MIN_SHORT_TEXT) return "Manager trực tiếp cần ít nhất 2 ký tự.";
    return "";
  },
  startDate: (value) => {
    const text = normalizeText(value);
    if (!text) return "Ngày bắt đầu là trường bắt buộc.";
    const parsed = dayjs(text, "YYYY-MM-DD", true);
    if (!parsed.isValid()) return "Ngày bắt đầu không hợp lệ.";
    if (parsed.isAfter(dayjs(), "day")) return "Ngày bắt đầu không thể ở tương lai.";
    return "";
  },
  q5_learnings: (value) => validateRequiredLongText(value, "Câu 5"),
  q6_goodTasks: (value) => validateRequiredLongText(value, "Câu 6"),
  q7_hardTasks: (value) => validateRequiredLongText(value, "Câu 7"),
  q8_confidence: (value) => {
    if (!normalizeText(value)) return "Câu 8 là trường bắt buộc.";
    if (!confidenceOptions.includes(value)) return "Giá trị confidence không hợp lệ.";
    return "";
  },
  q9_bestThing: (value) => validateRequiredLongText(value, "Câu 9"),
  q10_commonDifficulties: (value) => validateOptionalLongText(value),
  q11_improvementIdeas: (value) => validateOptionalLongText(value),
  q12_eventusDifference: (value) => validateOptionalLongText(value),
  q13_questionedProcess: (value) => validateOptionalLongText(value),
  q14_firstStory: (value) => validateOptionalLongText(value),
  q15_expectationGap: (value) => validateOptionalLongText(value),
  q16_partnerImpression: (value) => validateOptionalLongText(value),
  q17_customerWish: (value) => validateOptionalLongText(value),
  q18_nextSkill: (value) => validateRequiredLongText(value, "Câu 18"),
  q20_next60Days: (value) => validateRequiredLongText(value, "Câu 20"),
  q21_otherSharing: (value) => validateOptionalLongText(value)
};

function normalizeText(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

function validateRequiredLongText(value, label) {
  const text = normalizeText(value);
  if (!text) return `${label} là trường bắt buộc.`;
  if (text.length < MIN_LONG_TEXT) return `${label} cần ít nhất ${MIN_LONG_TEXT} ký tự.`;
  if (text.length > MAX_LONG_TEXT) return `Nội dung quá dài (tối đa ${MAX_LONG_TEXT} ký tự).`;
  return "";
}

function validateOptionalLongText(value) {
  const text = normalizeText(value);
  if (!text) return "";
  if (text.length > MAX_LONG_TEXT) return `Nội dung quá dài (tối đa ${MAX_LONG_TEXT} ký tự).`;
  return "";
}

function validateForm(data) {
  const nextErrors = {};
  Object.keys(validators).forEach((key) => {
    const message = validators[key](data[key], data);
    if (message) {
      nextErrors[key] = message;
    }
  });
  return nextErrors;
}

function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const inputSize = isMobile ? "small" : "medium";
  const choiceSx = {
    m: 0,
    px: 1,
    py: 0.5,
    borderRadius: 1.5,
    border: "1px solid",
    borderColor: "divider",
    alignItems: "flex-start"
  };

  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const validateAndSetField = (key, nextData, forceTouched = false) => {
    const shouldValidate = forceTouched || touched[key];
    if (!shouldValidate || !validators[key]) return;

    const message = validators[key](nextData[key], nextData);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
  };

  const handleChange = (key, value) => {
    const markTouched = !touched[key];
    if (markTouched) {
      setTouched((prev) => ({ ...prev, [key]: true }));
    }

    setFormData((prev) => {
      const nextData = { ...prev, [key]: value };
      validateAndSetField(key, nextData, true);
      return nextData;
    });
  };

  const handleBlur = (key) => {
    if (!touched[key]) {
      setTouched((prev) => ({ ...prev, [key]: true }));
    }
    const nextData = formData;
    validateAndSetField(key, nextData, true);
  };

  const handleTeamToggle = (team) => {
    setFormData((prev) => {
      const exists = prev.q19_interestedTeams.includes(team);
      const next = exists
        ? prev.q19_interestedTeams.filter((item) => item !== team)
        : [...prev.q19_interestedTeams, team];
      return { ...prev, q19_interestedTeams: next };
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const allTouched = Object.keys(validators).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState("error");
      setSubmitMessage("Vui lòng kiểm tra lại các trường đang báo lỗi.");
      return;
    }

    setSubmitState("submitting");
    setSubmitMessage("");

    try {
      if (!GOOGLE_SCRIPT_URL) {
        throw new Error("Thiếu cấu hình VITE_GOOGLE_SCRIPT_URL.");
      }

      const submission = {
        id: `EVT-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        responses: formData
      };

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(submission)
      });

      if (!response.ok) {
        throw new Error(`Gửi form thất bại (${response.status}).`);
      }

      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (payload.ok === false) {
        throw new Error(payload.error || "Google Apps Script từ chối dữ liệu.");
      }

      const finalRowNumber = payload.rowNumber ?? "";
      setFormData(initialFormData);
      setErrors({});
      setTouched({});
      setSubmitState("idle");
      setSubmitMessage("");

      const query = new URLSearchParams({
        id: submission.id,
        row: String(finalRowNumber)
      });
      navigate(`/success?${query.toString()}`);
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(error.message);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 2, md: 6 }, pb: { xs: 12, md: 6 }, px: { xs: 1.25, sm: 2, md: 3 } }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, md: 4 },
            borderRadius: 4,
            background: "linear-gradient(120deg, #1e3a8a 0%, #1d4ed8 52%, #0f766e 100%)",
            color: "white",
            mb: { xs: 2, md: 3 }
          }}
        >
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight={800} gutterBottom>
            EVENTUS - Bài Thu Hoạch 30 Ngày
          </Typography>
          <Typography sx={{ opacity: 0.95, fontSize: { xs: 14, md: 16 } }}>
            Chia sẻ trải nghiệm và góc nhìn của bạn sau 30 ngày đầu tiên tại Eventus.
          </Typography>
          <Alert
            severity="info"
            sx={{
              mt: 1.5,
              bgcolor: "rgba(255,255,255,0.15)",
              color: "white",
              fontSize: { xs: 13, md: 14 },
              "& .MuiAlert-icon": { color: "white" }
            }}
          >
            Đây là cơ hội để công ty học hỏi từ góc nhìn fresh của bạn. Hãy chia sẻ thẳng thắn để
            Eventus phát triển tốt hơn.
          </Alert>
        </Paper>

        <Box component="form" onSubmit={onSubmit}>
          <SectionCard title="👤 Thông tin cơ bản" isMobile={isMobile}>
            {isMobile ? (
              <Stack spacing={1.25}>
                <TextField
                  label="Họ tên"
                  required
                  size={inputSize}
                  fullWidth
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  onBlur={() => handleBlur("fullName")}
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName || " "}
                />
                <TextField
                  label="Vị trí"
                  required
                  size={inputSize}
                  fullWidth
                  value={formData.position}
                  onChange={(e) => handleChange("position", e.target.value)}
                  onBlur={() => handleBlur("position")}
                  error={Boolean(errors.position)}
                  helperText={errors.position || " "}
                />
                <TextField
                  label="Manager trực tiếp"
                  required
                  size={inputSize}
                  fullWidth
                  value={formData.manager}
                  onChange={(e) => handleChange("manager", e.target.value)}
                  onBlur={() => handleBlur("manager")}
                  error={Boolean(errors.manager)}
                  helperText={errors.manager || " "}
                />
                <DatePicker
                  label="Ngày bắt đầu"
                  value={formData.startDate ? dayjs(formData.startDate, "YYYY-MM-DD", true) : null}
                  onChange={(newValue) => {
                    const nextValue =
                      newValue && dayjs(newValue).isValid()
                        ? dayjs(newValue).format("YYYY-MM-DD")
                        : "";
                    handleChange("startDate", nextValue);
                  }}
                  disableFuture
                  slotProps={{
                    textField: {
                      required: true,
                      size: inputSize,
                      fullWidth: true,
                      onBlur: () => handleBlur("startDate"),
                      error: Boolean(errors.startDate),
                      helperText: errors.startDate || " "
                    }
                  }}
                />
              </Stack>
            ) : (
              <Grid container spacing={{ xs: 1.25, md: 2 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Họ tên"
                    required
                    size={inputSize}
                    fullWidth
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    onBlur={() => handleBlur("fullName")}
                    error={Boolean(errors.fullName)}
                    helperText={errors.fullName || " "}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Vị trí"
                    required
                    size={inputSize}
                    fullWidth
                    value={formData.position}
                    onChange={(e) => handleChange("position", e.target.value)}
                    onBlur={() => handleBlur("position")}
                    error={Boolean(errors.position)}
                    helperText={errors.position || " "}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Manager trực tiếp"
                    required
                    size={inputSize}
                    fullWidth
                    value={formData.manager}
                    onChange={(e) => handleChange("manager", e.target.value)}
                    onBlur={() => handleBlur("manager")}
                    error={Boolean(errors.manager)}
                    helperText={errors.manager || " "}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <DatePicker
                    label="Ngày bắt đầu"
                    value={formData.startDate ? dayjs(formData.startDate, "YYYY-MM-DD", true) : null}
                    onChange={(newValue) => {
                      const nextValue =
                        newValue && dayjs(newValue).isValid()
                          ? dayjs(newValue).format("YYYY-MM-DD")
                          : "";
                      handleChange("startDate", nextValue);
                    }}
                    disableFuture
                    slotProps={{
                      textField: {
                        required: true,
                        size: inputSize,
                        fullWidth: true,
                        onBlur: () => handleBlur("startDate"),
                        error: Boolean(errors.startDate),
                        helperText: errors.startDate || " "
                      }
                    }}
                  />
                </Grid>
              </Grid>
            )}
          </SectionCard>

          <SectionCard title="🌟 Journey của em (40%)" isMobile={isMobile}>
            <Stack spacing={2}>
              <MultiLineField
                label="5. Ba điều em học được nhiều nhất trong 30 ngày qua?"
                required
                value={formData.q5_learnings}
                onChange={(v) => handleChange("q5_learnings", v)}
                onBlur={() => handleBlur("q5_learnings")}
                errorMessage={errors.q5_learnings}
              />
              <MultiLineField
                label="6. Task nào em thấy mình làm tốt?"
                required
                value={formData.q6_goodTasks}
                onChange={(v) => handleChange("q6_goodTasks", v)}
                onBlur={() => handleBlur("q6_goodTasks")}
                errorMessage={errors.q6_goodTasks}
              />
              <MultiLineField
                label="7. Task nào còn khó khăn?"
                required
                value={formData.q7_hardTasks}
                onChange={(v) => handleChange("q7_hardTasks", v)}
                onBlur={() => handleBlur("q7_hardTasks")}
                errorMessage={errors.q7_hardTasks}
              />
              <FormControl error={Boolean(errors.q8_confidence)} required>
                <FormLabel>8. Em có cảm thấy confident với công việc hiện tại không?</FormLabel>
                <RadioGroup
                  value={formData.q8_confidence}
                  onChange={(e) => handleChange("q8_confidence", e.target.value)}
                  onBlur={() => handleBlur("q8_confidence")}
                  sx={{ gap: 1 }}
                >
                  {confidenceOptions.map((option) => (
                    <FormControlLabel
                      key={option}
                      value={option}
                      control={<Radio />}
                      label={option}
                      sx={choiceSx}
                    />
                  ))}
                </RadioGroup>
                <FormHelperText>{errors.q8_confidence || " "}</FormHelperText>
              </FormControl>
            </Stack>
          </SectionCard>

          <SectionCard title="👀 Quan sát xung quanh (35%)" isMobile={isMobile}>
            <Stack spacing={2}>
              <MultiLineField
                label="9. Điều gì em thấy hay nhất ở cách làm việc của Eventus?"
                required
                value={formData.q9_bestThing}
                onChange={(v) => handleChange("q9_bestThing", v)}
                onBlur={() => handleBlur("q9_bestThing")}
                errorMessage={errors.q9_bestThing}
              />
              <MultiLineField
                label="10. Có việc gì em thấy mọi người hay gặp khó khăn không?"
                value={formData.q10_commonDifficulties}
                onChange={(v) => handleChange("q10_commonDifficulties", v)}
                onBlur={() => handleBlur("q10_commonDifficulties")}
                errorMessage={errors.q10_commonDifficulties}
              />
              <MultiLineField
                label="11. Em có ý tưởng nhỏ nào để làm việc dễ dàng hơn không?"
                value={formData.q11_improvementIdeas}
                onChange={(v) => handleChange("q11_improvementIdeas", v)}
                onBlur={() => handleBlur("q11_improvementIdeas")}
                errorMessage={errors.q11_improvementIdeas}
              />
            </Stack>
          </SectionCard>

          <SectionCard title="👁️ Fresh Eyes Questions" isMobile={isMobile}>
            <Stack spacing={2}>
              <MultiLineField
                label="12. Điều gì em thấy Eventus làm khác so với những chỗ em từng biết/nghe?"
                value={formData.q12_eventusDifference}
                onChange={(v) => handleChange("q12_eventusDifference", v)}
                onBlur={() => handleBlur("q12_eventusDifference")}
                errorMessage={errors.q12_eventusDifference}
              />
              <MultiLineField
                label="13. Có điều gì em nghĩ 'sao lại làm như vậy nhỉ?' trong 30 ngày qua không?"
                value={formData.q13_questionedProcess}
                onChange={(v) => handleChange("q13_questionedProcess", v)}
                onBlur={() => handleBlur("q13_questionedProcess")}
                errorMessage={errors.q13_questionedProcess}
              />
              <MultiLineField
                label="14. Nếu bạn em hỏi về Eventus, em sẽ kể điều gì đầu tiên?"
                value={formData.q14_firstStory}
                onChange={(v) => handleChange("q14_firstStory", v)}
                onBlur={() => handleBlur("q14_firstStory")}
                errorMessage={errors.q14_firstStory}
              />
              <MultiLineField
                label="15. Có thứ gì em mong đợi sẽ có nhưng không thấy, hoặc ngược lại?"
                value={formData.q15_expectationGap}
                onChange={(v) => handleChange("q15_expectationGap", v)}
                onBlur={() => handleBlur("q15_expectationGap")}
                errorMessage={errors.q15_expectationGap}
              />
            </Stack>
          </SectionCard>

          <SectionCard title="🎯 Nhìn từ bên ngoài vào" isMobile={isMobile}>
            <Stack spacing={2}>
              <MultiLineField
                label="16. Theo em, khách hàng/đối tác sẽ ấn tượng gì nhất khi làm việc với Eventus?"
                value={formData.q16_partnerImpression}
                onChange={(v) => handleChange("q16_partnerImpression", v)}
                onBlur={() => handleBlur("q16_partnerImpression")}
                errorMessage={errors.q16_partnerImpression}
              />
              <MultiLineField
                label="17. Có điều gì em thấy 'nếu em là khách hàng thì em sẽ muốn...' không?"
                value={formData.q17_customerWish}
                onChange={(v) => handleChange("q17_customerWish", v)}
                onBlur={() => handleBlur("q17_customerWish")}
                errorMessage={errors.q17_customerWish}
              />
            </Stack>
          </SectionCard>

          <SectionCard title="🚀 Next Steps (25%)" isMobile={isMobile}>
            <Stack spacing={2}>
              <MultiLineField
                label="18. Em muốn học skill gì tiếp theo?"
                required
                value={formData.q18_nextSkill}
                onChange={(v) => handleChange("q18_nextSkill", v)}
                onBlur={() => handleBlur("q18_nextSkill")}
                errorMessage={errors.q18_nextSkill}
              />
              <FormControl>
                <FormLabel>19. Có team nào em muốn tìm hiểu thêm không?</FormLabel>
                <FormGroup sx={{ gap: 1 }}>
                  {teamOptions.map((team) => (
                    <FormControlLabel
                      key={team}
                      control={
                        <Checkbox
                          checked={formData.q19_interestedTeams.includes(team)}
                          onChange={() => handleTeamToggle(team)}
                        />
                      }
                      label={team}
                      sx={choiceSx}
                    />
                  ))}
                </FormGroup>
              </FormControl>
              <MultiLineField
                label="20. 60 ngày tới em mong muốn gì?"
                required
                value={formData.q20_next60Days}
                onChange={(v) => handleChange("q20_next60Days", v)}
                onBlur={() => handleBlur("q20_next60Days")}
                errorMessage={errors.q20_next60Days}
              />
              <MultiLineField
                label="21. Có điều gì khác em muốn chia sẻ không?"
                value={formData.q21_otherSharing}
                onChange={(v) => handleChange("q21_otherSharing", v)}
                onBlur={() => handleBlur("q21_otherSharing")}
                errorMessage={errors.q21_otherSharing}
              />
            </Stack>
          </SectionCard>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.75, md: 3 },
              borderRadius: 4,
              border: "1px solid",
              borderColor: "divider",
              background: "linear-gradient(120deg, rgba(30,58,138,0.07), rgba(244,114,182,0.06))",
              position: { xs: "sticky", md: "static" },
              bottom: { xs: 8, md: "auto" },
              zIndex: { xs: 3, md: "auto" },
              backdropFilter: "blur(8px)"
            }}
          >
            <Stack spacing={1.5} alignItems={isMobile ? "stretch" : "center"}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<SendRoundedIcon />}
                disabled={submitState === "submitting"}
                fullWidth={isMobile}
              >
                {submitState === "submitting" ? "Đang gửi..." : "GỬI BÀI THU HOẠCH"}
              </Button>
              <Typography variant="body2" color="text.secondary">
                Sau khi gửi, manager sẽ schedule meeting 1-1 với bạn trong vòng 3-5 ngày.
              </Typography>
              {submitState === "error" && submitMessage ? (
                <Alert severity="error" sx={{ width: "100%" }}>
                  {submitMessage}
                </Alert>
              ) : null}
            </Stack>
          </Paper>
        </Box>
      </Container>
    </LocalizationProvider>
  );
}

function MultiLineField({ label, required, value, onChange, onBlur, errorMessage }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <TextField
      label={label}
      multiline
      size={isMobile ? "small" : "medium"}
      minRows={isMobile ? 3 : 4}
      required={required}
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      error={Boolean(errorMessage)}
      helperText={errorMessage || " "}
    />
  );
}

function SectionCard({ title, children, isMobile = false }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.5, md: 3 },
        mb: { xs: 1.5, md: 2.5 },
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider"
      }}
    >
      <Typography variant={isMobile ? "subtitle1" : "h6"} fontWeight={800} mb={{ xs: 1.25, md: 2 }}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

export default App;
