import React, { useEffect, useRef, useState } from 'react';
import './App.css';

const trips = [
  { id: 'serra', title: 'Refúgio na serra', region: 'Cenário de serra', style: 'Tranquilidade', icon: 'mountain', description: 'Um cenário ilustrativo para organizar uma estadia e passeios ao ar livre.', nights: 2, stay: 180, daily: 65, transport: 240, days: [['Chegada e organização', 'Prever o deslocamento, a chegada e um intervalo para se instalar.'], ['Exploração', 'Reservar tempo para explorar os arredores e confirmar previamente as opções de passeio.'], ['Retorno', 'Separar uma margem de tempo para organizar a bagagem e o deslocamento de volta.']] },
  { id: 'litoral', title: 'Pausa no litoral', region: 'Cenário litorâneo', style: 'Exploração', icon: 'coast', description: 'Uma viagem de exemplo que combina hospedagem, deslocamento e tempo livre.', nights: 3, stay: 220, daily: 80, transport: 320, days: [['Chegada', 'Organizar o transporte e conferir a hospedagem.'], ['Exploração', 'Consultar os locais disponíveis e montar uma lista de opções.'], ['Tempo livre', 'Reservar uma parte do dia para alternativas no roteiro.'], ['Retorno', 'Conferir o planejamento e a bagagem antes de voltar.']] },
  { id: 'interior', title: 'Fim de semana no interior', region: 'Cenário rural', style: 'Descanso', icon: 'rural', description: 'Um roteiro fictício para testar um planejamento de ritmo mais calmo.', nights: 1, stay: 130, daily: 50, transport: 160, days: [['Chegada e passeio', 'Escolher atividades de exemplo com horários flexíveis.'], ['Retorno', 'Deixar tempo para organizar os itens e preparar o deslocamento de volta.']] },
];

const checklist = [
  'Confirmar diretamente as regras do local para animais',
  'Planejar os trajetos e as paradas da viagem',
  'Organizar os itens habituais do pet',
  'Conferir documentos e exigências atuais com as fontes responsáveis',
  'Separar os contatos importantes para a viagem',
  'Revisar o orçamento e os planos alternativos',
];
const fields = [
  { key: 'nights', label: 'Noites', min: 1, max: 30, step: 1 },
  { key: 'stay', label: 'Hospedagem por noite (R$)', min: 0, max: 100000, step: 1 },
  { key: 'daily', label: 'Despesas por dia (R$)', min: 0, max: 100000, step: 1 },
  { key: 'transport', label: 'Transporte total (R$)', min: 0, max: 100000, step: 1 },
];
const nav = [['/', 'Início'], ['/roteiros', 'Roteiros'], ['/comparar', 'Comparar'], ['/orcamento', 'Orçamento'], ['/checklist', 'Checklist'], ['/sobre', 'Sobre']];
const currency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const initialBudget = (trip) => Object.fromEntries(fields.map(({ key }) => [key, String(trip[key])]));
const validBudget = (budget) => fields.every(({ key, min, max }) => budget[key] !== '' && Number.isInteger(Number(budget[key])) && Number(budget[key]) >= min && Number(budget[key]) <= max);
const exampleTotal = (trip) => trip.nights * trip.stay + (trip.nights + 1) * trip.daily + trip.transport;

function readRoute() {
  const hash = window.location.hash.slice(1);
  if (!hash) return '/';
  return hash.startsWith('/') ? hash.replace(/\/+$/, '') || '/' : '/pagina-nao-encontrada';
}
const href = (path) => '#' + path;
const routeTitle = (path, detail) => detail ? detail.title : ({
  '/': 'Planejamento de viagens com pet', '/roteiros': 'Roteiros ilustrativos', '/comparar': 'Comparar roteiros',
  '/orcamento': 'Orçamento de viagem', '/checklist': 'Checklist de preparação', '/sobre': 'Sobre o projeto',
}[path] || 'Página não encontrada');

