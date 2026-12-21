import { SlideTitle, RollingNumber } from "./UI";
import data from "../lib/assist09.json";

const format = (n) => n.toLocaleString("vi-VN");
const schema = [
  ["user_id", "Số nguyên", "Nhóm lượt của cùng học sinh"],
  ["order_id", "Số nguyên", "Xếp thứ tự làm bài"],
  ["problem_id", "Số nguyên", "Nhận diện câu hỏi"],
  ["skill_id", "Mã số, có giá trị thiếu", "Nhận diện khái niệm"],
  ["correct", "Nhị phân 0 / 1", "Sai / đúng"],
  ["skill_name", "Văn bản", "Tên kỹ năng"],
];

export function Collection() {
  return (
    <>
      <SlideTitle>Nhật ký làm toán trên ASSISTments</SlideTitle>
      <p className="data-intro">
        Skill Builder 2009–2010 · Bản CSV gốc do ASSISTments công bố
      </p>
      <dl className="data-summary file-stats">
        <div style={{ "--i": 0 }}>
          <dt>Bản ghi đã đọc</dt>
          <dd>
            <RollingNumber>{format(data.raw)}</RollingNumber>
          </dd>
        </div>
        <div style={{ "--i": 1 }}>
          <dt>Cột dữ liệu</dt>
          <dd>
            <RollingNumber>{data.columns}</RollingNumber>
          </dd>
        </div>
        <div style={{ "--i": 2 }}>
          <dt>Mã hóa CSV</dt>
          <dd>Latin-1</dd>
        </div>
      </dl>
      <p className="takeaway">
        Đã tải và đọc toàn bộ tệp bằng pandas. Một lượt làm bài có thể xuất hiện
        trên nhiều dòng khi câu hỏi gắn với nhiều kỹ năng.
      </p>
    </>
  );
}

