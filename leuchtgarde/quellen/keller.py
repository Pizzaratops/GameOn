"""Region 5, der Keller: Prokyon, der Waschbär mit der Waschtrommel im Bauch, Wäsche, die lebt, Bauteile und die Waschküche."""
from haus import *
from amt import _m
import amt,haus
AM.update({'zg1':('#8a4a42',.15),'zg2':('#6a3438',.12),'em':('#e4ecf4',1.2),'em2':('#9ab0c4',.9),'wa':('#3ac8d8',1.4),'sm':('#ffffff',.4),'so':('#34c8b4',.2),'so2':('#1a7a80',.15),'bh':('#a87048',.4),'eg':('#c4d0dc',1.6),'eg2':('#5a6a80',1.),'li':('#ffe08a',-1),'gl':('#7ad0c0',1.6),'kp':('#c87a4a',1.1)})
def waschbaer(lauf=0,hieb=0,neig=0,rolle=0,kreis=0.,befallen=False):
    """Prokyrax: grauer Pelz, schwarze Maske, Ringelschwanz; im Bauch dreht sich eine Waschtrommel. hieb: -1 aufgerichtet mit erhobenen Pfoten, 1 Pfoten schlagen vorn auf; rolle: eingerollt"""
    m=K(); g=befallen; m.mats={**MATS,'p1':('#7a7484' if g else '#5ab8b0',.35),'p2':('#4a4458' if g else '#2a7a82',.3),'p3':('#c4b8b0' if g else '#eafff4',.3),'ms':('#201a30' if g else '#143c50',.3),'gd':('#a08a6a' if g else '#ffd06a',1.2),'em':('#b0aab4' if g else '#f4fbff',1.2),'wa':('#7a5a9a' if g else '#4ae0f0',1.5),'sm':('#e8e0f0',.4),'au':('#ff5a3a' if g else '#fff6a8',-1),'na':('#14121e',1.),'wx':('#c0242e',1.2),'pp':('#efe4c8',.1)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); r=rolle; m.push((0,-8*r,0),rz(kreis)); m.push((0,0,0),rz(neig+a*.62*(1-r)-b*.14))
    streif=lambda q:np.mod(q[...,0]*.9+np.sin(q[...,1]*.5)*2,11)<1.4
    m.ell((-4,2,0),(27-3*r,20+5*r,19),'p1'); m.ell((-20,1,0),(16,18,17.6),'p1',pat=streif,mat2='p2'); m.ell((14,3,0),(15,15,15),'p1'); m.ell((-2,-9,0),(23,11,15),'p3')
    for s in(1,-1): # Bullauge an der Flanke
        m.push((-6,2,s*15),(np.eye(3) if s>0 else ry(pi))); m.ell((0,0,0),(15,15,6),'gd'); m.ell((0,0,1.6),(12.6,12.6,5.6),'em'); m.ell((0,0,3),(10,10,5),'wa',pat=lambda q:q[...,1]>1.6+np.sin(q[...,0]*.6+lauf*2)*1.2,mat2='sm'); w=lauf+kreis; [m.ell((np.cos(w+j*2.1)*5.4,np.sin(w+j*2.1)*5.4,7.4),(2.3,1.5,.9),('wx','p2','gd')[j]) for j in range(3)]; m.box((13.6,0,3),(2.4,4,2.4),'gd',r=1); m.pop()
    # Kopf
    kx,ky=(33+b*5-a*3-r*12,10-b*9+a*7-r*12); m.push((kx,ky,0),rz(-b*.35-a*.45-r*.9)); m.ell((0,0,0),(13.4,12.4,13.4),'p1'); m.ell((6,-4,0),(9.6,7.4,9.6),'p3'); m.cap((9,-4,0),(18,-5.4,0),5.4,3.2,'p3'); m.ell((21,-4.6,0),(2.7,2.4,2.8),'na')
    for s in(1,-1): m.push((6,1.6,s*7.4),ry(-s*.5)@rz(-.32)); m.ell((0,0,0),(7.6,4.4,3.6),'ms'); m.ell((1.8,.6,s*2),(2.5,2.6,2.2),'au'); m.pop(); m.push((6.4,6.6,s*6.4),rz(-.3 if g else .1)); m.box((0,0,0),(5.4,1.3,3),'p3',r=1); m.pop(); m.push((-4,9,s*9),rx(s*.5)); m.ell((0,3,0),(5.6,7,3.2),'p2'); m.ell((1.6,3,0),(3.4,4.8,2.8),'p3'); m.pop(); [m.cap((14,-6,s*3),(18+k,-5-k*1.6,s*(12+k)),.45,.2,'p3') for k in range(3)]
    m.push((11,-9-2.6*max(a,b),0),rz(-.3*max(a,b))); m.box((2,0,0),(5,1.4,3.6),'na',r=1); [m.cap((5,1,z),(5.6,3.2,z),.8,.2,'sm') for z in(-2,2)]; m.pop(); m.pop()
    # Ringelschwanz
    P=v(-30,4,0); w=2.5-r*1.5+.12*np.sin(lauf)
    for i in range(10): e=P+v(np.cos(w),np.sin(w),0)*5.6; k=5.6+4.4*np.sin(min(1,(i+1)/8)*pi*.75); m.cap(tuple(P),tuple(e),k,k,'p2' if i%2 else 'p3'); P=e; w-=.17+.2*r
    # Beine und Pfoten
    for s in(1,-1):
        t=lauf+(s>0)*pi; o=(lauf!=0)*(1-r); h=v(-20+np.cos(t)*12*o,-34+max(0,np.sin(t))*8*o+r*12,s*12); k=v(-14+np.cos(t)*5*o,-20+r*6,s*14); m.cap((-18,-4,s*12),tuple(k),9,7,'p1'); m.cap(tuple(k),tuple(h),6.4,4.6,'p2'); m.box(tuple(h+v(4,-2,0)),(8,3.4,5.4),'na',r=2.4)
        A=v(15,-3,s*13); f=v(19-np.cos(t)*13*o,-34+max(0,-np.sin(t))*9*o+r*14,s*12)*(1-a)*(1-b)+(v(36,30,s*13)*a if b==0 else v(50,-32,s*11)*b) if (a or b) else v(19-np.cos(t)*13*o,-34+max(0,-np.sin(t))*9*o+r*14,s*12); k=(A+f)/2+v(-3,1,s*3); m.cap(tuple(A),tuple(k),7.4,5.8,'p1'); m.cap(tuple(k),tuple(f),5.4,4,'ms'); m.ell(tuple(f),(5,4,4.8),'ms'); [m.cap(tuple(f+v(2,0,z)),tuple(f+v(9,-1.6+a*4,z*1.7)),1.7,.5,'na') for z in(-3.4,-1.1,1.1,3.4)]
    if g: m.push((14,16,8),rx(-.7)@rz(-.2)); m.ell((0,0,0),(6.4,6.4,2.2),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.6)<.7,mat2='na'); m.box((1,-9,-.4),(3.2,6.4,.8),'pp',r=.4); m.pop()
    m.pop(); m.pop(); return m
