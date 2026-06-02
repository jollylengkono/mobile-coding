const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const img = (name) => `${basePath}/images/${name}`;

const products = [
  {
    icon: 'db.svg',
    title: 'Oracle Database',
    text: 'The flagship relational database since 1979 — and the engine that built the company.',
  },
  {
    icon: 'cloud.svg',
    title: 'OCI Cloud',
    text: 'Oracle Cloud Infrastructure: compute, storage, and AI that competes with the giants.',
  },
  {
    icon: 'server.svg',
    title: 'Fusion Apps',
    text: 'ERP, HCM, and CX suites running the back office of enterprises worldwide.',
  },
  {
    icon: 'java.svg',
    title: 'Java',
    text: 'Stewarded by Oracle since the 2010 Sun acquisition — billions of devices run it.',
  },
];

const stats = [
  { num: '1977', lbl: 'Founded' },
  { num: '$50B+', lbl: 'Annual Revenue' },
  { num: '150K+', lbl: 'Employees' },
  { num: '175+', lbl: 'Countries' },
];

const timeline = [
  { year: '1977', what: 'Founded by Larry Ellison, Bob Miner & Ed Oates as Software Development Laboratories.' },
  { year: '1979', what: 'Ships Oracle V2 — the first commercial SQL relational database.' },
  { year: '1986', what: 'Goes public on the NASDAQ.' },
  { year: '2005', what: 'Acquires PeopleSoft, beginning a wave of major acquisitions.' },
  { year: '2010', what: 'Acquires Sun Microsystems — gaining Java, MySQL & Solaris.' },
  { year: '2016', what: 'Launches Oracle Cloud Infrastructure (OCI) Gen 2.' },
  { year: '2020', what: 'Becomes the cloud partner for TikTok in the U.S.' },
  { year: '2025', what: 'Doubles down on AI infrastructure & datacenter expansion.' },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <img
          src={img('oracle-logo.svg')}
          alt="Pixel-art Oracle wordmark"
          width="420"
          height="120"
          style={{ maxWidth: '90%', height: 'auto', imageRendering: 'pixelated' }}
        />
        <h1>ORACLE CORP.</h1>
        <p className="tag">
          The database empire, rendered in 8-bit. Powering enterprises since 1977.
          <span className="blink">_</span>
        </p>
        <div className="btn-row">
          <a className="btn" href="#about">INSERT COIN</a>
          <a
            className="btn secondary"
            href="https://www.oracle.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            VISIT ORACLE.COM
          </a>
        </div>
      </header>

      <main className="container">
        <section id="about">
          <h2 className="section-title">ABOUT THE PLAYER</h2>
          <div className="pixel-box">
            <p>
              <strong style={{ color: '#fff' }}>Oracle Corporation</strong> is an
              American multinational computer technology company headquartered in
              Austin, Texas. Best known for its namesake{' '}
              <strong style={{ color: 'var(--accent)' }}>Oracle Database</strong>,
              it is one of the largest software companies in the world, selling
              database software, cloud infrastructure (OCI), enterprise resource
              planning software, and a sprawling portfolio of enterprise tools.
            </p>
            <p style={{ marginBottom: 0 }}>
              Co-founded by <strong>Larry Ellison</strong> in 1977, Oracle rode the
              relational-database revolution to become a cornerstone of corporate IT
              — and is now reinventing itself as a cloud &amp; AI infrastructure
              heavyweight.
            </p>
          </div>
        </section>

        <section>
          <h2 className="section-title">HIGH SCORES</h2>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.lbl}>
                <span className="num">{s.num}</span>
                <span className="lbl">{s.lbl}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">POWER-UPS</h2>
          <div className="grid">
            {products.map((p) => (
              <div className="card" key={p.title}>
                <img className="icon" src={img(p.icon)} alt={`${p.title} pixel icon`} width="72" height="72" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">LEVEL HISTORY</h2>
          <div className="pixel-box">
            <ul className="timeline">
              {timeline.map((t) => (
                <li key={t.year}>
                  <span className="year">{t.year}</span>
                  <span className="what">{t.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="showcase">
          <h2 className="section-title">THE DATA FORTRESS</h2>
          <img src={img('datacenter.svg')} alt="Pixel-art Oracle data center scene" width="480" height="320" />
          <p className="caption">
            ~ Oracle data centers span the globe, humming with SQL queries 24/7 ~
          </p>
        </section>
      </main>

      <footer>
        <p>
          Built with <span style={{ color: 'var(--oracle-red)' }}>Next.js</span> &amp;
          deployed on GitHub Pages — 8-bit style.
        </p>
        <p className="disclaimer">
          This is an unofficial, fan-made tribute page created for educational and
          demonstration purposes. &quot;Oracle&quot; and the Oracle logo are trademarks
          of Oracle Corporation. This site is not affiliated with or endorsed by
          Oracle Corporation. All artwork here is original pixel art.
        </p>
      </footer>
    </>
  );
}
