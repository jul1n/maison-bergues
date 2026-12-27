// Rendu 3D sans carte graphique : même scène three.js, dessinée au processeur dans un canevas 2D.
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
export class SoftRenderer{
constructor(T,cv){this.T=T;this.cv=cv;this.g=cv.getContext('2d',{alpha:false});this.toneMappingExposure=1;this.lut=new Uint8Array(4096);
  for(let i=0;i<4096;i++){const x=(i/4095)**2;this.lut[i]=255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055)+.5}
  this.lin=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;this.lin[i]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}
  this.tex=new Map;this.geo=new Map;this.q=1;this.buf=document.createElement('canvas');this.bg=this.buf.getContext('2d')}
setPixelRatio(){}
setSize(w,h){this.w=w;this.h=h;this.cv.width=w;this.cv.height=h;this.cv.style.width=w+'px';this.cv.style.height=h+'px'}
res(px){const k=Math.min(1,Math.sqrt(px/(this.w*this.h)));const W=Math.max(80,Math.round(this.w*k)),H=Math.max(80,Math.round(this.h*k));if(W!==this.W||H!==this.H){this.W=W;this.H=H;this.buf.width=W;this.buf.height=H;this.im=this.bg.createImageData(W,H);this.px=new Uint32Array(this.im.data.buffer);this.z=new Float32Array(W*H)}}
data(t){let d=this.tex.get(t);if(d)return d;const i=t.image,m=t.channel===1?1024:256,s=1<<Math.round(Math.log2(Math.min(m,Math.max(i.width,i.height)))),c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(i,0,0,s,s);
  d={s,d:new Uint32Array(g.getImageData(0,0,s,s).data.buffer),m:[]};d.m.push(d);if(t.channel!==1){let pc=c;for(let k=s/2;k>=4;k/=2){const e=document.createElement('canvas');e.width=e.height=k;const h=e.getContext('2d',{willReadFrequently:true});h.drawImage(pc,0,0,k,k);d.m.push({s:k,d:new Uint32Array(h.getImageData(0,0,k,k).data.buffer)});pc=e}}this.tex.set(t,d);return d}
// courbe AgX, matrices de three.js
agx(r,g,b){const m=x=>{x=Math.max(x,1e-10);x=(Math.log2(x)+12.47393)/16.5;x=x<0?0:x>1?1:x;const a=x*x,c=a*a;return 15.5*c*a-40.14*c*x+31.96*c-6.868*a*x+.4298*a+.1191*x-.00232};
  const R=.6274*r+.3293*g+.0433*b,G=.0691*r+.9195*g+.0114*b,B=.0164*r+.088*g+.8956*b;
  let x=m(.856627*R+.0951212*G+.0482516*B),y=m(.137319*R+.761242*G+.101439*B),z=m(.11189*R+.0767994*G+.811302*B);
  let u=1.1271006*x-.1106066*y-.016494*z,v=-.1413298*x+1.1578237*y-.0164939*z,w=-.1413298*x-.1106066*y+1.2519364*z;
  u=Math.max(0,u)**2.2;v=Math.max(0,v)**2.2;w=Math.max(0,w)**2.2;
  return[1.6605*u-.5876*v-.0728*w,-.1246*u+1.1329*v-.0083*w,-.0182*u-.1006*v+1.1187*w]}
table(){const e=this.toneMappingExposure;if(this.te&&Math.abs(this.te-e)<.02)return this.tt;this.te=e;const N=32,t=this.tt||=new Uint32Array(N*N*N),l=v=>this.lut[Math.min(4095,Math.max(0,Math.sqrt(Math.max(0,Math.min(1,v)))*4095|0))];
  for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){const f=v=>(v/(N-1))**2*4*e,c=this.agx(f(r),f(g),f(b));t[b*N*N+g*N+r]=0xff000000|l(c[2])<<16|l(c[1])<<8|l(c[0])}return t}
