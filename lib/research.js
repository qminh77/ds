// Each row contains the reported score and strongest baseline for each metric.
export const studies = {
  question: [
    ["ASSIST09", 0.7917, 0.785, "AKT", 0.7449, 0.7429, "AKT"],
    ["ASSIST12", 0.7852, 0.783, "AKT", 0.7609, 0.7599, "AKT"],
    ["ASSIST17", 0.7814, 0.7723, "GIKT", 0.7102, 0.7019, "CDKT"],
    ["Statics2011", 0.8967, 0.8897, "DIMKT", 0.8568, 0.8513, "DTransformer"],
    ["EdNet", 0.7752, 0.7645, "CDKT", 0.7447, 0.7386, "CDKT"],
    ["Eedi", 0.7971, 0.7932, "QIKT", 0.7397, 0.7363, "QIKT"],
  ],
  concept: [
    ["ASSIST09", 0.7737, 0.7783, "DKT+", 0.734, 0.7337, "DKT+"],
    ["ASSIST12", 0.7359, 0.7384, "AKT-concept", 0.7385, 0.739, "AKT-concept"],
    [
      "ASSIST15",
      0.7531,
      0.7529,
      "DKT+forgetting",
      0.7624,
      0.7607,
      "DKT+forgetting",
    ],
    ["ASSIST17", 0.7237, 0.7203, "GKT", 0.669, 0.6699, "ATKT"],
    ["Statics2011", 0.8546, 0.8718, "DKT+", 0.8319, 0.8275, "DKT"],
    ["EdNet", 0.7096, 0.7028, "DKT+", 0.7153, 0.7159, "DKT+forgetting"],
    ["Eedi", 0.7693, 0.7663, "ATKT", 0.7208, 0.7195, "ATKT"],
  ],
};
export const ablations = [
  ["Q", 0.6801, 0.7423],
  ["C", 0.7694, 0.739],
  ["D", 0.7823, 0.7647],
  ["Q+C", 0.7701, 0.7459],
  ["Q+D", 0.7815, 0.7745],
  ["C+D", 0.7915, 0.7689],
  ["Q+C+D", 0.7917, 0.7752],
];
export const historyRows = [
  ["A", "Phân số", 1],
  ["B", "Hình học", 0],
  ["C", "Phân số", 1],
  ["A", "Phân số", 0],
];
export function scoreParts(row, metric) {
  const i = metric === "AUC" ? 1 : 4;
  return {
    score: row[i],
    base: row[i + 1],
    model: row[i + 2],
    delta: row[i] - row[i + 1],
  };
}

export const num = (value) => value.toFixed(4).replace(".", ",");
export const sign = (value) => (value >= 0 ? "+" : "−") + num(Math.abs(value));