export function Schema() {
  return (
    <>
      <SlideTitle>Một lượt làm bài gồm những gì?</SlideTitle>
      <table className="deck-table">
        <thead>
          <tr>
            <th>Trường</th>
            <th>Kiểu dữ liệu</th>
            <th>Vai trò</th>
          </tr>
        </thead>
        <tbody>
          {schema.map(([name, type, role], i) => (
            <tr key={name} style={{ "--i": i }}>
              <th scope="row">
                <code>{name}</code>
              </th>
              <td>{type}</td>
              <td>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="takeaway">
        Mã ReKT tách 80% học sinh để huấn luyện và 20% để kiểm thử. Mỗi học sinh
        chỉ xuất hiện ở một tập.
      </p>
    </>
  );
}

export function Cleaning() {
  return (
    <>
      <SlideTitle>Từ bản ghi đến chuỗi tương tác</SlideTitle>
      <div className="data-process">
        <div>
          <strong>
            <RollingNumber>{format(data.raw)}</RollingNumber>
          </strong>
          <span>Dòng trong CSV</span>
        </div>
        <div className="data-filter">
          − {format(data.duplicates)} dòng trùng <code>order_id</code>
          <br />− {format(data.missing)} dòng thiếu <code>skill_id</code>
        </div>
        <div>
          <strong>
            <RollingNumber>{format(data.total)}</RollingNumber>
          </strong>
          <span>Lượt sau làm sạch</span>
        </div>
      </div>
      <p className="data-intro">
        Giữ dòng đầu mỗi lượt, rồi xếp theo <code>order_id</code> trong từng học
        sinh.
      </p>
      <p className="takeaway">
        {format(data.students)} học sinh · {format(data.questions)} câu hỏi ·{" "}
        {data.skills} khái niệm
      </p>
      <p className="data-intro">
        EDA giữ {format(data.scaffolds)} lượt câu phụ. Bài báo loại câu phụ
        trước khi đánh giá.
      </p>
    </>
  );
}

export function Statistics() {
  const stats = [
    ["Ít nhất", data.min],
    ["Trung vị", data.median],
    ["Trung bình", data.mean],
    ["Nhiều nhất", data.max],
  ];
  return (
    <>
      <SlideTitle>Độ dài chuỗi chênh lệch lớn</SlideTitle>
      <p className="data-intro">Số lượt mỗi học sinh · ASSIST09 sau làm sạch</p>
      <dl className="data-summary">
        {stats.map(([label, value], i) => (
          <div key={label} style={{ "--i": i }}>
            <dt>{label}</dt>
            <dd>
              <RollingNumber>{format(value)}</RollingNumber>
            </dd>
          </div>
        ))}
      </dl>
      <p className="takeaway">
        Độ lệch chuẩn {format(data.std)} lượt. Các chuỗi dài kéo trung bình lên
        gấp {(data.mean / data.median).toFixed(1).replace(".", ",")} lần trung
        vị.
      </p>
      <p className="data-intro">
        Sau khi lọc mã kỹ năng, {format(data.missingNamePct)}% lượt vẫn thiếu
        tên kỹ năng.
      </p>
    </>
  );
}

export function Labels() {
  const labels = [
    ["Đúng", data.correct],
    ["Sai", data.total - data.correct],
  ];
  return (
    <>
      <SlideTitle>Gần hai phần ba lượt trả lời đúng</SlideTitle>
      <figure className="label-plot">
        <figcaption>
          ASSIST09 · Tỷ lệ trên {format(data.total)} lượt làm bài
        </figcaption>
        {labels.map(([label, count], i) => {
          const percent = (100 * count) / data.total;
          return (
            <div className="label-row" key={label} style={{ "--i": i }}>
              <span>{label}</span>
              <div>
                <i style={{ width: percent + "%" }} />
              </div>
              <strong>
                <RollingNumber>
                  {format(Number(percent.toFixed(1)))}
                </RollingNumber>
                %
              </strong>
              <small>{format(count)} lượt</small>
            </div>
          );
        })}
      </figure>
      <p className="takeaway">
        Luôn đoán “đúng” cũng đạt ACC 65,8% trên tập này. AUC cho biết mô hình
        có xếp lượt đúng cao hơn lượt sai hay không.
      </p>
    </>
  );
}

export const reportFigures = {
  architecture: {
    title: "Ba nhánh phối hợp thế nào?",
    src: "rekt-architecture.png",
    size: [1800, 1150],
    alt: "Luồng từ lịch sử qua ba nhánh FRU đến dự đoán và cập nhật.",
    detail:
      "Mỗi nhánh học tham số riêng. Mô hình ghép ba trạng thái với biểu diễn câu mục tiêu để dự đoán. Kết quả thật chỉ dùng ở bước cập nhật.",
  },
  histogram: {
    title: "Phân bố độ dài lệch phải",
    src: "assist09-histogram.png",
    size: [1321, 842],
    alt: "Histogram độ dài chuỗi theo học sinh, trục ngang theo thang log.",
    highlight: "71,4%",
    detail:
      "tổng số lượt đến từ 16,9% học sinh có ít nhất 100 lượt. Những học sinh này có ảnh hưởng lớn khi tính trung bình theo lượt.",
  },
  boxplot: {
    title: "508 học sinh vượt ngưỡng ngoại lai",
    src: "assist09-boxplot.png",
    size: [1442, 574],
    alt: "Boxplot Tukey với Q1 bằng 8 và Q3 bằng 60,5 lượt.",
    highlight: format(data.fence) + " lượt",
    detail:
      "là ngưỡng Q3 + 1,5 × IQR. Nhóm vượt ngưỡng tạo " +
      format(data.outlierShare) +
      "% tổng lượt. Xóa nhóm này sẽ làm mất phần lớn dữ liệu.",
  },
};

export function FigureSlide({ figure }) {
  const { title, src, size, alt, highlight, detail } = reportFigures[figure];
  return (
    <>
      <SlideTitle>{title}</SlideTitle>
      <figure className={"report-figure figure-" + figure}>
        <img
          src={"/assets/" + src}
          width={size[0]}
          height={size[1]}
          alt={alt}
        />
        <figcaption>
          {highlight && <strong>{highlight}</strong>}
          <span>{detail}</span>
        </figcaption>
      </figure>
    </>
  );
}

export function Trend() {
  const x = (i) => 60 + (i * 890) / 99;
  const y = (v) => 252 - (v - 50) * 10;
  return (
    <>
      <SlideTitle>Tỷ lệ đúng tăng ở bốn lượt đầu</SlideTitle>
      <figure className="trend-plot">
        <figcaption>
          ASSIST09 · Tỷ lệ đúng (%) theo vị trí lượt trong chuỗi
        </figcaption>
        <svg
          role="img"
          aria-label="Tỷ lệ đúng tăng từ 55,2% đến 68,0% trong bốn lượt đầu, rồi dao động quanh 61 đến 64%."
          viewBox="0 0 990 298"
        >
          {[50, 55, 60, 65, 70].map((v) => (
            <g key={v}>
              <line x1="60" x2="950" y1={y(v)} y2={y(v)} />
              <text x="40" y={y(v) + 5} textAnchor="end">
                {v}
              </text>
            </g>
          ))}
          {[1, 20, 40, 60, 80, 100].map((v) => (
            <text key={v} x={x(v - 1)} y="283" textAnchor="middle">
              {v}
            </text>
          ))}
          <polyline
            pathLength="1"
            points={data.accuracy.map((v, i) => x(i) + "," + y(v)).join(" ")}
          />
          {[0, 3].map((i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(data.accuracy[i])} r="5" />
              <text
                x={x(i) + 10}
                y={y(data.accuracy[i]) + (i === 0 ? 20 : -12)}
              >
                {data.accuracy[i].toFixed(1).replace(".", ",")}%
              </text>
            </g>
          ))}
        </svg>
      </figure>
      <p className="takeaway">
        Từ lượt 1 đến lượt 100, số học sinh giảm từ{" "}
        {format(data.sampleSizes[0])} xuống {data.sampleSizes[99]}. Xu hướng
        chung chưa đủ để kết luận từng học sinh tiến bộ.
      </p>
    </>
  );
}
