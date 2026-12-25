import { morphLayers } from "../lib/morph";
import Head from "next/head";
import { flushSync } from "react-dom";
import SignalField from "../components/SignalField";
import { useEffect, useRef, useState } from "react";
import { Overview, Conclusion } from "../components/Overview";
import { Problem, Architecture, FRU } from "../components/Method";
import { Results, Ablation, BranchComparison } from "../components/Experiments";
import {
  RelatedWork,
  Baselines,
  Benchmarks,
  Metrics,
} from "../components/Background";
import {
  Collection,
  Schema,
  Cleaning,
  Labels,
  Trend,
  Statistics,
  FigureSlide,
  reportFigures,
} from "../components/DataAnalysis";
import Sources from "../components/Sources";

function figureEntry(id, figure, reference) {
  return {
    id,
    title: reportFigures[figure].title,
    View: FigureSlide,
    options: { figure },
    reference,
  };
}

const slides = [
  {
    id: "tong-quan",
    title: "ReKT",
    View: Overview,
    dark: true,
    reference: "Bài báo gốc · ACM Multimedia 2024",
  },
  {
    id: "bai-toan",
    title: "Bài toán KT",
    View: Problem,
    reference: "Bài báo gốc · Mục 3.1 · Ví dụ minh họa của nhóm",
  },
  {
    id: "phuong-phap-truoc",
    title: "Nghiên cứu liên quan",
    View: RelatedWork,
    reference: "Bài báo gốc · Mục 2 và 4.2",
  },
  {
    id: "kien-truc",
    title: "Ba phạm vi kiến thức",
    View: Architecture,
    reference: "Bài báo gốc · Mục 3.3, Hình 2",
  },
  {
    id: "fru",
    title: "Forget, Response, Update",
    View: FRU,
    reference: "Bài báo gốc · Mục 3.4–3.5, Hình 3",
  },
  figureEntry(
    "so-do",
    "architecture",
    "Báo cáo nhóm · Hình 2.3.1 · Vẽ lại từ Hình 2–3 của bài báo",
  ),
  {
    id: "bo-du-lieu-paper",
    title: "Dữ liệu trong bài báo",
    View: Benchmarks,
    reference: "Bài báo gốc · Mục 4.1 và 4.4.2",
  },
  {
    id: "baseline",
    title: "Baseline",
    View: Baselines,
    reference: "Bài báo gốc · Mục 4.2 và Bảng 1–2",
  },
  {
    id: "do-do",
    title: "Thiết lập và độ đo",
    View: Metrics,
    reference: "Bài báo gốc · Mục 4.3 · Mã nguồn run.py",
  },
  {
    id: "thuc-nghiem",
    title: "Kết quả thực nghiệm",
    View: Results,
    reference: "Bài báo gốc · Bảng 2, tr. 268",
    options: { task: "question" },
  },
  {
    id: "thuc-nghiem-khai-niem",
    title: "Kết quả theo khái niệm",
    View: Results,
    reference: "Bài báo gốc · Bảng 1, tr. 267",
    options: { task: "concept" },
  },
  {
    id: "so-sanh-nhanh",
    title: "So sánh các tổ hợp nhánh",
    View: BranchComparison,
    reference: "Bài báo gốc · Bảng 3, tr. 268",
  },
  {
    id: "ablation",
    title: "Ablation",
    View: Ablation,
    reference: "Bài báo gốc · Bảng 3, tr. 268",
  },
  {
    id: "du-lieu",
    title: "Tải và đọc dữ liệu",
    View: Collection,
    reference: "ASSISTments · Skill Builder 2009–2010 · CSV gốc",
  },
  {
    id: "thuoc-tinh",
    title: "Mô tả dữ liệu",
    View: Schema,
    reference: "ASSIST09.csv · assist09_data.py",
  },
  {
    id: "lam-sach",
    title: "Tiền xử lý",
    View: Cleaning,
    reference: "Báo cáo nhóm · Bảng 3.1.2 · ReKT §4.1",
  },
  {
    id: "thong-ke",
    title: "Thống kê mô tả",
    View: Statistics,
    reference: "ASSIST09 · Bảng 3.2.1 của nhóm",
  },
  figureEntry("histogram", "histogram", "Báo cáo nhóm · Hình 1"),
  figureEntry("boxplot", "boxplot", "Báo cáo nhóm · Hình 5"),
  {
    id: "nhan-dung-sai",
    title: "Phân bố nhãn",
    View: Labels,
    reference: "ASSIST09 · Tính theo cột correct",
  },
  {
    id: "ty-le-theo-luot",
    title: "Tỷ lệ đúng theo lượt",
    View: Trend,
    reference: "ASSIST09 · Xếp theo order_id",
  },
  {
    id: "ket-luan",
    title: "Kết luận",
    View: Conclusion,
    dark: true,
    reference: "Bài báo gốc · Bảng 2, Bảng 7 và Mục 5",
  },
];

