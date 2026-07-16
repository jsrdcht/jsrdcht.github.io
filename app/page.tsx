import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tuo Chen — Academic Homepage",
  description:
    "Tuo Chen is a Ph.D. candidate at Southeast University working on self-supervised learning, representation learning, and trustworthy AI.",
};

const published = [
  {
    year: "2026",
    venue: "ACM MM 2026",
    title: "DEFUSE: Generalizable Backdoor Defense for Self-Supervised Encoders with Generative Priors",
    authors: <><strong>Tuo Chen</strong>, Jie Gui, Minjing Dong, Lanting Fang, Ju Jia, Benlei Cui, and Jian Liu</>,
    summary: "Projects representations back into pixel space with generative priors to diagnose anomalous behavior.",
    links: [],
    note: "Accepted",
  },
  {
    year: "2025",
    venue: "ICCV",
    title: "Backdooring Self-Supervised Contrastive Learning by Noisy Alignment",
    authors: (
      <><strong>Tuo Chen</strong>, Jie Gui, Minjing Dong, Ju Jia, Lanting Fang, and Jian Liu</>
    ),
    summary: "A data-poisoning framework that simulates malicious contrastive-learning gradients through noisy alignment.",
    links: [{ label: "Code", href: "https://github.com/jsrdcht/SSL-Backdoor" }],
    image: "/papers/noisy-alignment-figure.png",
    imageAlt: "Noisy Alignment intuition: aligning the trigger with the target while compressing unrelated features.",
    featured: true,
  },
  {
    year: "2025",
    venue: "IEEE TIP",
    title: "Exploring the Coordination of Frequency and Attention in Masked Image Modeling",
    authors: (
      <>Jie Gui, <strong>Tuo Chen</strong>, Minjing Dong, Zhengqi Liu, Hao Luo, James Tin-Yau Kwok, and Yuan Yan Tang</>
    ),
    summary: "Coordinates frequency-domain signals and attention to guide mask sampling in self-supervised pre-training.",
    links: [{ label: "DOI", href: "https://doi.org/10.1109/TIP.2025.3592555" }],
    image: "/papers/famt-overview.png",
    imageAlt: "Overview of the FAMT masking and patch-throwing pipeline.",
  },
  {
    year: "2025",
    venue: "IEEE CRESS",
    title: "Towards Understanding Masked Distillation",
    authors: <><strong>Tuo Chen</strong> and Jie Gui</>,
    summary: "Studies the representations and training dynamics of masked distillation, with a simple learning-rate adjustment yielding strong fine-tuning performance.",
    links: [],
    image: "/papers/masked-distillation-attention.jpg",
    imageAlt: "Attention-distance analysis across transformer layers from the masked distillation study.",
  },
  {
    year: "2024",
    venue: "IEEE TPAMI",
    title: "A Survey on Self-Supervised Learning: Algorithms, Applications, and Future Trends",
    authors: (
      <>Jie Gui, <strong>Tuo Chen</strong>, Jing Zhang, Qiong Cao, Zhenan Sun, Hao Luo, and Dacheng Tao</>
    ),
    summary: "A comprehensive review connecting the motivations, evolution, applications, and open questions of self-supervised learning.",
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/TPAMI.2024.3415112" },
      { label: "Resources", href: "https://github.com/guijiejie/SSL" },
    ],
    image: "/papers/ssl-survey-pipeline.png",
    imageAlt: "General pipeline of self-supervised pre-training and transfer to downstream tasks.",
    note: "ESI Top 1% Highly Cited Paper",
  },
];

const underReview = [
  {
    venue: "Preprint · 2026",
    title: "The Platonic Defense: Backdoor Defense for Self-Supervised Encoders in the Era of Large-Scale Pre-training",
    authors: <><strong>Tuo Chen</strong>, Minjing Dong, Benlei Cui, Jian Liu, and Jie Gui</>,
    summary: "Detects representation anomalies by exploiting convergence patterns across large-scale pretrained encoders.",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2606.29451" }],
  },
];

