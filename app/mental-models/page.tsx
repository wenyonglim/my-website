import Link from "next/link";
import type { Metadata } from "next";
import { mentalModels } from "./models";

const title = "Mental models — Wen-Yong Lim";
const description = "Ideas to revisit, put into practice, and live by.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { title, description },
};

export default function MentalModelsPage() {
  return (
    <main className="models-page">
      <header>
        <Link className="name" href="/">
          <span className="name-mark" aria-hidden="true" />
          Wen-Yong Lim
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#notes">Notes</Link>
          <Link href="/mental-models" aria-current="page">Mental models</Link>
          <Link href="/#cv">CV</Link>
        </nav>
      </header>

      <section className="models-intro" aria-labelledby="models-title">
        <p className="models-eyebrow">A living collection</p>
        <h1 id="models-title">Mental models.</h1>
        <p className="models-description">Ideas to revisit, put into practice, and live by.</p>
      </section>

      <section className="models-collection" aria-labelledby="collection-title">
        <div className="models-collection-heading">
          <h2 id="collection-title">The collection</h2>
          <span>{mentalModels.length} {mentalModels.length === 1 ? "idea" : "ideas"}</span>
        </div>
        {mentalModels.length === 0 ? (
          <div className="models-empty">
            <p>Room for a new perspective.</p>
            <p>No ideas here yet. A place to return to as the collection grows.</p>
          </div>
        ) : (
          <div className="models-list">
            {mentalModels.map((model) => (
              <article className="model-entry" id={model.id} key={model.id}>
                <h3><a href={`#${model.id}`}>{model.title}</a></h3>
                <div className="model-content">
                  <p className="model-principle">{model.principle}</p>
                  <dl>
                    <dt>When it helps</dt>
                    <dd>{model.whenUseful}</dd>
                    <dt>Put it into practice</dt>
                    <dd>{model.reminder}</dd>
                  </dl>
                  {model.source ? (
                    <p className="model-source">
                      Source: {model.source.url ? (
                        <a href={model.source.url}>{model.source.label} ↗</a>
                      ) : model.source.label}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>
        <Link href="/">← Back home</Link>
        <span>Always a work in progress.</span>
      </footer>
    </main>
  );
}
