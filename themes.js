// Wheel of Party: every theme is drawn live, so it stays sharp and the right size on any screen.
const COMMON = `precision highp float;
uniform vec2 R,I;uniform float t,S,dim;uniform sampler2D x;uniform vec3 c0,c1,c2,c3;uniform vec4 a;uniform float lit,day;uniform vec3 lA,lB,lC;
float h(vec2 p){vec3 q=fract(vec3(p.xyx+vec3(71.3,113.7,71.3))*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){return vec2(h(p),h(p+57.3));}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;k*=.5;}return s;}
float aa(float d,float w){return clamp(.5-d/w,0.,1.);}
`;
// q: position in screen pixels from the middle, u: 0 to 1 across the screen, p: position relative to the short side
const KIND = {
  home: `vec2 v=u;v.x+=.12*(n(vec2(u.x*1.8+t*.035,u.y*2.+t*.02))-.5);vec3 k=mix(c1,c2,smoothstep(.34,.12,v.x)*.9+.55*smoothstep(.72,.95,v.x));k=mix(k,c3,exp(-pow((v.x-.56-.05*sin(t*.06))*4.6,2.)));vec2 o=(u-vec2(.02+.04*sin(t*.05),.66))*vec2(2.6,3.2);k=mix(k,lA,.8*exp(-dot(o,o)));
   float y=u.y+.16*(n(vec2(u.x*2.4-t*.03,t*.04))-.5);c=mix(c0,k,pow(smoothstep(.3,1.12,y),1.35));`,
  // the opening look: slow colored stage lights with printed dots and fine lines drifting through them
  lights: `vec2 k=R/min(R.x,R.y),v=p+.22*(vec2(n(p*1.3+t*.04),n(p*1.3+9.-t*.035))-.5),o;c=mix(c0,c1,.12+.8*smoothstep(.3,.8,n(v*1.25+vec2(t*.03,3.))));
   o=v-(vec2(.1+.05*sin(t*.07),.98)-.5)*k;c=mix(c,c2,.8*exp(-dot(o,o)*3.4));o=v-(vec2(.44+.05*cos(t*.06),.2+.06*sin(t*.08))-.5)*k;c=mix(c,mix(c2,c3,.7),.85*exp(-dot(o,o)*4.6));o=v-(vec2(.41+.04*cos(t*.06),.3)-.5)*k;c=mix(c,lC,.55*exp(-dot(o,o)*17.));
   o=v-(vec2(.93,.56+.07*sin(t*.05))-.5)*k;c=mix(c,lA,.72*exp(-dot(o,o)*7.));o=v-(vec2(.68,.02)-.5)*k;c=mix(c,c2,.6*exp(-dot(o,o)*5.));o=v-(vec2(.72+.04*sin(t*.06),.95)-.5)*k;c=mix(c,c1*1.25,.7*exp(-dot(o,o)*6.));c*=.62+.6*n(v*1.7+vec2(5.,t*.03));
   for(int i=0;i<6;i++){float j=float(i);vec2 b=(h2(vec2(j,4.))-.5)*k*1.05+.03*vec2(sin(t*.09+j*2.),cos(t*.07+j));float r=.05+.075*h(vec2(j,9.)),d=length(p-b);c+=mix(c3,lA,h(vec2(j,2.)))*.1*smoothstep(r,r*.8,d)*(.6+.4*smoothstep(r*.3,r,d));}
   float fine=smoothstep(.35,.8,S),m=smoothstep(.42,.68,n(v*1.5+vec2(21.,t*.02)))*fine,l=.5+.5*sin((q.x*.5+q.y+46.*sin(q.x/330.+t*.03)+30.*sin(q.y/260.))/2.3);c*=1.-.42*m*l;m=smoothstep(.46,.7,n(v*1.6+vec2(-t*.02,44.)))*fine;c*=mix(1.,.66+.62*smoothstep(.42,.2,length(fract(q/7.)-.5)),m);g=1.4;`,
  photo: `float k=(R.x/R.y)/(I.x/I.y);vec2 s=k>1.?vec2(1.,1./k):vec2(k,1.);vec2 z=(u-.5)*s/(1.05+.02*sin(t*.09))+.5;c=texture2D(x,vec2(z.x,1.-z.y)).rgb;`,
  mesh: `vec2 v=u-.5;v+=.1*(vec2(n(v*2.2+t*.05),n(v*2.2+9.-t*.04))-.5);c=c0;float k=a.x;
   vec2 o=vec2(.3+.14*sin(t*.11),.3+.12*cos(t*.09));c=mix(c,c1,exp(-dot(v-o,v-o)*k));
   o=vec2(-.32+.15*cos(t*.08),-.22+.14*sin(t*.1));c=mix(c,c2,exp(-dot(v-o,v-o)*k*1.15));
   o=vec2(.34+.12*sin(t*.07+2.),-.42+.1*cos(t*.12));c=mix(c,c3,.85*exp(-dot(v-o,v-o)*k*1.6));g=1.6;`,
  drape: `float w=q.x/86.+.7*n(vec2(q.x/260.,q.y/1100.+t*.02))+.05*sin(t*.35+q.y/420.+q.x/300.);float l=.5+.5*sin(w*6.283+1.1*sin(w*2.6)),l2=.5+.5*sin(w*16.+2.*sin(w*3.));
   c=mix(c0,c1,smoothstep(.05,1.,l*.82+l2*.18));c=mix(c,c2,pow(l,7.)*a.x);c*=.94+.1*n(vec2(q.x*1.1,q.y*.03));c*=.7+.5*exp(-dot(p*vec2(.6,.9),p*vec2(.6,.9))*1.4);`,
  silk: `vec2 z=q/a.y+a.w;float e=.012;vec3 H;for(int i=0;i<3;i++){vec2 y=z+(i==1?vec2(e,0):i==2?vec2(0,e):vec2(0));y+=.38*vec2(sin(y.y*1.7+t*.07),cos(y.x*1.4-t*.05));float v=sin(y.x*2.1+y.y*3.4+2.4*n(y*1.1+t*.03))+.42*sin(y.x*4.6-y.y*2.2+3.2*n(y*1.4+4.));if(i==0)H.x=v;else if(i==1)H.y=v;else H.z=v;}
   vec3 N=normalize(vec3((H.x-H.y)/e,(H.x-H.z)/e,6.5));float d=clamp(dot(N,normalize(vec3(-.45,.65,.62))),0.,1.),r=pow(clamp(dot(N,normalize(vec3(-.25,.42,.87))),0.,1.),a.z);
   c=mix(c0,c1,smoothstep(.12,.92,d));c=mix(c,c2,r*a.x);`,
  holo: `vec2 z=q/560.;z+=.4*vec2(sin(z.y*1.6+t*.06),cos(z.x*1.3-t*.05));float f=fb(z*1.2+1.4*fb(z+t*.03));float k=f*2.3+z.x*.25-z.y*.2+t*.03;
   c=mix(c0,c1,.5+.5*sin(k*6.283));c=mix(c,c2,.75*smoothstep(.3,1.,.5+.5*sin(k*6.283+2.1)));c=mix(c,c3,.8*smoothstep(.45,1.,.5+.5*sin(k*6.283+4.2)));c=mix(c,vec3(1),.5*pow(.5+.5*sin(f*17.),8.));`,
  water: `float m=0.;for(int j=0;j<2;j++){vec2 z=q/(j==0?92.:58.)+float(j)*11.;z+=.32*vec2(sin(z.y*1.1+t*.5),cos(z.x*1.2-t*.42));vec2 i=floor(z),f=fract(z);float d=9.;for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){vec2 o=vec2(float(k),float(y)),b=h2(i+o);b=.5+.42*sin(t*.55+6.283*b);vec2 r=o+b-f;d=min(d,dot(r,r));}m+=pow(sqrt(d),3.2)*(j==0?.75:.4);}
   c=mix(c0,c1,.5+.5*sin(p.y*1.2+p.x*.6+fb(q/300.)*3.));c=mix(c,c2,clamp(m*.8,0.,1.));c=mix(c,c3,smoothstep(.55,1.25,m)*.8);`,
  paper: `float m=0.;for(int j=0;j<3;j++){float s=j==0?190.:j==1?84.:38.;vec2 z=q/s+float(j)*5.7+.25*vec2(n(q/s*1.7),n(q/s*1.7+8.));vec2 i=floor(z),f=fract(z);float d=9.,e=9.;vec2 id=vec2(0),rr=vec2(0);for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){vec2 o=vec2(float(k),float(y)),r=o+h2(i+o)-f;float v=dot(r,r);if(v<d){e=d;d=v;id=i+o;rr=r;}else e=min(e,v);}
   vec2 G=h2(id+3.)-.5;m+=(dot(G,rr)*1.2+(G.x-G.y)*.7)*(j==0?1.:j==1?.6:.28)*smoothstep(0.,.05,e-d);}
   c=mix(c0,c1,clamp(.5+m*a.x,0.,1.));c*=1.+.03*(n(q*vec2(.9,.25))-.5);`,
  // light thrown on a wall by a mirror ball that hangs above the page
  disco: `c=mix(c0,c1,smoothstep(1.1,-.1,length(p-vec2(.1,.55))));c*=.9+.2*fb(q/7.);for(int j=0;j<3;j++){float k=float(j),sc=j==0?5.5:j==1?8.:12.;vec2 v=p-vec2(j==1?-.35:.4,.95+.1*k);float r=length(v)*sc,i=floor(r),m=floor(6.283*(i+.5)*.62),A=(atan(v.x,-v.y)/6.283+t*(j==1?-.0042:.0036)*(1.+.1*k))*m,b=floor(A);vec2 id=vec2(mod(b,m),i+k*50.);float w=h(id);if(w>.5){vec2 f=vec2((fract(A)-.5)*6.283*(i+.5)/m,fract(r)-.5);f+=(h2(id+9.)-.5)*.3;float d=length(f*vec2(1.25,1.)),e=.17+.1*h(id+4.),bl=j==0?.16:.07;float l=smoothstep(e+bl,e-bl,d)*(.35+.65*h(id+2.))*(.7+.3*sin(t*.7+w*40.));c+=mix(c2,c3,h(id+7.))*l*(j==0?.42:j==1?.72:.6);}}`,
  // foil curtain: long soft strands with slow light running down them
  foil: `c=c0;float fold=.5+.5*sin(q.x/150.+1.3*sin(q.x/410.)+t*.05);for(int j=0;j<2;j++){float k=float(j),s=j==0?19.:30.;float X=q.x/s+k*17.+.55*sin(q.y/(420.+k*160.)+q.x/300.+t*.22+k*2.);float i=floor(X),f=fract(X)-.5,r=h(vec2(i,k*7.+1.));if(j==0||r>.34){float y=q.y/420.+r*9.-t*.035*(.6+r);float b=n(vec2(i*3.7+k*9.,y*1.5))*.75+.25*n(vec2(i*1.9,y*7.));vec3 v=mix(c0,r>.7?c2:c1,smoothstep(.12,.72,b*.72+fold*.3));v=mix(v,c3,smoothstep(.58,.92,b)*(.22+.36*fold));v*=1.-1.1*f*f+.16*f;float m=aa(abs(f)-.46,.09);c=mix(c,c*(1.-.4*m),step(.5,k));c=mix(c,v,m);}}c*=.74+.4*exp(-dot(p*vec2(.7,1.),p*vec2(.7,1.))*1.2);`,
  glitter: `c=mix(c0,c1,clamp(.5+.55*p.y+.35*(n(q/420.+3.)-.5),0.,1.));for(int j=0;j<3;j++){float s=j==0?2.4:j==1?4.:7.5;vec2 z=mat2(.8,.6,-.6,.8)*q/s+float(j)*31.,i=floor(z),f=fract(z)-.5;float r=h(i),w=pow(.5+.5*sin(t*(.5+r*1.4)+r*80.),j==2?9.:3.);float m=step(j==0?.45:j==1?.72:.965,r)*w*aa(length(f)-.36,.3);c=mix(c,mix(c2,c3,h(i+2.)),m*(j==0?.42:j==1?.6:1.));}`,
  stripe: `float w=a.y;vec2 z=a.x>2.5?vec2((q.x+q.y)*.7071,0.):q;float e=1.2/S/w;float X=smoothstep(-e,e,abs(fract(z.x/w)-.5)-.25),Y=smoothstep(-e,e,abs(fract(z.y/w)-.5)-.25);
   if(a.x<.5||a.x>2.5)c=mix(c0,c1,X);else if(a.x<1.5){c=mix(c0,c1,(X+Y)*.5);}else c=mix(c0,c1,abs(X-Y));c*=1.+.09*(n(q*vec2(1.1,.22))+n(q*vec2(.22,1.1))-1.);c*=.93+.09*sin(q.x/118.+1.4*n(q/vec2(260.,700.))*2.+t*.05)+.05*n(q/260.);`,
  // cut paper on a real surface: 0 textured paper, 1 brushed felt, 2 dim room, 3 linen folds
  collage: `c=mix(c0,c1,smoothstep(-.7,.8,p.y*.85+p.x*.25));if(a.x<.5){float e=n(q/2.6)+.6*n(q/6.)+.8*n(q/17.),e2=n((q+vec2(1.2,-1.6))/2.6)+.6*n((q+vec2(1.6,-2.2))/6.)+.8*n((q+vec2(2.6,-3.4))/17.);c*=1.+(e-e2)*.13;c*=.965+.07*fb(q/120.);}
   else if(a.x<1.5){float v=n(mat2(.82,.57,-.57,.82)*q*vec2(.05,.85))+.8*n(mat2(.6,-.8,.8,.6)*q*vec2(.045,.7)+9.);c*=.8+.24*v;c*=.9+.2*fb(q/200.);}
   else if(a.x<2.5){c=mix(c0,c1,exp(-dot(p-vec2(.15,.35),p-vec2(.15,.35))*1.5));c*=.88+.24*fb(q/170.);}
   else{float w=q.x/150.+1.2*n(vec2(q.x/330.,q.y/900.)),l=.5+.5*sin(w*6.283+1.2*sin(w*2.));c=mix(c0,c1,.15+.7*l+.25*n(q/220.));c*=.95+.1*n(q*vec2(.8,.8));c=mix(c,c2,.5*exp(-max(u.y+.05,0.)*2.4));}
   vec2 w=u+vec2(.0011*sin(t*.55+u.y*5.),.0008*sin(t*.42+u.x*6.));vec4 m=texture2D(x,vec2(w.x,1.-w.y));m.rgb*=.95+.1*n(q/3.);keep=1.-m.a*(day>.5?.72:.8);c=c*(1.-m.a)+m.rgb;`,
  stars: `c=mix(c1,c0,smoothstep(-.1,.95,u.y));c=mix(c,c2,.5*smoothstep(.42,.8,fb(q/420.+vec2(t*.008,0.))));for(int j=0;j<3;j++){float s=j==0?26.:j==1?52.:130.;vec2 z=q/s+float(j)*17.+vec2(t*.004,0.),i=floor(z),f=fract(z);vec2 o=.2+.6*h2(i);float r=h(i+5.),d=length(f-o)*s,w=.55+.45*sin(t*(.6+r*1.5)+r*50.);if(r>.45){float z2=j==0?.7:j==1?1.1:1.7;c+=c3*w*(exp(-d*d/(z2*z2))+ (j==2?.25*exp(-d*.22):0.));}}`,
  hills: `c=mix(c1,c0,u.y);float X=q.x;for(int i=0;i<6;i++){float k=float(i),y=.86-k*.155+.055*sin(X/(250.-k*14.)+k*2.3+t*.05*(1.+k*.3))+.022*sin(X/97.+k*4.1);float d=(u.y-y)*R.y/S;vec3 v=k<2.5?mix(c1,c2,(k+.4)/2.6):mix(c2,c3,(k-2.4)/2.7);v*=1.+.1*smoothstep(-70.,0.,d);c*=1.-.22*exp(-max(d,0.)/22.);c=mix(c,v,aa(d,1.6/S));}`,
  clouds: `vec2 z=q/520.+vec2(t*.012,0.);float f=fb(z*1.5+.5*fb(z*2.+t*.012)),e=fb((z+vec2(-.035,.05))*1.5+.5*fb((z+vec2(-.035,.05))*2.+t*.012));float m=smoothstep(.4,.72,f);c=mix(c1,c0,smoothstep(-.2,1.1,u.y));c=mix(c,mix(c2,c3,smoothstep(-.06,.09,f-e)),m*.92);`,
  groovy: `float A=atan(q.y,q.x)+t*.015,r=length(q);if(a.x<.5){float b=r*(1.+.13*cos(A*6.))/52.-t*.06;float i=floor(b),f=fract(b),e=1.6/S/52.;float m=mod(i,4.),m1=mod(i+1.,4.);vec3 A0=m<.5?c0:m<1.5?c1:m<2.5?c2:c3,A1=m1<.5?c0:m1<1.5?c1:m1<2.5?c2:c3;c=mix(A0,A1,smoothstep(1.-e*2.,1.,f));}else{float b=A/6.283*a.y;float f=abs(fract(b)-.5)-.25;c=mix(c0,c1,smoothstep(-1.,1.,f*6.283/a.y*r*S*.9));c=mix(c,c2,.35*exp(-r/260.));}c*=1.02-.05*n(q*.7);`,
  bokeh: `c=mix(c0,c1,.6*fb(q/360.));for(int j=0;j<3;j++){float s=j==0?70.:j==1?125.:210.;vec2 z=q/s+float(j)*13.+vec2(0.,-t*.012*(1.+float(j))),i=floor(z);for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){vec2 o=i+vec2(float(k),float(y));float r=h(o+2.);if(r>.4){float d=length(z-o-h2(o)),e=.16+.22*h(o+7.),w=.5+.5*sin(t*(.3+r*.6)+r*40.);float m=smoothstep(e,e-(j==1?.07:.16),d)*(.85+.15*smoothstep(e*.4,e,d));c+=mix(c2,c3,h(o+4.))*m*(.35+.65*w)*(j==1?.46:.26);}}}`,
  lava: `float d=0.;vec2 v=p*vec2(.95,.8);v+=.04*(vec2(n(v*4.+t*.1),n(v*4.+5.-t*.1))-.5);for(int i=0;i<7;i++){float k=float(i);vec2 o=vec2(sin(t*(.09+k*.011)+k*2.1)*.5,cos(t*(.07+k*.013)+k*1.7)*.58);d+=(.0115+.005*sin(k*3.))/dot(v-o,v-o);}float e=smoothstep(.72,1.08,d);c=mix(c0,c1,u.y);c=mix(c,mix(c2,c3,clamp(d*.3-.25+v.y*.5,0.,1.)),e);c+=c2*.3*smoothstep(.35,.9,d)*(1.-e);`,
  aurora: `float X=q.x/420.,y=u.y+.1*sin(X*1.3+t*.12)+.22*(fb(vec2(X*.7,t*.03))-.5);float r=.5*n(vec2(X*5.+2.*n(vec2(X*2.,t*.1)),t*.15))+.3*n(vec2(X*15.,t*.22));float b=smoothstep(.22,.55,y)*smoothstep(1.2,.55,y);c=mix(c1,c0,u.y);c+=c2*b*(.18+r*1.05);c+=c3*smoothstep(.5,.9,y)*b*(.12+r*.9);vec2 z=q/34.,i=floor(z);float d=length(fract(z)-.2-.6*h2(i))*34.;c+=step(.7,h(i+3.))*.5*exp(-d*d);`
};
const frag = k => COMMON + `void main(){float Z=clamp(min(R.x,R.y)/S/820.,.6,1.12);vec2 u=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y),q=(gl_FragCoord.xy-.5*R)/S/Z;vec3 c=c0;float g=1.,keep=1.;${KIND[k]}
 if(lit>0.){float lit=lit*keep;vec2 v=u-.5;v+=.16*(vec2(n(v*1.7+t*.045),n(v*1.7+7.-t*.04))-.5);vec2 A=vec2(-.36+.2*sin(t*.06),.24+.16*cos(t*.075)),B=vec2(.38+.16*cos(t*.055),-.3+.16*sin(t*.07)),C=vec2(.2+.24*sin(t*.05+2.),.42+.1*cos(t*.06)),D=vec2(-.3+.2*cos(t*.05),-.44+.1*sin(t*.08));
  float a1=exp(-dot(v-A,v-A)*7.),a2=exp(-dot(v-B,v-B)*6.),a3=exp(-dot(v-C,v-C)*9.),a4=exp(-dot(v-D,v-D)*9.);float L=dot(c,vec3(.3,.6,.1));
  if(day>.5){c*=mix(vec3(1.),lA,a1*lit);c*=mix(vec3(1.),lB,a2*lit);c*=mix(vec3(1.),lC,a3*lit*.9);c*=mix(vec3(1.),lA,a4*lit*.6);}
  else c+=(lA*a1+lB*a2+lC*a3*.7+lA*a4*.5)*lit*(.16+.75*L);}
 c*=dim;c+=(h(gl_FragCoord.xy+fract(t*.37)*91.)-.5)*.026*g;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
const CRISP = 'foil stripe collage glitter groovy hills stars';

/* small repeating motifs, drawn once per theme */
const heartP = (g, s) => { g.beginPath(); g.moveTo(0, s * .82); g.bezierCurveTo(-s * 1.25, -s * .05, -s * .82, -s * .95, 0, -s * .38); g.bezierCurveTo(s * .82, -s * .95, s * 1.25, -s * .05, 0, s * .82); };
const starP = (g, s, k = .45, n = 5) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, r = i % 2 ? s * k : s; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.closePath(); };
const MOTIF = {
  bow(g, s, c) { g.strokeStyle = c[0]; g.lineWidth = s * .085; g.lineCap = g.lineJoin = 'round'; for (const m of [-1, 1]) { g.save(); g.scale(m, 1); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(s * .3, -s * .62, s * 1.05, -s * .72, s * .98, -s * .1); g.bezierCurveTo(s * .95, s * .34, s * .35, s * .2, 0, 0); g.bezierCurveTo(s * .16, s * .3, s * .3, s * .62, s * .66, s * .86); g.stroke(); g.beginPath(); g.moveTo(s * .22, -s * .06); g.quadraticCurveTo(s * .5, -s * .26, s * .72, -s * .2); g.stroke(); g.restore(); } g.fillStyle = c[0]; g.beginPath(); g.ellipse(0, 0, s * .13, s * .15, 0, 0, 7); g.fill(); },
  heart(g, s, c) { heartP(g, s * .8); g.fillStyle = c[0]; g.fill(); },
  star(g, s, c) { starP(g, s * .85, .5); g.lineJoin = 'round'; g.lineWidth = s * .16; g.strokeStyle = g.fillStyle = c[0]; g.stroke(); g.fill(); },
  daisy(g, s, c) { g.fillStyle = c[0]; for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.beginPath(); g.ellipse(0, -s * .55, s * .21, s * .4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = c[1]; g.beginPath(); g.arc(0, 0, s * .25, 0, 7); g.fill(); },
  cherry(g, s, c) { g.strokeStyle = c[1]; g.lineWidth = s * .08; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * .42, s * .3); g.quadraticCurveTo(-s * .25, -s * .5, s * .22, -s * .82); g.quadraticCurveTo(s * .5, -s * .3, s * .46, s * .42); g.stroke(); g.fillStyle = c[1]; g.beginPath(); g.moveTo(s * .2, -s * .82); g.quadraticCurveTo(s * .55, -s * 1.1, s * .95, -s * .72); g.quadraticCurveTo(s * .5, -s * .5, s * .2, -s * .82); g.fill(); for (const [x, y] of [[-.44, .5], [.46, .6]]) { g.fillStyle = c[0]; g.beginPath(); g.arc(x * s, y * s, s * .34, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse((x - .11) * s, (y - .13) * s, s * .08, s * .05, -.7, 0, 7); g.fill(); } },
  moon(g, s, c) { g.fillStyle = c[0]; g.beginPath(); g.arc(0, 0, s * .8, .55, 5.05); g.arc(s * .32, -s * .16, s * .63, 4.65, .95, true); g.fill(); },
  spark(g, s, c) { g.fillStyle = c[0]; g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](Math.sin(a) * s, -Math.cos(a) * s); g.quadraticCurveTo(Math.sin(a + .785) * s * .12, -Math.cos(a + .785) * s * .12, Math.sin(a + 1.571) * s, -Math.cos(a + 1.571) * s); } g.fill(); },
  flake(g, s, c) { g.strokeStyle = c[0]; g.lineWidth = s * .075; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * .92); for (const y of [.45, .7]) { g.moveTo(-s * .2, -s * (y + .17)); g.lineTo(0, -s * y); g.lineTo(s * .2, -s * (y + .17)); } g.stroke(); g.restore(); } },
  ghost(g, s, c) { g.fillStyle = c[0]; g.beginPath(); g.moveTo(-s * .6, s * .8); g.lineTo(-s * .6, -s * .15); g.bezierCurveTo(-s * .6, -s * 1.12, s * .6, -s * 1.12, s * .6, -s * .15); g.lineTo(s * .6, s * .8); for (let i = 0; i < 3; i++) g.quadraticCurveTo(s * (.4 - i * .4), s * .46, s * (.2 - i * .4), s * .8); g.fill(); g.fillStyle = c[1]; for (const x of [-.2, .2]) { g.beginPath(); g.ellipse(x * s, -s * .2, s * .075, s * .12, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(0, s * .08, s * .07, s * .09, 0, 0, 7); g.fill(); },
  dot(g, s, c) { g.fillStyle = c[0]; g.beginPath(); g.arc(0, 0, s * .5, 0, 7); g.fill(); },
  tree(g, s, c) { g.fillStyle = c[1]; g.fillRect(-s * .08, s * .55, s * .16, s * .3); g.fillStyle = c[0]; g.lineJoin = 'round'; g.lineWidth = s * .1; g.strokeStyle = c[0]; for (const [y, w] of [[-.75, .34], [-.4, .48], [0, .6]]) { g.beginPath(); g.moveTo(0, y * s); g.lineTo(w * s, (y + .56) * s); g.lineTo(-w * s, (y + .56) * s); g.closePath(); g.fill(); g.stroke(); } }
};
/* ---------- paper: cut shapes, chains, lanterns and candles, drawn once per theme and screen size ---------- */
const shade = (c, k) => k > 0 ? lite(c, k) : dark(c, -k);
Object.assign(MOTIF, {
  // folded paper star: every ridge catches the light differently
  star(g, s, c) { const P = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, r = i % 2 ? s * .47 : s * .98; return [Math.sin(a) * r, -Math.cos(a) * r]; }); P.forEach((p, i) => { const q = P[(i + 1) % 10], a = (i + .5) * Math.PI / 5; g.fillStyle = shade(c[0], (i % 2 ? -.13 : .1) + .1 * Math.cos(a + .7)); g.strokeStyle = g.fillStyle; g.lineWidth = .6; g.beginPath(); g.moveTo(0, 0); g.lineTo(...p); g.lineTo(...q); g.closePath(); g.fill(); g.stroke(); }); },
  heart(g, s, c) { heartP(g, s * .95); g.fillStyle = shade(c[0], .06); g.fill(); g.save(); heartP(g, s * .95); g.clip(); const q = g.createLinearGradient(0, 0, s * .9, 0); q.addColorStop(0, alpha(dark(c[0], .5), .42)); q.addColorStop(.7, alpha(dark(c[0], .5), .08)); g.fillStyle = q; g.fillRect(0, -s, s, s * 2); g.restore(); },
  bow(g, s, c) { const k = c[0]; for (const m of [-1, 1]) { g.save(); g.scale(m, 1); const L = (pts, f) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 6) g.bezierCurveTo(...pts.slice(i, i + 6)); g.closePath(); g.fillStyle = f; g.fill(); }, z = v => v.map(x => x * s), G = (a, b, x) => { const q = g.createLinearGradient(0, 0, x * s, 0); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
    L(z([.02, .04, .2, .3, .3, .6, .42, 1, .5, .94, .56, .92, .6, .82, .5, .5, .4, .2, .1, 0]), G(shade(k, -.22), shade(k, m > 0 ? .02 : .1), .6)); L(z([0, 0, .3, -.62, .82, -.72, 1, -.5, 1.08, -.2, 1.06, .12, .94, .34, .6, .36, .3, .22, 0, .06]), G(shade(k, -.2), shade(k, .22), 1)); L(z([.2, -.02, .45, -.26, .72, -.3, .86, -.2, .9, -.04, .88, .1, .8, .16, .56, .16, .36, .08, .2, .02]), G(shade(k, -.1), shade(k, -.3), 1)); g.restore(); } g.fillStyle = shade(k, .12); g.beginPath(); g.ellipse(0, .02 * s, s * .15, s * .19, 0, 0, 7); g.fill(); },
  tree(g, s, c) { g.fillStyle = c[1]; g.fillRect(-s * .07, s * .55, s * .14, s * .36); for (const [y, w] of [[0, .64], [-.42, .52], [-.8, .38]]) for (const m of [-1, 1]) { g.fillStyle = shade(c[0], m < 0 ? .1 : -.14); g.beginPath(); g.moveTo(0, y * s); g.lineTo(m * w * s, (y + .66) * s); g.quadraticCurveTo(m * w * .5 * s, (y + .74) * s, 0, (y + .66) * s); g.fill(); } },
  daisy(g, s, c) { for (let i = 0; i < 11; i++) { g.save(); g.rotate(i * TAU / 11); const q = g.createLinearGradient(0, -s * .2, 0, -s); q.addColorStop(0, shade(c[0], -.2)); q.addColorStop(.45, c[0]); g.fillStyle = q; g.strokeStyle = alpha(dark(c[0], .4), .25); g.lineWidth = s * .015; g.beginPath(); g.moveTo(0, -s * .1); g.bezierCurveTo(s * .3, -s * .5, s * .2, -s * 1.02, 0, -s * .98); g.bezierCurveTo(-s * .2, -s * 1.02, -s * .3, -s * .5, 0, -s * .1); g.fill(); g.stroke(); g.restore(); } const q = g.createRadialGradient(-s * .06, -s * .08, 0, 0, 0, s * .27); q.addColorStop(0, shade(c[1], .3)); q.addColorStop(1, shade(c[1], -.18)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, s * .25, 0, 7); g.fill(); }
});
// one cut-out with a soft shadow; far pieces are paler and out of focus
function piece(g, S, m, x, y, s, r, cols, far = 0, wash = '#ffffff') {
  const k = s * S, d = Math.ceil(k * 2.7) + 8, o = cv(d, d), z = o.getContext('2d'); z.translate(d / 2, d / 2); z.rotate(r); MOTIF[m](z, k, cols); z.setTransform(1, 0, 0, 1, 0, 0); z.globalCompositeOperation = 'source-atop'; const q = z.createLinearGradient(d * .2, d * .15, d * .8, d * .85); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(.5, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(40,10,30,.2)'); z.fillStyle = q; z.fillRect(0, 0, d, d); if (far) { z.fillStyle = alpha(wash, far * .5); z.fillRect(0, 0, d, d); }
  g.save(); if (far) g.filter = `blur(${far * 3.2 * S}px)`; g.shadowColor = `rgba(24,8,20,${.34 - far * .2})`; g.shadowBlur = (4 + s * .16) * S; g.shadowOffsetX = s * .05 * S; g.shadowOffsetY = (2 + s * .11) * S; g.drawImage(o, x * S - d / 2, y * S - d / 2); g.restore();
}
/* a real paper chain: each link is a loop of paper in space, linked through the next one */
function chain(g, S, P, link, cols, o = {}) {
  const pts = [], N = 160; let L = 0, last; for (let i = 0; i <= N; i++) { const p = P(i / N); if (last) L += Math.hypot(p[0] - last[0], p[1] - last[1]); pts.push([p[0], p[1], L]); last = p; }
  const r = link / 2, step = r * 1.42, n = Math.max(3, Math.round(L / step)), at = d => { let i = 1; while (i < N && pts[i][2] < d) i++; const a = pts[i - 1], b = pts[i], k = (d - a[2]) / (b[2] - a[2] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, R = rng(o.seed || 5), Q = [], M = 18, w = r * (o.wide || .5);
  for (let i = 0; i < n; i++) { const [x, y, tx, ty] = at((i + .5) / n * L), al = (i % 2 ? .62 : -.92) + (R() - .5) * .34, D = [-ty * Math.cos(al), tx * Math.cos(al), Math.sin(al)], T = [tx, ty, 0], A = [T[1] * D[2] - T[2] * D[1], T[2] * D[0] - T[0] * D[2], T[0] * D[1] - T[1] * D[0]], c = cols[o.order ? i % cols.length : Math.floor(R() * cols.length)];
    for (let j = 0; j < M; j++) { const v = j / M * TAU, e = (j + 1) / M * TAU, m = (v + e) / 2, pt = (f, s) => [x + r * (1.12 * Math.cos(f) * T[0] + Math.sin(f) * D[0]) + s * w * A[0], y + r * (1.12 * Math.cos(f) * T[1] + Math.sin(f) * D[1]) + s * w * A[1]], nn = [0, 1, 2].map(q => Math.cos(m) * T[q] + Math.sin(m) * D[q]), inside = nn[2] < 0, sg = inside ? -1 : 1, l = (nn[0] * -.42 + nn[1] * -.62 + nn[2] * .66) * sg;
      Q.push({ z: r * nn[2], p: [pt(v, -1), pt(e, -1), pt(e, 1), pt(v, 1)], c: shade(c, inside ? -.3 + l * .2 : -.14 + l * .32) }); } }
  Q.sort((a, b) => a.z - b.z); const box = cv(g.canvas.width, g.canvas.height), z = box.getContext('2d'); z.lineWidth = .7 * S; z.lineJoin = 'round';
  for (const q of Q) { z.fillStyle = z.strokeStyle = q.c; z.beginPath(); q.p.forEach(([a, b], i) => z[i ? 'lineTo' : 'moveTo'](a * S, b * S)); z.closePath(); z.fill(); z.stroke(); }
  if (o.wash) { z.globalCompositeOperation = 'source-atop'; z.fillStyle = o.wash; z.fillRect(0, 0, box.width, box.height); }
  g.save(); if (o.blur) g.filter = `blur(${o.blur * S}px)`; g.shadowColor = `rgba(20,6,10,${o.shadow ?? .34})`; g.shadowBlur = link * .28 * S; g.shadowOffsetY = link * .2 * S; g.drawImage(box, 0, 0); g.restore();
}
const swag = (x0, y0, x1, y1, sag) => k => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + sag * 4 * k * (1 - k)];
/* tissue paper lantern with honeycomb cells */
function lantern(g, S, x, y, r, c, top = 0, blur = 0) {
  g.save(); if (blur) g.filter = `blur(${blur * S}px)`; g.scale(S, S); g.strokeStyle = 'rgba(255,235,210,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, top); g.lineTo(x, y - r); g.stroke(); g.translate(x, y); g.shadowColor = 'rgba(20,6,10,.35)'; g.shadowBlur = r * .3 * S; g.shadowOffsetY = r * .12 * S; const q = g.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05); q.addColorStop(0, shade(c, .28)); q.addColorStop(.55, c); q.addColorStop(1, shade(c, -.42)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.shadowColor = 'transparent'; g.clip();
  const A = 11, B = 13, pt = (i, j) => { const lo = (i / A - .5) * Math.PI, la = (j / B - .5) * Math.PI; return [Math.sin(lo) * Math.cos(la) * r, Math.sin(la) * r]; };
  for (let j = 0; j < B; j++) for (let i = j % 2 ? 0 : -1; i < A + 1; i += 2) { const a = pt(i, j + .5), b = pt(i + 1, j - .45), d = pt(i + 2, j + .5), e = pt(i + 1, j + 1.45), v = g.createLinearGradient(a[0], b[1], d[0], e[1]); v.addColorStop(0, alpha(dark(c, .5), .34)); v.addColorStop(.6, alpha(dark(c, .4), .16)); v.addColorStop(1, alpha(lite(c, .5), .28)); g.fillStyle = v; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0], b[1], ...b); g.quadraticCurveTo(d[0], b[1], ...d); g.quadraticCurveTo(d[0], e[1], ...e); g.quadraticCurveTo(a[0], e[1], ...a); g.fill(); g.strokeStyle = alpha(lite(c, .45), .4); g.lineWidth = Math.max(.6, r * .012); g.stroke(); } g.restore();
}
function strand(g, S, x, L, z, cols, R, kinds = ['dot', 'heart', 'star']) { g.save(); g.scale(S, S); g.strokeStyle = 'rgba(255,240,220,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, L); g.stroke(); g.restore(); const m = kinds[Math.floor(R() * kinds.length)]; for (let y = z * 1.6; y < L; y += z * (2.5 + R())) piece(g, S, m, x, y, z * (m === 'dot' ? 1.5 : .95), (R() - .5) * .4, [cols[Math.floor(R() * cols.length)]]); }
function candle(g, S, x, y, h, w, c, kind) { // y is the foot
  const u = h / 160, X = k => x + (kind === 'wave' ? Math.sin(k * 7) * w * .8 * Math.min(1, k * 2) : 0), top = y - h; g.save(); g.scale(S, S); g.lineCap = 'round'; const n = 60;
  for (let i = 0; i < n; i++) { const k = i / n, q = X(k), yy = y - h * k, ww = kind === 'twist' ? w * (1 + .16 * Math.sin(k * h / w * 2.4)) : w, a = g.createLinearGradient(q - ww / 2, 0, q + ww / 2, 0), tw = kind === 'twist' ? .16 * Math.sin(k * h / w * 2.4 + .9) : 0; a.addColorStop(0, shade(c, -.36 + tw)); a.addColorStop(.32, shade(c, .3 + tw + k * .12)); a.addColorStop(.62, shade(c, tw + k * .1)); a.addColorStop(1, shade(c, -.32 + tw)); g.fillStyle = a; g.fillRect(q - ww / 2, yy - h / n - .7, ww, h / n + 1.4); }
  const tx = X(1); g.fillStyle = shade(c, .5); g.beginPath(); g.ellipse(tx, top, w / 2, w * .17, 0, 0, 7); g.fill(); g.strokeStyle = '#3a1c10'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(tx, top); g.lineTo(tx + 1, top - w * .5); g.stroke();
  g.globalCompositeOperation = 'lighter'; const f = Math.max(20, w * 2.9), fy = top - w * .3; glow(g, tx, fy - f * .5, f * 3.4, '#ff8a2a', .13); glow(g, tx, fy - f * .5, f * 1.3, '#ffb04a', .3); g.globalCompositeOperation = 'source-over';
  const fl = (s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(tx, fy); g.bezierCurveTo(tx - f * .32 * s, fy - f * .06, tx - f * .24 * s, fy - f * .5 * s, tx + f * .04, fy - f * 1.12 * s); g.bezierCurveTo(tx + f * .2 * s, fy - f * .56 * s, tx + f * .34 * s, fy - f * .08, tx, fy); g.fill(); }; const v = g.createLinearGradient(0, fy, 0, fy - f * 1.1); v.addColorStop(0, 'rgba(90,120,255,.55)'); v.addColorStop(.16, '#ff9a2e'); v.addColorStop(.6, '#ffc95a'); v.addColorStop(1, '#ffe9a8'); fl(1, v); fl(.66, 'rgba(255,250,228,.95)'); g.restore();
}
const PARTY = ['#e4433f', '#f3b53a', '#f07f6a', '#4f9d8c', '#e8588a', '#8fae4a'], SOFT = ['#f59aa6', '#ffd27a', '#a8d8c8', '#c3b2f0', '#ffb58a', '#9cc6ee'];
const SCENE = {
  scatter(g, W, H, S, z, o) { // a loose handful of cut-outs: a few big, some medium, many tiny
    const R = rng(o.seed || 11), D = [], all = Math.max(26, W * H / (z * z) / 9500); let tries = 0; const add = (s, far) => { for (let k = 0; k < 40; k++) { const x = R() * W, y = R() * H; if (D.every(d => Math.hypot(d[0] - x, d[1] - y) > (d[2] + s) * 1.25)) { D.push([x, y, s, far]); return; } } };
    for (let i = 0; i < all; i++) { const v = i / all; add((v < .1 ? 58 + R() * 26 : v < .36 ? 27 + R() * 13 : 8 + R() * 9) * z * (o.k || 1), v < .1 ? (i % 2 ? .7 : 0) : R() < .25 ? .5 : 0); } D.sort((a, b) => b[3] - a[3]);
    for (const [x, y, s, far] of D) { const small = s < 20 * z * (o.k || 1), m = small && o.small ? o.small : o.m, set = small && o.small ? o.sc : o.cols, c = set[Math.floor(R() * set.length)]; piece(g, S, m, x, y, s, (R() - .5) * (o.turn ?? .9), Array.isArray(c) ? c : [c], far, o.wash); } },
  chains(g, W, H, S, z, o) { const C = o.cols, R = rng(4), l = o.lite, wide = W > 700, top = Math.min(H, 900 * z), bk = { wash: l ? 'rgba(255,248,236,.42)' : 'rgba(48,14,8,.42)', blur: 2.2, shadow: .15 };
    chain(g, S, swag(-20, top * .02, W * .62, top * .05, top * .12), 34 * z, C, { ...bk, seed: 2 }); chain(g, S, swag(W * .35, top * .0, W + 20, top * .13, top * .13), 34 * z, C, { ...bk, seed: 3 });
    for (const [x, y, r, i, b] of wide ? [[.045, .47, 62, 1, 0], [.955, .55, 86, 0, 0], [.14, .3, 34, 2, 1.4], [.86, .3, 40, 1, 1.4]] : [[.1, .74, 40, 1, 0], [.93, .8, 54, 0, 0], [.86, .34, 24, 2, 1.2]]) lantern(g, S, W * x, H * y, r * z, C[i], 0, b);
    for (const [x, y] of wide ? [[.02, .82], [.1, .74], [.17, .52], [.9, .42], [.985, .86], [.78, .4], [.64, .26]] : [[.04, .56], [.2, .8], [.8, .72], [.97, .6]]) strand(g, S, W * x, H * y, 10 * z, C, R);
    chain(g, S, swag(-30, top * .16, W * .5, -top * .03, top * .1), 46 * z, C, { seed: 7 }); chain(g, S, swag(W * .44, -top * .04, W + 30, top * .2, top * .09), 46 * z, C, { seed: 9 }); chain(g, S, swag(-30, top * .3, W * .27, -top * .04, top * .07), 52 * z, C, { seed: 13 }); chain(g, S, swag(W * .72, -top * .05, W + 30, top * .36, top * .07), 52 * z, C, { seed: 21 }); },
  candles(g, W, H, S, z, o) { const R = rng(8), n = Math.max(7, Math.round(W / (62 * z))), K = ['twist', 'plain', 'wave', 'twist', 'plain'], a = []; for (let i = 0; i < n; i++) { const x = (i + .5 + (R() - .5) * .5) / n, e = Math.abs(x - .5) * 2; a.push([x * W, (100 + e * e * 230 + R() * 70) * z, (10 + R() * 5) * z, o.cols[i % o.cols.length], K[Math.floor(R() * 5)], R()]); } a.sort((p, q) => q[1] - p[1]); const foot = H + 14 * z, up = W < 700 ? 74 : 0; for (const [x, h, w, c, k] of a) candle(g, S, x, foot, h + up, w, c, k); }
};

/* id, name, kind, light or dark, group, four colors, wheel colors, settings, motif */
const LIT = { home: 0, lights: 0, stripe: .42, foil: .5, groovy: .3, hills: .6, mesh: 0, photo: 0, lava: 0, aurora: .3, stars: .5, drape: .55, silk: .6, disco: .5, bokeh: .3, clouds: .25, holo: .3, water: .6 };
const T = (id, name, kind, mode, group, c, wheel, a = [6, 0, 0, 0], art, dim = 1, light) => ({ id, name, kind, mode, group, c: c.split(' ').map(x => '#' + x), wheel: wheel.split(' ').map(x => '#' + x), a, art, dim, light: (light || (mode === 'light' ? 'ffc2ec c3d0ff fff0b8' : 'ff4f9a 5a4dff ff9d4a')).split(' ').map(x => '#' + x), lit: LIT[kind] ?? .85 });
const GROUPS = ['Party', 'Glow', 'Fabric', 'Shine', 'Cute', 'Nature', 'Holidays'];
const THEMES = [
  T('home', 'After hours', 'lights', 'dark', 'Glow', '05051f 1b1fb4 7a24c8 e83f9f', '5a40ee f4f0ff e44a9f 17163c 2c86b4', [0, 0, 0, 0], undefined, 1, '1c8196 7a24c8 ff9a6e'),
  T('nightfall', 'Nightfall', 'home', 'dark', 'Glow', '0f0f11 5b66e0 8a3fe6 c4607f', '6d4fe3 f3f0fb c4607f 26243a 5f86ee', [0, 0, 0, 0], undefined, 1, '3f93b8 5b66e0 c4607f'),
  T('paperchain', 'Paper chains', 'collage', 'dark', 'Party', '2a0f0c 9a4a1c ffffff 000000', 'e4433f fff0d8 f3b53a 4f9d8c e8588a', [2, 0, 0, 0], { s: 'chains', cols: PARTY }, 1, 'ff7a2e e0406a ffc05a'),
  T('paperparty', 'Paper party', 'collage', 'light', 'Party', 'f3e6d2 fff8ec ffffff 000000', 'f07f8a fffaf0 ffd27a 9ccfbe c3b2f0', [0, 0, 0, 0], { s: 'chains', cols: SOFT, lite: 1 }),
  T('candlelight', 'Birthday candles', 'collage', 'dark', 'Party', '2c2422 5e514b c8641e 000000', 'f58aa0 fff3e0 f3b53a 5fbfa6 c3b2f0', [3, 0, 0, 0], { s: 'candles', cols: ['#f58a90', '#f3b53a', '#6fcab0', '#f5814a', '#c3b2f0', '#c5dc7a', '#f7a8c4', '#8fc4e8'] }, 1, 'ff8a2e ff5a4a ffc05a'),
  T('starparty', 'Paper stars', 'collage', 'dark', 'Party', '0f2f3c 1f5a63 ffffff 000000', 'f3b53a fff4e0 e4584a 2f8a8a f59aa6', [1, 0, 0, 0], { s: 'scatter', m: 'star', cols: ['#f3b53a', '#ee6a54', '#f7ead2', '#5fb8a8', '#f59aa6'], turn: 1.6, seed: 22, wash: '#1f5a63' }, 1, 'ff9d4a 2fd0c0 ff6a8a'),
  T('confettiparty', 'Confetti dots', 'collage', 'light', 'Party', 'fdeee6 fffaf4 ffffff 000000', 'f07f8a fffaf0 ffd27a 8fcfbe a9b4f5', [0, 0, 0, 0], { s: 'scatter', m: 'dot', cols: SOFT, seed: 19, k: .9, wash: '#fff4ec' }),
  T('afterglow', 'Afterglow', 'mesh', 'dark', 'Glow', '1a0716 c22a63 ff6b4a 5b1a6e', 'ff6b4a ffe3d3 c22a63 3d1046 ffb199'),
  T('peach', 'Peach fizz', 'mesh', 'light', 'Glow', 'ffe6d3 ffb79a ffc7d6 fff3da', 'ff8a6b fff1e4 ffb3c4 ffd9a0 f26a7e', [5, 0, 0, 0]),
  T('lilac', 'Lilac dream', 'mesh', 'light', 'Glow', 'ece2ff c7b1fb ffd3ea d3e4ff', '9b7df0 f6f0ff ffb9dc c9d8ff 7a5bd6', [5, 0, 0, 0]),
  T('electric', 'Electric', 'mesh', 'dark', 'Glow', '05071c 1f3bff 7a22e6 0fb5c9', '2f4bff e4e9ff 7a22e6 12c2d4 0d1450', [7, 0, 0, 0]),
  T('aqua', 'Aqua mist', 'mesh', 'light', 'Glow', 'd9f5f0 8fd9ea c4f0cf e8fbff', '35a9c4 effcfb 8edbc0 bfe6f5 1d7f9c', [5, 0, 0, 0]),
  T('ember', 'Ember', 'mesh', 'dark', 'Glow', '140504 a82408 f2741a 4a0c22', 'f2741a ffe5c7 a82408 3a0a14 ffb45e', [7, 0, 0, 0]),
  T('sherbet', 'Sherbet', 'mesh', 'light', 'Glow', 'ffe7b8 ffa9bd ffc48c fbd3f0', 'ff7f9c fff3d6 ffb36b f7b8e4 ffd76b', [5, 0, 0, 0]),
  T('jade', 'Jade night', 'mesh', 'dark', 'Glow', '03130e 0c6b4a 0a3d4a 8fbf5a', '18a06d e6f6e8 0c4f45 a9cf6e 062a20', [7, 0, 0, 0]),
  T('grape', 'Grape soda', 'mesh', 'dark', 'Glow', '120722 5a24b0 c33fb4 2b1a78', 'c33fb4 f4e4ff 5a24b0 ff8fd0 1f0f45', [6, 0, 0, 0]),
  T('pearl', 'Pearl', 'mesh', 'light', 'Glow', 'f8f1ec f1dcdc e9e4f4 fffaf0', 'd9a5a8 ffffff c4b8dc f0dcd2 a88a9c', [5, 0, 0, 0]),
  T('lava', 'Lava lamp', 'lava', 'dark', 'Glow', '1c0424 4a0b3a ff4d2e ffb23e', 'ff5a36 ffe2b8 8a1a4a ffb23e 2d0a2e'),

  T('velvet', 'Red velvet', 'drape', 'dark', 'Fabric', '1a0206 7d0c1a c93a42 000000', 'a81324 f6e6d8 4a0610 d9a55a 1f0206', [.5, 0, 0, 0]),
  T('silk', 'Pink silk', 'silk', 'light', 'Fabric', 'e58aa8 fbc3d2 fff1f4 000000', 'e0588a fff0f4 f5a3bd a82a5c ffd3df', [.75, 330, 14, 3.1]),
  T('ivory', 'Ivory satin', 'silk', 'light', 'Fabric', 'd2c3ae f3ebdf ffffff 000000', 'b89a72 fffaf1 e2d2ba 8a6d4a f3e6d2', [.8, 380, 16, 7.4]),
  T('noir', 'Black satin', 'silk', 'dark', 'Fabric', '050506 26262b 8d8d99 000000', '17171b e9e9ee 5a5a66 b9b9c4 2e2e36', [.6, 350, 14, 12.2]),
  T('midnight', 'Midnight drape', 'drape', 'dark', 'Fabric', '03050f 142452 4f6fc0 000000', '2a4596 e6ecff 0d1838 8ea6e8 c9b06a', [.42, 0, 0, 0]),
  T('lavender', 'Lavender satin', 'silk', 'light', 'Fabric', 'a897d8 d9cdf6 fbf8ff 000000', '8168c8 f6f2ff c4b2f0 5c479c e4daff', [.75, 340, 15, 19.6]),
  T('emerald', 'Emerald silk', 'silk', 'dark', 'Fabric', '021510 0b5540 7fd1ac 000000', '0f7355 eaf6ec 063226 c9a85a 5fb893', [.45, 340, 16, 25.3]),
  T('champagne', 'Champagne drape', 'drape', 'light', 'Fabric', 'cbb18e f0dfc4 fffaf0 000000', 'c29a5e fff8ea e4caa0 8f6c3c f3e2c4', [.5, 0, 0, 0], 0, .97),
  T('paper', 'Crumpled paper', 'paper', 'light', 'Fabric', 'd9d2c5 faf6ee ffffff 000000', '1b1a18 f8f3e8 e2553d d9cdb8 f0b43c', [.5, 0, 0, 0]),

  T('mirror', 'Disco lights', 'disco', 'dark', 'Shine', '0e0a1e 2c1d4e dfe6ff ffb6e2', '6b5bd0 f2f0ff 2a1c4c f0b3dc a9b8f0'),
  T('tinsel', 'Pink foil', 'foil', 'dark', 'Shine', '7a1240 e2558e f58a6a ffe0e6', 'f0508e fff0ec ffa268 9c1f55 ffd0dc', [0, 0, 0, 0], 0, .9),
  T('goldtinsel', 'Gold foil', 'foil', 'dark', 'Shine', '52320e c98f3a e2b25c fff0cc', 'dca23c fff6de 7a5012 f3d48c 2f1d06', [0, 0, 0, 0], 0, .84, 'ffb03a ff8a3a ffd98a'),
  T('silverfoil', 'Silver foil', 'foil', 'light', 'Shine', '8d92a4 c9cddb dfe0ee ffffff', '7f88a4 ffffff c3c8da 484e66 e8eaf4'),
  T('silver', 'Silver glitter', 'glitter', 'light', 'Shine', 'cfd2da e8eaef ffffff b4b9c8', '8f97ab ffffff c9cedb 4a5064 e9ebf2'),
  T('rose', 'Rose glitter', 'glitter', 'light', 'Shine', 'eeb4bf f8d2d6 fff4f2 d98a9c', 'd0687f fff3f3 f0aebb 96394f fad5da'),
  T('stardust', 'Stardust', 'glitter', 'dark', 'Shine', '07070d 171829 7f8cc4 ffffff', '20223a eceefa 6572b0 b4bde6 0e0f1c'),
  T('opal', 'Opal', 'holo', 'light', 'Shine', 'e6e2fb cfe6fb f9d8ee dff5e8', 'a493ec ffffff f5b5dc a9dcf0 c6efd8'),
  T('chrome', 'Liquid chrome', 'silk', 'dark', 'Shine', '08080a 8c8f98 ffffff 000000', '111114 f3f3f6 6a6c76 c2c4cc 2f3036', [1, 230, 8, 31.7], 0, .82),

  T('bows', 'Little bows', 'collage', 'light', 'Cute', 'ffdde6 fff1f3 ffffff 000000', 'f08fae fff3f6 d9587f ffc9d8 a83358', [0, 0, 0, 0], { s: 'scatter', m: 'bow', cols: ['#f08aa8', '#f7b3c6', '#e8688f'], small: 'dot', sc: ['#f7b8c8', '#ffffff'], k: .9, seed: 3 }, 1),
  T('daisy', 'Daisies', 'collage', 'light', 'Cute', 'bcd8f2 dbecfb ffffff 000000', '6fa8dc ffffff f7cf5a a9cdee 3f78b0', [0, 0, 0, 0], { s: 'scatter', m: 'daisy', cols: [['#ffffff', '#f6bf3c'], ['#fffaf0', '#f2a93a']], seed: 5, wash: '#cfe3f7' }, 1),
  T('sweetheart', 'Sweethearts', 'collage', 'light', 'Cute', 'ffe8dc fff7f0 ffffff 000000', 'e2475f fff5ee ffb0b8 a81f3a ffd9d2', [0, 0, 0, 0], { s: 'scatter', m: 'heart', cols: ['#ea5a70', '#f79aa8', '#ffc0b4', '#d93a58'], turn: .7, seed: 8, wash: '#fff0e8' }, 1),
  T('cherries', 'Cherries', 'collage', 'light', 'Cute', 'fdeedb fff8ec ffffff 000000', 'd3263a fff6ea 5f9a55 f6b3ae 8a1424', [0, 0, 0, 0], { s: 'scatter', m: 'cherry', cols: [['#d9293e', '#5f9a55'], ['#e8485a', '#77a85e']], small: 'dot', sc: ['#f2a5a5', '#a9c79a'], turn: .6, seed: 4, wash: '#fff4e6' }, 1),
  T('gingham', 'Gingham', 'stripe', 'light', 'Cute', 'ffffff 8fb6e6 ffffff 000000', '5f92d2 ffffff a9c8ee 2f5c9c dce9f8', [1, 46, 0, 0]),
  T('cabana', 'Cabana stripe', 'stripe', 'light', 'Cute', 'fff6e6 ffb8c4 ffffff 000000', 'f2788e fff8ea ffc6cf c43c58 ffe2b8', [0, 72, 0, 0]),
  T('check', 'Cafe check', 'stripe', 'light', 'Cute', 'f7efdf d8a7c9 ffffff 000000', 'b8669e fbf5e8 e4bcd8 7a3566 f3d9a0', [2, 92, 0, 0]),
  T('groovy', 'Groovy', 'groovy', 'light', 'Cute', 'f6c667 f08a4b e4576b fbe9cf', 'e4576b fdf0da f08a4b 8c2f52 f6c667', [0, 0, 0, 0]),
  T('sunburst', 'Sunburst', 'groovy', 'light', 'Cute', 'ffcf6b ffdf94 fff6d6 000000', 'f28a2e fff5d6 ffc44d d1522a ffe39c', [1, 18, 0, 0]),
  T('superstar', 'Superstars', 'collage', 'dark', 'Cute', '2b1270 47249c ffffff 000000', 'ff7ac2 f6f0ff 4a2bb0 ffd15c 21105c', [1, 0, 0, 0], { s: 'scatter', m: 'star', cols: ['#ffcf5c', '#ff86c6', '#8f78f0', '#ff9d6a'], turn: 1.4, seed: 6, wash: '#4a2bb0' }, 1),
  T('luna', 'Moonlight', 'collage', 'dark', 'Cute', '0d1838 20305e ffffff 000000', 'e9cf8a 16224a f7f0da 5a6cae 2a3a70', [1, 0, 0, 0], { s: 'scatter', m: 'moon', cols: ['#ecd9a0', '#c9d2f2', '#f4e7c4'], small: 'star', sc: ['#f2dfa8', '#dfe6ff'], turn: .8, seed: 12, wash: '#2a3a70' }, 1, '5a7cff 8a5cff ffd08a'),

  T('pool', 'Pool water', 'water', 'light', 'Nature', '6fcfe0 97e2ea c4f5f3 ffffff', '1fa3bd f3fdfc 7fd8dc ff9b7a c9f3f0'),
  T('deep', 'Deep sea', 'water', 'dark', 'Nature', '03163a 0a3a78 2f86c4 bfe9ff', '1c68b0 e6f6ff 0a2a58 5fc0dc 04142e'),
  T('cloud', 'Cloud nine', 'clouds', 'light', 'Nature', '86b8ea c9e0f6 e3e8f4 ffffff', '5a98dc ffffff ffc3d2 a9cdf0 ffe2a8'),
  T('sunset', 'Sunset sky', 'clouds', 'dark', 'Nature', '3a3a86 f08a8a a85a94 ffc9a8', 'f28c84 ffeadb 6a4a9c ffc48f 2c2a62'),
  T('dunes', 'Desert dunes', 'hills', 'light', 'Nature', 'fbe3cf f6cfae e8a57c c77a58', 'd98458 fff2e4 b35c40 f3c49a 7f3c2c'),
  T('ink', 'Ink waves', 'hills', 'dark', 'Nature', '3d414d 353944 1f222a 0d0e12', '24262d f0f1f4 4d515e a7abb8 121317'),
  T('pastel', 'Pastel hills', 'hills', 'light', 'Nature', 'fdf0f4 fbd3df c9d8f6 b3e3d3', 'f29cb8 ffffff a4bff0 98d8c2 fbe3a8'),
  T('starry', 'Starry night', 'stars', 'dark', 'Nature', '050a22 1c2a62 33408c dfe8ff', '3b4ea8 eef2ff 141d4a f3d98c 7a8cdc', [6, 0, 0, 0], 0, 1, '5a6cff 8a5cff ffd08a'),
  T('aurora', 'Northern lights', 'aurora', 'dark', 'Nature', '030816 0a1a38 14b884 7a52e0', '17a87c e2fbf0 12264e 8f6ce8 0a4a44'),

  T('snowfall', 'Snowflakes', 'collage', 'light', 'Holidays', 'b9d2ec dcebfa ffffff 000000', '5f90c4 ffffff a9c8e6 c94a55 dce9f6', [0, 0, 0, 0], { s: 'scatter', m: 'flake', cols: ['#ffffff', '#f3f8ff'], small: 'dot', sc: ['#ffffff'], turn: 2, seed: 9, wash: '#cfe0f3' }, 1, 'd9c8ff b8dcff ffd9ee'),
  T('evergreen', 'Evergreens', 'collage', 'dark', 'Holidays', '0a3022 1a5240 ffffff 000000', 'c23340 f6efe0 14513c d9b25c 0a2a1e', [1, 0, 0, 0], { s: 'scatter', m: 'tree', cols: [['#3f9270', '#8a5a34'], ['#2c7257', '#7a4e2c'], ['#7fb58c', '#8a5a34']], small: 'star', sc: ['#f0cf80', '#f6efe0'], turn: .25, seed: 10, wash: '#1a5240' }, 1, 'ff9d4a 2fc48a ffcf6a'),
  T('candycane', 'Candy cane', 'stripe', 'light', 'Holidays', 'fffaf4 e2434e ffffff 000000', 'd92f3c fffaf4 2f7a55 f4a8ac 8f1520', [3, 84, 0, 0]),
  T('twinkle', 'Twinkle lights', 'bokeh', 'dark', 'Holidays', '140a06 5a2c0c ff9a3c ffd98a', 'e09a34 fff3d8 5a1a1c f3cc78 1c120a'),
  T('champagnepop', 'New Year gold', 'glitter', 'dark', 'Holidays', '0c0906 2e2110 c9983e fff2c8', 'd9a53c fff8e4 2a1e0c 8f6a26 f3d58c', [6, 0, 0, 0], 0, 1, 'ffb03a ff8a4a ffd98a'),
  T('boo', 'Little ghosts', 'collage', 'dark', 'Holidays', '241338 40285e ffffff 000000', 'ff8a2e f7f0ff 4a2f6c b48ae0 1c102c', [1, 0, 0, 0], { s: 'scatter', m: 'ghost', cols: [['#f6effc', '#2a1a3e'], ['#e6d8f4', '#2a1a3e']], small: 'star', sc: ['#ff9a45', '#ffc66e'], turn: .5, seed: 14, wash: '#40285e' }, 1, 'ff7a2e 8a4dff ffb04a'),
  T('valentine', 'Valentine', 'collage', 'dark', 'Holidays', '6a0a20 a3183a ffffff 000000', 'ff8fa3 fff0f0 a81a36 ffc4cc 4f0716', [1, 0, 0, 0], { s: 'scatter', m: 'heart', cols: ['#f2607e', '#ff9fb0', '#d02a4c', '#ffd0cc'], turn: .7, seed: 16, wash: '#8c1430' }, 1, 'ff4f7a ff6a4a ffb08a'),
  T('spring', 'Spring stripe', 'stripe', 'light', 'Holidays', 'fdf6d8 c9e6c0 ffffff 000000', '7cba74 fffbe6 f7b6cc c9e6c0 f3d264', [0, 60, 0, 0])
];
const byId = Object.fromEntries(THEMES.map(t => [t.id, t]));

function makeBG(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const progs = {}, tex = new Map(), sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const prog = k => { if (k in progs) return progs[k]; const P = gl.createProgram(), f = sh(gl.FRAGMENT_SHADER, frag(k)); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}')); gl.attachShader(P, f); gl.bindAttribLocation(P, 0, 'v'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { console.error(k, gl.getShaderInfoLog(f) || gl.getProgramInfoLog(P)); return progs[k] = null; } return progs[k] = { P, u: Object.fromEntries('R I t S dim x c0 c1 c2 c3 a lit day lA lB lC'.split(' ').map(n => [n, gl.getUniformLocation(P, n)])) }; };
  const load = (key, img, repeat) => { if (tex.has(key)) return true; try { const o = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, o); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); const w = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (repeat) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, repeat ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); tex.set(key, [o, img.width, img.height]); return true; } catch { return false; } };
  return { load, draw(t, b, S) { // S: drawn pixels per screen pixel
    const g = prog(b.kind); if (!g) return false; const { P, u } = g; gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(P); gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform1f(u.t, t + 20); gl.uniform1f(u.S, S); gl.uniform1f(u.dim, b.dim ?? 1); gl.uniform4f(u.a, ...(b.a || [5.5, 0, 0, 0]));
    b.c.forEach((c, i) => gl.uniform3f(u['c' + i], ...rgb(c).map(v => v / 255))); gl.uniform1f(u.lit, b.lit || 0); gl.uniform1f(u.day, b.mode === 'light' ? 1 : 0); if (b.light) b.light.forEach((c, i) => gl.uniform3f(u['l' + 'ABC'[i]], ...rgb(c).map(v => v / 255)));
    const W = canvas.width, H = canvas.height, key = b.art ? b.id + W + 'x' + H : b.key; if (b.art && !tex.has(key)) { for (const [k, v] of tex) if (v[3]) { gl.deleteTexture(v[0]); tex.delete(k); } const k = Math.min(1, 2400 / Math.max(W, H)), o = cv(W * k, H * k), z = Math.max(.6, Math.min(1.12, Math.min(W, H) / S / 820)); SCENE[b.art.s](o.getContext('2d'), W / S, H / S, S * k, z, b.art); load(key, o); if (tex.has(key)) tex.get(key)[3] = 1; } const x = tex.get(key); if (x) { gl.bindTexture(gl.TEXTURE_2D, x[0]); gl.uniform2f(u.I, x[1], x[2]); } else if (b.kind === 'photo') return false; gl.drawArrays(gl.TRIANGLES, 0, 3); return true; } };
}
// small round previews come from the same drawing code, so what you tap is what you get
const thumbGL = { c: null, bg: undefined };
function themeThumb(w, h, b, span) {
  if (thumbGL.bg === undefined) { thumbGL.c = document.createElement('canvas'); thumbGL.bg = makeBG(thumbGL.c); } const { c, bg } = thumbGL; if (!bg || b.kind === 'photo') return null;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return bg.draw(4, b, w / span) ? c : null;
}
