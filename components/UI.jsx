export function SlideTitle({ children }) {
  return (
    <h1 id="slide-title" className="slide-title">
      {children}
    </h1>
  );
}

// Keep the final value in the accessibility tree and reserve its width throughout.
export function RollingNumber({ children }) {
  const text = String(children);
  return (
    <span className="rolling-number">
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {Array.from(text, (char, index) => {
          if (!/[0-9]/.test(char)) return char;
          const digit = Number(char);
          return (
            <span className="digit" key={index}>
              <span className="reel" style={{ "--place": index }}>
                {[3, 2, 1, 0].map((offset) => (
                  <span key={offset}>{(digit + offset) % 10}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
