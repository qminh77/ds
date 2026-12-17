import { SlideTitle } from "./UI";
import { historyRows } from "../lib/research";

export function Problem() {
  return (
    <>
      <SlideTitle>Học sinh sẽ trả lời đúng?</SlideTitle>
      <p className="data-intro">
        Knowledge Tracing dùng chuỗi (câu hỏi, khái niệm, đúng/sai) để dự đoán
        xác suất trả lời đúng ở lượt tiếp theo.
      </p>
      <ol className="timeline" aria-label="Chuỗi lượt làm bài của một học sinh">
        {historyRows.map(([question, topic, correct], index) => (
          <li
            key={index}
            className={correct ? "correct" : "incorrect"}
            style={{ "--i": index }}
          >
            <span className="step-label">Lượt {index + 1}</span>
            <span className="step-dot" aria-hidden="true">
              {correct ? "✓" : "×"}
            </span>
            <strong>Câu {question}</strong>
            <span>{topic}</span>
            <span className="visually-hidden">{correct ? "Đúng" : "Sai"}</span>
          </li>
        ))}
        <li className="prediction" style={{ "--i": historyRows.length }}>
          <span className="step-label">Lượt kế tiếp</span>
          <span className="step-dot" aria-hidden="true">
            ?
          </span>
          <strong>Câu A</strong>
          <span>Phân số</span>
        </li>
      </ol>
      <dl className="prediction-types">
        <div>
          <dt>Theo câu hỏi</dt>
          <dd>
            Ví dụ minh họa · P(đúng câu A) = <strong>0,62</strong>.
          </dd>
        </div>
        <div>
          <dt>Theo khái niệm</dt>
          <dd>
            Xác suất làm đúng một câu về <strong>phân số</strong>.
          </dd>
        </div>
      </dl>
      <p className="takeaway">
        Giáo viên có thể dùng dự đoán để chọn bài luyện phân số vừa sức.
      </p>
    </>
  );
}

const scopes = [
  ["Q", "Cùng câu hỏi", ([question]) => question === "A"],
  ["C", "Cùng khái niệm", ([, topic]) => topic === "Phân số"],
  ["D", "Toàn bộ lịch sử", () => true],
];

export function Architecture() {
  return (
    <>
      <SlideTitle>ReKT đọc lịch sử theo ba phạm vi</SlideTitle>
      <table className="history">
        <caption>
          Dự đoán lượt kế tiếp · <strong>Câu A / Phân số</strong>
        </caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="visually-hidden">Phạm vi</span>
            </th>
            {historyRows.map(([question, topic], index) => (
              <th key={index} scope="col">
                Câu {question}
                <small>{topic}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scopes.map(([id, title, includes], scopeIndex) => (
            <tr key={id} style={{ "--i": scopeIndex }}>
              <th scope="row">
                <b>{id}</b>
                {title}
              </th>
              {historyRows.map((row, index) => {
                const kept = includes(row);
                return (
                  <td key={index} className={kept ? "used" : undefined}>
                    <span className="history-mark" aria-hidden="true">
                      {kept ? "●" : "·"}
                    </span>
                    <span className="visually-hidden">
                      {kept ? "Dùng lượt này" : "Bỏ qua lượt này"}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="takeaway">Theo khái niệm, ReKT dùng hai nhánh C và D.</p>
    </>
  );
}

export function FRU() {
  return (
    <>
      <SlideTitle>Dự đoán trước, cập nhật sau</SlideTitle>
      <ol className="flow" aria-label="Ba bước của FRU">
        <li style={{ "--i": 0 }}>
          <span>Forget</span>
          <h2>Giữ lại trạng thái</h2>
          <p>
            Khoảng cách theo số lượt giúp FRU tính phần trạng thái cần giữ lại.
          </p>
        </li>
        <li style={{ "--i": 1 }}>
          <span>Response</span>
          <h2>Dự đoán</h2>
          <p>
            Ghép trạng thái Q, C, D với biểu diễn câu hỏi để tính xác suất đúng.
          </p>
        </li>
        <li style={{ "--i": 2 }}>
          <span>Update</span>
          <h2>Cập nhật</h2>
          <p>Dùng kết quả vừa quan sát để cập nhật trạng thái cho lượt sau.</p>
        </li>
      </ol>
      <p className="takeaway">
        FRU dùng hai phép biến đổi tuyến tính, cho bước quên và bước cập nhật.
      </p>
    </>
  );
}
