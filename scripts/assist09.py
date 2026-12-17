"""Run python3 scripts/assist09.py ORIGINAL.csv to refresh the slide aggregates."""
import argparse
import json
from pathlib import Path

import pandas as pd


def summarize(path):
    raw = pd.read_csv(path, encoding="latin1", low_memory=False)
    unique = raw.drop_duplicates("order_id")
    data = unique.dropna(subset=["skill_id"]).sort_values("order_id")
    if not data.correct.isin([0, 1]).all():
        raise ValueError("Expected binary correct labels")
    learners = data.groupby("user_id")
    length = learners.size()
    q1, median, q3 = length.quantile([.25, .5, .75])
    fence = q3 + 1.5 * (q3 - q1)
    tail = length[length > fence]
    by_step = data.groupby(learners.cumcount() + 1).correct.agg(["mean", "size"]).head(100)
    return {
        "raw": len(raw), "columns": len(raw.columns),
        "duplicates": len(raw) - len(unique), "missing": len(unique) - len(data),
        "total": len(data), "students": len(length), "skills": data.skill_id.nunique(),
        "questions": data.problem_id.nunique(), "scaffolds": int(data.original.eq(0).sum()),
        "correct": int(data.correct.sum()), "missingNamePct": round(data.skill_name.isna().mean()*100, 1),
        "min": int(length.min()), "max": int(length.max()), "mean": round(length.mean(), 2),
        "std": round(length.std(), 2), "median": int(median), "q1": int(q1), "q3": q3,
        "fence": fence, "outliers": len(tail), "upperWhisker": int(length[length <= fence].max()),
        "outlierShare": round(tail.sum()/len(data)*100, 1),
        "accuracy": (by_step["mean"]*100).round(2).tolist(),
        "sampleSizes": by_step["size"].tolist(),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", type=Path)
    summary = summarize(parser.parse_args().csv)
    output = Path(__file__).resolve().parents[1] / "lib" / "assist09.json"
    output.write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