function Landscape({ trip }) {
  return <div className={`landscape ${trip.icon}`} aria-hidden="true"><i/><i/><i/></div>;
}

function Notice() {
  return <aside className="notice"><strong>Planejamento demonstrativo.</strong><p>Todos os roteiros e valores iniciais são fictícios, não ofertas ou estimativas atuais. Confira diretamente as regras, disponibilidade e custos reais antes de viajar. Esta interface não faz reservas, não solicita dados pessoais nem fornece orientação veterinária.</p></aside>;
}

function PageIntro({ number, title, children }) {
  return <div className="page-intro"><p className="eyebrow">{number}</p><h1>{title}</h1>{children}</div>;
}

function Home({ trip, checked, count }) {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">PROJETO DE PORTFÓLIO / VIAGENS COM PET</p>
        <h1>Novos caminhos.<br/><em>Juntos.</em></h1>
        <p>Explore cenários de viagem, compare roteiros, monte um orçamento ilustrativo e organize a preparação em um único lugar.</p>
        <a className="button" href={href('/roteiros')}>Explorar roteiros</a>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="sun"/><div className="hill distant"/><div className="hill near"/><div className="trail"/><div className="paw"><i/><i/><i/><i/><b/></div><span>COMPANHIA EM CADA ROTEIRO</span></div>
    </section>
    <Notice/>
    <section className="section">
      <p className="eyebrow">COMECE A EXPLORAR</p><h2>Sua viagem, em etapas.</h2>
      <div className="links-grid">
        <a className="link-card" href={href('/roteiros')}><span>01 / DESCOBRIR</span><h3>Roteiros ilustrativos</h3><p>Leia três exemplos de itinerários e escolha um cenário.</p></a>
        <a className="link-card" href={href('/comparar')}><span>02 / COMPARAR</span><h3>Lista de comparação</h3><p>{count} cenários selecionados para comparar.</p></a>
        <a className="link-card" href={href('/orcamento')}><span>03 / SIMULAR</span><h3>Meu orçamento</h3><p>Roteiro atual: {trip.title}.</p></a>
        <a className="link-card" href={href('/checklist')}><span>04 / ORGANIZAR</span><h3>Checklist</h3><p>{checked.length} de {checklist.length} itens concluídos nesta sessão.</p></a>
      </div>
    </section>
  </>;
}

function RoutesPage({ chosen, shortlist, toggleShortlist, selectTrip }) {
  return <section className="section">
    <PageIntro number="01 / DESTINOS" title="Roteiros ilustrativos"><p>Três cenários fictícios com diferentes ritmos. Abra os detalhes de cada um, escolha o roteiro do orçamento ou marque cenários para comparar.</p></PageIntro>
    <div className="page-actions"><a className="button" href={href('/comparar')}>Comparar ({shortlist.length})</a><a className="secondary" href={href('/orcamento')}>Abrir orçamento</a></div>
    <div className="cards">
      {trips.map(item => (
        <article className={`card ${chosen === item.id ? 'selected' : ''}`} key={item.id}>
          <Landscape trip={item}/>
          <div className="card-copy"><p className="tag">{item.region} · {item.style}</p><h3>{item.title}</h3><p>{item.description}</p><p className="info">{item.nights} {item.nights === 1 ? 'noite' : 'noites'} · {item.days.length} dias fictícios</p>
            <a className="detail-link" href={href('/roteiros/' + item.id)}>Ver roteiro: {item.title}</a>
            <button type="button" className="secondary" aria-pressed={chosen === item.id} aria-label={`${chosen === item.id ? 'Selecionado' : 'Selecionar roteiro'}: ${item.title}`} onClick={() => selectTrip(item)}>{chosen === item.id ? 'Selecionado' : 'Selecionar roteiro'}</button>
            <label className="shortlist-check"><input type="checkbox" checked={shortlist.includes(item.id)} onChange={() => toggleShortlist(item.id)}/> Comparar {item.title}</label>
          </div>
        </article>
      ))}
    </div>
  </section>;
}