def socke(t,auf=0):
    """Einzelne Socke: richtet sich auf wie eine Schlange; auf: -1 geduckt, 1 gestreckt im Biss"""
    m=_m(); a=max(0,-auf); b=max(0,auf); h=abs(np.sin(t))*7*(t!=0); m.push((0,h,0),rz(a*.2)); P=v(-15-b*2,4,0); w=.05
    for i in range(9): u=i/8; w=.05+(1.65-1.35*b+.3*a)*min(1,u*1.7)+.1*np.sin(t+i*.6); e=P+v(np.cos(w),np.sin(w),0)*(6.2+b*1.6-a*1.2); m.cap(tuple(P),tuple(e),7+u*1.6,7.2+u*1.8,'so' if i%2 else 'so2' if i>1 else 'ww'); P=e
    m.push(tuple(P),rz(w-pi/2+(-.5-b*.8))); m.push((0,3,0)); m.poly([(-8,-5),(9,-4),(21,1),(20,6),(4,9),(-8,7)],0,8.4,'so',bev=5); m.pop(); m.push((2,-3,0),rz(-.25-.5*b-.25*a)); m.poly([(-6,3),(17,3),(16,-1),(-5,-4)],0,7,'so2',bev=3.4); [m.cap((x,3,z),(x,6.4,z),1.2,.2,'ww') for x in(9,14) for z in(-4,4)]; m.pop(); [m.ell((8,10,s*5.6),(3.4,3.8,3),'em') or m.ell((9.6,10.4,s*7),(1.9,2.2,1.6),'rt') for s in(1,-1)]; m.pop()
    m.ell((-17-b*2,4,0),(6,5,7),'ww'); m.pop(); return m