const sections = {
  "bai-toan": "2.1   Bài toán",
  "phuong-phap-truoc": "2.2   Công trình liên quan",
  "kien-truc": "2.3   Phương pháp ReKT",
  "bo-du-lieu-paper": "2.4   Đánh giá hiệu quả",
  "du-lieu": "3.1   Tải dữ liệu",
  "thuoc-tinh": "3.2   Mô tả dữ liệu",
  "thong-ke": "3.3   Thống kê và phân bố",
  histogram: "3.4   Trực quan hóa",
};
function slideFromHash() {
  return Math.max(
    0,
    slides.findIndex(({ id }) => id === window.location.hash.slice(1)),
  );
}

function goTo(index) {
  const slide = slides[index];
  if (slide) window.location.hash = slide.id;
}

function toggleFullscreen() {
  const action = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
  return action.catch(() => {});
}

export default function Home() {
  const [{ active, direction }, setPosition] = useState({
    active: 0,
    direction: 1,
  });
  const [fullscreenEnabled, setFullscreenEnabled] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const section = slides
    .slice(0, active + 1)
    .reverse()
    .find((slide) => sections[slide.id]);
  const stage = useRef(null);
  const sources = useRef(null);
  const { title, View, dark, reference, options } = slides[active];

  useEffect(() => {
    setPosition({ active: slideFromHash(), direction: 1 });
    setFullscreenEnabled(Boolean(document.fullscreenEnabled));

    let transition;
    function onHash() {
      const next = slideFromHash();
      const direction = next < Number(stage.current.dataset.index) ? -1 : 1;
      function showSlide() {
        if (!stage.current || slideFromHash() !== next) return;
        flushSync(() => setPosition({ active: next, direction }));
        stage.current.scrollTop = 0;
        if (stage.current.contains(document.activeElement)) {
          stage.current.focus({ preventScroll: true });
        }
      }
      transition?.skipTransition();
      if (
        document.startViewTransition &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const previous = morphLayers(stage.current);
        transition = document.startViewTransition(() => {
          if (!stage.current || slideFromHash() !== next) return;
          showSlide();
          morphLayers(stage.current, previous);
        });
        // Rapid navigation can cancel a snapshot before it is ready.
        transition.ready.catch((error) => {
          if (error.name !== "AbortError") console.error(error);
        });
      } else {
        showSlide();
      }
    }
    function onFullscreen() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    function onKey(event) {
      if (
        sources.current.open ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.repeat
      )
        return;
      if (event.key === "f" && document.fullscreenEnabled) {
        void toggleFullscreen();
        return;
      }
      const index = slideFromHash();
      const onButton =
        event.target instanceof Element && event.target.closest("button, a");
      const destination = {
        ArrowRight: index + 1,
        PageDown: index + 1,
        ArrowLeft: index - 1,
        PageUp: index - 1,
        Home: 0,
        End: slides.length - 1,
        " ": onButton ? undefined : index + 1,
        Enter: onButton ? undefined : index + 1,
      }[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      goTo(destination);
    }

    window.addEventListener("hashchange", onHash);
    document.addEventListener("fullscreenchange", onFullscreen);
    document.addEventListener("keydown", onKey);
    return () => {
      transition?.skipTransition();
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <Head>
        <title>
          {title === "ReKT"
            ? "ReKT · Revisiting Knowledge Tracing"
            : title + " · ReKT"}
        </title>
        <meta
          name="description"
          content="Bài thuyết trình ReKT · Data Science, UMT"
        />
        <link rel="icon" href="data:," />
      </Head>
      <div className={dark ? "deck dark" : "deck"}>
        <main
          className="stage"
          data-index={active}
          ref={stage}
          tabIndex={-1}
          aria-labelledby="slide-title"
        >
          {dark && <SignalField key={active} />}
          <section
            className="slide"
            data-id={slides[active].id}
            data-direction={direction}
            key={active}
          >
            {!dark && (
              <div className="section-label">{sections[section.id]}</div>
            )}
            <View {...options} />
          </section>
        </main>
        <footer className="controls">
          <span className="slide-progress" aria-hidden="true">
            <i
              style={{
                transform: "scaleX(" + (active + 1) / slides.length + ")",
              }}
            />
          </span>
          <div className="utilities">
            <span className="count" aria-live="polite">
              {active + 1} / {slides.length}
            </span>
            <button onClick={() => sources.current.showModal()}>Nguồn</button>
            {fullscreenEnabled && (
              <button onClick={toggleFullscreen} title="Phím F">
                {fullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
              </button>
            )}
          </div>
          <span className="citation">{reference}</span>
          <nav aria-label="Chuyển màn">
            <button
              type="button"
              className="previous"
              onClick={() => goTo(slideFromHash() - 1)}
              disabled={active === 0}
              aria-label="Màn trước"
              title="Màn trước (←)"
            >
              ←
            </button>
            <button
              type="button"
              className="next"
              onClick={() => goTo(slideFromHash() + 1)}
              disabled={active === slides.length - 1}
              title="Màn tiếp (→)"
            >
              Tiếp theo <span aria-hidden="true">→</span>
            </button>
          </nav>
        </footer>
      </div>
      <Sources dialogRef={sources} reference={reference} />
    </>
  );
}
