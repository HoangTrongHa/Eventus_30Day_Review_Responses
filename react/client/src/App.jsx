import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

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

const requiredFields = [
  { key: "fullName", label: "Họ tên" },
  { key: "position", label: "Vị trí" },
  { key: "manager", label: "Manager trực tiếp" },
  { key: "startDate", label: "Ngày bắt đầu" },
  { key: "q5_learnings", label: "Câu 5" },
  { key: "q6_goodTasks", label: "Câu 6" },
  { key: "q7_hardTasks", label: "Câu 7" },
  { key: "q8_confidence", label: "Câu 8" },
  { key: "q9_bestThing", label: "Câu 9" },
  { key: "q18_nextSkill", label: "Câu 18" },
  { key: "q20_next60Days", label: "Câu 20" }
];

function isEmpty(value) {
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  return !String(value ?? "").trim();
}

function App() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const missingRequired = useMemo(
    () => requiredFields.filter((field) => isEmpty(formData[field.key])),
    [formData]
  );

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: false }));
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

    if (missingRequired.length > 0) {
      const nextErrors = {};
      missingRequired.forEach((field) => {
        nextErrors[field.key] = true;
      });
      setErrors(nextErrors);
      setSubmitState("error");
      setSubmitMessage(`Thiếu ${missingRequired.length} trường bắt buộc.`);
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

      const rowNumber = payload.google?.rowNumber;
      const finalRowNumber = rowNumber ?? payload.rowNumber ?? "";
      setFormData(initialFormData);
      setErrors({});
      setSubmitState("idle");
      setSubmitMessage("");

      const query = new URLSearchParams({
        id: submission.id,
        row: String(finalRowNumber || "")
      });
      navigate(`/success?${query.toString()}`);
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(error.message);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="card hero">
          <h1>EVENTUS - Bài Thu Hoạch 30 Ngày</h1>
          <p>
            Chia sẻ trải nghiệm và góc nhìn của bạn sau 30 ngày đầu tiên tại
            Eventus.
          </p>
          <p className="note">
            Đây là cơ hội để công ty học hỏi từ góc nhìn fresh của bạn. Hãy chia
            sẻ thẳng thắn để Eventus phát triển tốt hơn.
          </p>
        </header>

        <form onSubmit={onSubmit}>
          <section className="card">
            <h2>👤 Thông tin cơ bản</h2>
            <div className="grid two">
              <Input
                label="Họ tên"
                required
                value={formData.fullName}
                onChange={(v) => handleChange("fullName", v)}
                error={errors.fullName}
              />
              <Input
                label="Vị trí"
                required
                value={formData.position}
                onChange={(v) => handleChange("position", v)}
                error={errors.position}
              />
              <Input
                label="Manager trực tiếp"
                required
                value={formData.manager}
                onChange={(v) => handleChange("manager", v)}
                error={errors.manager}
              />
              <Input
                label="Ngày bắt đầu"
                type="date"
                required
                value={formData.startDate}
                onChange={(v) => handleChange("startDate", v)}
                error={errors.startDate}
              />
            </div>
          </section>

          <section className="card">
            <h2>🌟 Journey của em (40%)</h2>
            <Textarea
              label="5. Ba điều em học được nhiều nhất trong 30 ngày qua?"
              required
              value={formData.q5_learnings}
              onChange={(v) => handleChange("q5_learnings", v)}
              error={errors.q5_learnings}
            />
            <Textarea
              label="6. Task nào em thấy mình làm tốt?"
              required
              value={formData.q6_goodTasks}
              onChange={(v) => handleChange("q6_goodTasks", v)}
              error={errors.q6_goodTasks}
            />
            <Textarea
              label="7. Task nào còn khó khăn?"
              required
              value={formData.q7_hardTasks}
              onChange={(v) => handleChange("q7_hardTasks", v)}
              error={errors.q7_hardTasks}
            />
            <div className="field">
              <label className="label required">
                8. Em có cảm thấy confident với công việc hiện tại không?
              </label>
              <div className="choices">
                {confidenceOptions.map((option) => (
                  <label key={option} className="choice">
                    <input
                      type="radio"
                      name="q8_confidence"
                      checked={formData.q8_confidence === option}
                      onChange={() => handleChange("q8_confidence", option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {errors.q8_confidence && <p className="error">Trường bắt buộc.</p>}
            </div>
          </section>

          <section className="card">
            <h2>👀 Quan sát xung quanh (35%)</h2>
            <Textarea
              label="9. Điều gì em thấy hay nhất ở cách làm việc của Eventus?"
              required
              value={formData.q9_bestThing}
              onChange={(v) => handleChange("q9_bestThing", v)}
              error={errors.q9_bestThing}
            />
            <Textarea
              label="10. Có việc gì em thấy mọi người hay gặp khó khăn không?"
              value={formData.q10_commonDifficulties}
              onChange={(v) => handleChange("q10_commonDifficulties", v)}
            />
            <Textarea
              label="11. Em có ý tưởng nhỏ nào để làm việc dễ dàng hơn không?"
              value={formData.q11_improvementIdeas}
              onChange={(v) => handleChange("q11_improvementIdeas", v)}
            />
          </section>

          <section className="card">
            <h2>👁️ Fresh Eyes Questions</h2>
            <Textarea
              label="12. Điều gì em thấy Eventus làm khác so với những chỗ em từng biết/nghe?"
              value={formData.q12_eventusDifference}
              onChange={(v) => handleChange("q12_eventusDifference", v)}
            />
            <Textarea
              label="13. Có điều gì em nghĩ 'sao lại làm như vậy nhỉ?' trong 30 ngày qua không?"
              value={formData.q13_questionedProcess}
              onChange={(v) => handleChange("q13_questionedProcess", v)}
            />
            <Textarea
              label="14. Nếu bạn em hỏi về Eventus, em sẽ kể điều gì đầu tiên?"
              value={formData.q14_firstStory}
              onChange={(v) => handleChange("q14_firstStory", v)}
            />
            <Textarea
              label="15. Có thứ gì em mong đợi sẽ có nhưng không thấy, hoặc ngược lại?"
              value={formData.q15_expectationGap}
              onChange={(v) => handleChange("q15_expectationGap", v)}
            />
          </section>

          <section className="card">
            <h2>🎯 Nhìn từ bên ngoài vào</h2>
            <Textarea
              label="16. Theo em, khách hàng/đối tác sẽ ấn tượng gì nhất khi làm việc với Eventus?"
              value={formData.q16_partnerImpression}
              onChange={(v) => handleChange("q16_partnerImpression", v)}
            />
            <Textarea
              label="17. Có điều gì em thấy 'nếu em là khách hàng thì em sẽ muốn...' không?"
              value={formData.q17_customerWish}
              onChange={(v) => handleChange("q17_customerWish", v)}
            />
          </section>

          <section className="card">
            <h2>🚀 Next Steps (25%)</h2>
            <Textarea
              label="18. Em muốn học skill gì tiếp theo?"
              required
              value={formData.q18_nextSkill}
              onChange={(v) => handleChange("q18_nextSkill", v)}
              error={errors.q18_nextSkill}
            />
            <div className="field">
              <label className="label">
                19. Có team nào em muốn tìm hiểu thêm không?
              </label>
              <div className="choices">
                {teamOptions.map((team) => (
                  <label key={team} className="choice">
                    <input
                      type="checkbox"
                      checked={formData.q19_interestedTeams.includes(team)}
                      onChange={() => handleTeamToggle(team)}
                    />
                    <span>{team}</span>
                  </label>
                ))}
              </div>
            </div>
            <Textarea
              label="20. 60 ngày tới em mong muốn gì?"
              required
              value={formData.q20_next60Days}
              onChange={(v) => handleChange("q20_next60Days", v)}
              error={errors.q20_next60Days}
            />
            <Textarea
              label="21. Có điều gì khác em muốn chia sẻ không?"
              value={formData.q21_otherSharing}
              onChange={(v) => handleChange("q21_otherSharing", v)}
            />
          </section>

          <section className="card submit-card">
            <button type="submit" disabled={submitState === "submitting"}>
              {submitState === "submitting" ? "Đang gửi..." : "GỬI BÀI THU HOẠCH"}
            </button>
            {submitMessage && (
              <p className={submitState === "success" ? "ok" : "error"}>
                {submitMessage}
              </p>
            )}
          </section>
        </form>
      </div>
    </div>
  );
}

function Input({ label, required, value, onChange, type = "text", error }) {
  return (
    <div className="field">
      <label className={`label ${required ? "required" : ""}`}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={error ? "invalid" : ""}
      />
      {error && <p className="error">Trường bắt buộc.</p>}
    </div>
  );
}

function Textarea({ label, required, value, onChange, error }) {
  return (
    <div className="field">
      <label className={`label ${required ? "required" : ""}`}>{label}</label>
      <textarea
        rows="4"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={error ? "invalid" : ""}
      />
      {error && <p className="error">Trường bắt buộc.</p>}
    </div>
  );
}

export default App;