def buegel(t,auf=0):
    """Kleiderbügel als Fledermaus; auf: 1 dreht sich zum Wurf"""
    m=_m(); f=np.sin(t)*.32*(1-auf); m.push((0,26,0),rz(auf*pi/2)); m.cap((0,6,0),(0,13,0),1.4,1.4,'eg'); P=v(0,13,0); w=0.
    for i in range(8): e=P+v(np.cos(w),np.sin(w),0)*2.7; m.cap(tuple(P),tuple(e),1.4,1.3,'eg'); P=e; w+=.52
    for s in(1,-1): m.push((0,5,0),rz(s*(f-.3))@(np.eye(3) if s>0 else ry(pi))); m.cap((0,0,0),(29,0,0),2.8,2.2,'bh'); m.poly([(2,0),(29,0),(25,-9),(19,-6),(14,-13),(9,-7),(3,-9)],0,.9,'so2',bev=.8,pat=lambda q:np.mod(q[...,0],8)<1,mat2='so'); m.pop()
    m.ell((0,3,0),(6.4,5.8,5),'bh'); [m.ell((s*2.6,4,4.2),(1.8,2,1.4),'rt') for s in(1,-1)]; [m.cap((x,-1,4),(x,-3.6,4.4),.9,.2,'ww') for x in(-2,2)]; m.cap((-20,-8,0),(20,-8,0),1.1,1.1,'eg'); m.pop(); return m
def eisen(t,auf=0):
    """Bügeleisen: gleitet über den Boden; auf: -1 heizt sich auf (Nase hoch), 1 schießt vor"""
    m=_m(); a=max(0,-auf); b=max(0,auf); m.push((0,1.4*abs(np.sin(t))*(t!=0),0),rz(a*.5-b*.03)); m.push((0,4,0),rx(-pi/2)); m.poly([(-24,-13),(6,-14),(20,-7),(29,0),(20,7),(6,14),(-24,13)],0,3.6,'eg',bev=2.6); m.poly([(-23,-12),(6,-13),(19,-6),(27,0),(19,6),(6,13),(-23,12)],5,4.4,'so2',bev=4); m.pop(); m.box((-4,14,0),(18,5,8.6),'so',r=4); [m.cap((x,16,0),(x+(2 if x<0 else -1),30,0),3,2.8,'ti') for x in(-17,11)]; m.cap((-17,31,0),(13,31,0),4.4,4,'hz2'); m.ell((13,15,0),(4,4,4),'gd'); [m.ell((13,12,s*7.6),(3,3.2,2.2),'rt') for s in(1,-1)]; m.cap((-22,18,0),(-34,28+4*np.sin(t),0),1.6,1.4,'ti'); m.cap((-34,28+4*np.sin(t),0),(-39,20,0),1.4,1.4,'ti'); m.box((-39,16,0),(2.4,4,3),'em',r=1)
    if a: m.ell((2,-1,0),(20,2,9),'rt')
    m.pop(); return m
