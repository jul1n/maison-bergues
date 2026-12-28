// Leapmotor B10 à l'échelle 1 : lecture du modèle, teintes du catalogue français, matériaux.
// Teintes approchées, mesurées sur des images à l'écran. Couleurs en RVB linéaire.
export const TEINTES=[['nuit','Bleu Nuit','de série',[.15,.192,.345],.4,.3],['galaxie','Gris Galaxie','650 €',[.4,.44,.505],.45,.3],['toundra','Gris Toundra','650 €',[.31,.31,.298],.1,.34],['blanc','Blanc Nacré','650 €',[.8,.8,.795],0,.28],['violet','Violet','650 €',[.11,.082,.128],.5,.28],['noir','Noir Métallique','650 €',[.009,.009,.01],.25,.25]];
export const SELLERIES=[['sombre','Gris Sombre',[.045,.047,.052]],['clair','Gris Clair',[.42,.415,.4]]];
export const css=c=>'rgb('+c.map(v=>Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)))+')';
const lire=(k,l)=>{let v;try{v=localStorage.getItem('b10-'+k)}catch(e){}return Math.max(0,l.findIndex(t=>t[0]===v))};
const ecrire=(k,v)=>{try{localStorage.setItem('b10-'+k,v)}catch(e){}};
export const choix={teinte:lire('teinte',TEINTES),sellerie:lire('sellerie',SELLERIES)};
// matière : couleur, métal, rugosité, vernis, opacité, lumière propre
const MAT={laque:[[.006,.006,.007],0,.08,.6],noir:[[.02,.02,.021],0,.6],pneu:[[.013,.013,.013],0,.85],jante:[[.012,.012,.013],.2,.25,.5],alu:[[.62,.63,.65],1,.25],disque:[[.3,.3,.31],1,.4],optique:[[.2,.21,.22],.35,.15,1],feu:[[.12,.03,.034],.3,.15,1],
ledav:[[1,.98,.94],0,.3,0,1,.9],ledar:[[.7,.01,.01],0,.3,0,1,.6],plaque:[[.8,.8,.8],0,.4],plaquebleu:[[0,.05,.35],0,.4],habitacle:[[.025,.026,.028],0,.8],vitre:[[.02,.028,.03],0,.03,0,.45],vitrear:[[.008,.008,.01],0,.03,0,.88]};
let brut;const lit=()=>brut??=fetch(new URL('../b10/b10.bin',import.meta.url)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{brut=null;throw e});
// décor réfléchi par la carrosserie : u = tour d'horizon, v = haut vers bas
function decor(T,R,genre){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),f=(y0,y1,a,b)=>{const d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,a);d.addColorStop(1,b);g.fillStyle=d;g.fillRect(0,y0,512,y1-y0+1)};
  if(genre==='rue'){f(0,118,'#a9c4e0','#f4f6f6');f(118,130,'#a08f82','#86786d');f(130,256,'#77787a','#5b5c5e')}
  else if(genre==='garage'){f(0,60,'#c9c7c3','#b5b3af');f(60,140,'#a19f9b','#8b8986');f(140,256,'#63625f','#4a4947');g.fillStyle='#fff';for(const x of[70,326])g.fillRect(x,28,116,16)}
  else{f(0,70,'#ffffff','#e4e6e8');f(70,122,'#c3c6c9','#a9acb0');f(122,132,'#8b8e92','#8b8e92');f(132,256,'#a2a4a6','#77797b');g.fillStyle='#fff';for(const x of[40,296])g.fillRect(x,58,176,26)}
  const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;const p=new T.PMREMGenerator(R),e=p.fromEquirectangular(t).texture;t.dispose();p.dispose();return e}
