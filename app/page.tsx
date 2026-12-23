import type { ReactNode } from 'react';
import { ProjectStage } from './project-stage';
import { EloLadder } from './elo-ladder';

const SCHOLAR = 'https://scholar.google.com/citations?user=A1g8314AAAAJ&hl=en';

const hero = {
  intro:
    'I\'m Victor, a machine learning researcher working on reinforcement, imitation, and reward learning, and multi-agent systems.',
};

const bioRight: ReactNode[] = [
  <>
    <strong>I recently completed my PhD</strong> in Computer Science at the University of Neuchâtel, advised by
    Prof. Christos Dimitrakakis. My thesis, <em>Environmental Interventions for Efficient Reward
    Inference and Robust Teamwork</em>, connects (inverse) reinforcement learning, active learning,
    and multi-agent systems. I also worked on other topics, such as combinatorial and contextual bandits, and
    curriculum learning.
  </>,
  <>
    I love working on both the theoretical and the practical side of these subjects. On the theory
    side, I have worked on sample-complexity guarantees for active inverse reinforcement learning,
    reward identifiability conditions in multi-agent settings, and robustness guarantees for
    policies that must act with others without prior coordination. On the practical side, I
    consistently handled the empirical validation of my publications myself. These experiments range
    from synthetic, randomised environments designed to check that the theory holds in verifiable
    settings, to non-tabular benchmarks such as MuJoCo, Melting Pot, SocialJax, and the Atari suite.
  </>,
];

const bioLeft: ReactNode[] = [
  <>
    <strong>Beyond standard research</strong>, I work on solving notoriously hard video games with AI
    (Minecraft, Super Smash Bros. Melee, Pokémon Red, …) under human constraints, e.g. no privileged
    actions or information, and realistic reaction times. I have two reasons for this. (1) These
    games are incredible testbeds for research: they demand complex strategies, and getting agents to
    learn and model them means pushing today’s limits of AI with little available compute. (2) The
    agents are useful to players: they can be sparring partners, a way to explore new strategies,
    and a user-friendly way to experiment with AI. For example, my project SeedSmash lets anyone
    train their own agent with a customised reward function, without needing to know how the AI
    works in the background.
  </>,
  <>
    To make this possible, I built my own computing cluster and, before AI coding was a thing, my
    own training libraries, which gave me highly efficient pipelines for agent–environment
    interaction and learning. Check out my <a className="inline-link" href="#projects">projects</a>{' '}
    if you are curious.
  </>,
];

type Publication = {
  year: string;
  title: string;
  venue: string;
  note?: string;
  highlight?: string;
  href?: string;
  abstract?: string;
};

