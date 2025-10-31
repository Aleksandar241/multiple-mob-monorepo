const{STORY_CHANGED:h}=__STORYBOOK_MODULE_CORE_EVENTS__,{addons:s}=__STORYBOOK_MODULE_PREVIEW_API__,{global:O}=__STORYBOOK_MODULE_GLOBAL__;var i="storybook/highlight",a="storybookHighlight",g=`${i}/add`,p=`${i}/reset`,{document:_}=O,E=(e="#FF4785",t="dashed")=>`
  outline: 2px ${t} ${e};
  outline-offset: 2px;
  box-shadow: 0 0 0 6px rgba(255,255,255,0.6);
`,n=s.getChannel(),T=e=>{let t=a;r();let o=Array.from(new Set(e.elements)),l=_.createElement("style");l.setAttribute("id",t),l.innerHTML=o.map(d=>`${d}{
          ${E(e.color,e.style)}
         }`).join(" "),_.head.appendChild(l)},r=()=>{var o;let e=a,t=_.getElementById(e);t&&((o=t.parentNode)==null||o.removeChild(t))};n.on(h,r);n.on(p,r);n.on(g,T);const c=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"})),H=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{H as a,c as p};
