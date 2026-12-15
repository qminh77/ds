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

const ticks = [0.66, 0.7, 0.75, 0.8];
const place = (auc) =>
  ((auc - ticks[0]) / (ticks[ticks.length - 1] - ticks[0])) * 100 + "%";

export function BranchComparison() {
  return (
    <>
      <SlideTitle>Tổ hợp nào cho AUC cao nhất?</SlideTitle>
      <figure className="branch-plot">
        <figcaption>
          Q · Cùng câu hỏi　 C · Cùng khái niệm　 D · Toàn bộ lịch sử
        </figcaption>
        {["ASSIST09", "EdNet"].map((dataset, index) => {
          const best = Math.max(...ablations.map((row) => row[index + 1]));
          return (
            <section key={dataset} aria-label={dataset}>
              <h2>{dataset}</h2>
              <div className="branch-row branch-axis">
                <span>Nhánh</span>
                <div>
                  {ticks.map((tick) => (
                    <span key={tick} style={{ left: place(tick) }}>
                      {tick.toFixed(2).replace(".", ",")}
                    </span>
                  ))}
                </div>
                <span>AUC</span>
              </div>
              {ablations.map((row, i) => {
                const score = row[index + 1];
                return (
                  <div
                    key={row[0]}
                    className="branch-row"
                    data-best={score === best}
                    style={{ "--i": i }}
                  >
                    <span>{row[0]}</span>
                    <div className="branch-line" aria-hidden="true">
                      <i style={{ left: place(score) }} />
                    </div>
                    <span>{num(score)}</span>
                  </div>
                );
              })}
            </section>
          );
        })}
      </figure>
      <p className="takeaway">
        Q+C+D đứng đầu trên cả hai bộ dữ liệu. Khi chỉ dùng một nhánh, D đạt AUC cao nhất.
      </p>
    </>
  );
}
