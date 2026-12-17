export default function Sources({ dialogRef, reference }) {
  return (
    <dialog
      ref={dialogRef}
      className="sources"
      aria-labelledby="sources-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <section>
        <div className="sources-heading">
          <h2 id="sources-title">Nguồn</h2>
          <button onClick={() => dialogRef.current.close()}>Đóng</button>
        </div>
        <p className="reference">{reference}</p>
        <ul>
          <li>
            <a
              href="https://doi.org/10.1145/3664647.3681205"
              target="_blank"
              rel="noopener"
            >
              Revisiting Knowledge Tracing: A Simple and Powerful Model
            </a>
            <small>Shen và cộng sự · ACM Multimedia 2024 · tr. 263–272</small>
          </li>
          <li>
            <a
              href="https://github.com/lilstrawberry/ReKT"
              target="_blank"
              rel="noopener"
            >
              Mã nguồn ReKT của tác giả
            </a>
          </li>
          <li>
            <a
              href="/assets/rekt-architecture.png"
              target="_blank"
              rel="noopener"
            >
              Sơ đồ phương pháp do nhóm tổng hợp
            </a>
          </li>
          <li>
            <span>Đồ thị của nhóm · Báo cáo ReKT, mục 3.3</span>
            <div className="figure-links">
              <a
                href="/assets/assist09-histogram.png"
                target="_blank"
                rel="noopener"
              >
                Histogram
              </a>
              <a
                href="/assets/assist09-boxplot.png"
                target="_blank"
                rel="noopener"
              >
                Boxplot
              </a>
              <a
                href="/assets/labels-by-dataset.png"
                target="_blank"
                rel="noopener"
              >
                Nhãn đúng/sai
              </a>
              <a
                href="/assets/assist09-success.png"
                target="_blank"
                rel="noopener"
              >
                Tỷ lệ đúng theo lượt
              </a>
            </div>
          </li>
          <li>
            <a
              href="https://sites.google.com/site/assistmentsdata/home/2009-2010-assistment-data/skill-builder-data-2009-2010"
              target="_blank"
              rel="noopener"
            >
              ASSISTments 2009–2010 · Skill Builder
            </a>
          </li>
          <li>
            <a
              href="https://docs.google.com/document/d/1HrGws3o0id93CoY2OAjjT0g5Rc0kzR7WZ_fYl03zvA4/edit?tab=t.0"
              target="_blank"
              rel="noopener"
            >
              Đề bài và phân công
            </a>
          </li>
        </ul>
      </section>
    </dialog>
  );
}