const publications: Publication[] = [
  {
    year: '2026',
    title: 'Reward Distillation',
    venue: 'Work in progress',
    abstract:
      'Inverse reinforcement learning (IRL) is a min-max problem whose inner step is itself reinforcement learning. With a neural reward, that inner step is unstable under a moving target. Reward distillation removes the inner problem. It clones the expert, then fits the reward under which the clone least wants to deviate after one improvement step, a single convex optimisation. We prove that it recovers a reward explaining the expert, even an arbitrarily suboptimal one, with guarantees inherited from behavioural cloning. We also show that rewards can be taken linear in the clone’s features. On the full Atari suite, where standard IRL fails or needs careful tuning, it performs best without needing any.',
  },
  {
    year: '2026',
    title: 'Inferring Transferable Rewards via Active Inverse Reinforcement Learning',
    venue: 'EWRL',
    highlight: 'Oral presentation',
    href: 'https://arxiv.org/abs/2611.03296',
    abstract:
      'Inverse Reinforcement Learning (IRL) aims to recover expert rewards that transfer across environments with differing dynamics. Prior work has shown that such transfer is possible when gathering expert demonstrations across sufficiently different dynamics. In practice, however, expert demonstrations are costly, making it critical to select the right dynamics to reduce the quantity of expert data required for learning transferable rewards. We propose a two-phase approach: we first cycle through the available dynamics to obtain a reliable reward estimate, then actively select dynamics to reduce our uncertainty about the expert reward. Crucially, this yields novel sample complexity guarantees on transfer that hold for any dynamics, with a rate independent of the number of available dynamics. Empirically, our method significantly reduces the number of expert demonstrations needed to learn a transferable reward.',
  },
  {
    year: '2026',
    title: 'Inference of Altruism and Intrinsic Rewards in Multi-Agent Systems',
    venue: 'AAMAS',
    href: 'https://arxiv.org/abs/2509.07650',
    abstract:
      'Human interactions are influenced by emotions, temperament, and affection, often conflicting with individuals’ underlying preferences. Without explicit knowledge of those preferences, judging whether behaviour is appropriate becomes guesswork, leaving us highly prone to misinterpretation. Yet, such understanding is critical if autonomous agents are to collaborate effectively with humans. We frame the problem with multi-agent inverse reinforcement learning and show that even a simple model, where agents weigh their own welfare against that of others, can cover a wide range of social behaviours. Using novel Bayesian techniques, we find that intrinsic rewards and altruistic tendencies can be reliably identified by placing agents in different groups. Crucially, this disentanglement of intrinsic motivation from altruism enables the synthesis of new behaviours aligned with any desired level of altruism, even when demonstrations are drawn from restricted behaviour profiles.',
  },
  {
    year: '2026',
    title: 'Fair Contracts in Principal–Agent Games with Heterogeneous Types',
    venue: 'AAMAS',
    note: 'Extended abstract',
    href: 'https://arxiv.org/abs/2506.15887',
    abstract:
      'Fairness is desirable yet challenging to achieve within multi-agent systems, especially when agents differ in latent traits that affect their abilities. This hidden heterogeneity often leads to unequal distributions of wealth, even when agents operate under the same rules. Motivated by real-world examples, we propose a framework based on repeated principal-agent games, where a principal, who also can be seen as a player of the game, learns to offer adaptive contracts to agents. By leveraging a simple yet powerful contract structure, we show that a fairness-aware principal can learn homogeneous linear contracts that equalize outcomes across agents in a sequential social dilemma. Importantly, this fairness does not come at the cost of efficiency: our results demonstrate that it is possible to promote equity and stability in the system while preserving overall performance.',
  },
  {
    year: '2025',
    title: 'A Minimax Approach to Ad Hoc Teamwork',
    venue: 'AAMAS',
    href: 'https://arxiv.org/abs/2502.02377',
    abstract:
      'We propose a minimax-Bayes approach to Ad Hoc Teamwork (AHT) that optimizes policies against an adversarial prior over partners, explicitly accounting for uncertainty about partners at time of deployment. Unlike existing methods that assume a specific distribution over partners, our approach improves worst-case performance guarantees. Extensive experiments, including evaluations on coordinated cooking tasks from the Melting Pot suite, show our method’s superior robustness compared to self-play, fictitious play, and best response learning. Our work highlights the importance of selecting an appropriate training distribution over teammates to achieve robustness in AHT.',
  },
  {
    year: '2024',
    title: 'Environment Design for Inverse Reinforcement Learning',
    venue: 'ICML',
    highlight: 'Oral · Top 1%',
    href: 'https://arxiv.org/abs/2210.14972',
    abstract:
      'Learning a reward function from demonstrations suffers from low sample-efficiency. Even with abundant data, current inverse reinforcement learning methods that focus on learning from a single environment can fail to handle slight changes in the environment dynamics. We tackle these challenges through adaptive environment design. In our framework, the learner repeatedly interacts with the expert, with the former selecting environments to identify the reward function as quickly as possible from the expert’s demonstrations in said environments. This results in improvements in both sample-efficiency and robustness, as we show experimentally, for both exact and approximate inference.',
  },
];

