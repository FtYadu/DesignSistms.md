import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bot, Brush, Camera, Check, Layers3, MessageSquare, PanelRight, Search, Sparkles, Wand2 } from 'lucide-react';
import './styles.css';

const modelCards = [
  { name: 'gpt-5-mini', role: 'Planning + chat', latency: 'Fast', detail: 'Agent instructions, tool routing, prompt critique, and grounded character bibles.' },
  { name: 'gpt-image-1', role: 'Image generation', latency: 'Studio', detail: 'Canvas-ready character sheets, multi-angle turnarounds, and shot variations.' },
  { name: 'text-embedding-3-large', role: 'Memory + search', latency: 'Index', detail: 'Retrieves design references, style tokens, and previous character decisions.' },
];

const tools = [
  'File Search for design-system references',
  'Azure AI Search for character bible memory',
  'Canvas compositor for angle grids',
  'Safety + consistency evaluator',
];

const angles = ['Front hero', '3/4 left', 'Profile', 'Back', 'Low angle', 'Close-up'];

function buildPrompt(character, style, palette, shot) {
  return `${character}, ${style} visual language, ${palette} palette, ${shot} shot, consistent face geometry, identical outfit materials, reusable character bible, clean production art, Azure Foundry agent generated`;
}

function App() {
  const [messages, setMessages] = useState([
    { from: 'agent', text: 'I can help design a consistent character pack: brief, style bible, multi-angle prompts, and canvas-ready shot list.' },
  ]);
  const [input, setInput] = useState('Create a cyberpunk courier mascot with a warm, trustworthy expression.');
  const [character, setCharacter] = useState('Cyberpunk courier mascot');
  const [style, setStyle] = useState('Fluent glassmorphism + editorial illustration');
  const [palette, setPalette] = useState('violet, cyan, obsidian, signal amber');
  const [shot, setShot] = useState('turnaround reference');

  const prompts = useMemo(() => angles.map((angle) => ({ angle, prompt: buildPrompt(character, style, palette, `${angle} ${shot}`) })), [character, style, palette, shot]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((current) => [
      ...current,
      { from: 'user', text: input },
      { from: 'agent', text: `Drafted a Foundry run plan using file search, image generation, and consistency evaluation. I will preserve: ${character}, ${style}, ${palette}.` },
    ]);
    setInput('');
  };

  return (
    <main className="shell">
      <section className="hero panel">
        <div>
          <p className="eyebrow"><Sparkles size={16} /> Microsoft Foundry agent studio concept</p>
          <h1>Character-consistent AI canvas for chat, generation, and multi-angle shots.</h1>
          <p className="lede">Inspired by Azure Samples agent architecture: a Foundry model routes chat, retrieval, generation tools, observability, and evaluation into one guided creative workflow.</p>
          <div className="heroActions">
            <a href="#generator" className="button primary"><Wand2 size={18} /> Generate shot board</a>
            <a href="#chat" className="button secondary"><MessageSquare size={18} /> Open agent chat</a>
          </div>
        </div>
        <div className="orbCard">
          <div className="orb" />
          <span>Foundry tools online</span>
          <strong>4 tools · 3 models · 6 angles</strong>
        </div>
      </section>

      <section className="grid three">
        {modelCards.map((model) => (
          <article className="panel card" key={model.name}>
            <Bot className="icon" />
            <h2>{model.name}</h2>
            <p className="meta">{model.role} · {model.latency}</p>
            <p>{model.detail}</p>
          </article>
        ))}
      </section>

      <section className="workspace" id="generator">
        <aside className="panel controls">
          <p className="eyebrow"><Brush size={16} /> Design controls</p>
          <label>Character<input value={character} onChange={(event) => setCharacter(event.target.value)} /></label>
          <label>Style system<input value={style} onChange={(event) => setStyle(event.target.value)} /></label>
          <label>Palette<input value={palette} onChange={(event) => setPalette(event.target.value)} /></label>
          <label>Shot language<input value={shot} onChange={(event) => setShot(event.target.value)} /></label>
          <div className="toolList">
            {tools.map((tool) => <span key={tool}><Check size={14} /> {tool}</span>)}
          </div>
        </aside>

        <section className="canvas panel">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow"><Layers3 size={16} /> Canvas shot generator</p>
              <h2>Consistent character turnaround</h2>
            </div>
            <button className="button compact"><Camera size={16} /> Queue batch</button>
          </div>
          <div className="shotGrid">
            {prompts.map((item, index) => (
              <article className="shot" key={item.angle}>
                <div className="portrait" style={{ '--rotation': `${index * 16}deg` }}>
                  <div className="head" />
                  <div className="body" />
                </div>
                <h3>{item.angle}</h3>
                <p>{item.prompt}</p>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="workspace bottom">
        <section className="panel chat" id="chat">
          <p className="eyebrow"><MessageSquare size={16} /> Agent chat</p>
          <div className="thread">
            {messages.map((message, index) => <p className={message.from} key={`${message.from}-${index}`}>{message.text}</p>)}
          </div>
          <div className="composer">
            <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && sendMessage()} aria-label="Message the creative agent" />
            <button className="button primary compact" onClick={sendMessage}>Send</button>
          </div>
        </section>

        <section className="panel pipeline">
          <p className="eyebrow"><PanelRight size={16} /> Foundry run pipeline</p>
          {['Ground references', 'Write character bible', 'Generate six shots', 'Evaluate consistency'].map((step, index) => (
            <div className="step" key={step}><span>{index + 1}</span><strong>{step}</strong><small>{index === 0 ? 'File Search + AI Search' : index === 2 ? 'Image model + canvas compositor' : 'Foundry agent orchestration'}</small></div>
          ))}
          <div className="searchNote"><Search size={18} /> Retrieval keeps design tokens, poses, naming, and approved references attached to every generated prompt.</div>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
