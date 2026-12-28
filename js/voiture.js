// Choix de la voiture dans une maison : la Model Y du modèle s'il y en a une, ou la Leapmotor B10.
import{b10,TEINTES,choix,css}from'./b10.js';
const $=(t,p={},...e)=>{const n=Object.assign(document.createElement(t),p);n.append(...e);return n};
/* places : une place par version de la maison, {pose, boite?} ; boite = volume de l'ancienne voiture quand elle est fondue dans le modèle */
export function voiture({T,R,sc,places,genre,force,redessine,aller,version}){
  document.head.append($('style',{textContent:'#vo{margin:8px 0 0}#vo>div{display:flex;gap:6px;align-items:center}#vo button{min-height:44px;flex:1 0 auto;padding:0 10px}#vo .te{gap:2px;margin-top:4px}#vo .te button{flex:0 0 44px;width:44px;padding:0;border:0;background:none!important;display:grid;place-content:center}#vo .te i{width:32px;height:32px;border-radius:50%;border:1px solid var(--mut);display:block}#vo .te [aria-pressed=true] i{outline:3px solid var(--acc);outline-offset:2px}#vo p{margin:2px 0 0}#vo a{color:var(--acc)}'}));
  let on=false,m=version(),V,cle='',occ=false;const ancienne={},nom=$('p',{hidden:true}),bA=$('button',{type:'button'}),bB=$('button',{type:'button',textContent:'Leapmotor B10'}),te=$('div',{className:'te',hidden:true});te.setAttribute('role','group');te.setAttribute('aria-label','Couleur de la B10');
  const past=TEINTES.map((t,i)=>{const b=$('button',{type:'button',title:t[1]+', '+t[2]},$('i'));b.firstChild.style.background=css(t[3]);b.setAttribute('aria-label',t[1]+', '+t[2]);b.onclick=()=>{V?.peindre(i);maj();redessine()};te.append(b);return b});
  const box=$('div',{id:'vo'},$('div',{},bA,bB),te,nom);box.firstChild.setAttribute('role','group');box.firstChild.setAttribute('aria-label','Voiture');document.getElementById('etat').after(box);
  // la Model Y : matériaux « v_ », ou triangles contenus dans la boîte
  function vieille(G){if(ancienne[m])return ancienne[m];const l=[],b=places[m].boite;for(const k in G)for(const o of[...G[k].children]){const n=o.userData.m||'';if(n.startsWith('v_')){l.push(o);continue}
      if(!b||!b.mats.includes(n))continue;const A=o.geometry.attributes,p=A.position.array,I=[[],[]];for(let i=0;i<p.length;i+=9){let d=1;for(let j=0;j<9;j+=3){const x=p[i+j],y=-p[i+j+2],z=p[i+j+1];if(x<b.x[0]||x>b.x[1]||y<b.y[0]||y>b.y[1]||z>b.z)d=0}I[d].push(i/9)}
      if(!I[1].length)continue;const tri=s=>{const g=new T.BufferGeometry;for(const a in A){const z=A[a].itemSize,r=new Float32Array(s.length*3*z);s.forEach((t,i)=>{for(let j=0;j<3*z;j++)r[i*3*z+j]=A[a].array[t*3*z+j]});g.setAttribute(a,new T.BufferAttribute(r,z))}return g};
      const c=new T.Mesh(tri(I[1]),o.material);o.geometry=tri(I[0]);G[k].add(c);l.push(c)}return ancienne[m]=l}
  function maj(){const y=!!vieille(groupes()).length;bA.textContent=y?'Model Y':'Sans voiture';bA.setAttribute('aria-pressed',!on);bB.setAttribute('aria-pressed',on);te.hidden=nom.hidden=!on;for(const o of vieille(groupes()))o.visible=!on;if(V)V.g.visible=on;
    past.forEach((b,i)=>b.setAttribute('aria-pressed',i===choix.teinte));const t=TEINTES[choix.teinte];nom.replaceChildren(t[1]+', '+t[2]+'. ',$('a',{href:new URL('../b10/',import.meta.url).href,textContent:'Fiche de la B10'}))}
  let groupes=()=>({});
  async function pose(){const k=places[m].pose.join();if(k===cle)return;const N=await b10(T,R,{pose:places[m].pose,genre,force});if(V){sc.remove(V.g);V.g.traverse(o=>o.geometry?.dispose())}V=N;cle=k;sc.add(V.g)}
  async function met(v,va){if(occ)return;if(v){occ=true;bB.disabled=true;nom.hidden=false;nom.textContent='Chargement…';try{await pose()}catch(e){nom.textContent="La B10 n'a pas pu se charger. Réessaie.";occ=false;bB.disabled=false;return}occ=false;bB.disabled=false}on=v;maj();if(v&&va)aller();redessine(true)}
  bA.onclick=()=>met(false);bB.onclick=()=>met(true,true);
  const O={get on(){return on},met,get v(){return V},lier(f){groupes=f;maj()},async version(){m=version();if(on)await met(true);else maj()},
    bloque(x,y,l){if(!on||l)return false;const[X,Y,,A]=places[m].pose,c=Math.cos(A),s=Math.sin(A),a=(x-X)*c+(y-Y)*s,b=-(x-X)*s+(y-Y)*c;return Math.abs(a)<1.02&&Math.abs(b)<2.32}};
  return O}