function PaperCard({ paper }: { paper: (typeof published)[number] | (typeof underReview)[number] }) {
  const hasImage = "image" in paper && typeof paper.image === "string";

  return (
    <article className={`publication-card ${hasImage ? "has-visual" : ""} ${"featured" in paper && paper.featured ? "featured" : ""}`}>
      {hasImage ? (
        <figure className="paper-visual">
          <img src={paper.image} alt={("imageAlt" in paper && paper.imageAlt) || `Figure from ${paper.title}`} />
        </figure>
      ) : (
        <div className="paper-mark" aria-hidden="true">{paper.venue.split(" ")[0]}</div>
      )}
      <div className="paper-content">
        <div className="paper-heading">
          <h3>{paper.title}</h3>
          <span className="venue-badge">{paper.venue}</span>
        </div>
        <p className="authors">{paper.authors}</p>
        <p className="paper-summary">{paper.summary}</p>
        {"note" in paper && paper.note ? <p className="paper-note">★ {paper.note}</p> : null}
        {paper.links.length > 0 ? (
          <div className="paper-links">
            {paper.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">[{link.label}]</a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#about" aria-label="Tuo Chen, back to introduction">Tuo Chen</a>
        <nav aria-label="Primary navigation">
          <a href="#news">News</a>
          <a href="#experience">Experience</a>
          <a href="#publications">Publications</a>
          <a href="#community">Community</a>
          <a href="#awards">Awards</a>
          <a href="#service">Service</a>
          <a className="nav-cv" href="/Tuo_Chen_CV.pdf" target="_blank">CV</a>
        </nav>
      </header>

      <div className="page-grid">
        <aside className="profile-card" aria-label="Profile">
          <img className="portrait" src="/tuo-chen.jpg" alt="Portrait of Tuo Chen" />
          <h1>Tuo Chen</h1>
          <p className="role">Ph.D. Candidate · Southeast University</p>
          <p className="bio">Researching self-supervised representation learning and trustworthy machine learning.</p>
          <div className="profile-rule" />
          <ul className="profile-links">
            <li><span aria-hidden="true">⌂</span> Hangzhou, China</li>
            <li><span aria-hidden="true">✉</span> <a href="mailto:jsrdcht@gmail.com">Email</a></li>
            <li><span aria-hidden="true">◫</span> <a href="https://scholar.google.com/citations?user=bStPloYAAAAJ&hl=en" target="_blank" rel="noreferrer">Google Scholar</a></li>
            <li><span aria-hidden="true">⌘</span> <a href="https://github.com/jsrdcht" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><span aria-hidden="true">K</span> <a href="https://www.kaggle.com/jsrdcht" target="_blank" rel="noreferrer">Kaggle</a></li>
            <li><span aria-hidden="true">知</span> <a href="https://www.zhihu.com/people/chen-tuo-2-41" target="_blank" rel="noreferrer">Zhihu</a></li>
          </ul>
          <a className="cv-button" href="/Tuo_Chen_CV.pdf" target="_blank">Download CV <span>↗</span></a>
        </aside>

        <main>
          <section id="about" className="hero-section">
            <p className="eyebrow">Hello, I&apos;m Tuo.</p>
            <h2>Building representations that are <em>useful, understandable,</em> and <em>secure.</em></h2>
            <p className="lead">
              I am a Ph.D. candidate at the School of Cyber Science and Engineering, Southeast University, advised by Prof. Jie Gui. My work sits at the intersection of self-supervised learning, representation learning, and trustworthy AI, with a particular focus on backdoor attacks and defenses.
            </p>
            <div className="interest-list" aria-label="Research interests">
              <span>Self-Supervised Learning</span>
              <span>Representation Learning</span>
              <span>Backdoor Attacks &amp; Defenses</span>
              <span>Generative Models</span>
            </div>
          </section>

          <section id="news">
            <div className="section-heading"><span>01</span><h2>News</h2></div>
            <div className="news-box">
              <ul className="news-list">
                <li><time>2026.07</time><span>Won a <strong>Silver Medal</strong> in the Kaggle NeuralGoal competition, ranking <strong>40 / 3,061</strong>.</span></li>
                <li><time>2026.07</time><span><strong>DEFUSE</strong> was accepted to ACM MM 2026.</span></li>
                <li><time>2026.06</time><span><strong>The Platonic Defense</strong> is available as an arXiv preprint.</span></li>
                <li><time>2025</time><span><strong>Backdooring Self-Supervised Contrastive Learning by Noisy Alignment</strong> appeared at ICCV 2025.</span></li>
                <li><time>2025</time><span>Our work on coordinating frequency and attention in masked image modeling was published in IEEE TIP.</span></li>
                <li><time>2024.09</time><span>Joined Ant Group&apos;s AI Identity Intelligence Team as a research intern.</span></li>
                <li><time>2024</time><span>Our self-supervised learning survey was published in IEEE TPAMI and recognized as an ESI Top 1% Highly Cited Paper.</span></li>
              </ul>
            </div>
          </section>

          <section id="experience">
            <div className="section-heading"><span>02</span><h2>Experience &amp; Education</h2></div>
            <div className="timeline">
              <article className="experience-card">
                <div className="institution-logo institution-logo--wide">
                  <img src="/logo-ant-group.png" alt="Ant Group logo" />
                </div>
                <div><p className="date">Sep 2024 — Present</p><h3>Ant Group</h3><p>Research Intern · Big Security Business Group, AI Identity Intelligence Team</p><p className="muted">Hangzhou, China · Manager: Jian Liu</p></div>
              </article>
              <article className="experience-card">
                <div className="institution-logo institution-logo--wide">
                  <img src="/logo-damo-academy.jpeg" alt="Alibaba DAMO Academy logo" />
                </div>
                <div><p className="date">Mar 2022 — May 2022</p><h3>DAMO Academy</h3><p>Research Intern · Short-term research internship</p><p className="muted">Hangzhou, China · Manager: Dr. Hao Luo</p></div>
              </article>
              <article className="experience-card education-card">
                <div className="institution-logo institution-logo--seal">
                  <img src="/logo-southeast-university.png" alt="Southeast University emblem" />
                </div>
                <div><p className="date">Sep 2021 — Dec 2026 (expected)</p><h3>Southeast University</h3><p>Ph.D. in Electronic Information · School of Cyber Science and Engineering</p><p className="muted">Supervisor: Prof. Jie Gui</p></div>
              </article>
              <article className="experience-card education-card">
                <div className="institution-logo institution-logo--seal">
                  <img src="/logo-southeast-university.png" alt="Southeast University emblem" />
                </div>
                <div><p className="date">Sep 2019 — Jun 2021</p><h3>Southeast University</h3><p>M.Eng. in Electronic Information · School of Cyber Science and Engineering</p><p className="muted">Supervisor: Prof. Changsheng Wang</p></div>
              </article>
              <article className="experience-card education-card">
                <div className="institution-logo institution-logo--seal">
                  <img src="/logo-lanzhou-university.png" alt="Lanzhou University emblem" />
                </div>
                <div><p className="date">Sep 2015 — Jun 2019</p><h3>Lanzhou University</h3><p>B.Eng. in Information Security · School of Information Science and Engineering</p></div>
              </article>
            </div>
          </section>

          <section id="publications">
            <div className="section-heading"><span>03</span><h2>Publications</h2></div>
            <p className="section-intro">Selected publications. My name is shown in bold.</p>
            <div className="publication-list">{published.map((paper) => <PaperCard key={paper.title} paper={paper} />)}</div>
            <details className="under-review">
              <summary>Under review &amp; recent preprints <span>{underReview.length}</span></summary>
              <div className="publication-list">{underReview.map((paper) => <PaperCard key={paper.title} paper={paper} />)}</div>
            </details>
          </section>

          <section id="community">
            <div className="section-heading"><span>04</span><h2>Community Contributions</h2></div>
            <div className="community-grid">
              <a className="project-card" href="https://github.com/jsrdcht/SSL-Backdoor" target="_blank" rel="noreferrer">
                <span className="project-index">01</span><h3>SSL-Backdoor</h3><p>An open-source toolbox for backdoor attacks and evaluation in self-supervised learning.</p><span className="project-link">View on GitHub ↗</span>
              </a>
            </div>
          </section>

          <section id="awards">
            <div className="section-heading"><span>05</span><h2>Awards</h2></div>
            <div className="award-list">
              <article><time>2024</time><div><h3>National Scholarship</h3><p>Second Prize</p></div></article>
              <article><time>2023</time><div><h3>2nd Place · iBioHash Challenge</h3><p>10th Fine-Grained Visual Categorization Workshop, CVPR 2023</p></div></article>
              <article><time>2022</time><div><h3>Second Place · Fine-Grained Image Analysis Challenge</h3><p>ACCV 2022 Workshop</p></div></article>
            </div>
          </section>

          <section id="service">
            <div className="section-heading"><span>06</span><h2>Academic Service</h2></div>
            <div className="service-card">
              <p className="service-label">Reviewer</p>
              <p>AAAI · NeurIPS · ICLR · IJCAI · IEEE TPAMI · IEEE TIP · IEEE TCSVT · Neural Networks</p>
            </div>
          </section>

          <footer>
            <p>Designed from the <a href="https://github.com/WD7ang/WowPage" target="_blank" rel="noreferrer">WowPage</a> template · Last updated July 2026</p>
            <a href="#about">Back to top ↑</a>
          </footer>
        </main>
      </div>
    </div>
  );
}
