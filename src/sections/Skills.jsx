import {
  SiAmazonwebservices,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiJsonwebtokens,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPydantic,
  SiPython,
  SiRailway,
  SiReact,
  SiRender,
  SiTypescript,
  SiWebrtc,
} from 'react-icons/si'
import Section, { Reveal } from '../components/Section'
import { skills } from '../data'

const icons = {
  LangChain: SiLangchain,
  OpenAI: SiOpenai,
  Gemini: SiGooglegemini,
  WebRTC: SiWebrtc,
  OpenCV: SiOpencv,
  Python: SiPython,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  Pydantic: SiPydantic,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  'AWS (EC2, S3)': SiAmazonwebservices,
  Linux: SiLinux,
  Railway: SiRailway,
  Render: SiRender,
  JWT: SiJsonwebtokens,
  React: SiReact,
  TypeScript: SiTypescript,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Git: SiGit,
  Postman: SiPostman,
}

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I use to ship">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.06} className="bg-zinc-950 p-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">{g.group}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((name) => {
                const Icon = icons[name]
                return (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200"
                  >
                    {Icon && <Icon className="text-zinc-400" aria-hidden="true" />}
                    {name}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