type Project = {
  name: string;
  meta: string;
  description: string;
  details?: string;
  steps?: string[];
  href?: string;
  cta?: string;
  report?: string;
  status?: string;
  clips?: string[];
  poster?: string;
  shots?: { src: string; alt: string }[];
  chart?: ReactNode;
};

const projects: Project[] = [
  {
    name: 'SeedSmash',
    meta: '2022—Present',
    description:
      'An open tournament where anyone designs a reinforcement learning agent, watches it learn, and sees it compete in Super Smash Bros. Melee.',
    details:
      'Agents are recurrent networks that pick from a 50-dimensional action space 20 times per second, on rich observations delayed by 200 ms to emulate human reaction time. Training generates nearly 3 hours of gameplay per minute and covers up to 15 agents at once. The population has to stay stable as it learns: dominant agents must keep performing, and dominated ones must keep improving against stronger opponents instead of giving up.',
    href: 'https://seedsmash.ai',
    cta: 'Visit SeedSmash',
    report: '/SeedSmash-Technical-Report.pdf',
    clips: [1, 2, 3, 4].map((n) => `/clips/seedsmash-${n}.mp4`),
    poster: '/clips/seedsmash-poster.jpg',
    shots: [
      { src: '/projects/seedsmash-bot-editor.jpg', alt: 'SeedSmash bot customisation panel' },
      { src: '/projects/seedsmash-bot-stats.jpg', alt: 'SeedSmash bot statistics page' },
    ],
  },
  {
    name: 'Atalante',
    meta: '2026—Present',
    description:
      'A 20-million-parameter model that speedruns Minecraft from pixels. It may soon be the first AI agent to finish the game consistently in under 10 minutes.',
    details: 'Random Seed Glitchless, official MCSR format. The training pipeline has three stages.',
    steps: [
      'Label 12,000 hours of top human speedrunner gameplay with keyboard and mouse inputs, using an inverse dynamics model.',
      'Pretrain a behaviour model on those labels with behavioural cloning.',
      'Fine-tune with RL on binary rewards, using the human dataset as a curriculum of increasingly hard tasks.',
    ],
    status: 'To be publicly revealed soon.',
  },
  {
    name: 'Polaris',
    meta: '2024—2026',
    description: 'The deep multi-agent reinforcement learning framework behind SeedSmash and my research.',
    details:
      'Modular and distributed, with asynchronous rollouts, batched inference, adaptive policies, and large-scale multi-agent experiments.',
    href: 'https://github.com/villinvic/Polaris',
    cta: 'View on GitHub',
  },
  {
    name: 'Georges',
    meta: '2021—2022',
    description: 'The predecessor of SeedSmash: evolutionary reinforcement learning for 2 vs 2 Super Smash Bros. Melee.',
    details:
      'Combines population-based training, genetic operators (mutation, crossover), and simulated tournaments. Players are trained with V-trace and ranked by Elo.',
    href: 'https://github.com/villinvic/Georges',
    chart: <EloLadder />,
    cta: 'View on GitHub',
  },
];