function Detail({ trip, chosen, shortlist, toggleShortlist, selectTrip }) {
  return <section className="section">
    <a className="back-link" href={href('/roteiros')}>Voltar aos roteiros</a>
    <div className="detail-hero">
      <div><PageIntro number="01 / DETALHE DO ROTEIRO" title={trip.title}><p>{trip.description}</p></PageIntro><p className="tag">{trip.region} · {trip.style} · {trip.nights} {trip.nights === 1 ? 'noite' : 'noites'}</p>
        <div className="page-actions"><button type="button" className="button" onClick={() => selectTrip(trip)} aria-pressed={chosen === trip.id}>{chosen === trip.id ? 'Selecionado no orçamento' : 'Usar roteiro no orçamento'}</button><a className="secondary" href={href('/orcamento')}>Abrir orçamento</a></div>
        <label className="shortlist-check"><input type="checkbox" checked={shortlist.includes(trip.id)} onChange={() => toggleShortlist(trip.id)}/> Comparar {trip.title}</label>
      </div>
      <Landscape trip={trip}/>
    </div>
    <section className="day-section"><p className="eyebrow">ITINERÁRIO FICTÍCIO</p><h2>Um exemplo de dia a dia</h2><p className="muted">As atividades são espaços de planejamento, não recomendações de locais, serviços ou políticas reais.</p>
      <ol className="days">{trip.days.map(([label, description], index) => <li key={label}><span>Dia {index + 1}</span><div><h3>{label}</h3><p>{description}</p></div></li>)}</ol>
    </section>
    <div className="callout"><strong>Estimativa de demonstração: {currency(exampleTotal(trip))}</strong><p>Esses valores são fictícios. Você pode alterá-los no orçamento e conferir a preparação no checklist.</p><a href={href('/checklist')}>Abrir checklist</a></div>
  </section>;
}

function Compare({ shortlist, toggleShortlist, selectTrip }) {
  const selected = trips.filter(item => shortlist.includes(item.id));
  return <section className="section">
    <PageIntro number="02 / COMPARAÇÃO" title="Comparar roteiros"><p>Compare duração, estilo e valores fictícios dos cenários escolhidos. Marque ou desmarque os roteiros para ajustar sua lista.</p></PageIntro>
    <fieldset className="compare-options"><legend>Cenários para comparar</legend>{trips.map(item => <label className="shortlist-check" key={item.id}><input type="checkbox" checked={shortlist.includes(item.id)} onChange={() => toggleShortlist(item.id)}/> {item.title}</label>)}</fieldset>
    <p role="status" aria-live="polite">{selected.length} {selected.length === 1 ? 'roteiro selecionado' : 'roteiros selecionados'}.</p>
    {selected.length ? <div className="cards compare-grid">{selected.map(item => <article className="card" key={item.id}><Landscape trip={item}/><div className="card-copy"><h3>{item.title}</h3><dl className="compare-values"><div><dt>Estilo</dt><dd>{item.style}</dd></div><div><dt>Duração</dt><dd>{item.nights} noites / {item.days.length} dias</dd></div><div><dt>Hospedagem/noite</dt><dd>{currency(item.stay)}</dd></div><div><dt>Despesas/dia</dt><dd>{currency(item.daily)}</dd></div><div><dt>Transporte</dt><dd>{currency(item.transport)}</dd></div><div><dt>Total fictício</dt><dd>{currency(exampleTotal(item))}</dd></div></dl><a href={href('/roteiros/' + item.id)} className="detail-link">Ver detalhes: {item.title}</a><a className="secondary" href={href('/orcamento')} onClick={() => selectTrip(item)}>Usar no orçamento: {item.title}</a></div></article>)}</div> : <div className="callout"><h2>Nenhum roteiro selecionado</h2><p>Escolha ao menos um cenário para visualizar a comparação.</p><a href={href('/roteiros')}>Ver todos os roteiros</a></div>}
    <p className="muted">Os totais demonstrativos incluem hospedagem, despesas de um dia a mais que o número de noites e transporte. Não são cotações atuais.</p>
  </section>;
}

