import Script from "next/script";
import { Demo, SectionNav, ThemeToggle } from "./controls";
import { ProjectArt } from "./project-art";

const resumeUrl = "/Harsh_Kewalramani.pdf";
const linkedIn = "https://www.linkedin.com/in/harsh-kewalramani-070346220";
const github = "https://github.com/kewalramaniharsh2004";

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
            I build software and love working with large language models (LLMs).
            I’ve integrated them into web applications and used
            retrieval-augmented generation (RAG) to help people find answers in
            documents.
          </p>
          <div className="links">
            <a href="#projects">View projects</a>
            <a href={github}>GitHub</a>
            <a href={linkedIn}>LinkedIn</a>
          </div>
          <div data-hero-art="" aria-hidden="true" />
        </div>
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
        <section id="experience">
          <h2>Experience</h2>
          <div className="job">
            <div className="date">Feb 2025 – Present</div>
            <h3>
              Software Developer <span>·</span> AIMDek
            </h3>
            <p>
              I’ve led development on several applications, from working out
              requirements and designing APIs to reviewing code and testing
              releases.
            </p>
            <p>
              I designed a conversational assistant that uses
              retrieval-augmented generation (RAG). It retrieves relevant
              passages from medical documents so the language model can ground
              its answers in the source material. I used ElevenLabs to turn the
              responses into speech.
            </p>
            <p>
              I built a social media automation platform with React and NestJS.
              It connects to social media APIs and uses a hosted model,
              gpt-oss-120b, to analyze posts.
            </p>
            <p>
              For a health and wellness platform, I designed a rewards system
              for completing tasks and used Python to automate JMeter load
              tests.
            </p>
            <details>
              <summary>More about my work</summary>
              <p>
                I write specifications for AI coding agents, divide
                implementation into parallel tasks, review the changes and run
                end-to-end tests.
              </p>
              <p>
                I also reworked a Selenium scraping pipeline to replace manual
                steps. On a computer vision project, I used a reference color
                card to correct for changes in lighting before classifying skin
                tones with K-means.
              </p>
            </details>
          </div>
          <a className="download" href={resumeUrl} download>
            Download Resume (PDF)
          </a>
        </section>
        <section id="projects">
          <h2>Selected work</h2>
          <ul className="projects">
            <li id="assistant">
              <ProjectArt kind="assistant" />
              <div>
                <h3>Hybrid AI Mobile Assistant</h3>
                <p>
                  Send messages and manage email with plain-language commands. A
                  downloaded model handles prompts offline, and a hosted model
                  is available online.
                </p>
                <div className="stack">Qwen · NVIDIA NIM</div>
                <details>
                  <summary>Compare inference modes</summary>
                  <Demo
                    notice="No prompt is sent"
                    steps={[
                      [
                        "On device",
                        "A downloaded model processes the prompt on the phone. Sending email still requires a connection.",
                      ],
                      [
                        "Cloud",
                        "The app sends the prompt to a hosted model. Inference requires an internet connection.",
                      ],
                    ]}
                  />
                </details>
              </div>
            </li>
            <li id="location">
              <ProjectArt kind="location" />
              <div>
                <h3>Emergency Location Sharing</h3>
                <p>
                  One tap shares a live location with designated emergency
                  contacts. I built the Android app in Java and used Firebase
                  for sign-in and real-time updates.
                </p>
                <div className="stack">Android · Java · Firebase</div>
                <details>
                  <summary>Explore the sharing flow</summary>
                  <Demo
                    notice="No location access"
                    steps={[
                      [
                        "1. Start",
                        "The signed-in user taps the emergency action.",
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
        <section id="background">
          <h2>Background</h2>
          <h3>Indus University</h3>
          <p>
            B.Tech. in Computer Science and Engineering
            <br />
            2021–2025 · CGPA 9.15/10
          </p>
          <h3 className="recognition">Credentials and recognition</h3>
          <div className="credentials">
            <a href="https://drive.google.com/file/d/1NBvGK2DoKnYQiXyuXq6G2dPMvMVmVMPN/view?usp=drivesdk">
              AWS Certified AI Practitioner
            </a>
            <a href="https://learn.microsoft.com/api/credentials/share/en-us/HarshKewalramani-3305/79ADC79FB4E0FD8D?sharingId=992F6F0FEE0774BF">
              Microsoft · Azure AI Apps and Agents Developer Associate
            </a>
            <a href="https://drive.google.com/file/d/1qapIWKJFpnQxlfWaKkEZJiMpIuGdDYy4/view">
              Oracle · AI Vector Search Certified Professional
            </a>
            <a href="https://drive.google.com/file/d/1IR9HWmeIDSC7tl0kzKMjkjJHW2p8NA32/view?usp=drivesdk">
              Infosys · Python
            </a>
            <a href="https://drive.google.com/file/d/1Oz94tESRCX78W1gzXmMZ_Ht1gnyliW_e/view">
              Smart India Hackathon · Finalist
            </a>
          </div>
        </section>
        <section id="connect">
          <h2>Connect</h2>
          <p>
            I’m always happy to compare notes on software engineering and
            running AI models locally. You can find me on{" "}
            <a href={linkedIn}>LinkedIn</a> and <a href={github}>GitHub</a>.
          </p>
        </section>
        <footer>
          <p>
            Built with Next.js and set in Manrope.
            <br />
            <a href="/notices.txt">Licenses</a> · <a href="#top">Back to top</a>
          </p>
        </footer>
      </main>
      <Script src="/hero-art.js" strategy="afterInteractive" />
    </>
  );
}
