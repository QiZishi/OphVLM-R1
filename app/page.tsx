import Image from "next/image";
import { FaGithub } from "react-icons/fa";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const links = {
  paper: `${basePath}/ophvlm-r1-waica2026.pdf`,
  github: "https://github.com/QiZishi/OphAgent/",
  modelHf: "https://huggingface.co/QiZishi/OphVLM-R1",
  modelMs: "https://www.modelscope.cn/models/MoonNight/OphVLM-R1",
  dataHf: "https://huggingface.co/datasets/QiZishi/OphReason-Vision",
  dataMs: "https://www.modelscope.cn/datasets/MoonNight/OphReason-Vision",
};

const authors = [
  "Zishi Qi",
  "Xiaoya Hu*",
  "Huilin Pan",
  "Ang Gao",
  "Jiaxin Hou",
  "Jiankun Li",
  "Yongao Qian",
];

const curriculum = [
  { label: "Perception", title: "Lesion localization", note: "Single-image visual grounding", count: "2,700" },
  { label: "Comparison", title: "Multi-image selection", note: "Cross-image diagnostic evidence", count: "2,700" },
  { label: "Synthesis", title: "Report generation", note: "Structured long-form reasoning", count: "3,600" },
  { label: "Knowledge", title: "Knowledge Q&A", note: "Visual findings + clinical knowledge", count: "1,000" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="OphVLM-R1 home">
          <Image className="wordmark-mark" src={`${basePath}/model-icon.png`} alt="" width="31" height="42" />
          OphVLM-R1
        </a>
        <div className="nav-links">
          <a href="#method">Method</a>
          <a href="#data">Data</a>
          <a href="#results">Results</a>
          <a href="#citation">Citation</a>
        </div>
        <a className="nav-paper" href={links.paper}>Read paper <span aria-hidden="true">↗</span></a>
      </nav>

      <header className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner">
          <div className="venue-line">
            <span>WAICA 2026</span>
            <span className="venue-rule" />
            <span>Ophthalmic multimodal reasoning</span>
          </div>
          <h1>
            <span className="title-name">OphVLM-R1</span>
            <span className="title-copy">Efficient Ophthalmic Reasoning via Curriculum RL</span>
          </h1>
          <p className="lede">
            A 2B-parameter vision-language model that learns clinical reasoning in the order clinicians do:
            from visual perception to integrated diagnostic judgment.
          </p>

          <div className="authors" aria-label="Paper authors">
            {authors.map((author) => <span key={author}>{author}</span>)}
          </div>
          <p className="affiliation">
            School of Artificial Intelligence and Automation, Huazhong University of Science and Technology
            <span> · </span>* Corresponding author
          </p>

          <div className="hero-actions" aria-label="Project resources">
            <div className="hero-actions-primary">
              <a className="button button-primary" href={links.paper}>Paper <Arrow /></a>
              <a className="button" href={links.github} target="_blank" rel="noreferrer">
                Code <FaGithub aria-hidden="true" size={19} />
              </a>
            </div>
            <div className="hero-actions-resources">
              <a className="button" href={links.modelHf} target="_blank" rel="noreferrer">Model · Hugging Face <Arrow /></a>
              <a className="button" href={links.modelMs} target="_blank" rel="noreferrer">Model · ModelScope <Arrow /></a>
              <a className="button" href={links.dataHf} target="_blank" rel="noreferrer">Dataset · Hugging Face <Arrow /></a>
              <a className="button" href={links.dataMs} target="_blank" rel="noreferrer">Dataset · ModelScope <Arrow /></a>
            </div>
          </div>

          <div className="hero-evidence" aria-label="Key results">
            <div className="evidence-primary">
              <span className="evidence-value">88.24<span>%</span></span>
              <span className="evidence-label">OmniMedVQA-Eye<br />out-of-domain accuracy</span>
            </div>
            <div className="evidence-item">
              <span className="evidence-value">2B</span>
              <span className="evidence-label">parameters</span>
            </div>
            <div className="evidence-item">
              <span className="evidence-value">15,418</span>
              <span className="evidence-label">reasoning trajectories</span>
            </div>
            <div className="evidence-item">
              <span className="evidence-value">+26.21</span>
              <span className="evidence-label">points over SFT on Omni-Eye</span>
            </div>
          </div>
        </div>
      </header>

      <div id="content">
        <figure className="project-visual">
          <Image
            src={`${basePath}/og.png`}
            alt="OphVLM-R1 project overview with an ophthalmic AI assistant and the perception, interpretation, reasoning, and knowledge curriculum stages."
            width="1728"
            height="904"
          />
        </figure>

        <section className="section section-intro" aria-labelledby="overview-title">
          <div className="section-kicker">The core idea</div>
          <div className="intro-grid">
            <h2 id="overview-title">Clinical competence is progressive. Training should be too.</h2>
            <div className="intro-copy">
              <p>
                Ophthalmic MLLMs are constrained by unstructured training data, flat training strategies,
                and model sizes that limit practical deployment. OphVLM-R1 closes the loop across data,
                model, and optimization.
              </p>
              <p>
                The pipeline combines verified Chain-of-Thought data, LoRA-based supervised fine-tuning,
                and curriculum reinforcement learning with sequence-level optimization and hard-sample
                dynamic backtracking.
              </p>
            </div>
          </div>
          <div className="contribution-grid">
            <article>
              <span className="contribution-tag">Verified data</span>
              <h3>OphReason-Vision</h3>
              <p>15,418 reasoning trajectories synthesized from 100K+ clinical cases and 30+ public datasets, with expert agreement κ = 0.82.</p>
            </article>
            <article>
              <span className="contribution-tag">Stable optimization</span>
              <h3>Sequence-level GSPO</h3>
              <p>Sequence-level policy ratios reduce variance accumulation across long clinical reasoning chains.</p>
            </article>
            <article>
              <span className="contribution-tag">Long-tail learning</span>
              <h3>Dynamic backtracking</h3>
              <p>Persistently failed prompts return with higher sampling probability while keeping every rollout on-policy.</p>
            </article>
          </div>
        </section>

        <section className="section pathway-section" id="method" aria-labelledby="pathway-title">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Clinical-pathway curriculum</div>
              <h2 id="pathway-title">From seeing to reasoning</h2>
            </div>
            <p>Four tasks increase in diagnostic complexity and follow the clinical workflow from perceptual grounding to knowledge-intensive decisions.</p>
          </div>
          <div className="pathway" role="list" aria-label="Four-stage curriculum">
            {curriculum.map((stage, index) => (
              <article className="pathway-stage" role="listitem" key={stage.title}>
                <div className="stage-index" aria-hidden="true">0{index + 1}</div>
                <div className="stage-content">
                  <span>{stage.label}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.note}</p>
                </div>
                <div className="stage-count">{stage.count}<span>samples</span></div>
              </article>
            ))}
          </div>

          <figure className="paper-figure figure-wide">
            <div className="figure-label">Figure 2 · Training architecture</div>
            <Image
              src={`${basePath}/assets/training-pipeline.png`}
              alt="Two-stage OphVLM-R1 training pipeline: cold-start supervised fine-tuning followed by four-stage curriculum reinforcement learning with GSPO and hard-sample dynamic backtracking."
              width="2048"
              height="1364"
            />
            <figcaption>
              Stage 1 injects domain knowledge through LoRA-based SFT. Stage 2 progressively increases task difficulty and uses mixed verifiable and judge rewards.
            </figcaption>
          </figure>
        </section>

        <section className="section data-section" id="data" aria-labelledby="data-title">
          <div className="section-heading">
            <div>
              <div className="section-kicker">OphReason-Vision</div>
              <h2 id="data-title">Reasoning data, closed-loop verified</h2>
            </div>
            <p>Standardization, structured synthesis, and expert-collaborative optimization turn heterogeneous ophthalmic records into quality-controlled reasoning trajectories.</p>
          </div>

          <figure className="paper-figure">
            <div className="figure-label">Figure 1 · Dataset construction</div>
            <Image
              src={`${basePath}/assets/data-pipeline.png`}
              alt="Three-stage data pipeline showing data standardization, structured clinical reasoning synthesis, and expert-collaborative optimization for OphReason-Vision."
              width="2048"
              height="1237"
              loading="lazy"
            />
            <figcaption>
              Automated LVLM-as-a-Judge filtering uses a 0.7 threshold; three board-certified ophthalmologists review the difficult 18% of samples.
            </figcaption>
          </figure>

          <div className="table-card">
            <div className="table-title">
              <h3>Dataset composition</h3>
              <p>13,418 training samples + 2,000 held-out cases</p>
            </div>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="OphReason-Vision dataset statistics table">
              <table>
                <thead><tr><th>Subset</th><th>N</th><th>Token range</th><th>Images</th><th>Purpose</th></tr></thead>
                <tbody>
                  <tr><td><strong>cold_start</strong></td><td>3,418</td><td>1,609–2,113</td><td>1–2</td><td>Cold-start SFT</td></tr>
                  <tr><td>Lesion Localization</td><td>2,700</td><td>1,038–1,069</td><td>1</td><td>Stage 1</td></tr>
                  <tr><td>Multi-image Selection</td><td>2,700</td><td>1,115–2,240</td><td>1–2</td><td>Stage 2</td></tr>
                  <tr><td>Report Generation</td><td>3,600</td><td>1,012–5,985</td><td>1–5</td><td>Stage 3</td></tr>
                  <tr><td>Knowledge Q&amp;A</td><td>1,000</td><td>1,012–5,985</td><td>1–5</td><td>Stage 4</td></tr>
                  <tr className="row-eval"><td><strong>eval_in_domain</strong></td><td>2,000</td><td>1,060–1,138</td><td>1–2</td><td>Evaluation</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section results-section" id="results" aria-labelledby="results-title">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Evaluation</div>
              <h2 id="results-title">A smaller model, a stronger reasoning path</h2>
            </div>
            <p>OphVLM-R1 is evaluated on held-out in-domain cases, 31 fine-grained fundus tasks, and an out-of-domain ophthalmic VQA benchmark drawn from 11 independent sources.</p>
          </div>

          <div className="benchmark-cards" aria-label="Headline benchmark results">
            <article><span>In-Domain</span><strong>38.40%</strong><small>2,000 cases · 4 tasks</small></article>
            <article><span>Fundus-MMBench</span><strong>42.58%</strong><small>620 samples · 31 tasks</small></article>
            <article className="benchmark-featured"><span>OmniMedVQA-Eye</span><strong>88.24%</strong><small>10,044 samples · 11 sources</small></article>
            <article><span>Reference avg.</span><strong>56.41%</strong><small>+4.46 over InternVL3.5-4B</small></article>
          </div>

          <div className="table-card">
            <div className="table-title">
              <h3>Evaluation datasets</h3>
              <p>Three complementary dimensions of ophthalmic reasoning</p>
            </div>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Evaluation dataset statistics table">
              <table>
                <thead><tr><th>Dataset</th><th>Samples</th><th>Tasks</th><th>Type</th></tr></thead>
                <tbody>
                  <tr><td><strong>In-Domain</strong></td><td>2,000</td><td>4</td><td>Multiple-choice</td></tr>
                  <tr><td><strong>Fundus-MMBench</strong></td><td>620</td><td>31</td><td>Fine-grained fundus</td></tr>
                  <tr className="row-eval"><td><strong>OmniMedVQA-Eye</strong></td><td>10,044</td><td>11 sources</td><td>Out-of-domain VQA</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-card results-table-card">
            <div className="table-title">
              <h3>Main results</h3>
              <p>Accuracy (%) · best and second-best are highlighted per benchmark</p>
            </div>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Main benchmark results table">
              <table className="results-table">
                <thead><tr><th>Model</th><th>In-Domain</th><th>Fundus</th><th>Omni-Eye</th><th>Avg.*</th></tr></thead>
                <tbody>
                  <tr className="group-row"><td colSpan={5}>Generic MLLMs</td></tr>
                  <tr><td>InternVL3.5-2B</td><td>34.50</td><td>36.61</td><td>55.47</td><td>42.19</td></tr>
                  <tr><td>InternVL3.5-4B</td><td>36.23</td><td>42.10</td><td>77.51</td><td>51.95</td></tr>
                  <tr className="group-row"><td colSpan={5}>Medical MLLMs (RLVR)</td></tr>
                  <tr><td>MedVLM-R1-2B</td><td>27.80</td><td>20.81</td><td>68.06</td><td>38.89</td></tr>
                  <tr className="group-row"><td colSpan={5}>Large medical MLLMs (SFT, off-the-shelf)</td></tr>
                  <tr><td>Lingshu-7B</td><td><strong>44.20</strong></td><td>41.29</td><td><u>87.42</u></td><td><strong>57.64</strong></td></tr>
                  <tr><td>HuatuoGPT-Vision-7B</td><td>38.30</td><td>28.06</td><td>71.78</td><td>46.05</td></tr>
                  <tr className="group-row"><td colSpan={5}>Ophthalmic MLLMs (SFT, off-the-shelf)</td></tr>
                  <tr><td>FundusExpert-8B</td><td>31.20</td><td><strong>54.84</strong></td><td>64.71</td><td>50.25</td></tr>
                  <tr className="group-row"><td colSpan={5}>Ophthalmic MLLMs (RLVR)</td></tr>
                  <tr><td>OphthaReason-Intern-2B</td><td>31.00</td><td>35.48</td><td>79.61</td><td>48.70</td></tr>
                  <tr><td>OphthaReason-Qwen-3B</td><td>36.60</td><td>38.87</td><td>86.86</td><td>54.11</td></tr>
                  <tr className="ours-row"><td><strong>OphVLM-R1-2B (Ours)</strong></td><td><u>38.40</u></td><td><u>42.58</u></td><td><strong>88.24</strong></td><td><u>56.41</u></td></tr>
                </tbody>
              </table>
            </div>
            <p className="table-note">* The cross-benchmark average is reference-only because task scales, formats, and random baselines differ. Within-benchmark ranking is the meaningful comparison.</p>
          </div>

          <div className="table-card ablation-card">
            <div className="table-title">
              <h3>What makes the difference?</h3>
              <p>Ablation study · ΔOmni is the drop from the full model</p>
            </div>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Ablation study results table">
              <table>
                <thead><tr><th>Configuration</th><th>In-Domain</th><th>Fundus</th><th>Omni-Eye</th><th>ΔOmni</th></tr></thead>
                <tbody>
                  <tr className="ours-row"><td><strong>OphVLM-R1 (Full)</strong></td><td><strong>38.40%</strong></td><td><strong>42.58%</strong></td><td><strong>88.24%</strong></td><td>—</td></tr>
                  <tr className="group-row"><td colSpan={5}>Training strategy</td></tr>
                  <tr><td>SFT Only</td><td>37.52%</td><td>34.47%</td><td>62.03%</td><td className="drop">−26.21</td></tr>
                  <tr><td>SFT + RL One-shot</td><td>37.96%</td><td>38.62%</td><td>78.14%</td><td className="drop">−10.10</td></tr>
                  <tr><td>SFT + RL Shuffled</td><td>37.73%</td><td>37.85%</td><td>76.48%</td><td className="drop">−11.76</td></tr>
                  <tr className="group-row"><td colSpan={5}>Stage ablation</td></tr>
                  <tr><td>w/o Stage 1 (Lesion Loc.)</td><td>38.14%</td><td>40.43%</td><td>85.62%</td><td className="drop">−2.62</td></tr>
                  <tr><td>w/o Stage 2 (Multi-image)</td><td>38.02%</td><td>40.17%</td><td>85.13%</td><td className="drop">−3.11</td></tr>
                  <tr><td>w/o Stage 3 (Report Gen.)</td><td>37.88%</td><td>39.72%</td><td>84.38%</td><td className="drop">−3.86</td></tr>
                  <tr><td>w/o Stage 4 (Knowledge QA)</td><td>38.07%</td><td>40.31%</td><td>85.47%</td><td className="drop">−2.77</td></tr>
                  <tr className="group-row"><td colSpan={5}>Component ablation</td></tr>
                  <tr><td>w/ GRPO (token-level)</td><td>37.84%</td><td>39.76%</td><td>84.52%</td><td className="drop">−3.72</td></tr>
                  <tr><td>w/o Hard Sample BT</td><td>38.11%</td><td>40.83%</td><td>86.12%</td><td className="drop">−2.12</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <aside className="reading-note" aria-label="Interpretation note">
            <span>Read with care</span>
            <p>The 7B/8B baselines are evaluated off-the-shelf, while OphVLM-R1 is domain-trained. The strongest evidence comes from same-scale and same-architecture comparisons. Results are from single runs without confidence intervals.</p>
          </aside>
        </section>

        <section className="section resources-section" aria-labelledby="resources-title">
          <div className="section-kicker">Open resources</div>
          <h2 id="resources-title">Use the model. Study the data. Reproduce the pipeline.</h2>
          <div className="resource-grid">
            <article>
              <span className="resource-type">Model weights</span>
              <h3>OphVLM-R1</h3>
              <p>2B-parameter ophthalmic multimodal reasoning model.</p>
              <div><a href={links.modelHf} target="_blank" rel="noreferrer">Hugging Face <Arrow /></a><a href={links.modelMs} target="_blank" rel="noreferrer">ModelScope <Arrow /></a></div>
            </article>
            <article>
              <span className="resource-type">Dataset</span>
              <h3>OphReason-Vision</h3>
              <p>Verified ophthalmic Chain-of-Thought reasoning trajectories.</p>
              <div><a href={links.dataHf} target="_blank" rel="noreferrer">Hugging Face <Arrow /></a><a href={links.dataMs} target="_blank" rel="noreferrer">ModelScope <Arrow /></a></div>
            </article>
            <article>
              <span className="resource-type">System code</span>
              <h3>OphAgent</h3>
              <p>Open-source code for the associated ophthalmic agent system.</p>
              <div><a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a></div>
            </article>
          </div>
        </section>

        <section className="section citation-section" id="citation" aria-labelledby="citation-title">
          <div>
            <div className="section-kicker">Citation</div>
            <h2 id="citation-title">Build on this work</h2>
            <p>If OphVLM-R1 or OphReason-Vision supports your research, please cite the WAICA 2026 paper.</p>
          </div>
          <pre tabIndex={0}><code>{`@inproceedings{qi2026ophvlm,
  title     = {OphVLM-R1: Efficient Ophthalmic
               Reasoning via Curriculum Reinforcement Learning},
  author    = {Qi, Zishi and Hu, Xiaoya and Pan, Huilin
               and Gao, Ang and Hou, Jiaxin and Li, Jiankun
               and Qian, Yongao},
  booktitle = {Proceedings of the World Artificial
               Intelligence Conference Academic (WAICA)},
  year      = {2026}
}`}</code></pre>
        </section>
      </div>

      <footer>
        <div><strong>OphVLM-R1</strong><span>Efficient ophthalmic reasoning through curriculum RL.</span></div>
        <p>WAICA 2026 · Huazhong University of Science and Technology</p>
      </footer>
    </main>
  );
}