function Budget({ trip, budget, setBudget }) {
  const valid = validBudget(budget);
  const stayTotal = Number(budget.nights) * Number(budget.stay);
  const dailyTotal = (Number(budget.nights) + 1) * Number(budget.daily);
  const total = stayTotal + dailyTotal + Number(budget.transport);
  return <section className="section">
    <PageIntro number="03 / SIMULADOR" title="Orçamento de viagem"><p>Roteiro selecionado: <strong>{trip.title}</strong>. Ajuste as despesas fictícias; os valores não são cotações de serviços.</p></PageIntro>
    <div className="planner">
      <div><h2>Personalize os valores</h2><div className="fields">{fields.map(({ key, label, min, max, step }) => <label key={key} htmlFor={key}>{label}<input id={key} type="number" inputMode="numeric" min={min} max={max} step={step} required value={budget[key]} onChange={event => setBudget(previous => ({ ...previous, [key]: event.target.value }))}/></label>)}</div>
        <button type="button" className="secondary" onClick={() => setBudget(initialBudget(trip))}>Restaurar valores de exemplo</button>
      </div>
      <div className="total" aria-live="polite"><span>ESTIMATIVA FICTÍCIA</span>
        {valid ? <><strong className="amount">{currency(total)}</strong><dl><div><dt>Hospedagem</dt><dd>{currency(stayTotal)}</dd></div><div><dt>Despesas ({Number(budget.nights) + 1} dias)</dt><dd>{currency(dailyTotal)}</dd></div><div><dt>Transporte</dt><dd>{currency(Number(budget.transport))}</dd></div></dl><p>Outros custos não estão incluídos. Considera uma diária de despesas a mais que o número de noites.</p></> : <p className="error" role="status">Informe noites entre 1 e 30 e despesas inteiras entre R$ 0 e R$ 100.000.</p>}
      </div>
    </div>
    <div className="page-actions"><a className="secondary" href={href('/roteiros')}>Trocar roteiro</a><a className="button" href={href('/checklist')}>Continuar para checklist</a></div>
  </section>;
}

function Checklist({ checked, toggleItem, reset }) {
  return <section className="section">
    <PageIntro number="04 / PREPARAÇÃO" title="Checklist de preparação"><p>Uma lista de organização genérica. As marcações ficam apenas nesta página, sem armazenamento persistente.</p></PageIntro>
    <div className="checklist"><div><h2>Acompanhe seu progresso</h2><label className="progress-label" htmlFor="progress">{checked.length} de {checklist.length} itens concluídos</label><progress id="progress" value={checked.length} max={checklist.length}/><p className="muted">Você pode retornar ao orçamento ou comparar outros cenários sem perder estas marcações durante a navegação.</p><a className="secondary" href={href('/orcamento')}>Voltar ao orçamento</a></div>
      <div className="checklist-items">{checklist.map((item, index) => <label className="check-item" key={item}><input type="checkbox" checked={checked.includes(index)} onChange={() => toggleItem(index)}/><span>{item}</span></label>)}<button className="secondary" type="button" onClick={reset}>Reiniciar planejamento</button></div>
    </div>
  </section>;
}

