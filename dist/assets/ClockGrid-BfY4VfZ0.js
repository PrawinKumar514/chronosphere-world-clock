import{j as r,b as j,k as y}from"./index-B_qSWjQO.js";import{r as m}from"./react-9-Ja_Qmi.js";import{C as N}from"./ClockCard-DAKcMwAp.js";import{m as l,A as k}from"./animation-DRvWePKQ.js";const w=({onAdd:t,title:d="No World Clocks Yet",description:n="Start building your personal world time dashboard by adding your first city."})=>r.jsxs(l.section,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5},className:"flex flex-col items-center justify-center py-20 px-6 text-center",children:[r.jsx(l.div,{animate:{rotate:[0,-8,8,-8,0],scale:[1,1.05,1]},transition:{duration:3,repeat:1/0},className:`\r
                    flex\r
                    h-24\r
                    w-24\r
                    items-center\r
                    justify-center\r
                    rounded-full\r
                    border\r
                    border-neon-green/20\r
                    bg-dark-card\r
                    shadow-neon\r
                    light:bg-light-card\r
                    light:border-light-border\r
                `,children:r.jsx(j,{className:"h-12 w-12 text-neon-green"})}),r.jsx("h2",{className:"mt-8 text-2xl font-bold text-dark-text light:text-light-text",children:d}),r.jsx("p",{className:"mt-3 max-w-md text-sm leading-6 text-dark-text-dim/70 light:text-light-text-dim/70",children:n}),t&&r.jsxs(l.button,{whileHover:{scale:1.05},whileTap:{scale:.95},onClick:t,className:`\r
                        mt-8\r
                        flex\r
                        items-center\r
                        gap-2\r
                        rounded-xl\r
                        bg-neon-green\r
                        px-6\r
                        py-3\r
                        font-semibold\r
                        text-black\r
                        shadow-neon\r
                        transition-all\r
                        duration-300\r
                        hover:bg-neon-green/90\r
                    `,children:[r.jsx(y,{className:"h-5 w-5"}),"Add Your First Clock"]})]}),v=m.memo(({clocks:t=[],onDelete:d,onToggleFavorite:n,onTogglePin:b,onToggleView:h,favorites:x=[],pinned:s=[],viewMode:u="digital",loading:p=!1,selectedIds:f=[],onSelectToggle:a=null})=>{const o=m.useMemo(()=>[...t].sort((e,i)=>{const c=s.includes(e.id),g=s.includes(i.id);return c!==g?(g?1:0)-(c?1:0):0}),[t,s]);return p?r.jsx("div",{className:"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:Array.from({length:4}).map((e,i)=>r.jsxs("div",{className:"animate-pulse rounded-2xl border border-dark-border bg-dark-card p-5 light:border-light-border light:bg-light-card",children:[r.jsx("div",{className:"mb-4 h-6 w-32 rounded bg-dark-border/50 light:bg-light-border/50"}),r.jsx("div",{className:"mb-3 h-12 w-full rounded bg-dark-border/50 light:bg-light-border/50"}),r.jsx("div",{className:"mb-4 h-4 w-24 rounded bg-dark-border/50 light:bg-light-border/50"}),r.jsxs("div",{className:"flex justify-between",children:[r.jsx("div",{className:"h-4 w-16 rounded bg-dark-border/40 light:bg-light-border/40"}),r.jsx("div",{className:"h-4 w-12 rounded bg-dark-border/40 light:bg-light-border/40"})]})]},i))}):o.length===0?r.jsx(w,{title:"No World Clocks Yet",description:"Search for any city or timezone above to build your personal world clock dashboard."}):r.jsx("div",{className:"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:r.jsx(k,{children:o.map((e,i)=>r.jsx(N,{clock:e,index:i,onDelete:d,onToggleFavorite:n,onTogglePin:b,onToggleView:h,isFavorite:x.includes(e.id),isPinned:s.includes(e.id),viewMode:u,isSelected:f.includes(e.id),onSelectToggle:a?()=>a(e.id):null},e.id))})})});v.displayName="ClockGrid";export{v as C,w as E};
