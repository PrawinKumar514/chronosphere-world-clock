import{u as w,g as P,s as M,j as e,F as D,a as B,b as V,c as G,d as U,e as q,f as K,h as Q,i as W,k as X,l as Z,D as _}from"./index-B_qSWjQO.js";import{r as s,d as J}from"./react-9-Ja_Qmi.js";import{H as Y}from"./Header-BT-1ZFz8.js";import{A as ee,m as z}from"./animation-DRvWePKQ.js";import{C as te}from"./ClockGrid-BfY4VfZ0.js";import"./icons-q7WU22-m.js";import"./ClockCard-DAKcMwAp.js";const S=(g,x)=>{if(!x)return e.jsx("span",{children:g});const n=g.split(new RegExp(`(${x.replace(/[-\/\\^$*+?.()|[\]{}]/g,"\\$&")})`,"gi"));return e.jsx("span",{children:n.map((i,o)=>i.toLowerCase()===x.toLowerCase()?e.jsx("mark",{className:"bg-neon-green/20 text-neon-green px-0.5 rounded-sm",children:i},o):i)})},$=s.memo(({onSelect:g,placeholder:x="Search cities…"})=>{const[n,i]=s.useState(""),[o,d]=s.useState([]),[v,u]=s.useState(!1),[m,k]=s.useState(-1),[b,h]=w("chronosphere-recent-searches",[]),p=s.useRef(null),N=s.useRef(null),C=s.useMemo(()=>P().slice(0,8),[]),y=s.useMemo(()=>n.trim().length>0?o:[...b,...C],[n,o,b,C]);s.useEffect(()=>{const t=setTimeout(()=>{if(n.trim().length>0){const a=M(n);d(a.slice(0,10)),k(-1)}else d([])},300);return()=>clearTimeout(t)},[n]),s.useEffect(()=>{const t=a=>{N.current&&!N.current.contains(a.target)&&u(!1)};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[]),s.useEffect(()=>{const t=a=>{if(!(!v||y.length===0))switch(a.key){case"ArrowDown":a.preventDefault(),k(f=>Math.min(f+1,y.length-1));break;case"ArrowUp":a.preventDefault(),k(f=>Math.max(f-1,-1));break;case"Enter":m>=0&&(a.preventDefault(),j(y[m]));break;case"Escape":u(!1),p.current?.blur();break}};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[v,y,m]);const j=t=>{h(a=>{const F=(a||[]).filter(T=>T.timezone!==t.timezone);return[t,...F].slice(0,5)}),g(t),i(""),d([]),u(!1),k(-1),p.current?.blur()},E=()=>{i(""),d([]),k(-1),p.current?.focus()};return e.jsxs("div",{ref:N,className:"relative w-full max-w-md",children:[e.jsxs("div",{className:"relative",children:[e.jsx(D,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-text-dim/60 light:text-light-text-dim/60"}),e.jsx("input",{ref:p,type:"text",value:n,onChange:t=>{i(t.target.value),u(!0)},onFocus:()=>u(!0),placeholder:x,autoComplete:"off","aria-label":"Search Timezones",className:"w-full pl-10 pr-10 py-2.5 rounded-xl bg-dark-card border border-dark-border text-dark-text placeholder:text-dark-text-dim/50 focus:outline-none focus:ring-2 focus:ring-neon-green/20 focus:border-neon-green transition-all light:bg-light-card light:border-light-border light:text-light-text light:placeholder:text-light-text-dim/50"}),n&&e.jsx("button",{type:"button",onClick:E,className:"absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-dark-text-dim hover:text-dark-text hover:bg-white/5 transition-colors light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5","aria-label":"Clear Search",children:e.jsx(B,{className:"w-4 h-4"})})]}),e.jsx(ee,{children:v&&e.jsxs(z.div,{initial:{opacity:0,y:-8,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-8,scale:.98},transition:{duration:.18},className:"absolute top-full left-0 right-0 mt-2 z-50 max-h-80 overflow-y-auto rounded-xl border border-dark-border bg-dark-card shadow-glass p-1 light:bg-light-card light:border-light-border",children:[n.trim().length>0&&o.length>0&&e.jsx("div",{className:"py-1",children:o.map((t,a)=>e.jsxs("button",{type:"button",onClick:()=>j(t),className:`w-full px-4 py-3 text-left flex items-center justify-between rounded-lg transition-all ${m===a?"bg-neon-green/10 border-l-2 border-neon-green":"hover:bg-white/5 light:hover:bg-black/5"}`,children:[e.jsxs("div",{children:[e.jsxs("div",{className:"text-sm font-medium text-dark-text light:text-light-text",children:[t.flagEmoji," ",S(t.city,n),","," ",S(t.country,n)]}),e.jsx("div",{className:"text-xs text-dark-text-dim/60 light:text-light-text-dim/60 font-mono",children:S(t.timezone,n)})]}),e.jsx("span",{className:"text-xs text-dark-text-dim/40 light:text-light-text-dim/40 font-mono",children:S(t.utcOffset,n)})]},`${t.timezone}-${a}`))}),n.trim().length===0&&e.jsxs("div",{className:"p-3 space-y-4",children:[b.length>0&&e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-dark-text-dim/50 mb-2 light:text-light-text-dim/50",children:"Recent Searches"}),e.jsx("div",{className:"space-y-1",children:b.map((t,a)=>{const f=a;return e.jsxs("button",{type:"button",onClick:()=>j(t),className:`w-full px-3 py-2 text-left flex items-center justify-between rounded-lg transition-all ${m===f?"bg-neon-green/10 border-l-2 border-neon-green":"hover:bg-white/5 light:hover:bg-black/5"}`,children:[e.jsxs("span",{className:"text-sm text-dark-text light:text-light-text",children:[t.flagEmoji," ",t.city,", ",t.country]}),e.jsx("span",{className:"text-xs text-dark-text-dim/50 light:text-light-text-dim/50 font-mono",children:t.utcOffset})]},`recent-${t.timezone}-${a}`)})})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-dark-text-dim/50 mb-2 light:text-light-text-dim/50",children:"Popular Cities"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:C.map((t,a)=>{const f=b.length+a;return e.jsx("button",{type:"button",onClick:()=>j(t),className:`px-3 py-2 text-left rounded-lg border border-transparent transition-all flex items-center gap-1.5 ${m===f?"bg-neon-green/10 border-neon-green":"bg-white/5 hover:bg-white/10 light:bg-black/5 light:hover:bg-black/10"}`,children:e.jsxs("span",{className:"text-xs font-medium text-dark-text light:text-light-text truncate",children:[t.flagEmoji," ",t.city]})},`popular-${t.timezone}-${a}`)})})]})]}),n.trim().length>0&&o.length===0&&e.jsxs("div",{className:"p-4 text-center text-sm text-dark-text-dim light:text-light-text-dim",children:['No results found for "',e.jsx("strong",{children:n}),'"']})]})})]})});$.displayName="SearchBar";const I=s.memo(({clocks:g=[],favorites:x=[]})=>{const n=s.useMemo(()=>{const o=new Set(g.map(d=>d.country));return{total:g.length,favorites:x.length,timezones:g.length,uniqueCountries:o.size}},[g,x]),i=[{label:"Clocks",value:n.total,icon:V,color:"text-neon-green"},{label:"Favorites",value:n.favorites,icon:G,color:"text-yellow-400"},{label:"Countries",value:n.uniqueCountries,icon:U,color:"text-sky-400"},{label:"Timezones",value:n.timezones,icon:q,color:"text-violet-400"}];return e.jsx(z.section,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.35},className:"mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4",children:i.map((o,d)=>{const v=o.icon;return e.jsxs(z.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:d*.08},whileHover:{y:-4,scale:1.02},className:`\r
                            rounded-2xl\r
                            border\r
                            border-dark-border\r
                            bg-dark-card\r
                            p-5\r
                            backdrop-blur-sm\r
                            transition-all\r
                            duration-300\r
                            hover:border-neon-green/20\r
                            hover:shadow-neon\r
                            light:border-light-border\r
                            light:bg-light-card\r
                        `,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx(v,{className:`h-6 w-6 ${o.color}`}),e.jsx("span",{className:"text-xs uppercase tracking-wider text-dark-text-dim/60 light:text-light-text-dim/60",children:o.label})]}),e.jsx("div",{className:"mt-4 text-3xl font-bold text-dark-text light:text-light-text",children:o.value})]},o.label)})})});I.displayName="StatsPanel";const A=s.memo(({viewMode:g="digital",onViewChange:x,sortBy:n="default",onSortChange:i,onAddClock:o,is24Hour:d=!1,onToggle24Hour:v,showSeconds:u=!0,onToggleSeconds:m})=>{const k=[{value:"digital",label:"Digital",icon:K},{value:"analog",label:"Analog",icon:Q},{value:"both",label:"Both",icon:W}],b=[{value:"default",label:"Default"},{value:"alphabetical",label:"A → Z"},{value:"timezone",label:"Timezone"}];return e.jsxs("div",{className:`\r
                    mb-8\r
                    flex\r
                    flex-wrap\r
                    items-center\r
                    gap-3\r
                    rounded-2xl\r
                    border\r
                    border-dark-border\r
                    bg-dark-card\r
                    p-4\r
                    backdrop-blur-sm\r
                    light:border-light-border\r
                    light:bg-light-card\r
                `,children:[e.jsx("div",{className:"flex items-center gap-1 rounded-xl bg-black/10 p-1 light:bg-black/5",children:k.map(h=>{const p=h.icon;return e.jsx("button",{type:"button",onClick:()=>x(h.value),"aria-label":`Switch to ${h.label} view`,"aria-pressed":g===h.value,className:`
                                    rounded-lg
                                    p-2
                                    transition-all
                                    duration-200
                                    ${g===h.value?"bg-neon-green/10 text-neon-green shadow-neon":"text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text"}
                                `,children:e.jsx(p,{className:"h-4 w-4"})},h.value)})}),e.jsx("div",{className:"hidden h-7 w-px bg-dark-border/40 sm:block light:bg-light-border/40"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-medium uppercase tracking-wide text-dark-text-dim/60 light:text-light-text-dim/60",children:"Sort"}),e.jsx("select",{value:n,onChange:h=>i(h.target.value),className:`\r
                            rounded-lg\r
                            border\r
                            border-dark-border\r
                            bg-transparent\r
                            px-3\r
                            py-2\r
                            text-sm\r
                            text-dark-text\r
                            outline-none\r
                            transition-all\r
                            focus:border-neon-green\r
                            light:border-light-border\r
                            light:text-light-text\r
                        `,children:b.map(h=>e.jsx("option",{value:h.value,children:h.label},h.value))})]}),e.jsx("div",{className:"hidden h-7 w-px bg-dark-border/40 sm:block light:bg-light-border/40"}),e.jsx("button",{type:"button",onClick:v,"aria-pressed":d,className:`
                        rounded-lg
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        transition-all
                        duration-200
                        ${d?"border border-neon-green/30 bg-neon-green/10 text-neon-green":"text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text"}
                    `,children:"24H"}),e.jsx("button",{type:"button",onClick:m,"aria-pressed":u,className:`
                        rounded-lg
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        transition-all
                        duration-200
                        ${u?"border border-neon-green/30 bg-neon-green/10 text-neon-green":"text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text"}
                    `,children:"Seconds"}),e.jsx("div",{className:"flex-1"}),e.jsxs(z.button,{type:"button",onClick:o,whileHover:{scale:1.03},whileTap:{scale:.96},className:`\r
                        flex\r
                        items-center\r
                        gap-2\r
                        rounded-xl\r
                        bg-neon-green\r
                        px-5\r
                        py-2.5\r
                        text-sm\r
                        font-semibold\r
                        text-black\r
                        shadow-neon\r
                        transition-all\r
                        duration-300\r
                        hover:bg-neon-green/90\r
                    `,children:[e.jsx(X,{className:"h-4 w-4"}),"Add Clock"]})]})});A.displayName="ClockControls";const ce=()=>{const g=J(),[x]=w("chronosphere-default-page","home");s.useEffect(()=>{const r=sessionStorage.getItem("chronosphere-redirected");x==="favorites"&&!r&&(sessionStorage.setItem("chronosphere-redirected","true"),g("/favorites",{replace:!0}))},[x,g]);const[n,i]=w("chronosphere-clocks",_),[o,d]=w("chronosphere-favorites",[]),[v,u]=w("chronosphere-pinned",[]),[m,k]=w("chronosphere-view-mode","digital"),[b,h]=w("chronosphere-sort","default"),[p,N]=w("chronosphere-24hour",!1),[C,y]=w("chronosphere-seconds",!0),j=s.useCallback(r=>{i(l=>l.some(c=>c.city===r.city&&c.timezone===r.timezone)?l:[...l,{id:Z(),city:r.city||r.timezone.split("/").pop(),country:r.country||"",timezone:r.timezone,utcOffset:r.utcOffset||"",is24Hour:p,addedAt:Date.now()}])},[p,i]),E=s.useCallback(r=>{i(l=>l.filter(c=>c.id!==r)),d(l=>l.filter(c=>c!==r)),u(l=>l.filter(c=>c!==r))},[i,d,u]),t=s.useCallback(r=>{d(l=>l.includes(r)?l.filter(c=>c!==r):[...l,r])},[d]),a=s.useCallback(r=>{u(l=>l.includes(r)?l.filter(c=>c!==r):[...l,r])},[u]),f=s.useCallback(()=>{},[]),F=s.useCallback(()=>{N(r=>{const l=!r;return i(c=>c.map(O=>({...O,is24Hour:l}))),l})},[N,i]),T=s.useCallback(()=>{y(r=>!r)},[y]),L=s.useMemo(()=>({total:n.length,favorites:o.length,timezones:new Set(n.map(r=>r.timezone)).size,countries:new Set(n.map(r=>r.country)).size}),[n,o]),R=s.useMemo(()=>{const r=[...n];switch(b){case"alphabetical":r.sort((l,c)=>l.city.localeCompare(c.city));break;case"timezone":r.sort((l,c)=>l.timezone.localeCompare(c.timezone));break}return r},[n,b]),H=s.useCallback(r=>{j(r)},[j]);return e.jsxs("div",{className:"space-y-8",children:[e.jsx(Y,{title:"World Time Dashboard",subtitle:"Track time across the globe in real time with a beautiful and interactive dashboard.",stats:L}),e.jsx($,{onSelect:H,placeholder:"Search cities, countries or timezones..."}),e.jsx(I,{clocks:n,favorites:o}),e.jsx(A,{viewMode:m,onViewChange:k,sortBy:b,onSortChange:h,onAddClock:()=>document.querySelector('input[type="text"]')?.focus(),is24Hour:p,onToggle24Hour:F,showSeconds:C,onToggleSeconds:T}),e.jsx(te,{clocks:R,onDelete:E,onToggleFavorite:t,onTogglePin:a,onToggleView:f,favorites:o,pinned:v,viewMode:m})]})};export{ce as default};
