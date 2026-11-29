import React from 'react';
import { createRoot } from 'react-dom/client';
import { projects } from './projects.js';
import './style.css';

const sections = [
  ['academic', 'Portfolio'], ['projects', 'Projects'], ['other-projects', 'Other Projects']
];

const credentials = [
  ['2026.11', '경기 AI 멤버십 최우수상', '경기도경제과학진흥원 · 한컴이노스트림', '기업 연계 PoC 프로젝트(Multi-LLM Simulator) 수행 및 최우수상 수상'],
  ['2026.09', 'NVIDIA DLI 역량 인증', 'Building AI Agents with Multimodal Models · NVIDIA'],
  ['2026.06.12', '정보처리기사', '발급 기관 · 한국산업인력공단'],
  ['2026.02.28', 'AICE Associate', '발급 기관 · KT, 한국경제신문']
];

const education = [
  { date: '2025.09 – 2026.03', name: 'KT AIVLE SCHOOL', field: 'AI 개발', points: [
    'Python으로 데이터를 분석하고 머신러닝·딥러닝 모델을 다루는 방법 학습',
    '웹 개발과 클라우드 기초, 생성형 AI와 언어 모델을 활용한 에이전트 개발 학습'
  ] },
  { date: '2026.08 – 2026.11', name: '경기 AI 멤버십 채용연계형 교육', field: 'AI', points: [
    '통계·탐색적 데이터 분석을 바탕으로 컴퓨터 비전, 자연어 처리, RAG 학습',
    '국립중앙박물관 AI 도슨트 팀 프로젝트에서 카메라 인식 화면과 유물 상세 조회 기능 구현',
    '기업 연계 PoC에서 AI 모델 연결 테스트와 비용 비교 기능 구현 · 경기 AI 멤버십 최우수상 수상'
  ] },
  { date: '2026.09', name: 'NVIDIA Certificate of Competency', field: '멀티모달 AI', points: [
    'Building AI Agents with Multimodal Models 과정 수료',
    '여러 형태의 정보를 처리하는 멀티모달 모델을 AI 에이전트에 활용하는 방법 학습'
  ] }
];

const sectionIcons = {
  Academics: '🎓',
  Credentials: '🏅',
  Training: '📚',
  'Skills & Tools': '🛠️',
  'Featured Projects': '⭐',
  'Other Projects': '📁',
  Overview: '🧩',
  'My Role': '👤',
  Results: '💡',
  Screenshots: '🖼️'
};

function SectionTitle({ label, caption, children }) {
  return <>
    <p className="section-label" lang="en">{label}</p>
    {caption && <p className="section-caption">{caption}</p>}
    <h2><span className="section-icon" aria-hidden="true">{sectionIcons[label]}</span>{children}</h2>
  </>;
}

function Points({ items }) {
  return <ul className="points">{items.map(item =>
    typeof item === 'string'
      ? <li key={item}>{item}</li>
      : <li key={item.label}><strong>{item.label}</strong> — {item.text}</li>
  )}</ul>;
}

function History({ id, title, label, entries }) {
  return <section id={id}><SectionTitle label={label}>{title}</SectionTitle>
    <ul className="history">{entries.map(([date, name, ...lines]) => <li key={name}>
      <span className="date">{date}</span><div><h3>{name}</h3><Points items={lines} /></div>
    </li>)}</ul>
  </section>;
}

