import type { Metadata } from "next";
import { Demo, SectionNav, ThemeToggle } from "./controls";
import { ProjectArt } from "./project-art";

export const metadata: Metadata = {
  alternates: process.env.SITE_URL ? { canonical: "/" } : undefined,
};

const resumeUrl = "/Harsh_Kewalramani.pdf";
const linkedIn = "https://www.linkedin.com/in/harsh-kewalramani-070346220";
const github = "https://github.com/kewalramaniharsh2004";

const highlights = [
  {
    title: "Medical document assistant",
    text: "Designed a conversation flow that grounds its answers in medical documents and delivers them as natural speech.",
    stack: "RAG · ElevenLabs",
  },
  {
    title: "Social media automation",
    text: "Built a platform that integrates social media APIs and analyzes posts with a hosted language model.",
    stack: "React · NestJS · gpt-oss-120b",
  },
  {
    title: "Health and wellness platform",
    text: "Designed the platform, implemented task-based rewards with microservices and blockchain integration, and automated load testing.",
    stack: "Next.js · NestJS · Python · JMeter",
  },
  {
    title: "Skin type classification",
    text: "Developed a model that classifies Fitzpatrick skin types, using a reference color card to correct for lighting.",
    stack: "K-means · Computer vision",
  },
  {
    title: "Web scraping pipeline",
    text: "Restructured a data collection pipeline and automated steps that were previously manual.",
    stack: "Selenium",
  },
  {
    title: "AI-assisted delivery",
    text: "Turn requirements into implementation plans for AI coding agents, coordinate parallel tasks, and review and test the results.",
    stack: "Specification-driven development",
  },
];