/* Renvoie {g, peindre(i), sellerie(i)}. pose : [x, y, sol z, angle] dans le repère de la maison ; angle 0 = avant vers -y. */
export async function b10(T,R,{pose=[0,0,0,0],genre='studio',force=1}={}){const B=await lit(),n=new DataView(B).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,n))),soft=!!R.lut,g=new T.Group,M={};
  const[X,Y,Z,A]=pose,ca=Math.cos(A),sa=Math.sin(A),env=soft?null:decor(T,R,genre);let o=4+n;const al=()=>{o+=(4-o%4)%4};
  // rampe de lumière : l'ombre propre de chaque point sert de coordonnée
  const rc=document.createElement('canvas');rc.width=256;rc.height=4;const rg=rc.getContext('2d'),gr=rg.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#000');gr.addColorStop(1,'#fff');rg.fillStyle=gr;rg.fillRect(0,0,256,4);const ramp=new T.CanvasTexture(rc);ramp.channel=1;ramp.generateMipmaps=false;ramp.minFilter=T.LinearFilter;
  for(const[k,nv,ni,l]of H){const q=new Int16Array(B,o,nv*3);o+=nv*6;al();const na=new Int8Array(B,o,nv*4),ub=new Uint8Array(B,o,nv*4);o+=nv*4;const ix=l?new Uint32Array(B,o,ni):new Uint16Array(B,o,ni);o+=ni*(l?4:2);al();
    let p=new Float32Array(nv*3),N=new Float32Array(nv*3),u=new Float32Array(nv*2);
    for(let i=0;i<nv;i++){const x=q[i*3]/1e4,y=q[i*3+1]/1e4,a=na[i*4]/127,b=na[i*4+1]/127,c=na[i*4+2]/127;p[i*3]=X+x*ca-y*sa;p[i*3+1]=Z+q[i*3+2]/1e4;p[i*3+2]=-(Y+x*sa+y*ca);N[i*3]=a*ca-b*sa;N[i*3+1]=c;N[i*3+2]=-(a*sa+b*ca);
      const ao=ub[i*4+3]/255;u[i*2]=soft?.62*Math.min(1,.12+ao*(.45+.4*c+.12*N[i*3])):.06+.94*ao;u[i*2+1]=.5}
    const G=new T.BufferGeometry;
    if(soft){const e=(s,d)=>{const r=new Float32Array(ni*d);for(let i=0;i<ni;i++)for(let j=0;j<d;j++)r[i*d+j]=s[ix[i]*d+j];return r};p=e(p,3);u=e(u,2);G.setAttribute('uv',new T.BufferAttribute(new Float32Array(ni*2),2))}
    else{G.setIndex(new T.BufferAttribute(ix,1));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('uv',new T.BufferAttribute(u,2))}
    G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('uv1',new T.BufferAttribute(u,2));
    const[c,me,ro,ve=0,op=1,em=0]=MAT[k]||[[1,1,1],0,.7];let m;
    if(soft)m=new T.MeshBasicMaterial({lightMap:em?null:ramp});
    else{m=new T.MeshPhysicalMaterial({metalness:me,roughness:ro,clearcoat:ve,clearcoatRoughness:.04,envMap:env,envMapIntensity:force,aoMap:ramp,side:T.DoubleSide});if(op<1)Object.assign(m,{transparent:true,opacity:op,depthWrite:false});if(em)m.emissive.setRGB(...c.map(v=>v*em))}
    m.color.setRGB(...c);M[k]=m;const s=new T.Mesh(G,m);s.userData.b10=k;s.renderOrder=op<1?2:0;g.add(s)}
  if(!soft){const c=document.createElement('canvas');c.width=c.height=128;const h=c.getContext('2d');h.filter='blur(9px)';h.fillStyle='#000';h.fillRect(24,17,80,94);const t=new T.CanvasTexture(c),s=new T.Mesh(new T.PlaneGeometry(1.886*128/80,4.515*128/94),new T.MeshBasicMaterial({map:t,transparent:true,opacity:.62,depthWrite:false}));s.rotation.set(-Math.PI/2,0,A);s.position.set(X,Z+.006,-Y);s.renderOrder=1;g.add(s)}
  const V={g,peindre(i){const t=TEINTES[i],m=M.peinture;choix.teinte=i;ecrire('teinte',t[0]);m.color.setRGB(...t[3]);if(!soft)Object.assign(m,{metalness:t[4],roughness:t[5],clearcoat:1})},sellerie(i){choix.sellerie=i;ecrire('sellerie',SELLERIES[i][0]);M.sellerie.color.setRGB(...SELLERIES[i][2])}};
  V.peindre(choix.teinte);V.sellerie(choix.sellerie);return V}
