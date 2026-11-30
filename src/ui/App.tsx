import { control, footer, hero, keys, links, registry, round, rules, status, vaults } from "../content";

export function App() {
  return (
    <div className="page">
      <header className="top">
        <span className="mark">Third Chair</span>
        <nav aria-label="Project links">
          <a href={links.repo}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="status">
            <span className="dot" aria-hidden="true" />
            {hero.status}
          </p>
          <h1>{hero.title}</h1>
          <p className="lead">{hero.lead}</p>
        </section>

        <section className="block" aria-labelledby="vaults">
          <p className="label">{vaults.label}</p>
          <h2 id="vaults">{vaults.title}</h2>
          <p>{vaults.body}</p>
          <h3>{vaults.roundTitle}</h3>
          <ol className="steps">
            {round.map((step) => (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" aria-labelledby="control">
          <p className="label">{control.label}</p>
          <h2 id="control">{control.title}</h2>
          <p>{control.body}</p>
          <dl className="rules">
            {rules.map((rule) => (
              <div key={rule.name}>
                <dt>{rule.name}</dt>
                <dd>{rule.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block" aria-labelledby="registry">
          <p className="label">{registry.label}</p>
          <h2 id="registry">{registry.title}</h2>
          {registry.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="block" aria-labelledby="keys">
          <p className="label">{keys.label}</p>
          <h2 id="keys">{keys.title}</h2>
          <p>{keys.body}</p>
        </section>

        <section className="block" aria-labelledby="status">
          <p className="label">{status.label}</p>
          <h2 id="status">{status.title}</h2>
          <p>{status.body}</p>
          <ul className="links">
            {status.actions.map((action, i) => (
              <li key={action.href}>
                <a className={i === 0 ? "primary" : undefined} href={action.href}>
                  {action.text}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot">
        <p>
          {footer.before}
          <a href={links.prototype}>
            <code>{footer.tag}</code>
          </a>
          {footer.after}
        </p>
      </footer>
    </div>
  );
}