render(sc,cam,px=this.fast?90000:420000){this.res(px);const T=this.T,W=this.W,H=this.H,Z=this.z,P=this.px,bg=sc.background.clone().convertLinearToSRGB();Z.fill(0);P.fill(0xff000000|bg.b*255<<16|bg.g*255<<8|bg.r*255);
  cam.updateMatrixWorld();cam.updateProjectionMatrix();const M=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements,tt=this.table(),lin=this.lin,near=cam.near,seed=[];
  const list=[];for(const G of sc.children)if(G.visible)for(const o of G.children)if(o.isMesh&&o.visible&&!o.material.transparent)list.push(o);
  const V=new Float64Array(7*8),V2=new Float64Array(7*8),sq=new Uint8Array(4097);for(let i=0;i<4097;i++)sq[i]=Math.min(31,Math.sqrt(i/4096)*31+.5);
  const cp=cam.position,sx=new Float64Array(8),sy=new Float64Array(8),iw=new Float64Array(8);
  for(const o of list){const m=o.material,A=o.geometry.attributes,p=A.position.array,uv=A.uv.array,u1=A.uv1&&A.uv1.array,t=m.map&&this.data(m.map),L=m.lightMap&&u1&&this.data(m.lightMap),c=m.color,cr=c.r,cg=c.g,cb=c.b,flat=!m.toneMapped,k=L?4:1,t0=t?t.s:0,ls=L?L.s:0,ld=L&&L.d;
   for(let i=0,j=0;i<p.length;i+=9,j+=6){
    const ax=p[i],ay=p[i+1],az=p[i+2],bx=p[i+3]-ax,by=p[i+4]-ay,bz=p[i+5]-az,ex=p[i+6]-ax,ey=p[i+7]-ay,ez=p[i+8]-az;
    if((by*ez-bz*ey)*(cp.x-ax)+(bz*ex-bx*ez)*(cp.y-ay)+(bx*ey-by*ex)*(cp.z-az)<=0)continue;
    let n=3,out=0,cl=false;for(let v=0;v<3;v++){const x=p[i+v*3],y=p[i+v*3+1],z=p[i+v*3+2],q=v*7;const X=M[0]*x+M[4]*y+M[8]*z+M[12],Y=M[1]*x+M[5]*y+M[9]*z+M[13],w=M[3]*x+M[7]*y+M[11]*z+M[15];V[q]=X;V[q+1]=Y;V[q+2]=w;V[q+3]=uv[j+v*2];V[q+4]=uv[j+v*2+1];if(u1){V[q+5]=u1[j+v*2];V[q+6]=u1[j+v*2+1]}
      out|=0;if(w<near)cl=true}
    if((V[0]>V[2]&&V[7]>V[9]&&V[14]>V[16])||(V[0]<-V[2]&&V[7]<-V[9]&&V[14]<-V[16])||(V[1]>V[2]&&V[8]>V[9]&&V[15]>V[16])||(V[1]<-V[2]&&V[8]<-V[9]&&V[15]<-V[16]))continue;
    let S=V;if(cl){n=0;for(let v=0;v<3;v++){const a=v*7,b=(v+1)%3*7,wa=V[a+2],wb=V[b+2];if(wa>=near){for(let h=0;h<7;h++)V2[n*7+h]=V[a+h];n++}if(wa>=near!==wb>=near){const f=(near-wa)/(wb-wa);for(let h=0;h<7;h++)V2[n*7+h]=V[a+h]+(V[b+h]-V[a+h])*f;n++}}if(n<3)continue;S=V2}
    for(let v=0;v<n;v++){const q=v*7,w=1/S[q+2];iw[v]=w;sx[v]=(S[q]*w+1)*W/2;sy[v]=(1-S[q+1]*w)*H/2}
    for(let v=1;v<n-1;v++){const a=0,b=v,d=v+1,x0=sx[a],y0=sy[a],x1=sx[b],y1=sy[b],x2=sx[d],y2=sy[d],D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(Math.abs(D)<1e-9)continue;
     const mx=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),Mx=Math.min(W-1,Math.floor(Math.max(x0,x1,x2)-.5)),my=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),My=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)-.5));if(mx>Mx||my>My)continue;
     let ts=0,tm=0,td;if(t){const ua=Math.abs((S[b*7+3]-S[3])*(S[d*7+4]-S[4])-(S[d*7+3]-S[3])*(S[b*7+4]-S[4]))*t0*t0/Math.abs(D),mi=t.m[Math.max(0,Math.min(t.m.length-1,Math.round(.5*Math.log2(ua+1e-9)-.15)))];ts=mi.s;tm=ts-1;td=mi.d}
     const I=1/D,gr=(f0,f1,f2)=>[((f1-f0)*(y2-y0)-(f2-f0)*(y1-y0))*I,((f2-f0)*(x1-x0)-(f1-f0)*(x2-x0))*I,f0],qa=a*7,qb=b*7,qd=d*7,w0=iw[a],w1=iw[b],w2=iw[d];
     const gw=gr(w0,w1,w2),gu=t?gr(S[qa+3]*w0,S[qb+3]*w1,S[qd+3]*w2):[0,0,0],gv=t?gr(S[qa+4]*w0,S[qb+4]*w1,S[qd+4]*w2):gu,gs=L?gr(S[qa+5]*w0,S[qb+5]*w1,S[qd+5]*w2):[0,0,0],gt=L?gr(S[qa+6]*w0,S[qb+6]*w1,S[qd+6]*w2):gs;
     const E=[[x0,y0,x1,y1],[x1,y1,x2,y2],[x2,y2,x0,y0]];
     for(let y=my;y<=My;y++){const Y=y+.5;let l=mx,r=Mx;const sg=D>0?1:-1;
      for(let e=0;e<3;e++){const[a0,b0,a1,b1]=E[e],dy=(b1-b0)*sg,cst=((a1-a0)*(Y-b0)+(b1-b0)*a0)*sg; // cst - dy*X >= 0
       if(dy>0){const X=cst/dy-.5;if(X<r)r=Math.floor(X)}else if(dy<0){const X=cst/dy-.5;if(X>l)l=Math.ceil(X)}else if(cst<0)r=-1}
      if(l>r)continue;const dx=l+.5-x0,dY=Y-y0;let w=gw[2]+gw[0]*dx+gw[1]*dY,u=gu[2]+gu[0]*dx+gu[1]*dY,v_=gv[2]+gv[0]*dx+gv[1]*dY,s=gs[2]+gs[0]*dx+gs[1]*dY,q=gt[2]+gt[0]*dx+gt[1]*dY,o_=y*W+l;
      for(let x=l;x<=r;x++,o_++,w+=gw[0],u+=gu[0],v_+=gv[0],s+=gs[0],q+=gt[0]){if(w<=Z[o_])continue;Z[o_]=w;const iw_=1/w;let R=cr,G=cg,B=cb;
       if(t){const a=td[(((1-v_*iw_)*ts&tm)*ts)+(u*iw_*ts&tm)];R*=lin[a&255];G*=lin[a>>8&255];B*=lin[a>>16&255]}
       if(L){let X=s*iw_*ls-.5,Yy=(1-q*iw_)*ls-.5;X=X<0?0:X>ls-1.01?ls-1.01:X;Yy=Yy<0?0:Yy>ls-1.01?ls-1.01:Yy;const xi=X|0,yi=Yy|0,fx=X-xi,fy=Yy-yi,h=yi*ls+xi,a=ld[h],b=ld[h+1],c2=ld[h+ls],d2=ld[h+ls+1],A0=(1-fx)*(1-fy),A1=fx*(1-fy),A2=(1-fx)*fy,A3=fx*fy;
        R*=4*lin[(a&255)*A0+(b&255)*A1+(c2&255)*A2+(d2&255)*A3|0];G*=4*lin[(a>>8&255)*A0+(b>>8&255)*A1+(c2>>8&255)*A2+(d2>>8&255)*A3|0];B*=4*lin[(a>>16&255)*A0+(b>>16&255)*A1+(c2>>16&255)*A2+(d2>>16&255)*A3|0]}
       if(flat){P[o_]=0xff000000|this.lut[Math.sqrt(B)*4095|0]<<16|this.lut[Math.sqrt(G)*4095|0]<<8|this.lut[Math.sqrt(R)*4095|0];continue}
       const n8=BY[(y&3)*4+(x&3)]; // tramage léger
       const ri=Math.sqrt(R>4?1:R*.25)*31+.5+n8,gi=Math.sqrt(G>4?1:G*.25)*31+.5+n8,bi=Math.sqrt(B>4?1:B*.25)*31+.5+n8;P[o_]=tt[(bi<0?0:bi>31?31:bi|0)*1024+(gi<0?0:gi>31?31:gi|0)*32+(ri<0?0:ri>31?31:ri|0)]}}}}}
  this.bg.putImageData(this.im,0,0);this.g.imageSmoothingEnabled=true;this.g.imageSmoothingQuality='high';this.g.drawImage(this.buf,0,0,this.w,this.h)}
}