const skillCategories = ['Languages', 'Frontend', 'Backend / AI', 'Tools'];
const skills = [
  { name: 'Python', category: 'Languages', level: 4, icon: 'python-brand.svg' },
  { name: 'AI/LLM', category: 'Backend / AI', level: 4, symbol: 'AI' },
  { name: 'Data/RAG', category: 'Backend / AI', level: 4, symbol: 'RAG' },
  { name: 'PyTorch', category: 'Backend / AI', level: 3, icon: 'pytorch-brand.svg' },
  { name: 'Hugging Face', category: 'Backend / AI', level: 3, icon: 'huggingface-brand.svg' },
  { name: 'YOLO', category: 'Backend / AI', level: 3, symbol: 'YOLO' },
  { name: 'OpenCV', category: 'Backend / AI', level: 3, icon: 'opencv-brand.png' },
  { name: 'Spring Boot', category: 'Backend / AI', level: 3, icon: 'spring-boot.svg' },
  { name: 'FastAPI', category: 'Backend / AI', level: 3, icon: 'fastapi-brand.svg' },
  { name: 'SQLite', category: 'Backend / AI', level: 3, icon: 'sqlite-brand.gif' },
  { name: 'JavaScript', category: 'Languages', level: 3, icon: 'javascript-brand.svg' },
  { name: 'HTML', category: 'Frontend', level: 3, icon: 'html5-brand.png' },
  { name: 'CSS', category: 'Frontend', level: 3, icon: 'css3-brand.svg' },
  { name: 'React', category: 'Frontend', level: 3, icon: 'react-brand.png' },
  { name: 'Git', category: 'Tools', level: 3, icon: 'git-brand.png' },
  { name: 'GitHub', category: 'Tools', level: 3, icon: 'github-brand.svg' },
  { name: 'Figma', category: 'Tools', level: 3, icon: 'figma-brand.svg' }
];

function Project({ project }) {
  return <article id={project.id} className="project">
    <img className="cover" src={'/projects/' + project.id + '.webp'} alt={project.imageAlt} loading="lazy" width="1200" height="540" />
    <div className="meta">{project.date} <span>·</span> {project.members}인 팀</div>
    <h3><a href={'?project=' + project.id} aria-label={project.title + ' 상세 보기'}>{project.title}<span className="title-arrow" aria-hidden="true">›</span></a></h3>
    <dl className="project-blocks">
      <div><dt>프로젝트 내용</dt><dd><Points items={[project.service]} /></dd></div>
      <div><dt>담당 역할</dt><dd><Points items={[project.role]} /></dd></div>
      <div><dt>사용 기술</dt><dd><ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></dd></div>
    </dl>
  </article>;
}

function ProjectPage({ project }) {
  const listUrl = project.featured ? './#projects' : './#other-projects';
  return <main id="content" className="wrap detail">
    <a href={listUrl}>← 프로젝트 목록</a>
    <div className="detail-intro">
      <p className="eyebrow">{project.date} · {project.members}인 팀</p>
      <h1>{project.title}</h1>
      <ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div>
    <section><SectionTitle label="Overview">어떤 프로젝트인가요?</SectionTitle><Points items={project.overview} /></section>
    <section><SectionTitle label="My Role">내가 맡은 일</SectionTitle><Points items={project.contributions} /></section>
    <section><SectionTitle label="Results">문제 해결과 결과</SectionTitle><Points items={project.results ?? [...(project.decisions ?? []), project.solution, project.followup]} /></section>
    {project.screenshot && <section>
      <SectionTitle label="Screenshots">실제 결과 화면</SectionTitle>
      <figure className="result-screen">
        <img src={'/projects/screenshots/' + project.id + '.webp'} alt={project.screenshot.caption}
          width={project.screenshot.width} height={project.screenshot.height} loading="lazy" />
        <figcaption>{project.screenshot.caption}</figcaption>
      </figure>
    </section>}
    <a href={listUrl}>프로젝트 목록으로 돌아가기</a>
  </main>;
}

