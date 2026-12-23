import { SlideTitle, RollingNumber } from "./UI";
import { ablations, num, scoreParts, sign, studies } from "../lib/research";

export function Results({ task }) {
  const question = task === "question";
  const rows = studies[task].map((row) => ({
    name: row[0],
    auc: scoreParts(row, "AUC"),
    acc: scoreParts(row, "ACC"),
  }));
  const aucWins = rows.filter(({ auc }) => auc.delta > 0).length;
  const accWins = rows.filter(({ acc }) => acc.delta > 0).length;
  const range = question ? 0.012 : 0.02;
  const ticks = question
    ? [0, 0.004, 0.008, 0.012]
    : [-0.02, -0.01, 0, 0.01, 0.02];
  const position = (value) =>
    question ? (value / range) * 100 : (value / range + 1) * 50;

  return (
    <div className="results-slide">
      <div className="result-heading">
        <SlideTitle>
          {question
            ? "ReKT dẫn đầu theo câu hỏi"
            : "Lợi thế giảm ở cấp khái niệm"}
        </SlideTitle>
        <p
          className="win-count"
          aria-label={
            aucWins + " trên " + rows.length + " bộ dữ liệu dẫn đầu theo AUC"
          }
        >
          {aucWins}
          <span>/{rows.length}</span>
        </p>
      </div>
      <figure className="results-chart">
        <figcaption>
          Chênh lệch so với baseline tốt nhất ở từng độ đo
        </figcaption>
        <div className="result-axis" aria-hidden="true">
          <div>
            {ticks.map((value) => (
              <span key={value} style={{ left: position(value) + "%" }}>
                {value === 0 ? "0" : sign(value)}
              </span>
            ))}
          </div>
          <span>Δ AUC</span>
          <span>Δ ACC</span>
        </div>
        {rows.map(({ name, auc, acc }, index) => (
          <div className="result-row" data-study={name} key={name} style={{ "--i": index }}>
            <span className="dataset">{name}</span>
            <div className="result-track" aria-hidden="true">
              <i className="zero" style={{ left: position(0) + "%" }} />
              <span
                className={auc.delta < 0 ? "negative" : undefined}
                style={{
                  left: position(Math.min(auc.delta, 0)) + "%",
                  width: Math.abs(position(auc.delta) - position(0)) + "%",
                }}
              />
            </div>
            <strong className={auc.delta < 0 ? "negative" : undefined}>
              <span className="visually-hidden">Chênh lệch AUC </span>
              {sign(auc.delta)}
            </strong>
            <strong className={acc.delta < 0 ? "negative" : undefined}>
              <span className="visually-hidden">Chênh lệch ACC </span>
              {sign(acc.delta)}
            </strong>
          </div>
        ))}
      </figure>
      <p className="takeaway">
        {question
          ? "Dẫn đầu cả AUC và ACC. Mức tăng AUC lớn nhất thuộc về EdNet (+0,0107)."
          : "Dẫn đầu " +
            aucWins +
            "/" +
            rows.length +
            " bộ theo AUC và " +
            accWins +
            "/" +
            rows.length +
            " bộ theo ACC. ASSIST15 và Eedi dẫn đầu cả hai."}
      </p>
    </div>
  );
}

const withoutQ = ablations.find(([name]) => name === "C+D");
const withQ = ablations.find(([name]) => name === "Q+C+D");

export function Ablation() {
  const samples = ["ASSIST09", "EdNet"].map((name, index) => {
    const before = withoutQ[index + 1];
    const after = withQ[index + 1];
    return { name, before, after, delta: after - before };
  });
  const max = Math.max(...samples.map(({ delta }) => delta));

  return (
    <>
      <SlideTitle>Thêm nhánh Q cải thiện bao nhiêu?</SlideTitle>
      <figure className="ablation">
        <figcaption>Chênh lệch AUC khi chuyển từ C+D sang Q+C+D</figcaption>
        <div className="ablation-pair">
          {samples.map(({ name, before, after, delta }, index) => (
            <div
              key={name}
              className="ablation-result"
              data-study={name}
              style={{ "--i": index }}
            >
              <span>{name}</span>
              <strong>
                <RollingNumber>{sign(delta)}</RollingNumber>
              </strong>
              <div className="ablation-track" aria-hidden="true">
                <i style={{ width: (delta / max) * 100 + "%" }} />
              </div>
              <span>
                {num(before)} → {num(after)}
              </span>
            </div>
          ))}
        </div>
      </figure>
    </>
  );
}