function About() {
  return <section className="section">
    <PageIntro number="05 / PROJETO" title="Sobre o Patas pelo Brasil"><p>Projeto pessoal de portfólio de Michaela Galbiati, inspirado no blog original sobre viagens com pets. Esta versão explora uma experiência interativa de planejamento, sem comercializar viagens.</p></PageIntro>
    <div className="about-grid"><article className="callout"><h2>O que a demonstração oferece</h2><p>Roteiros ilustrativos, comparação de cenários, um orçamento editável e checklist. Cada etapa tem navegação própria e funciona em uma única sessão.</p></article><article className="callout"><h2>O que a demonstração não faz</h2><p>Não confirma regras ou preços atuais, não realiza reservas, não solicita dados pessoais e não fornece orientação veterinária. As informações são exemplos fictícios para testar a interface.</p></article><article className="callout"><h2>Uma experiência local</h2><p>O estado de planejamento permanece ao navegar entre os caminhos. Recarregar a página inicia uma nova sessão. Não há API, armazenamento persistente ou requisições a serviços externos.</p></article></div>
    <a className="button" href={href('/roteiros')}>Explorar roteiros</a>
  </section>;
}

function NotFound() {
  return <section className="section"><PageIntro number="404 / NAVEGAÇÃO" title="Página não encontrada"><p>Este caminho não corresponde a uma página ou roteiro disponível.</p></PageIntro><a className="button" href={href('/')}>Voltar ao início</a><a className="secondary" href={href('/roteiros')}>Ver roteiros</a></section>;
}

function App() {
  const [path, setPath] = useState(readRoute);
  const [chosen, setChosen] = useState(trips[0].id);
  const [budget, setBudget] = useState(initialBudget(trips[0]));
  const [checked, setChecked] = useState([]);
  const [shortlist, setShortlist] = useState(trips.map(item => item.id));
  const mainRef = useRef(null);
  const previousPath = useRef(null);
  const trip = trips.find(item => item.id === chosen);
  const detail = trips.find(item => path === '/roteiros/' + item.id);

  useEffect(() => {
    const onHashChange = () => setPath(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    document.title = routeTitle(path, detail) + ' | Patas pelo Brasil';
    if (previousPath.current !== null && previousPath.current !== path) {
      mainRef.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    previousPath.current = path;
  }, [path, detail]);

  function selectTrip(item) {
    if (chosen !== item.id) {
      setChosen(item.id);
      setBudget(initialBudget(item));
    }
  }
  function toggleShortlist(id) {
    setShortlist(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  }
  function toggleItem(index) {
    setChecked(previous => previous.includes(index) ? previous.filter(item => item !== index) : [...previous, index]);
  }
  function reset() {
    setChosen(trips[0].id);
    setBudget(initialBudget(trips[0]));
    setChecked([]);
    setShortlist(trips.map(item => item.id));
  }

  let content;
  if (path === '/') content = <Home trip={trip} checked={checked} count={shortlist.length}/>;
  else if (path === '/roteiros') content = <RoutesPage chosen={chosen} shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (detail) content = <Detail trip={detail} chosen={chosen} shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (path === '/comparar') content = <Compare shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (path === '/orcamento') content = <Budget trip={trip} budget={budget} setBudget={setBudget}/>;
  else if (path === '/checklist') content = <Checklist checked={checked} toggleItem={toggleItem} reset={reset}/>;
  else if (path === '/sobre') content = <About/>;
  else content = <NotFound/>;

  return <div className="site">
    <button className="skip" type="button" onClick={() => mainRef.current?.focus()}>Pular para o conteúdo</button>
    <header className="header">
      <a className="brand" href={href('/')}><span className="brand-mark" aria-hidden="true">P</span> Patas <em>pelo Brasil</em></a>
      <nav aria-label="Navegação principal">{nav.map(([url, label]) => <a key={url} href={href(url)} aria-current={(path === url || (url === '/roteiros' && detail)) ? 'page' : undefined}>{label}</a>)}</nav>
    </header>
    <main ref={mainRef} id="conteudo" tabIndex={-1}>{content}{path !== '/' && <Notice/>}</main>
    <footer><strong>Patas pelo Brasil</strong><span>Projeto conceitual de portfólio · Michaela Galbiati</span><a href={href('/')}>Voltar ao início</a></footer>
  </div>;
}

export default App;