function Portfolio() {
  const [category, setCategory] = React.useState('전체');
  const tools = category === '전체' ? skills : skills.filter(skill => skill.category === category);
  const contact = React.useRef(null);
  const id = new URLSearchParams(window.location.search).get('project');
  const project = projects.find(item => item.id === id);
  React.useEffect(() => {
    document.title = project ? project.title + ' | 최정욱' : '최정욱 | AI 서비스 개발자';
  }, [project]);
  React.useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('rise-in');
          observer.unobserve(entry.target);
        }
      }
    });
    document.querySelectorAll('.history > li, .skill-panel, .project, .detail section').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [project]);
  return <>
    <a className="skip" href="#content">본문으로 이동</a>
    <header><div className="wrap top">
      <a className="brand" href="./" lang="en">JEONGUK CHOI</a>
      <nav aria-label="주요 메뉴" lang="en">{sections.map(([id, label]) => <a key={id} href={'./#' + id}>{label}</a>)}</nav>
      <button className="contact-trigger" lang="en" onClick={() => contact.current.showModal()}>CONTACT</button>
    </div></header>
    <dialog ref={contact} aria-labelledby="contact-title"><h2 id="contact-title">연락처</h2>
      <p>전화 <a href="tel:01087215134">010-8721-5134</a></p>
      <p>이메일 <a href="mailto:iop5133@naver.com">iop5133@naver.com</a></p>
      <form method="dialog"><button>닫기</button></form>
    </dialog>
    {project ? <ProjectPage project={project} /> : <main id="content" className="wrap">
      <section className="hero" aria-labelledby="intro">
        <div><p className="eyebrow">AI 서비스 · 백엔드 개발</p>
          <h1 id="intro">동작하는 AI를 넘어, 쓸 수 있는 AI를 만드는 AI 엔지니어 최정욱입니다.</h1>
          <Points items={[
            '문제의 본질을 파악하고, 데이터 처리부터 모델 연동, 결과 검증까지 이어지는 AI 파이프라인을 설계합니다.',
            '단순한 모델 활용에 그치지 않고, 지속적인 성능 개선과 문제 해결을 통해 실제 서비스에 활용할 수 있는 AI 솔루션을 구현합니다.'
          ]} />
        </div>
        <div className="profile"><img className="portrait" src="/profile.webp" width="354" height="472" alt="최정욱의 증명사진" />
        </div>
      </section>
      <History id="academic" label="Academics" title="학력" entries={[['2022.03 – 2026.02', '대전대학교', '주전공 · 정보통신 전자공학과', '복수전공 · 차세대통신융합전공', '학점 · 3.90 / 4.5', '정보통신과 전자공학을 공부하며 통신 시스템을 이해하는 기초를 다졌습니다.']]} />
      <History id="credentials" label="Credentials" title="자격·수상" entries={credentials} />
      <section id="education"><SectionTitle label="Training">교육</SectionTitle>
        <ul className="history">{education.map(course => <li key={course.name}>
          <span className="date">{course.date}</span>
          <div><h3>{course.name}</h3>
            <strong className="course-field">Education · {course.field}</strong>
            <Points items={course.points} />
          </div>
        </li>)}</ul>
      </section>
      <section id="skills"><SectionTitle label="Skills & Tools" caption="기술스택 및 도구">프로젝트와 교육에서 사용한 기술들입니다.</SectionTitle><div className="skill-panel">
        <div className="filters" role="group" aria-label="기술 분야">{['전체', ...skillCategories].map(group =>
          <button key={group} aria-pressed={category === group} onClick={() => setCategory(group)}>{group}</button>)}</div>
        <ul className="skill-icons" key={category}>{tools.map(({ name: tool, level, icon, symbol }, index) => <li key={tool} style={{ '--entry-delay': `${Math.min(index, 7) * 28}ms` }}>
          {symbol ? <span className="skill-symbol" aria-hidden="true">{symbol}</span> : <img src={'/skills/' + icon} width="36" height="36" alt="" loading="lazy" />}
          <span>{tool}</span>
          {level ? <span className="meter" role="meter" aria-label={tool + ' 사용 경험'} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level}>
            {[1, 2, 3, 4, 5].map(step => <i key={step} className={step <= level ? 'filled' : ''} />)}
          </span> : <small>평가 전</small>}
        </li>)}</ul>
      </div></section>
      <section id="projects"><SectionTitle label="Featured Projects">주요 프로젝트</SectionTitle><div className="cards">{projects.filter(p => p.featured).map(p => <Project key={p.id} project={p} />)}</div>
      </section>
      <section id="other-projects"><SectionTitle label="Other Projects">기타 프로젝트</SectionTitle><div className="cards">{projects.filter(p => !p.featured).map(p => <Project key={p.id} project={p} />)}</div></section>
      <footer>사용자가 겪는 문제를 먼저 살피고, 기능을 작은 단위로 구현해 하나씩 검증하겠습니다.</footer>
    </main>}
  </>;
}

createRoot(document.getElementById('root')).render(<Portfolio />);
