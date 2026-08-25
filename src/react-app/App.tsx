import { useMemo, useState } from "react";
import "./App.css";

type IconName = "grid" | "file" | "template" | "link" | "settings" | "plus" | "spark" | "arrow" | "check" | "clock" | "more" | "bell" | "search" | "pen" | "close";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    file: <><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></>,
    template: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M8 9h13"/></>,
    link: <><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7-7.1l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7 7.1l1.2-1.2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    plus: <path d="M12 5v14M5 12h14"/>, spark: <path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3ZM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15ZM19 14l.5 1.5L21 16l-1.5.5L19 18l-.5-1.5L17 16l1.5-.5L19 14Z"/>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>, check: <path d="m5 12 4 4L19 6"/>, clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>, more: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>, bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></>, search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>, pen: <><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 7 3 3"/></>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

const projects = [
  { title: "신제품 런칭 블로그", site: "네이버 블로그", status: "작성 중", progress: 68, date: "오늘, 오후 2:30", color: "purple" },
  { title: "7월 뉴스레터", site: "스티비", status: "예약됨", progress: 100, date: "7월 28일, 오전 10:00", color: "blue" },
  { title: "채용 공고 — 프로덕트 디자이너", site: "원티드", status: "완료", progress: 100, date: "7월 22일", color: "green" },
];

function App() {
  const [active, setActive] = useState("대시보드");
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => projects.filter((p) => p.title.includes(query) || p.site.includes(query)), [query]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2400); };

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Icon name="pen" size={19}/></span><span>Formly</span></div>
      <nav>
        <p className="nav-label">워크스페이스</p>
        {[["대시보드","grid"],["내 콘텐츠","file"],["템플릿","template"],["연결 관리","link"]].map(([label, icon]) =>
          <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => setActive(label)}><Icon name={icon as IconName}/>{label}{label === "내 콘텐츠" && <span className="count">12</span>}</button>
        )}
        <p className="nav-label settings-label">설정</p>
        <button className={`nav-item ${active === "환경 설정" ? "active" : ""}`} onClick={() => setActive("환경 설정")}><Icon name="settings"/>환경 설정</button>
      </nav>
      <div className="sidebar-bottom">
        <div className="usage-copy"><span>이번 달 사용량</span><b>68%</b></div><div className="usage-track"><i/></div><small>34 / 50 콘텐츠 생성</small>
        <button className="upgrade" onClick={() => notify("Pro 플랜 상담을 신청했어요.")}><Icon name="spark" size={16}/> Pro로 업그레이드</button>
        <div className="profile"><div className="avatar">김</div><div><strong>김서윤</strong><small>seoyun@formly.kr</small></div><Icon name="more"/></div>
      </div>
    </aside>

    <main>
      <header><div className="mobile-brand">Formly</div><div className="search"><Icon name="search" size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="콘텐츠 검색"/><kbd>⌘ K</kbd></div><button className="icon-btn" aria-label="알림" onClick={() => notify("새로운 알림이 없습니다.")}><Icon name="bell"/></button><div className="header-avatar">김</div></header>
      <div className="content">
        <section className="welcome"><div><p className="eyebrow">GOOD AFTERNOON</p><h1>안녕하세요, 서윤님 <span>👋</span></h1><p>오늘도 더 좋은 글을, 더 빠르게 완성해 보세요.</p></div><button className="primary" onClick={() => setModal(true)}><Icon name="plus"/> 새 콘텐츠 만들기</button></section>

        <section className="hero-card">
          <div className="hero-copy"><span className="ai-label"><Icon name="spark" size={15}/> AI 콘텐츠 자동화</span><h2>아이디어부터 업로드까지,<br/><em>단 한 번의 흐름으로.</em></h2><p>웹 양식을 분석하고 목적에 맞는 글을 작성해<br/>원하는 채널에 바로 업로드하세요.</p><button onClick={() => setModal(true)}>자동화 시작하기 <Icon name="arrow"/></button></div>
          <div className="flow-visual">
            <div className="flow-line"/>
            <div className="flow-step"><span className="flow-icon purple-bg"><Icon name="link"/></span><div><small>STEP 1</small><b>웹 양식 연결</b></div><span className="done"><Icon name="check" size={14}/></span></div>
            <div className="flow-step current"><span className="flow-icon blue-bg"><Icon name="spark"/></span><div><small>STEP 2</small><b>AI 기획 · 작성</b><p>구조와 맥락을 분석하고 있어요</p></div><span className="loader"/></div>
            <div className="flow-step"><span className="flow-icon gray-bg"><Icon name="arrow"/></span><div><small>STEP 3</small><b>검토 후 업로드</b></div></div>
          </div>
        </section>

        <section className="stats">
          <article><span className="stat-icon lavender"><Icon name="file"/></span><div><small>전체 콘텐츠</small><strong>128</strong><p><b>+12</b> 이번 달</p></div></article>
          <article><span className="stat-icon mint"><Icon name="check"/></span><div><small>업로드 완료</small><strong>94</strong><p>전체의 73%</p></div></article>
          <article><span className="stat-icon peach"><Icon name="clock"/></span><div><small>절약한 시간</small><strong>47<em>시간</em></strong><p><b>+8.5시간</b> 이번 달</p></div></article>
        </section>

        <section className="recent"><div className="section-head"><div><h3>최근 콘텐츠</h3><p>진행 중인 작업과 최근 업로드 내역이에요.</p></div><button onClick={() => setActive("내 콘텐츠")}>전체 보기 <Icon name="arrow" size={16}/></button></div>
          <div className="table-wrap"><table><thead><tr><th>콘텐츠</th><th>연결 채널</th><th>상태</th><th>진행률</th><th>최근 수정</th><th/></tr></thead><tbody>
            {filtered.map((p, i) => <tr key={p.title}><td><span className={`doc-icon ${p.color}`}><Icon name="file"/></span><div><b>{p.title}</b><small>{i === 0 ? "제품 소개 · 블로그형" : i === 1 ? "월간 소식 · 뉴스레터형" : "채용 · 공고형"}</small></div></td><td><span className="channel-dot"/>{p.site}</td><td><span className={`status s${i}`}><i/>{p.status}</span></td><td><div className="progress"><i style={{width:`${p.progress}%`}}/></div><small>{p.progress}%</small></td><td>{p.date}</td><td><button className="more-btn" onClick={() => notify(`${p.title} 메뉴를 열었어요.`)}><Icon name="more"/></button></td></tr>)}
          </tbody></table>{filtered.length === 0 && <div className="empty">검색 결과가 없습니다.</div>}</div>
        </section>
      </div>
    </main>
    {modal && <div className="modal-backdrop" onMouseDown={() => setModal(false)}><div className="modal" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(false)}><Icon name="close"/></button><span className="modal-symbol"><Icon name="spark"/></span><h2>새 콘텐츠 만들기</h2><p>작성할 콘텐츠의 시작 방식을 선택하세요.</p><button className="choice" onClick={() => {setModal(false); notify("웹 양식 연결을 시작합니다.")}}><Icon name="link"/><div><b>웹 양식에서 시작</b><small>URL을 연결해 구조를 자동 분석해요</small></div><Icon name="arrow"/></button><button className="choice" onClick={() => {setModal(false); notify("빈 문서를 만들었어요.")}}><Icon name="file"/><div><b>빈 문서에서 시작</b><small>목적과 상황을 직접 입력해요</small></div><Icon name="arrow"/></button></div></div>}
    {toast && <div className="toast"><Icon name="check" size={16}/>{toast}</div>}
  </div>;
}

export default App;
