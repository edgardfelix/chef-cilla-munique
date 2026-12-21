import { useEffect, useMemo, useRef, useState } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import heroImg from './data/img/hero';
import peruImg from './data/img/peru';

const imgLoaders = import.meta.glob<{ default: string }>('./data/img/*.ts');
const imgOrder = ['bolo_natal','combo','feijoada','kit_festa','salgados','brigadeiros','marmitas','panetone','combo_camarao','priscila','cha_revelacao','bolo_infantil','bolo_rosa','van','bolo_pote','cenoura','bolo_verde'];

const WA = '491737626848';
const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const Global = createGlobalStyle`
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{font-family:ui-sans-system,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#f7f0e1;color:#22301f;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  img{display:block;max-width:100%}
  a{text-decoration:none;color:inherit}
  button{font:inherit;cursor:pointer}
  ::selection{background:#c49a3f;color:#fff}
  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const fadeUp = keyframes`from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}`;
const breathe = keyframes`0%,100%{transform:scale(1)}50%{transform:scale(1.045)}`;
const shine = keyframes`from{transform:translateX(-130%) skewX(-18deg)}to{transform:translateX(240%) skewX(-18deg)}`;
const marquee = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;
const floaty = keyframes`0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-10px) rotate(1deg)}`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }),
      { threshold: 0.05, rootMargin: '0px 0px 15% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const fail = setTimeout(() => els.forEach((el) => el.classList.add('on')), 1800);
    return () => { io.disconnect(); clearTimeout(fail); };
  }, []);
}
const Rv = styled.div.attrs({ className: 'rv' })<{ $d?: number }>`
  opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.22,1,.36,1) ${(p) => p.$d || 0}s,transform .8s cubic-bezier(.22,1,.36,1) ${(p) => p.$d || 0}s;
  &.on{opacity:1;transform:none}
