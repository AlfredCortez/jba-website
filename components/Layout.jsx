// Small building blocks used on most pages.
export function PageHeader({ title, intro, children }) {
  return (
    <section className="page-header">
      <div className="container stack">
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

// `items` is a list of [heading, text] pairs.
export function DetailList({ items }) {
  return (
    <ul className="detail-list">
      {items.map(([heading, text]) => (
        <li key={heading}>
          <b>{heading}</b>
          {text}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