const hasClips = (project: Project) => Boolean(project.clips?.length);
// Most recent first, by start year, like the publication list.
// Display order, chosen by hand: the current project first, then SeedSmash and the framework behind it.
const projectOrder = ['Atalante', 'SeedSmash', 'Polaris', 'Georges'];
const projectsByYear = [...projects].sort((a, b) => projectOrder.indexOf(a.name) - projectOrder.indexOf(b.name));

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Victor Villin, home">Victor Villin</a>
        <nav aria-label="Main navigation">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#projects">Projects</a>
          <a href="/Victor-Villin-CV.pdf">CV</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">PhD in Machine Learning · Geneva — Lausanne, Switzerland</p>
          <h1 className="hero-intro">{hero.intro}</h1>
          <p className="availability">Currently open to work and postdoctoral opportunities.</p>
          <div className="hero-links" aria-label="Profile links">
            <a href="mailto:victor.villin@unine.ch">Email <span aria-hidden="true">↗</span></a>
            <a href={SCHOLAR}>Scholar <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/villinvic">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/victor-villin/">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="portrait-wrap">
          <img className="portrait" src="/victor-villin.jpg" alt="Victor Villin smiling at a conference" width="360" height="360" />
        </figure>
      </section>

      <section className="section research-section" id="research">
        <p className="section-label">Research</p>
        <div className="section-body intro-grid">
          <p className="statement">
            I study how AI can learn what people want by watching them act, and how it can stay
            reliable alongside partners it has never met.
          </p>
          <div className="research-notes notes-right">
            {bioRight.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="research-notes notes-left">
            {bioLeft.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="section split" id="publications">
        <p className="section-label">Selected publications</p>
        <div className="section-body publication-list">
          {publications.map((publication) => (
            <article className="publication" key={publication.title} tabIndex={publication.abstract ? 0 : undefined}>
              <span className="pub-year">{publication.year}</span>
              <div>
                <h3>
                  {publication.href ? <a href={publication.href}>{publication.title}</a> : publication.title}
                </h3>
                <small>
                  {publication.venue}
                  {publication.note && <> · {publication.note}</>}
                  {publication.highlight && <> · <span className="oral">{publication.highlight}</span></>}
                </small>
                {publication.abstract && (
                  <div className="abstract">
                    <p><span className="abstract-label">Abstract</span>{publication.abstract}</p>
                  </div>
                )}
              </div>
              {publication.href && <a className="arrow" href={publication.href} aria-hidden="true" tabIndex={-1}>↗</a>}
            </article>
          ))}
          <a className="text-link" href={SCHOLAR}>
            All publications on Google Scholar <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="section split" id="projects">
        <p className="section-label">Selected projects</p>
        <div className="section-body project-grid">
          {projectsByYear.map((project) => {
            const expandable = Boolean(project.details || project.steps);
            const channels = [
              ...(hasClips(project) ? [{ label: 'Gameplay', clips: project.clips }] : []),
              ...(project.shots ? [{ label: 'Interface', images: project.shots }] : []),
            ];
            const staged = channels.length > 0 || Boolean(project.chart);
            const topline = (
              <div className="project-topline">
                <h2>{project.name}</h2>
                <span>{project.meta}</span>
              </div>
            );
            const details = expandable && (
              <div className="project-details">
                <div>
                  {project.details && <p>{project.details}</p>}
                  {project.steps && (
                    <ol className="project-steps">
                      {project.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                </div>
              </div>
            );
            return (
              <article
                className={`project-card${staged ? ' has-stage' : ''}`}
                key={project.name}
                tabIndex={expandable ? 0 : undefined}
              >
                {staged && (
                  <div className={`project-stage${project.chart ? ' stage-chart' : ''}`}>
                    {topline}
                    {channels.length > 0 && <ProjectStage channels={channels} poster={project.poster} label={project.name}>{details}</ProjectStage>}
                    {project.chart}
                    {project.chart && details}
                  </div>
                )}
                <div className="project-text">
                  {!staged && topline}
                  <p>{project.description}</p>
                  <div className="project-links">
                    {project.href && <a href={project.href}>{project.cta} <span aria-hidden="true">↗</span></a>}
                    {project.report && <a href={project.report} download>Technical report <span aria-hidden="true">↓</span></a>}
                    {project.status && <em className="project-status">{project.status}</em>}
                    {expandable && <span className="project-hint" aria-hidden="true">Details +</span>}
                  </div>
                </div>
                {!staged && details}
              </article>
            );
          })}
          <a className="text-link more-projects" href="https://github.com/villinvic">
            <span>More projects on GitHub <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-signature">
          <p>Victor Villin</p>
          <blockquote className="footer-verse">
            <p>“Whatever you do, work heartily, as for the Lord and not for men.” <cite>The Bible</cite></p>
          </blockquote>
        </div>
        <a href="mailto:victor.villin@unine.ch">Drop me a mail <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