const credentials = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    href: "https://drive.google.com/file/d/1NBvGK2DoKnYQiXyuXq6G2dPMvMVmVMPN/view?usp=drivesdk",
  },
  {
    name: "Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    href: "https://learn.microsoft.com/api/credentials/share/en-us/HarshKewalramani-3305/79ADC79FB4E0FD8D?sharingId=992F6F0FEE0774BF",
  },
  {
    name: "AI Vector Search Certified Professional",
    issuer: "Oracle",
    href: "https://drive.google.com/file/d/1qapIWKJFpnQxlfWaKkEZJiMpIuGdDYy4/view",
  },
  {
    name: "Python",
    issuer: "Infosys",
    href: "https://drive.google.com/file/d/1IR9HWmeIDSC7tl0kzKMjkjJHW2p8NA32/view?usp=drivesdk",
  },
  {
    name: "Smart India Hackathon 2024 (Finalist)",
    issuer: "-",
    href: "https://drive.google.com/file/d/1Oz94tESRCX78W1gzXmMZ_Ht1gnyliW_e/view",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <div className="bar">
          <a href="#top" className="brand" aria-label="Harsh Kewalramani home">
            HSK<span>.</span>
          </a>
          <SectionNav />
          <a
            className="resume"
            href={resumeUrl}
            target="_blank"
            rel="noopener"
            aria-label="Resume (PDF, opens in new tab)"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>
      </header>
      <main id="content">
        <div className="hero">
          <p className="role">Software Developer</p>
          <h1>Harsh Kewalramani</h1>
          <p className="intro">
            I design and build full-stack web applications and the AI features
            inside them, from system design and APIs through implementation and
            testing. Currently at AIMDek in Ahmedabad, India.
          </p>
          <div className="links">
            <a href="#experience">View my work</a>
            <a href={github}>GitHub</a>
            <a href={linkedIn}>LinkedIn</a>
          </div>
          <dl className="facts">
            <div>
              <dt>Current role</dt>
              <dd>Software Developer, AIMDek</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Full-stack and applied AI</dd>
            </div>
            <div>
              <dt>Certified by</dt>
              <dd>AWS, Microsoft, Oracle</dd>
            </div>
          </dl>
        </div>
        <section id="experience">
          <h2>Experience</h2>
          <div className="split">
            <div>
              <div className="date">Feb 2025 – Present</div>
              <h3>Software Developer, AIMDek</h3>
            </div>
            <p>
              I build full-stack and AI applications from scratch and have led
              development on multiple projects, from requirements and system
              design through implementation and testing.
            </p>
          </div>
          <ul className="highlights">
            {highlights.map(({ title, text, stack }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
                <div className="stack">{stack}</div>
              </li>
            ))}
          </ul>
          <a className="download" href={resumeUrl} download>
            Download resume (PDF)
          </a>
        </section>
        <section id="projects">
          <h2>Personal projects</h2>
          <ul className="projects">
            <li id="assistant">
              <ProjectArt kind="assistant" />
              <div>
                <h3>Hybrid AI Mobile Assistant</h3>
                <p>
                  A mobile assistant that sends messages and automates email
                  tasks from natural-language commands. It runs a downloaded
                  model offline and can call a hosted model online.
                </p>
                <div className="stack">Qwen · NVIDIA NIM</div>
                <details>
                  <summary>On-device and cloud modes</summary>
                  <Demo
                    notice="No prompt is sent"
                    steps={[
                      [
                        "On device",
                        "A downloaded model processes the prompt on the phone, with no connection needed for inference. Sending email still requires one.",
                      ],
                      [
                        "Cloud",
                        "The app sends the prompt to a hosted model, which requires an internet connection.",
                      ],
                    ]}
                  />
                </details>
              </div>
            </li>
            <li id="location">
              <ProjectArt kind="location" />
              <div>
                <h3>Emergency Location Sharing App</h3>
                <p>
                  An Android app that shares a live location with designated
                  emergency contacts in one tap, with Firebase handling
                  authentication and real-time updates.
                </p>
                <div className="stack">Android · Java · Firebase</div>
                <details>
                  <summary>How sharing works</summary>
                  <Demo
                    notice="No location access"
                    steps={[
                      [
                        "1. Start",
                        "A signed-in user taps the emergency button.",
                      ],
                      [
                        "2. Share",
                        "The app shares the location with designated contacts through Firebase.",
                      ],
                      [
                        "3. Update",
                        "As the device moves, connected contacts receive updated coordinates.",
                      ],
                    ]}
                  />
                </details>
              </div>
            </li>
          </ul>
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            <div>
              <dt>AI &amp; language models</dt>
              <dd>
                LLM integration, retrieval-augmented generation (RAG),
                embeddings, semantic search, fine-tuning
              </dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Python, TypeScript, JavaScript, SQL</dd>
            </div>
            <div>
              <dt>Web &amp; APIs</dt>
              <dd>React, Next.js, Node.js, NestJS, FastAPI, REST, gRPC</dd>
            </div>
            <div>
              <dt>Architecture &amp; data</dt>
              <dd>
                Microservices, event-driven systems, PostgreSQL, MongoDB, MySQL,
                Redis, vector databases
              </dd>
            </div>
            <div>
              <dt>Cloud &amp; delivery</dt>
              <dd>AWS Lambda, SQS, SNS, SES, GitLab CI/CD, SonarQube</dd>
            </div>
            <div>
              <dt>Testing &amp; automation</dt>
              <dd>
                Jest, Selenium, JMeter, integration and end-to-end testing
              </dd>
            </div>
          </dl>
        </section>
        <section id="background">
          <h2>Education and certifications</h2>
          <div className="split">
            <div>
              <h3>Indus University</h3>
              <p>
                B.Tech. in Computer Science and Engineering
                <br />
                2021–2025 · CGPA 9.15/10
              </p>
            </div>
            <div>
              <h3>Certifications and recognition</h3>
              <ul className="credentials">
                {credentials.map(({ name, issuer, href }) => (
                  <li key={name}>
                    <a href={href}>{name}</a>
                    <span>{issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section id="connect">
          <h2>Let’s connect</h2>
          <p>
            I enjoy exchanging ideas with people building full-stack products
            and applied AI. Connect with me on <a href={linkedIn}>LinkedIn</a>{" "}
            or see my code on <a href={github}>GitHub</a>.
          </p>
        </section>
      </main>
      <footer>
        <p>
          © 2026 Harsh Kewalramani
          <br />
          <a href="/notices.txt">Licenses</a> · <a href="#top">Back to top</a>
        </p>
      </footer>
    </>
  );
}
