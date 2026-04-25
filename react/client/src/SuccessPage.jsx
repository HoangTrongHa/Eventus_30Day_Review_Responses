import { Link, useLocation } from "react-router-dom";

function SuccessPage() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const submissionId = params.get("id") || "";
  const row = params.get("row") || "";

  return (
    <div className="page">
      <div className="container">
        <section className="card success-page">
          <h1>Gửi thành công</h1>
          <p>Dữ liệu đã được lưu lên Google Sheet.</p>
          {row ? <p>Mã dòng trong sheet: {row}</p> : null}
          {submissionId ? <p>Mã phản hồi: {submissionId}</p> : null}
          <Link className="back-link" to="/">
            Gửi thêm phản hồi khác
          </Link>
        </section>
      </div>
    </div>
  );
}

export default SuccessPage;