PROPS=['waschmaschine','waschmaschine2','leine','leine2','korb','boiler','einmach','kellerfenster','waschzuber','buegelbrett','ofenrohr','fahrrad','kellertreppe','zuber','bohle','bohle2']
ALLE=haus.ALLE+PROPS
def anzug(m,x,y,c,k=1.,nass=0): # ein Ranger-Anzug auf der Leine
    m.box((x,y-13*k,0),(8*k,12*k,2.6),c,r=2.4*k); [m.push((x+s*9*k,y-3*k,0),rz(s*.35)) and (m.box((0,-8*k,0),(3*k,9*k,2.2),c,r=2*k),m.pop()) for s in(1,-1)]; [m.box((x+s*4.2*k,y-34*k,0),(3.6*k,11*k,2.4),c,r=2*k) for s in(1,-1)]; m.poly([(x-4*k,y-6*k),(x,y-2*k),(x+4*k,y-6*k),(x,y-14*k)],2.6,1.2,'pp',bev=.8); [m.box((x+s*6*k,y+1,1),(1.2,3,2),'bh',r=.6) for s in(1,-1)]
def prop(n):
    if n not in PROPS: return haus.prop(n)
    m=_m(); yaw=.3; R=np.random.default_rng(sum(map(ord,n)))
    if n[:13]=='waschmaschine':
        an=n=='waschmaschine'; m.box((0,30,0),(26,29,20),'em',r=3); m.box((0,53,19.6),(25,5.6,1.6),'em2',r=1); m.ell((15,53,21),(4,4,2),'gd'); m.box((-10,53,21),(9,2.4,.8),'ti',r=.6); m.push((0,26,20)); m.ell((0,0,0),(18,18,3.4),'em2'); m.ell((0,0,2),(14.6,14.6,3),'ti' if not an else 'wa',pat=lambda q:q[...,1]>3+np.sin(q[...,0]*.5)*1.4,mat2='sm' if an else 'ti'); an and [m.ell((x,y,5),(3.6,2.4,1),c) for x,y,c in((-6,-3,'kr1'),(4,-6,'kr3'),(6,1,'kr5'))]; an or [m.ell((s*4.6,1,5),(2.4,3,1),'rt') for s in(1,-1)]; m.pop(); [m.box((x,1,0),(4,2,14),'ti',r=1) for x in(-18,18)]
    if n[:5]=='leine':
        k=78 if n=='leine' else 58; m.cap((-k,126,0),(k,126,0),1.1,1.1,'pp2'); L=('kr1','kr2','kr3','kr4','kr5') if n=='leine' else ('ti','ww','so'); [anzug(m,(i-(len(L)-1)/2)*31,124,c) for i,c in enumerate(L)]; [m.ell(((i-(len(L)-1)/2)*31,72-R.uniform(0,30),2),(1.4,2.6,1.4),'wa') for i in range(len(L))]; yaw=.1
    if n=='korb': m.poly([(-24,0),(24,0),(30,30),(-30,30)],0,17,'bh',bev=5,pat=lambda q:(np.mod(q[...,0]+3*(np.mod(q[...,1],12)<6),7)<1.2)|(np.mod(q[...,1],6)<1),mat2='hz2'); [m.ell((x,33,z),(11,8,8),c) for x,z,c in((-14,2,'ww'),(4,6,'kr1'),(16,-2,'so'),(-3,-6,'kr3'))]; m.cap((-31,28,0),(-36,20,0),2.4,2.4,'hz2'); m.cap((31,28,0),(36,20,0),2.4,2.4,'hz2')
    if n=='boiler': m.cap((0,26,0),(0,98,0),23,23,'kp',pat=lambda q:np.mod(q[...,1],22)<2,mat2='gd2'); m.box((0,30,21),(11,9,3),'ti',r=1.6); m.box((0,28,23.4),(7,4,1),'gelb',r=1.4); m.ell((0,72,22),(8,8,3),'pp'); m.push((0,72,25),rz(.8)); m.box((0,2.4,0),(.7,3.4,.6),'wx',r=.3); m.pop(); m.cap((12,108,0),(12,150,0),4,4,'gd2'); m.cap((-14,104,0),(-32,104,0),3,3,'gd2'); m.cap((-32,104,0),(-32,6,0),3,3,'gd2'); [m.cap((x,0,8),(x,10,8),3,3,'ti') for x in(-14,14)]
    if n=='einmach': # im Regal steht eingemachtes Licht
        [m.box((x,46,0),(2,46,11),'hz3',r=.8) for x in(-36,36)]; [m.box((0,6+j*28,0),(36,2,12),'hz2',r=.8) for j in range(4)]
        for j in range(3):
            for i in range(5): x=-27+i*13.4; y=8+j*28; an=R.uniform()<.55; m.cap((x,y+5,2),(x,y+12,2),5.2,5.2,'li' if an else 'gl'); m.cap((x,y+18,2),(x,y+19.4,2),4.4,4.4,'gd'); m.box((x,y+8,7),(3,2.6,.8),'pp',r=.4)
    if n=='kellerfenster': m.box((0,118,-2),(33,18,3),'zg2',r=1.4); m.box((0,118,1),(28,13,1),'nl',r=.4); [m.cap((x,104,3),(x,132,3),1.6,1.6,'ti') for x in(-18,-6,6,18)]; m.box((0,101,4),(34,2.4,6),'zg1',r=1); yaw=.08
    if n=='waschzuber': m.poly([(-26,0),(26,0),(31,30),(-31,30)],0,20,'bh',bev=7,pat=lambda q:np.mod(q[...,0],8)<1.1,mat2='hz2'); [m.box((0,y,0),(r_,1.8,r_*.72),'eg2',r=1.6) for y,r_ in((8,28.4),(23,31))]; [m.ell((R.uniform(-21,21),32+R.uniform(0,5),R.uniform(-15,15)),(8,6.4,8),'sm') for _ in range(9)]; m.push((14,34,6),rz(-.4)); m.box((0,8,0),(9,19,1.6),'eg',r=1,pat=lines(1,3.4,1),mat2='eg2'); m.pop()
    if n=='buegelbrett': m.push((0,46,0)); m.poly([(-42,-3),(34,-3),(46,1),(34,3),(-42,3)],0,12,'ww',bev=2); m.pop(); m.cap((-26,2,6),(22,43,6),1.8,1.8,'eg'); m.cap((24,2,-6),(-22,43,-6),1.8,1.8,'eg'); m.box((-10,52,0),(18,2.6,9),'kr2',r=1.4)
    if n=='ofenrohr': [m.cap((x,0,0),(x,170,0),5,5,c,pat=lambda q:np.mod(q[...,1],34)<3,mat2='gd2') for x,c in((-16,'eg2'),(0,'kp'),(16,'eg2'))]; m.cap((-30,96,4),(30,96,4),4,4,'kp'); m.push((0,96,10)); [m.push((0,0,0),rz(i*pi/3)) and (m.cap((0,0,0),(0,9,0),1.4,1.4,'wx'),m.pop()) for i in range(6)]; m.ell((0,0,0),(3,3,2),'gd'); m.pop(); yaw=.1
    if n=='fahrrad': # sechs Kinderräder, eines kleiner
        for x in(-21,21): [m.cap((x+np.cos(w)*15,16+np.sin(w)*15,0),(x+np.cos(w+.4)*15,16+np.sin(w+.4)*15,0),1.8,1.8,'ti') for w in np.arange(0,6.4,.4)]; [m.cap((x,16,0),(x+np.cos(w)*14,16+np.sin(w)*14,0),.5,.5,'eg') for w in np.arange(6)*pi/3]
        [m.cap(p,q,2.2,2.2,'so') for p,q in(((-21,16,0),(-6,36,0)),((-6,36,0),(16,38,0)),((16,42,0),(21,16,0)),((-6,36,0),(0,16,0)),((0,16,0),(16,38,0)),((-21,16,0),(0,16,0)))]; m.box((-8,42,0),(8,2.4,5),'hz3',r=2); m.cap((16,42,0),(13,50,0),1.6,1.6,'eg'); m.cap((13,50,-9),(13,50,9),1.8,1.8,'ti'); yaw=.15
    if n=='kellertreppe': [m.box((-40+i*14,4+(6-i)*11,0),(8,3+0*i,17),'zg1',r=.8) or m.box((-40+i*14,(6-i)*5.5+2,-1),(7,(6-i)*5.5+2,15),'zg2',r=.6) for i in range(7)]; m.box((-52,112,-6),(13,34,2),'li',r=.6); m.box((-52,112,-8),(16,37,2),'hz2',r=1); yaw=.15
    if n=='zuber': m.push((0,0,0)); m.poly([(-24,-24),(24,-24),(32,-2),(-32,-2)],0,17,'bh',bev=6,pat=lambda q:np.mod(q[...,0],8)<1.1,mat2='hz2'); m.box((0,-13,0),(29,1.8,18.6),'eg2',r=1.5); m.box((0,-1.4,0),(35,1.8,14),'hz',r=1); m.pop(); yaw=.12
    if n[:5]=='bohle': w=48 if n=='bohle' else 34; m.box((0,-3,0),(w,3,14),'em2',r=1.4,pat=lambda q:np.mod(q[...,0],9)<1,mat2='eg2'); [m.cap((x,-6,8),(x-6,-20,2),1.8,1.4,'kp') for x in(8-w,w-8)]; [m.cap((x,-6,10),(x,-11-R.uniform(0,6),10),1,.3,'wa') for x in(-14,9)]; yaw=.12
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten22(OUT):
    """22 Die Waschküche: Ziegelgewölbe, Rohre, ein Kellerfenster, in dem ein großes Auge vorbeischaut"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#14202e','#1c3040','#24404c','#2c4c52','#345456']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(22); U=lambda a,b:float(R.uniform(a,b))
    z=np.floor(y/9); zx=np.floor((x+(z%2)*11)/22); h=(np.sin(zx*127.1+z*311.7)*43758.5)%1; c*=(.86+.22*h)[...,None]; c[(np.mod(y,9)<1)|(np.mod(x+(z%2)*11,22)<1)]*=.74 # Ziegel
    for X in(0,160,320,480): d=np.hypot((x-X)/70,(y-150)/150); q=(np.abs(x-X)<16)|((np.abs(d-1.)<.0)); c[np.abs(x-X)<15]*=.66
    for X in(80,240,400): d=np.hypot((x-X)/80,(y-120)/112); q=(d>1)&(y<120); c[q]*=.6
    for sx,sy,r,k in((240,40,170,1.),(60,150,110,.5),(420,150,110,.5)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.05)/r,0,1)*6+by)/6; c+=g[...,None]*np.array([44,72,84],F)*k
    q=(np.abs(x-240)<46)&(np.abs(y-46)<20); c[q]=np.array([120,160,230],F); e=np.hypot((x-240)/38,(y-46)/17); c[q&(e<1)]=np.array([255,246,222],F); d=np.hypot(x-240,y-46); c[q&(d<14)]=np.array([200,140,80],F); c[q&(d<7)]=np.array([24,18,34],F); c[q&(np.hypot(x-244,y-42)<2.4)]=np.array([255,255,255],F) # das Auge am Fenster
    for X in(210,225,240,255,270): c[(np.abs(x-X)<1.3)&(np.abs(y-46)<20)]=np.array([18,20,34],F)
    q=((np.abs(x-240)<50)&(np.abs(y-46)<24))&~((np.abs(x-240)<46)&(np.abs(y-46)<20)); c[q]=np.array([20,26,40],F)
    k=(y>66)&(np.abs(x-240-(y-66)*.12)<46+(y-66)*.42); c[k]+=(np.array([30,46,60],F)*(1-np.clip((y-66)/160,0,1))[...,None])[k]
    c[y>206]=c[y>206]*.5
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel22.png')
    def ding(e,i):
        a=rgb(('#3c6a74','#1a2c3c')[e]); t=(.56,.4)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.15 if e else .85
        if i%4==0: # Maschinenstapel
            for j in range(2+i%3//2):
                for s in(-1,1): m.push((s*27*B,(4+j*56)*B,0)); m.box((0,27*B,0),(25*B,26*B,14),'em',r=3); m.ell((0,24*B,14),(16*B,16*B,3),'em2'); m.ell((0,24*B,15.6),(12.4*B,12.4*B,3),'ti' if (i+j+s)%3 else 'wa'); m.box((0,47*B,14),(22*B,3.4*B,1.4),'em2',r=.8); m.pop()
        elif i%4==1: X=70*B; m.cap((-X,150*B,0),(X,144*B,0),1.4,1.4,'pp2'); [anzug(m,(k-1.5)*36*B,(147-k)*B,c,1.15*B) for k,c in enumerate(('kr1','ww','kr3','kr4') if i%8==1 else ('kr2','ti','kr5','ww'))]
        elif i%4==2: m.cap((0,30*B,0),(0,120*B,0),32*B,32*B,'kp',pat=lambda q:np.mod(q[...,1],26)<2.4,mat2='gd2'); m.ell((0,88*B,31*B),(11*B,11*B,3),'pp'); m.box((0,36*B,31*B),(15*B,11*B,3),'ti',r=2); m.box((0,34*B,33*B),(10*B,5*B,1),'gelb',r=1.6); m.cap((14*B,140*B,0),(14*B,200*B,0),6*B,6*B,'gd2'); m.cap((-20*B,132*B,0),(-60*B,132*B,0),4*B,4*B,'eg2'); m.cap((-60*B,132*B,0),(-60*B,0,0),4*B,4*B,'eg2')
        else:
            [m.box((x_*B,58*B,0),(3*B,58*B,9),'hz2',r=1) for x_ in(-46,46)]; [m.box((0,(6+j*36)*B,0),(46*B,2.4*B,10),'hz',r=1) for j in range(4)]
            for j in range(3):
                for x_ in np.arange(-36,40,14): R.uniform()>.16 and (m.cap((x_*B,(12+j*36)*B,2),(x_*B,(22+j*36)*B,2),5.4*B,5.4*B,'li' if R.uniform()<.4 else 'gl'),m.cap((x_*B,(29+j*36)*B,2),(x_*B,(30+j*36)*B,2),4.6*B,4.6*B,'gd2'))
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,9),('mitte',205,7))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.22,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,24)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}22')
    m=_m(); [m.box((i*24+12,-2.6,-12+j*13),(11.6,2.6,6.2),('em2','eg2','em2')[(i*2+j*3)%3] if (i+j)%7 else 'wa',r=.8) for i in range(-1,21) for j in range(3)]; m.box((240,-8,14),(260,3,2),'zg2',r=1)
    for j in range(3): [m.box((i*30+(j%2)*15,-15-j*9,11),(14.2,4,4),('zg1','zg2')[(i*3+j*5)%4==0],r=1) for i in range(-1,18)]
    [m.box((X,-22,15),(17,9,2),'ti',r=1.4) or [m.cap((X+k*6,-30,17),(X+k*6,-14,17),1.1,1.1,'eg2') for k in range(-2,3)] for X in(84,324)]; m.box((240,-46,8),(260,5,6),'ti',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden22')
