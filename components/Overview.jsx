import { SlideTitle } from "./UI";

export function Overview() {
  return (
    <div className="cover">
      <p className="cover-course">UMT / Data Science · ACM Multimedia 2024</p>
      <h1 id="slide-title">
        ReKT<span>.</span>
      </h1>
      <p className="cover-name">
        Revisiting
        <br className="desktop-break" /> Knowledge Tracing
      </p>
      <p className="cover-question">
        Lịch sử làm bài tiết lộ gì về câu trả lời tiếp theo?
      </p>
    </div>
  );
}

export function Conclusion() {
  return (
    <div className="closing">
      <SlideTitle>
        ReKT dẫn đầu
        <br />
        6/6 bộ theo câu hỏi.
      </SlideTitle>
      <p>
        Theo khái niệm, ReKT dẫn đầu 4/7 bộ ở mỗi độ đo. Với cả ba nhánh, thay
        LSTM bằng FRU giảm khoảng 56% FLOPs trong thí nghiệm của tác giả.
      </p>
    </div>
  );
}
