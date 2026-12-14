import { SlideTitle } from "./UI";

const approaches = [
  [
    "BKT",
    "Ước lượng mức thành thạo theo kỹ năng.",
    "Bản cơ bản xem các kỹ năng độc lập.",
  ],
  [
    "DKT",
    "LSTM ghi nhận thay đổi qua chuỗi tương tác.",
    "Nén lịch sử vào một trạng thái ẩn.",
  ],
  [
    "DKVMN",
    "Đọc và cập nhật bộ nhớ theo kỹ năng.",
    "Cần học cách truy xuất và cập nhật bộ nhớ.",
  ],
  [
    "AKT",
    "Attention chọn các lượt liên quan, có xét sự quên.",
    "Lõi Transformer có chi phí tính toán cao hơn FRU.",
  ],
  [
    "GIKT",
    "Khai thác đồ thị nối câu hỏi với kỹ năng.",
    "Phụ thuộc vào các quan hệ trong đồ thị.",
  ],
];

export function RelatedWork() {
  return (
    <>
      <SlideTitle>Các cách theo dõi kiến thức</SlideTitle>
      <table className="deck-table approaches">
        <thead>
          <tr>
            <th scope="col">Mô hình</th>
            <th scope="col">Điểm mạnh</th>
            <th scope="col">Hạn chế</th>
          </tr>
        </thead>
        <tbody>
          {approaches.map(([name, strength, limit], index) => (
            <tr key={name} style={{ "--i": index }}>
              <th scope="row">{name}</th>
              <td>{strength}</td>
              <td>{limit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="takeaway">
        ReKT chọn lịch sử theo ba phạm vi rồi cập nhật bằng một lõi tính toán
        gọn.
      </p>
    </>
  );
}

const baselines = [
  [
    "Theo khái niệm",
    "BKT, DKT, DKVMN, DKT+, KQN, DeepIRT, DKT+forgetting, SAKT, GKT, AKT-concept, SAINT-concept, ATKT, CL4KT",
  ],
  [
    "Theo câu hỏi",
    "KTM, AKT, SAINT, PEBG+DKT, GIKT, CDKT, DIMKT, QIKT, simpleKT, AT-DKT, DTransformer",
  ],
];

export function Baselines() {
  return (
    <>
      <SlideTitle>22 mô hình đối sánh</SlideTitle>
      <dl className="text-pair">
        {baselines.map(([label, names], index) => (
          <div key={label} style={{ "--i": index }}>
            <dt>{label}</dt>
            <dd>{names}</dd>
          </div>
        ))}
      </dl>
      <p className="takeaway">
        AKT-concept và SAINT-concept là các biến thể theo khái niệm của AKT và
        SAINT.
      </p>
    </>
  );
}

const benchmarks = [
  ["ASSISTments", "ASSIST09 · ASSIST12 · ASSIST15 · ASSIST17"],
  ["Statics2011", "Dữ liệu môn Cơ học tĩnh học"],
  ["EdNet", "Nền tảng luyện thi của Riiid"],
  ["Eedi", "NeurIPS 2020 Education Challenge"],
];

export function Benchmarks() {
  return (
    <>
      <SlideTitle>Thực nghiệm trên 7 bộ dữ liệu</SlideTitle>
      <dl className="data-list">
        {benchmarks.map(([name, detail], index) => (
          <div key={name} style={{ "--i": index }}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="takeaway">
        Bài báo lấy mẫu 5.000 học sinh mỗi bộ ở ASSIST12, EdNet và Eedi.
        ASSIST15 chỉ dùng cho bài toán theo khái niệm.
      </p>
    </>
  );
}

export function Metrics() {
  return (
    <>
      <SlideTitle>Tác giả đánh giá bằng AUC và ACC</SlideTitle>
      <dl className="text-pair">
        <div style={{ "--i": 0 }}>
          <dt>AUC</dt>
          <dd>
            Độ đo chính. Điểm cao khi mô hình xếp lượt trả lời đúng cao hơn lượt
            sai.
          </dd>
        </div>
        <div style={{ "--i": 1 }}>
          <dt>ACC</dt>
          <dd>Tỷ lệ dự đoán đúng. Mã nguồn dùng ngưỡng xác suất 0,5.</dd>
        </div>
      </dl>
      <div
        className="split-bar"
        role="img"
        aria-label="80 phần trăm chuỗi dùng để huấn luyện và 20 phần trăm dùng để kiểm thử"
      >
        <span>80% huấn luyện</span>
        <span>20% kiểm thử</span>
      </div>
      <p className="takeaway">
        Loại chuỗi dưới 3 lượt, chuẩn hóa độ dài 200. Kết quả là trung bình của
        5 lần chạy.
      </p>
    </>
  );
}