`;

const Loader = styled.div<{ $hide: boolean }>`
  position:fixed;inset:0;z-index:90;background:#16281c;display:grid;place-items:center;
  opacity:${(p) => (p.$hide ? 0 : 1)};pointer-events:${(p) => (p.$hide ? 'none' : 'auto')};
  transition:opacity .7s ease;
  div{text-align:center;color:#f3e7cf;animation:${fadeUp} .8s ease both}
  .ring{width:74px;height:74px;margin:0 auto 14px;border:1px solid #c49a3f;border-radius:50%;display:grid;place-items:center;font-family:Georgia,serif;font-size:32px;color:#e8c87a}
  p{font-family:Georgia,serif;letter-spacing:.14em;text-transform:uppercase;font-size:12px}
`;
const Top = styled.header`
  position:fixed;top:0;left:0;right:0;z-index:50;padding:12px 16px;
  display:flex;justify-content:space-between;align-items:center;
  background:linear-gradient(180deg,rgba(18,32,22,.72),rgba(18,32,22,0));
  color:#f7efdb;
  .brand{display:flex;gap:10px;align-items:center}
  .ring{width:42px;height:42px;border:1px solid #e8c87a;border-radius:50%;display:grid;place-items:center;font-family:Georgia,serif;font-size:20px;color:#e8c87a;background:rgba(22,40,28,.55);backdrop-filter:blur(8px)}
  b{font-family:Georgia,serif;font-weight:600;font-size:18px;line-height:1}
  small{display:block;font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:#d9c9a3;margin-top:3px}
  nav{display:none;gap:22px;font-size:13.5px;font-weight:600}
  @media(min-width:860px){nav{display:flex}padding:16px 34px}
`;
const Btn = styled.a<{ $ghost?: boolean }>`
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:15px 26px;border-radius:14px;font-weight:700;font-size:15.5px;
  transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s;
  ${(p) => p.$ghost
    ? 'background:rgba(247,240,225,.12);color:#f7efdb;border:1px solid rgba(247,240,225,.55);backdrop-filter:blur(8px);'
    : 'background:linear-gradient(135deg,#d9ae55,#b9822e);color:#231a08;box-shadow:0 14px 30px rgba(150,105,30,.35);'}
  &:hover{transform:translateY(-2px)}
  &:active{transform:scale(.98)}
`;
const Hero = styled.section`
  position:relative;min-height:100svh;display:flex;align-items:flex-end;color:#fbf4e2;overflow:hidden;background:#16281c;
  .bg{position:absolute;inset:0}
  .bg img{width:100%;height:100%;object-fit:cover;object-position:center 38%;animation:${breathe} 14s ease-in-out infinite}
  .veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,30,20,.42) 0%,rgba(16,30,20,.08) 34%,rgba(16,30,20,.86) 88%)}
  .inner{position:relative;z-index:2;width:100%;max-width:1180px;margin:0 auto;padding:120px 20px 44px}
  .kicker{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border:1px solid rgba(232,200,122,.6);border-radius:999px;background:rgba(22,40,28,.5);backdrop-filter:blur(10px);font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#ecd9a8;animation:${fadeUp} .9s .15s ease both}
  h1{font-family:Georgia,'Times New Roman',serif;font-weight:500;font-size:clamp(38px,8.4vw,76px);line-height:1.04;max-width:820px;margin:20px 0 16px;animation:${fadeUp} .9s .3s ease both}
  h1 em{font-style:italic;color:#e8c87a}
  .sub{font-size:clamp(16px,2.4vw,19px);line-height:1.55;max-width:600px;color:#f1e6cd;animation:${fadeUp} .9s .45s ease both}
  .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;animation:${fadeUp} .9s .6s ease both}
  .facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px;animation:${fadeUp} .9s .75s ease both}
  .fact{background:rgba(247,240,225,.1);border:1px solid rgba(247,240,225,.28);backdrop-filter:blur(12px);border-radius:16px;padding:12px 16px;font-size:13.5px}
  .fact b{display:block;font-family:Georgia,serif;font-size:17px;color:#e8c87a}
  @media(min-width:860px){.inner{padding:150px 34px 64px}}
`;
const Marquee = styled.div`
  background:#1e3a2a;color:#e8d9b4;overflow:hidden;padding:13px 0;border-block:1px solid #c49a3f55;
  .track{display:flex;gap:0;width:max-content;animation:${marquee} 30s linear infinite;font-family:Georgia,serif;font-size:15px;letter-spacing:.06em;white-space:nowrap}
  span{padding:0 18px}
  i{color:#c49a3f;font-style:normal}
`;
const Section = styled.section<{ $dark?: boolean }>`
  padding:74px 20px;${(p) => (p.$dark ? 'background:#1a2f21;color:#f3e9d2;' : '')}
  .wrap{max-width:1180px;margin:0 auto}
  .kick{font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:#a97e2f;font-weight:800}
  h2{font-family:Georgia,serif;font-weight:500;font-size:clamp(30px,5.6vw,48px);line-height:1.12;margin:12px 0 14px;max-width:760px}
  h2 em{font-style:italic;color:#a97e2f}
  .lead{font-size:16.5px;line-height:1.65;max-width:640px;opacity:.88}
  @media(min-width:860px){padding:104px 34px}
`;
const Split = styled.div`
  display:grid;gap:34px;align-items:center;
  @media(min-width:920px){grid-template-columns:1.05fr .95fr;gap:56px}
`;
const Photo = styled.figure<{ $ratio?: string }>`
  position:relative;border-radius:26px;overflow:hidden;background:#e9dcbc;box-shadow:0 30px 60px rgba(30,45,28,.28);aspect-ratio:${(p) => p.$ratio || '4/4.4'};
  img{width:100%;height:100%;object-fit:cover;animation:${breathe} 12s ease-in-out infinite}
  &::after{content:'';position:absolute;top:0;bottom:0;width:45%;background:linear-gradient(100deg,transparent,rgba(255,246,220,.35),transparent);animation:${shine} 5.5s ease-in-out infinite}
  figcaption{position:absolute;left:14px;bottom:14px;right:14px;background:rgba(22,40,28,.62);backdrop-filter:blur(12px);border:1px solid rgba(247,240,225,.3);color:#f7efdb;border-radius:16px;padding:13px 16px;font-size:14px;line-height:1.45}
  figcaption b{font-family:Georgia,serif;color:#e8c87a}
`;
const MenuList = styled.ul`
  list-style:none;margin-top:26px;display:grid;gap:0;
  li{display:flex;justify-content:space-between;gap:16px;padding:13px 2px;border-bottom:1px dashed rgba(169,126,47,.4);font-size:15.5px}
  li b{font-family:Georgia,serif;font-weight:600}
  li span{opacity:.75;text-align:right;font-size:14px}
`;
const Grid = styled.div`
  display:grid;gap:18px;margin-top:40px;
  @media(min-width:640px){grid-template-columns:repeat(2,1fr)}
  @media(min-width:1020px){grid-template-columns:repeat(3,1fr)}
`;
const Card = styled.article`
  background:#fffaf0;border:1px solid #e7d9ba;border-radius:24px;overflow:hidden;
  box-shadow:0 16px 36px rgba(90,70,30,.12);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;
  &:hover{transform:translateY(-6px) rotate(-.3deg);box-shadow:0 28px 50px rgba(90,70,30,.2)}
  .ph{position:relative;aspect-ratio:4/3.1;overflow:hidden;background:#e9dcbc}
  .ph img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.22,1,.36,1)}
  &:hover .ph img{transform:scale(1.07)}
  .ph::after{content:'';position:absolute;top:0;bottom:0;width:40%;background:linear-gradient(100deg,transparent,rgba(255,246,220,.4),transparent);transform:translateX(-140%) skewX(-18deg)}
  &:hover .ph::after{animation:${shine} .9s ease}
  .tag{position:absolute;top:12px;left:12px;background:rgba(22,40,28,.72);backdrop-filter:blur(8px);color:#ecd9a8;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;padding:7px 11px;border-radius:999px}
  .bd{padding:20px}
  h3{font-family:Georgia,serif;font-weight:600;font-size:21px;line-height:1.2}
  p{font-size:14.5px;line-height:1.6;opacity:.82;margin:9px 0 16px}
  .row{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .price{font-size:13px;font-weight:700;color:#a97e2f}
  button{border:none;background:#1e3a2a;color:#f3e7cf;font-weight:700;font-size:14px;padding:11px 18px;border-radius:12px;transition:transform .2s,background .2s}
  button:hover{background:#2a4d37;transform:translateY(-1px)}
  button.in{background:#c49a3f;color:#231a08}
`;
const Steps = styled.div`
  display:grid;gap:16px;margin-top:40px;
  @media(min-width:860px){grid-template-columns:repeat(3,1fr)}
  .step{background:rgba(247,240,225,.07);border:1px solid rgba(232,200,122,.35);border-radius:22px;padding:26px;backdrop-filter:blur(8px)}
  .n{font-family:Georgia,serif;font-size:40px;color:#e8c87a;line-height:1}
  h3{font-family:Georgia,serif;font-size:20px;margin:14px 0 8px;font-weight:600}
  p{font-size:14.5px;line-height:1.65;opacity:.85}
`;
const Gallery = styled.div`
  display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:40px;
  @media(min-width:860px){grid-template-columns:repeat(4,1fr)}
  figure{border-radius:18px;overflow:hidden;aspect-ratio:1/1.15;position:relative;background:#e9dcbc}
  img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.22,1,.36,1)}
  figure:hover img{transform:scale(1.08)}
  figcaption{position:absolute;left:0;right:0;bottom:0;padding:26px 12px 10px;background:linear-gradient(transparent,rgba(18,32,22,.85));color:#f7efdb;font-size:12.5px;font-weight:600}
`;
const Faq = styled.div`
  margin-top:36px;display:grid;gap:12px;max-width:820px;
  details{background:#fffaf0;border:1px solid #e7d9ba;border-radius:18px;padding:18px 20px}
  summary{font-family:Georgia,serif;font-weight:600;font-size:17px;cursor:pointer;list-style:none}
  summary::-webkit-details-marker{display:none}
  p{margin-top:10px;font-size:14.5px;line-height:1.65;opacity:.85}
`;
const Final = styled.section`
  position:relative;padding:96px 20px;color:#fbf4e2;text-align:center;overflow:hidden;background:#16281c;
  img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4}
  .veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,32,22,.75),rgba(18,32,22,.92))}
  .in{position:relative;max-width:760px;margin:0 auto}
  h2{font-family:Georgia,serif;font-weight:500;font-size:clamp(32px,6vw,54px);line-height:1.12}
  h2 em{font-style:italic;color:#e8c87a}
  p{margin:18px auto 30px;line-height:1.65;color:#f1e6cd;max-width:560px}
`;
const Footer = styled.footer`
  background:#122016;color:#cdbd97;padding:36px 20px 110px;text-align:center;font-size:13.5px;line-height:1.8;
  b{font-family:Georgia,serif;color:#f3e7cf;font-size:17px}
  a{color:#e8c87a;font-weight:700}
`;
const CartBar = styled.div`
  position:fixed;left:14px;right:14px;bottom:14px;z-index:60;max-width:640px;margin:0 auto;
  background:rgba(22,40,28,.92);backdrop-filter:blur(14px);border:1px solid rgba(232,200,122,.45);
  color:#f7efdb;border-radius:20px;padding:14px 16px;display:flex;align-items:center;gap:14px;
  box-shadow:0 24px 50px rgba(10,20,12,.45);animation:${fadeUp} .5s ease both;
  .info{flex:1;min-width:0}
  b{font-family:Georgia,serif;font-size:16px}
  small{display:block;opacity:.8;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  a{background:linear-gradient(135deg,#d9ae55,#b9822e);color:#231a08;font-weight:800;padding:13px 20px;border-radius:13px;font-size:14.5px;white-space:nowrap}
`;
const FloatBadge = styled.div`
  position:absolute;z-index:3;right:18px;top:110px;background:rgba(247,240,225,.14);border:1px solid rgba(247,240,225,.4);
  backdrop-filter:blur(12px);border-radius:18px;padding:13px 16px;color:#fbf4e2;font-size:13px;max-width:210px;
  animation:${floaty} 6s ease-in-out infinite;display:none;
  b{font-family:Georgia,serif;color:#e8c87a;display:block;font-size:15px;margin-bottom:3px}
  @media(min-width:920px){display:block;right:44px;top:150px}
`;

type Item = { id: string; nome: string; desc: string; img: string; tag: string };
const itens: Item[] = [
  { id: 'peru', nome: 'Peru natalino com acompanhamentos', desc: 'O famoso peru da Chef Cilla, assado ao molho de champanhe com mostarda, com acompanhamentos de ceia brasileira.', img: 'peru', tag: 'Assinatura da casa' },
  { id: 'bolo', nome: 'Bolos artesanais personalizados', desc: 'Bolos de festa e de Natal com recheios cremosos e decoração feita sob medida para o seu tema.', img: 'bolo_natal', tag: 'Pastelaria artesanal' },
  { id: 'panetone', nome: 'Panetone artesanal', desc: 'Panetone caseiro com cobertura de chocolate, em caixa presenteável com laço dourado.', img: 'panetone', tag: 'Edição de Natal' },
  { id: 'combo', nome: 'Combo Caseiro, 5 marmitas', desc: 'Toda terça é dia de Combo Caseiro: cinco marmitas preparadas no dia, com cardápio variado da semana.', img: 'combo', tag: 'Toda terça' },
  { id: 'feijoada', nome: 'Feijoada completa', desc: 'Feijoada com arroz branco, couve refogada, farofa, vinagrete, laranja e torresmo crocante, por encomenda.', img: 'feijoada', tag: 'Por encomenda' },
  { id: 'kit', nome: 'Kit festa completo', desc: 'Bolo personalizado, docinhos e salgados brasileiros para a sua festa, tudo da mesma cozinha.', img: 'kit_festa', tag: 'Festas' },
  { id: 'salgados', nome: 'Salgados para eventos', desc: 'Coxinha, empadinha, kibe e outros salgados brasileiros em bandejas prontas para o seu evento.', img: 'salgados', tag: 'Eventos' },
  { id: 'brigadeiros', nome: 'Brigadeiros e docinhos', desc: 'Brigadeiros e docinhos de festa em caixa de presente, com o capricho da pastelaria artesanal.', img: 'brigadeiros', tag: 'Doces' },
  { id: 'marmitas', nome: 'Marmitas personalizadas', desc: 'Marmitas montadas do seu jeito, com comida de verdade para a semana inteira.', img: 'marmitas', tag: 'Semana organizada' },
];
const ceia = [
  ['O famoso peru da Chef Cilla', 'molho de champanhe com mostarda'],
  ['Costela recheada', 'farofa de bacon e abacaxi'],
  ['Filé ao molho madeira', 'clássico da ceia'],
  ['Lombo recheado ao molho madeira', 'receita de família'],
  ['Arroz de Natal', 'acompanhamento festivo'],
  ['A famosa empadinha', 'salgado brasileiro'],
  ['Salpicão de Natal', 'com batata palha'],
  ['Salgados brasileiros', 'um pouquinho do Brasil'],
  ['Bolo de cenoura com chocolate', 'na travessa'],
  ['O bolo da Chef Cilla', 'morangos e calda de chocolate'],
  ['Pudim brasileiro', 'calda de caramelo'],
  ['Manjar de coco', 'calda de ameixa'],
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<string[]>([]);
  const [imgs, setImgs] = useState<Record<string, string>>({ peru: peruImg });
  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      for (const key of imgOrder) {
        if (!alive) return;
        try {
          const mod = await imgLoaders[`./data/img/${key}.ts`]();
          if (alive) setImgs((s) => ({ ...s, [key]: mod.default }));
        } catch { /* imagem opcional */ }
        await new Promise((r) => setTimeout(r, 40));
      }
    }, 200);
    return () => { alive = false; clearTimeout(timer); };
  }, []);
  const topRef = useRef<HTMLDivElement>(null);
  useReveal();
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t); }, []);
  const toggle = (id: string) => setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const cartMsg = useMemo(() => {
    const nomes = itens.filter((i) => cart.includes(i.id)).map((i) => `• ${i.nome}`).join('\n');
    return `Olá, Chef Cilla! Vi o site e quero fazer uma encomenda:\n${nomes}\nPode me passar os valores e a disponibilidade? Obrigado!`;
  }, [cart]);

  return (
    <div ref={topRef}>
      <Global />
      <Loader $hide={!loading}><div><div className="ring">C</div><p>Chef Cilla · Munique</p></div></Loader>
      <Top>
        <a className="brand" href="#inicio"><span className="ring">C</span><span><b>Chef Cilla</b><small>Gastronomy and Pastry</small></span></a>
        <nav>
          <a href="#ceia">Ceia</a><a href="#encomendas">Encomendas</a><a href="#combo">Combo Caseiro</a><a href="#sobre">Sobre</a><a href="#eventos">Eventos</a>
        </nav>
        <Btn style={{ padding: '11px 18px', fontSize: 14 }} href={waLink('Olá, Chef Cilla! Vi o site e quero fazer uma encomenda. Pode me ajudar?')} target="_blank" rel="noreferrer">Encomendar</Btn>
      </Top>

      <Hero id="inicio">
        <div className="bg"><img src={heroImg} fetchPriority="high" decoding="async" alt="Peru natalino dourado da Chef Cilla com fatias de laranja, prato assinatura da ceia brasileira em Munique" /></div>
        <div className="veil" />
        <FloatBadge><b>O famoso peru</b>assado ao molho de champanhe com mostarda</FloatBadge>
        <div className="inner">
          <span className="kicker">Gastronomia brasileira · Munique e arredores</span>
          <h1>Comida brasileira de verdade em Munique, <em>feita com amor</em> pela Chef Cilla</h1>
          <p className="sub">Ceias, bolos artesanais, panetones, marmitas caseiras e catering para eventos. Você encomenda pelo WhatsApp e recebe um pouquinho do Brasil na sua mesa.</p>
          <div className="cta">
            <Btn href={waLink('Olá, Chef Cilla! Vi o site e quero fazer uma encomenda. Pode me ajudar?')} target="_blank" rel="noreferrer">Encomendar pelo WhatsApp</Btn>
            <Btn $ghost href="#encomendas">Ver encomendas</Btn>
          </div>
          <div className="facts">
            <div className="fact"><b>20 anos</b>de experiência em Portugal e Alemanha</div>
            <div className="fact"><b>Munique</b>e arredores, com entrega própria</div>
            <div className="fact"><b>Toda terça</b>Combo Caseiro com 5 marmitas</div>
          </div>
        </div>
      </Hero>

      <Marquee aria-hidden="true"><div className="track">
        {[0, 1].map((k) => (
          <span key={k}>Ceia brasileira <i>✦</i> Bolos artesanais <i>✦</i> Panetones <i>✦</i> Combo Caseiro <i>✦</i> Feijoada completa <i>✦</i> Salgados para eventos <i>✦</i> Catering <i>✦</i> </span>
        ))}
      </div></Marquee>

      <Section id="ceia">
        <div className="wrap"><Split>
          <Rv><Photo>
            <img src={peruImg} decoding="async" alt="Peru natalino inteiro com laço dourado e laranjas, da ceia de Natal brasileira da Chef Cilla" />
            <figcaption><b>Peru natalino com acompanhamentos.</b> O prato que virou assinatura da casa nas ceias de Munique.</figcaption>
          </Photo></Rv>
          <Rv $d={0.12}>
            <p className="kick">Ceia de Natal brasileira</p>
            <h2>Uma ceia completa, do peru ao <em>manjar de coco</em></h2>
            <p className="lead">A ceia da Chef Cilla reúne os sabores que a comunidade brasileira procura em dezembro, com pratos preparados sob encomenda e o cuidado de quem soma 20 anos de cozinha.</p>
            <MenuList>
              {ceia.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
            </MenuList>
            <div style={{ marginTop: 28 }}>
              <Btn href={waLink('Olá, Chef Cilla! Quero saber mais sobre a ceia brasileira e fazer uma encomenda. Pode me passar os detalhes?')} target="_blank" rel="noreferrer">Quero minha ceia</Btn>
            </div>
          </Rv>
        </Split></div>
      </Section>

      <Section id="encomendas" style={{ background: '#fbf5e6' }}>
        <div className="wrap">
          <Rv>
            <p className="kick">Encomendas</p>
            <h2>Escolha, monte seu pedido e <em>finalize no WhatsApp</em></h2>
            <p className="lead">Toque em adicionar nos itens que você quer. No final, seu pedido chega organizado no WhatsApp da Chef Cilla, e ela confirma valores e disponibilidade com você.</p>
          </Rv>
          <Grid>
            {itens.map((i, idx) => (
              <Rv key={i.id} $d={(idx % 3) * 0.1}>
                <Card>
                  <div className="ph">{imgs[i.img] && <img src={imgs[i.img]} alt={i.nome} decoding="async" />}<span className="tag">{i.tag}</span></div>
                  <div className="bd">
                    <h3>{i.nome}</h3><p>{i.desc}</p>
                    <div className="row">
                      <span className="price">Valor sob consulta</span>
                      <button className={cart.includes(i.id) ? 'in' : ''} onClick={() => toggle(i.id)}>
                        {cart.includes(i.id) ? 'Adicionado ✓' : 'Adicionar'}
                      </button>
                    </div>
                  </div>
                </Card>
              </Rv>
            ))}
          </Grid>
        </div>
      </Section>

      <Section id="combo" $dark>
        <div className="wrap"><Split>
          <Rv>
            <p className="kick">Combo Caseiro</p>
            <h2>Toda terça, cinco marmitas de <em>comida de verdade</em></h2>
            <p className="lead">O Combo Caseiro resolve a sua semana: cinco marmitas preparadas no dia, com cardápio variado. Já passaram pelo combo carne de panela com legumes e purê, penne ao molho bolonhesa cremoso, frango guisado com polenta, camarão em molho cremoso com massa, escondidinho e lasanha.</p>
            <div style={{ marginTop: 28 }}>
              <Btn href={waLink('Olá, Chef Cilla! Quero entrar no Combo Caseiro de terça-feira. Como funciona?')} target="_blank" rel="noreferrer">Quero o Combo de terça</Btn>
            </div>
          </Rv>
          <Rv $d={0.12}><Photo $ratio="4/3.6">
            {imgs.combo_camarao && <img src={imgs.combo_camarao} alt="Marmita de camarão em molho cremoso com massa do Combo Caseiro da Chef Cilla" decoding="async" />}
            <figcaption><b>Preparado no dia.</b> Cardápio variado toda semana, direto da cozinha da Chef Cilla.</figcaption>
          </Photo></Rv>
        </Split></div>
      </Section>

      <Section id="sobre">
        <div className="wrap"><Split>
          <Rv><Photo $ratio="4/4.6">
            {imgs.priscila && <img src={imgs.priscila} alt="Priscila Ghessi, a Chef Cilla, de dolmã branca na cozinha em Munique" decoding="async" />}
            <figcaption><b>Priscila Ghessi, a Chef Cilla.</b> Gastronomia e pastelaria artesanal, com um gesto de amor em cada prato.</figcaption>
          </Photo></Rv>
          <Rv $d={0.12}>
            <p className="kick">Sobre a Chef</p>
            <h2>De Santa Catarina para Munique, <em>20 anos de cozinha</em></h2>
            <p className="lead">Priscila Ghessi é formada em gastronomia e pastelaria artesanal. Viveu e trabalhou 17 anos em Portugal, onde se formou na Escola de Hotelaria, e depois construiu sua trajetória na Alemanha, incluindo a cozinha de restaurante brasileiro em Munique. Hoje comanda o próprio negócio, atendendo Munique e arredores com encomendas, marmitas e catering.</p>
            <MenuList>
              <li><b>Formação</b><span>gastronomia e pastelaria artesanal</span></li>
              <li><b>Trajetória</b><span>Portugal e Alemanha</span></li>
              <li><b>Atendimento</b><span>Munique e arredores</span></li>
              <li><b>Encomendas</b><span>WhatsApp +49 173 7626848</span></li>
            </MenuList>
          </Rv>
        </Split></div>
      </Section>

      <Section id="eventos" style={{ background: '#fbf5e6' }}>
        <div className="wrap">
          <Rv>
            <p className="kick">Eventos e catering</p>
            <h2>Sua festa com buffet brasileiro, <em>do bolo aos salgados</em></h2>
            <p className="lead">Chá revelação, aniversário, festa da empresa ou encontro da comunidade: a Chef Cilla monta o buffet completo, com bolos personalizados, docinhos, salgados, canapés e pratos brasileiros, e leva tudo com estrutura própria.</p>
          </Rv>
          <Gallery>
            {[
              [imgs.cha_revelacao, 'Buffet de chá revelação'],
              [imgs.bolo_infantil, 'Bolo personalizado infantil'],
              [imgs.bolo_rosa, 'Bolo, docinhos e salgados'],
              [imgs.van, 'Estrutura própria de entrega'],
              [imgs.bolo_pote, 'Bolo de pote ninho com morango'],
              [imgs.cenoura, 'Bolo de cenoura com chocolate'],
              [imgs.bolo_verde, 'Bolo de Natal artesanal'],
              [imgs.marmitas, 'Marmitas personalizadas'],
            ].map(([src, alt]) => (
              <Rv key={alt}><figure>{src && <img src={src} alt={alt} decoding="async" />}<figcaption>{alt}</figcaption></figure></Rv>
            ))}
          </Gallery>
        </div>
      </Section>

      <Section $dark>
        <div className="wrap">
          <Rv>
            <p className="kick">Como encomendar</p>
            <h2>Simples, direto e <em>sem complicação</em></h2>
          </Rv>
          <Steps>
            <Rv><div className="step"><div className="n">1</div><h3>Escolha no site</h3><p>Monte seu pedido aqui ou pense no que você precisa: ceia, bolo, marmitas, kit festa ou buffet completo.</p></div></Rv>
            <Rv $d={0.1}><div className="step"><div className="n">2</div><h3>Chame no WhatsApp</h3><p>Seu pedido chega organizado na conversa com a Chef Cilla, que confirma valores, prazos e disponibilidade.</p></div></Rv>
            <Rv $d={0.2}><div className="step"><div className="n">3</div><h3>Receba em Munique</h3><p>Atendimento em Munique e arredores, com a estrutura própria da Chef Cilla para a sua encomenda chegar bem.</p></div></Rv>
          </Steps>
        </div>
      </Section>

      <Section>
        <div className="wrap">
          <Rv>
            <p className="kick">Perguntas frequentes</p>
            <h2>Antes de encomendar</h2>
          </Rv>
          <Faq>
            <Rv><details><summary>Vocês atendem quais cidades?</summary><p>O atendimento é em Munique e arredores. Chame no WhatsApp com o seu endereço para confirmar a entrega da sua encomenda.</p></details></Rv>
            <Rv><details><summary>Como funcionam os valores?</summary><p>Os valores são passados sob consulta, porque cada encomenda é montada do seu jeito: tamanho do bolo, quantidade de salgados, itens da ceia. Monte o pedido aqui e receba tudo organizado na conversa.</p></details></Rv>
            <Rv><details><summary>O bolo pode ser personalizado?</summary><p>Pode. Os bolos artesanais têm recheios cremosos e decoração personalizada para aniversários, chá revelação, Natal e o tema da sua festa.</p></details></Rv>
            <Rv><details><summary>Como entro no Combo Caseiro?</summary><p>Toda terça-feira é dia de Combo Caseiro, com cinco marmitas preparadas no dia e cardápio variado. Chame no WhatsApp para garantir o seu da semana.</p></details></Rv>
            <Rv><details><summary>Vocês fazem buffet para eventos?</summary><p>Sim, catering e buffet para festas e eventos, com bolos, docinhos, salgados, canapés e pratos brasileiros, com estrutura própria de entrega.</p></details></Rv>
          </Faq>
        </div>
      </Section>

      <Final>
        {imgs.bolo_natal && <img className="bg" src={imgs.bolo_natal} alt="" decoding="async" />}
        <div className="veil" />
        <div className="in">
          <Rv>
            <h2>Um pouquinho do Brasil, <em>na sua mesa em Munique</em></h2>
            <p>Conte para a Chef Cilla o que você está planejando: uma ceia, um bolo, a semana de marmitas ou a festa inteira. A resposta vem direto no seu WhatsApp.</p>
            <Btn href={waLink('Olá, Chef Cilla! Vi o site e quero fazer uma encomenda. Pode me ajudar?')} target="_blank" rel="noreferrer">Falar com a Chef Cilla</Btn>
          </Rv>
        </div>
      </Final>

      <Footer>
        <b>Chef Cilla</b> · Gastronomy and Pastry<br />
        Gastronomia brasileira em Munique e arredores<br />
        Encomendas pelo WhatsApp <a href={waLink('Olá, Chef Cilla! Vi o site e quero fazer uma encomenda.')} target="_blank" rel="noreferrer">+49 173 7626848</a> · Instagram <a href="https://www.instagram.com/cillachef/" target="_blank" rel="noreferrer">@cillachef</a>
      </Footer>

      {cart.length > 0 && (
        <CartBar>
          <div className="info">
            <b>{cart.length} {cart.length === 1 ? 'item no pedido' : 'itens no pedido'}</b>
            <small>{itens.filter((i) => cart.includes(i.id)).map((i) => i.nome).join(', ')}</small>
          </div>
          <a href={waLink(cartMsg)} target="_blank" rel="noreferrer">Enviar pedido</a>
        </CartBar>
      )}
    </div>
  );
}
