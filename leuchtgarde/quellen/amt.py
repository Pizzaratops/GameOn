"""Region 4, das Amt für verlorenes Licht: Falenor, der Falter vor der Tür, Gegner aus Papier und Siegellack, Bauteile und Hintergründe."""
from px3 import *
from kolox import K,MATS,lines,neu
from prisma import scherbe,PM
import kulisse
pi=np.pi
AM={**PM,'pp':('#efe4c8',.15),'pp2':('#c8b48c',.15),'pp3':('#8e7a58',.1),'bl':('#5c6a62',.7),'bl2':('#3c4844',.6),'bl3':('#232c2c',.4),'ms':('#c89a4a',1.1),'ms2':('#7c5a2c',.9),'ho':('#6e4630',.3),'ho2':('#462c24',.2),'ho3':('#2a1a1c',.15),'wx':('#b8242c',1.2),'wx2':('#6e1220',.8),'ti':('#1a1c2c',.5),'la':('#ffd878',-1),'la2':('#a8ffb8',-1),'rt':('#ff4a4a',-1),'gl':('#9ab8a8',1.5),'ws':('#fff6dc',-1)}
def _m(): m=Model(dict(AM)); return m
def motte(schlag=0,tilt=.05,klaue=0,befallen=False):
    """Falenor, der große Nachtfalter; befallen heißt hier: im Dienst, grau und mit roten Siegeln verklebt. klaue: Beine greifen nach vorn"""
    m=K(); g=befallen; m.mats={**MATS,'f1':('#8c8478' if g else '#f0b048',.35),'f2':('#5a5450' if g else '#c0483c',.3),'f3':('#34302f' if g else '#5a1c3c',.3),'pz':('#c8bca4' if g else '#fff0d0',.1),'pz2':('#8a7f70' if g else '#e8b890',.1),'au':('#ff5a3a' if g else '#fff6c0',-1),'au2':('#1c1820' if g else '#ff8a4a',.4 if g else -1),'mg':('#b08a4a',1.1),'wx':('#c0242e',1.2),'wx2':('#700f1e',.8),'pp':('#efe4c8',.1)}; m.names=list(m.mats)
    m.push((0,0,0),rz(tilt)); m.ell((0,0,0),(1,1,1),'f2')
    # pelziger Leib
    m.ell((10,3,0),(17,15,14),'pz'); m.ell((4,1,0),(15,16.6,15.4),'pz2',pat=lambda q:np.sin(q[...,1]*1.3+q[...,0]*.5)*np.sin(q[...,2]*1.1)>.2,mat2='pz')
    for n in range(7): x=-9-n*7.4; m.ell((x,-2-n*n*.35,0),(6.6,11.6-n*1.15,11.4-n*1.15),'f1' if n%2 else 'f2'); m.ell((x-2,-2-n*n*.35,0),(2.2,12-n*1.15,11.8-n*1.15),'pz2')
    # Kopf mit Federfühlern
    m.ell((27,5,0),(10,9.4,9.6),'pz2'); m.box((33,1,0),(3,3,4),'f3',r=2)
    for s in(1,-1):
        m.ell((31,7,s*7),(5.6,6,4.6),'au',pat=lambda q:(np.mod(q[...,0]+q[...,1]*.4,3.4)<.6),mat2='au2')
        P=[v(30,13,s*4),v(38,25,s*9),v(41,38,s*15),v(39,50,s*21)]
        for a,b in zip(P,P[1:]): m.cap(tuple(a),tuple(b),1.7,1.2,'mg')
        for i in range(10): t=i/9*2.99; k=int(t); q=P[k]+(P[k+1]-P[k])*(t-k); L=11-abs(i-4)*1.2; [m.cap(tuple(q),tuple(q+v(sx*L*.8,L*.5,s*2)),1,.4,'f1') for sx in(1,-1)]
    # vier Flügel; auf den großen sitzt statt eines Auges ein Schlüsselloch
    loch=lambda cx,cy:(lambda q:(np.hypot(q[...,0]-cx,q[...,1]-cy-3)<5.2)|((np.abs(q[...,0]-cx)<2.2+(cy+3-q[...,1])*.22)&(q[...,1]<cy+3)&(q[...,1]>cy-11)))
    for s in(1,-1):
        m.push((8,8,s*8),rx(s*(pi/2-.18)-schlag*s*.66))
        m.poly([(12,-2),(26,22),(34,52),(36,82),(24,92),(8,84),(-10,64),(-20,36),(-12,4)],0,2,'f1',bev=3.4,pat=lambda q:np.abs(np.mod(np.hypot(q[...,0]-6,q[...,1]+6)+2*np.sin(q[...,0]*.5),23)-11)<2.6,mat2='f2')
        m.poly([(30,54),(36,82),(24,92),(8,84),(-10,64),(-6,62),(10,76),(22,80),(28,72)],0,2.7,'f3',bev=2); m.push((9,48,0)); m.ell((0,0,0),(14,16,3.6),'f3'); m.ell((0,0,0),(11.4,13,4.6),'pz',pat=loch(0,0),mat2='au'); m.pop()
        for k in range(4): m.cap((4,2,0),(26-k*12,74-k*9,0),2.9,1,'f2')
        m.pop(); m.push((-8,4,s*8),rx(s*(pi/2+.16)-schlag*s*.5))
        m.poly([(6,0),(4,30),(-6,56),(-22,66),(-34,58),(-30,44),(-42,34),(-34,14),(-14,-2)],-1,1.8,'f2',bev=3,pat=lambda q:np.abs(np.mod(np.hypot(q[...,0]+4,q[...,1]),17)-8)<1.8,mat2='f1'); m.poly([(-22,66),(-34,58),(-30,44),(-42,34),(-36,30),(-24,42),(-24,54),(-14,58)],-1,2.5,'f3',bev=2); m.ell((-14,34,0),(6,7,3.2),'au'); m.pop()
        for k in range(3): x=17-k*9; B=v(x+6+klaue*10,-17-klaue*2,s*14); m.cap((x,-8,s*8),tuple(B),3,2.4,'f3'); m.cap(tuple(B),tuple(B+v(3+klaue*11,-13+klaue*4,-s*3)),2.2,.5,'mg')
    if g: # rote Siegel und Zettel auf Brust und Rücken
        for x,y,z,a in((13,15,6,.2),(-14,9,8,-.3),(20,-6,10,.5)): m.push((x,y,z),rz(a)@rx(-.9 if y>0 else .3)); m.box((3,-7,0),(4,9,.9),'pp',r=.4); m.ell((0,0,1),(6,6,2.4),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.6)<.7,mat2='wx2'); m.pop()
    m.pop(); return m
# ---------- Gegner
def stempler(t,auf=0):
    """laufender Stempel; auf: -1 holt aus und streckt sich, 1 plattgedrückt am Boden"""
    m=_m(); a=max(0,-auf); b=max(0,auf); y=16+a*16-b*12; w=(t!=0)
    for s in(1,-1): g=t+(s>0)*pi; f=v(np.cos(g)*8*w,max(0,np.sin(g))*6*w,s*11); m.cap((0,y+2,s*9),tuple(f+v(0,3,0)),3.4,2.8,'bl3'); m.ell(tuple(f+v(3,2.6,0)),(7,3,4.6),'ti')
    m.push((0,y,0),rz(a*.12-b*.05)); m.box((0,6,0),(19,6,17),'ms2',r=2); m.box((0,-.4,0),(17.4,1.8,15.6),'rt' if b or a else 'wx',r=.8); m.box((0,14,0),(15,3,13),'ms',r=1.6)
    m.box((0,30-b*3,0),(10,14,10),'ho',r=3,pat=lambda q:np.mod(q[...,1],9)<1,mat2='ho2'); m.ell((0,48-b*5,0),(14,10,14),'ho2'); m.ell((0,53-b*5,0),(10,6,10),'ho'); m.box((10,33-b*3,0),(1.6,5.6,8),'pp',r=.6)
    for s in(1,-1): m.ell((12,35-b*3,s*3.8),(1.4,2.2,1.8),'ti'); m.cap((2,24,s*11),(9+a*3,16+a*24,s*18),2.6,2.2,'bl2'); m.ell((9+a*3,16+a*24,s*18),(4,4,4),'pp')
    m.box((11.6,40-b*3,0),(.8,1,7),'ti',r=.3); m.pop(); return m
def akte(t,auf=0):
    """fliegende Akte; auf: weit geöffnet, Blätter lösen sich"""
    m=_m(); w=(.5+.5*np.sin(t))*(1-auf)+auf*1.15; m.push((0,0,0),rz(.25))
    for s in(1,-1):
        m.push((0,0,s*1.6),rx(s*(.28+w*.8))); m.poly([(-19,0),(19,0),(19,27),(4,27),(1,31),(-10,31),(-12,27),(-19,27)],0,1.3,'ms2' if s>0 else 'pp3',bev=.8); m.box((1,14,-s*2),(15,11.6,.8),'pp',r=.3,pat=lambda q:(np.mod(q[...,1],4)<1)&(np.abs(q[...,0])<11),mat2='pp3'); m.box((3,15,-s*3.4),(13,10,.7),'pp',r=.3); m.pop()
    m.cap((-19,0,0),(19,0,0),2.6,2.6,'ho2'); m.ell((12,2,0),(4,4,5),'wx'); [m.ell((18,3,s*3),(2,2.4,2),'rt') for s in(1,-1)]; m.cap((-19,1,0),(-29,-8,0),1.2,.6,'wx'); m.cap((-19,1,0),(-26,-14,2),1.2,.6,'wx'); m.pop(); return m
def schreiber(t,auf=0):
    """Schreiber ohne Gesicht mit einer Feder als Lanze; auf: -1 ausgeholt, 1 zugestochen"""
    m=_m(); w=(t!=0); a=max(0,-auf); b=max(0,auf)
    for s in(1,-1): g=t+(s>0)*pi; f=v(np.cos(g)*11*w+(b*9 if s>0 else -b*8),max(0,np.sin(g))*7*w,s*5); m.cap((0,32,s*4),tuple(f*.5+v(4,17,s*2.4)),4,3.2,'ti'); m.cap(tuple(f*.5+v(4,17,s*2.4)),tuple(f+v(0,4,0)),3.2,2.6,'ti'); m.ell(tuple(f+v(3,2.4,0)),(6,2.6,3.4),'ho3')
    m.push((0,32,0),rz(-.12-b*.3+a*.22)); m.poly([(-7,-6),(7,-6),(9,14),(6,28),(-6,28),(-9,12)],0,7.4,'bl2',bev=4,pat=lambda q:np.mod(q[...,2]+20,4)<.7,mat2='bl3'); m.poly([(5,10),(9.6,12),(7.4,27),(3,27)],0,4,'pp',bev=1); m.poly([(8,12),(10.4,14),(8.4,26),(7,26)],0,1.3,'wx',bev=.6); [m.poly([(-12,-10),(-2,-6),(-4,4),(-10,2)],s*5,1,'bl3',bev=1) for s in(1,-1)]
    m.cap((1,28,0),(1,33,0),3,3,'pp2'); m.push((2,41,0),rz(-.05)); m.ell((0,0,0),(8.4,10,8),'pp'); m.box((-1,7.4,0),(9,2,8.6),'ti',r=1); m.box((-1,12,0),(6.4,4.6,6.4),'ti',r=2); m.box((8,0,0),(.8,.8,5),'pp3',r=.3); m.box((7.6,-4,0),(.8,.6,3),'pp3',r=.3); m.pop()
    h=v(12+b*15-a*13,14+a*7-b*2,9); m.cap((1,22,8),tuple((v(1,22,8)+h)/2+v(-1,-5,2)),3.2,2.8,'bl'); m.cap(tuple((v(1,22,8)+h)/2+v(-1,-5,2)),tuple(h),2.8,2.4,'bl'); m.ell(tuple(h),(3,3,3),'pp'); m.cap((1,22,-8),(9+b*8-a*8,14+a*4,-3),3,2.4,'bl2')
    m.push(tuple(h),rz(-.1+a*.3+b*.38)); m.cap((-22,0,0),(24,0,0),1.3,1.1,'ms'); m.poly([(24,-3.4),(30,-3.4),(42,0),(30,3.4),(24,3.4)],0,1.3,'gl',bev=1.4); m.poly([(-20,0),(-30,-8),(-46,-7),(-52,0),(-44,6),(-28,5)],0,1,'pp',bev=1,pat=lambda q:np.mod(q[...,0]+np.abs(q[...,1])*.8,5)<.9,mat2='pp2'); m.pop(); m.pop(); return m
def siegel(t,auf=0):
    """rollendes Wachssiegel; auf: aufgeheizt und tropfend"""
    m=_m(); m.push((0,20,0),rz(-t)); n=22; P=[((19+1.6*np.sin(i*2.3))*np.cos(i*2*pi/n),(19+1.6*np.sin(i*2.3))*np.sin(i*2*pi/n)) for i in range(n)]
    m.poly(P,0,7,'wx',bev=4); 
    for s in(1,-1): m.push((0,0,s*6)); m.ell((0,0,0),(14,14,2.6),'wx2' if not auf else 'rt'); m.ell((0,0,s*1.6),(11,11,2.4),'wx'); m.poly([(-3,-7),(3,-7),(1.8,1),(4.4,4),(2.4,8),(-2.4,8),(-4.4,4),(-1.8,1)],s*3,1.5,'rt',bev=.8); m.pop()
    m.pop(); return m
# ---------- Bauteile
PROPS=['schrank','schrank2','schrank3','aktenturm','aktenturm2','schalter','tuer','tuer2','uhr','bank','leuchte','nummer','regalplatte','regalplatte2','papierfeder','papierfeder2','stempelarm','rohr','gestell','leiter','blatt','archivtisch']
def prop(n):
    m=_m(); yaw=.35; w=34 if n[-1]=='2' else 48; R=np.random.default_rng(sum(map(ord,n)))
    def lade(x,y,b,h,z,auf=0,mat='bl'): # eine Schublade mit Griff und Schild
        m.box((x,y,z+auf),(b,h,1.6+auf),mat,r=1); m.box((x,y+h*.3,z+auf*2+2),(b*.42,h*.2,.7),'pp',r=.3); m.box((x,y-h*.32,z+auf*2+2.6),(b*.3,1,1.2),'ms',r=.5)
        if auf: [m.box((x+U,y+h*.7,z+auf*1.3),(1.2,h*.6,auf*.7),('pp','pp2','ms2')[i%3],r=.3) for i,U in enumerate(np.linspace(-b*.75,b*.75,7))]
    def schrank(x,b,etagen,h,offen=(),neig=0):
        m.push((x,0,0),rz(neig)); m.box((0,etagen*h+2,0),(b,etagen*h+2,12),'bl2',r=2); [lade(0,h+3+i*2*h,b-2.4,h-1.4,12,7 if i in offen else 0,'bl' if (i+len(offen))%2 else 'bl2') for i in range(etagen)]; m.box((0,etagen*2*h+5,0),(b+2,2,13.4),'bl3',r=1); m.pop()
    if n=='schrank': schrank(-20,18,6,13,(3,)); schrank(20,18,5,13,(1,)); m.box((20,142,0),(12,4,9),'pp',r=1); m.box((18,150,0),(10,3.4,8),'ms2',r=1)
    if n=='schrank2': schrank(0,21,4,13,(2,0),.05); [m.box((R.uniform(-3,3)-5,113+i*5,0),(13,2.3,9),('pp','ms2','pp2','wx2')[i%4],r=.7) for i in range(6)]
    if n=='schrank3': [schrank(x,14,e,12,o,k) for x,e,o,k in((-32,8,(5,),0),(0,9,(2,6),0),(32,7,(),0))]
    if n[:9]=='aktenturm':
        H_=26 if n=='aktenturm' else 14
        for i in range(H_): q=np.sin(i*.37)*5+R.uniform(-2.4,2.4); m.push((q,3+i*5,0),ry(R.uniform(-.35,.35))); m.box((0,0,0),(18+R.uniform(-3,3),2.4,12),('pp','ms2','pp2','bl','pp','wx2')[int(R.integers(6))],r=.7); m.pop()
        if n[-1]=='2': [m.push((x,4+k*5,6),ry(a)) and (m.box((0,0,0),(15,2.3,10),c,r=.6),m.pop()) for x,k,a,c in((30,0,.4,'pp'),(31,1,-.2,'ms2'),(-29,0,.2,'pp2'))]
    if n=='schalter':
        m.box((0,20,0),(58,20,13),'ho',r=2,pat=lambda q:np.mod(q[...,0]+60,24)<1.2,mat2='ho3'); m.box((0,42,2),(62,2.6,17),'ho2',r=1.2); [m.box((x,76,-2),(3,34,3),'ms2',r=1) for x in(-56,0,56)]; m.box((0,110,-2),(62,6,6),'ho2',r=2); m.box((0,122,-2),(30,7,3),'ti',r=1); [m.box((x,122,2),(2.2,4.4,1),'rt',r=.4) for x in(-14,-5,5,14)]
        for x in(-28,28): m.box((x,78,-4),(25,29,1),'gl',r=.6,pat=lambda q:np.mod(q[...,0]*.7+q[...,1],34)<6,mat2='ws'); m.box((x,58,-2),(25,1.2,3),'ms2',r=.5)
        m.cap((36,45,6),(36,58,6),1.2,1.2,'ms'); m.ell((36,60,8),(10,4,6),'la2'); m.box((-26,47,8),(9,2.6,7),'pp',r=.6)
    if n in('tuer','tuer2'):
        h=58; m.box((0,h+2,-4),(33,h+5,4),'ho3',r=2); m.box((0,h,0),(26,h,3),'ti' if n=='tuer' else 'ws',r=1)
        m.push((-26,0,2),ry(0 if n=='tuer' else -1.05)); m.box((26,h,0),(26,h-1,2.6),'ho',r=1); [m.box((26,y,2.6),(18,q,1.2),'ho2',r=1.4) for y,q in((30,20),(86,20))]; m.box((26,86,4),(12,6,.9),'ms',r=.6); m.ell((46,54,5),(3,3,3),'ms'); m.box((46,47,3.4),(1.4,2.6,.6),'ti',r=.3); m.pop(); m.box((0,124,0),(14,6,3),'pp',r=1); m.box((0,124,3),(8,1.4,.8),'ti',r=.3); yaw=.2
    if n=='uhr': m.cap((0,0,0),(0,92,0),3.4,2.6,'bl3'); m.box((0,3,0),(12,3,9),'bl3',r=1.4); m.ell((0,110,0),(22,22,6),'ms2'); m.ell((0,110,3),(18.4,18.4,5),'pp'); [m.push((np.sin(a)*14,110+np.cos(a)*14,7.4),rz(-a)) and (m.box((0,0,0),(1,2.4,.8),'ti',r=.3),m.pop()) for a in np.arange(13)*2*pi/13]; m.ell((0,110,8),(2,2,1.4),'wx'); yaw=.2 # dreizehn Striche, keine Zeiger
    if n=='bank': [m.box((0,y,z),(52,2.4,5),'ho',r=1) for y,z in((22,0),(23,9))]; [m.box((0,y,-6),(52,4,1.6),'ho',r=1) for y in(36,47)]; [m.box((x,12,3),(2,12,8),'bl3',r=1) for x in(-42,0,42)]; m.push((-22,24,8)); m.box((0,8,0),(9,8,4),'ho2',r=2); m.cap((-4,17,0),(4,17,0),1,1,'ms'); m.pop(); m.ell((24,30,4),(9,3,9),'ti'); m.box((24,34,4),(6,5,6),'ti',r=2)
    if n=='leuchte': m.box((0,3,0),(9,3,9),'bl3',r=1.4); m.cap((0,4,0),(0,118,0),2.2,1.8,'ms2'); m.cap((0,118,0),(20,126,0),1.8,1.6,'ms2'); m.push((22,121,0)); m.poly([(-13,-6),(13,-6),(6,5),(-6,5)],0,11,'bl',bev=4); m.ell((0,-7,0),(9,3.4,8),'la'); m.pop()
    if n=='nummer': m.cap((0,0,0),(0,60,0),2.6,2.2,'bl3'); m.box((0,3,0),(10,3,8),'bl3',r=1.4); m.box((0,78,0),(30,18,5),'ti',r=2.4); m.box((0,78,4),(26,14,2),'bl3',r=1.4); [m.box((x+dx,78+dy,6.4),(a,b,.8),'rt',r=.4) for x,S in((-9,'bc'),(9,'acdefg')) for k,(dx,dy,a,b) in dict(a=(0,9,4.6,1.2),b=(5,4.6,1.2,4),c=(5,-4.6,1.2,4),d=(0,-9,4.6,1.2),e=(-5,-4.6,1.2,4),f=(-5,4.6,1.2,4),g=(0,0,4.6,1.2)).items() if k in S]; yaw=.15
    if n[:11]=='regalplatte':
        m.box((0,-3,0),(w,3,15),'ho',r=1.4); m.box((0,-12,-1),(w-3,8,12),'bl2',r=1.6); K_=3 if w==48 else 2; [lade(-w+3+(2*i+1)*(w-3)/K_,-12,(w-3)/K_-1.6,6.4,11.4) for i in range(K_)]; yaw=.2
    if n[:11]=='papierfeder':
        h=17 if n[-1]!='2' else 27; m.box((0,2.4,0),(27,2.4,15),'bl3',r=1.4); [m.push((R.uniform(-1.5,1.5),6+k*(h-8)/6,0),ry(R.uniform(-.1,.1))) and (m.box((0,0,0),(21,1.3 if n[-1]!='2' else 2,12),('pp','pp2')[k%2],r=.6),m.pop()) for k in range(7)]; m.box((0,h+1,0),(24,2,13.4),'wx',r=1); m.box((0,h+3.2,0),(8,.8,5),'ms',r=.4)
    if n=='stempelarm': m.cap((0,22,0),(0,60,0),6,6,'ms2',pat=lambda q:np.mod(q[...,1],8)<1.2,mat2='ti'); m.ell((0,20,0),(16,9,14),'ho2'); m.box((0,8,0),(11,10,11),'ho',r=3); m.box((0,-4,0),(27,5,17),'ms',r=2); m.box((0,-11,0),(25,2.4,15.4),'rt',r=1); yaw=.2
    if n=='rohr': [m.cap((x,0,0),(x,134,0),6.4,6.4,'ms2',pat=lambda q:np.mod(q[...,1],33)<4,mat2='ms') for x in(-9,9)]; m.box((0,42,4),(20,13,9),'bl2',r=3); m.ell((0,42,12),(9,9,4),'ti'); m.box((0,62,4),(12,4,8),'ms',r=1); m.ell((14,53,12),(2.4,2.4,2),'rt')
    if n=='gestell':
        for x in(-46,0,46): m.box((x,74,-4),(2.4,74,11),'ho2',r=1)
        for j in range(5): m.box((0,2+j*36,-4),(48,2,12),'ho2',r=.8); [m.box((x,(2+j*36)+13+h_/2-6,-2),(2.7,8+h_/2,9),('wx2','ms2','bl','pp2','ho','bl2')[int(R.integers(6))],r=.7) for x in np.arange(-40,42,6.2) for h_ in [R.uniform(0,9)] if j<4 and R.uniform()>.13]
        yaw=.2
    if n=='leiter': m.push((0,0,0),rz(-.16)); [m.cap((x,0,4),(x,150,4),2.2,2,'ho') for x in(-10,10)]; [m.cap((-10,14+k*17,4),(10,14+k*17,4),1.6,1.6,'ho2') for k in range(8)]; m.pop()
    if n=='blatt': m.box((0,0,0),(8,10,.8),'pp',r=.3,pat=lambda q:(np.mod(q[...,1]+1,4)<1)&(np.abs(q[...,0])<5.6),mat2='pp3'); yaw=0
    if n=='archivtisch': m.box((0,34,0),(48,3,17),'ho',r=1.4); [m.box((x,16,0),(4,16,13),'ho2',r=1.4) for x in(-40,40)]; [m.push((-24+k*3,39+k*4,0),ry(.1*(k%3-1))) and (m.box((0,0,0),(15,1.8,11),'ms2' if k%2 else 'pp',r=.6),m.pop()) for k in range(9)]; m.push((20,38,4),ry(-.2)); m.box((0,0,0),(15,1.6,12),'wx2',r=.6); m.box((0,2.2,0),(13,.8,10.4),'ws',r=.3); m.pop(); m.cap((2,37,-6),(2,56,-6),1.2,1.2,'ms'); m.ell((4,59,-4),(11,5,8),'la2')
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten(OUT,n):
    """16 Das Amt für verlorenes Licht: ein Schacht ohne Decke, dahinter Schränke bis zum Horizont"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#0a1014','#152024','#28362f','#4e5638','#86783f']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(16); U=lambda a,b:float(R.uniform(a,b))
    # ferne Stockwerke mit Lichtern, die in der Tiefe zusammenlaufen
    for j in range(15):
        yy=int(18+j*15.5+j*j*.08); c[yy:yy+1]=c[yy:yy+1]*.55; c[yy+1:yy+2]=c[yy+1:yy+2]*1.16
        for i in range(60):
            if R.uniform()<.42: a=int(U(0,474)); h=c[yy-7:yy-3,a:a+3]; c[yy-7:yy-3,a:a+3]=np.array([255,214,120] if R.uniform()<.8 else [168,255,184],F)*U(.35,.85)+h*.2
    for sx,sy,r in((120,26,120),(330,-10,170),(430,120,80)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.1)/r,0,1)*4+by)/4; c+=g[...,None]*np.array([40,38,16],F)
    for a,b in((196,30),(362,18)): g=(np.abs(x-a-(y-130)*.12)<b+y*.12)*np.clip(1-y/290,0,1); g=np.floor(g*4+by)/4; c+=g[...,None]*np.array([34,34,18],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel16.png')
    tint=('#4a5a48','#20302e')
    def ding(e,i):
        a=rgb(tint[e]); t=(.62,.5)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1 if e else .8
        for j in range(2 if e else 3):
            b=U(15,24)*B; h=U(110,190)*B*(1 if e else .92); X=(j-1)*44*B+U(-5,5); k=U(-.03,.03)*(1 if i%3 else 2.4); o=int(U(2,8))
            m.push((X,-8,-j*6),rz(k)); m.box((0,h/2,0),(b,h/2,12*B),'bl2' if (i+j)%2 else 'bl',r=2,pat=lambda q,b=b:(np.mod(q[...,1],19*B)<1.5)|(np.abs(q[...,0])<.8)*(b>20*B),mat2='bl3'); [m.box((s*b*.48 if b>20*B else 0,q*19*B-h/2*0+10*B,12*B),(b*.2,1.4*B,1.2),'ms',r=.4) for q in range(int(h/(19*B))) for s in((-1,1) if b>20*B else (0,))]; m.box((0,o*19*B+10*B,16*B),(b*.8,8*B,7*B),'bl',r=1); m.box((0,o*19*B+19*B,15*B),(b*.7,3*B,5*B),'pp',r=.6)
            if (i+j)%2: [m.box((U(-3,3),h+3*B+q*5*B,0),(b*.7,2.2*B,8*B),'pp' if q%2 else 'ms2',r=.6) for q in range(int(U(2,7)))]
            m.pop()
        if i%3==1: m.cap((52*B,0,10),(52*B,150*B,10),1.6*B,1.6*B,'ms2'); m.ell((52*B,152*B,10),(8*B,5*B,7*B),'la')
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,11),('mitte',205,8))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.3,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,30)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}16')
    m=_m(); [m.box((i*40+20,-5,0),(19.6,5,13),'pp3' if i%2 else 'bl',r=1,pat=lambda q,i=i:(np.abs(q[...,2])<.6)|(np.abs(q[...,0]-i*40-20)<.6),mat2='bl3') for i in range(12)]
    for j in range(3):
        for i in range(-1,14): X=i*40+(20 if j%2 else 0)+10; m.box((X,-17-j*13,2),(18.6,5.7,8),('bl2','bl3','bl3')[j],r=1.2); m.box((X,-15.4-j*13,10.4),(6,2,.7),'pp3',r=.3); m.box((X,-20.4-j*13,10.8),(4.6,.8,1),'ms2',r=.4)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden16')
def amtlich(OUT,k):
    """Fahle Figuren im Dienst des Amts: Papiergrau mit rotem Siegel"""
    im=Image.open(OUT+k+'.png').convert('RGBA'); a=np.array(im).astype(F); r,g,b=a[...,0],a[...,1],a[...,2]; t=(.35*r+.5*g+.15*b)[...,None]/255; rot=(r>g*1.5)&(r>140)
    P0,P1,P2=np.array([20,24,26]),np.array([112,118,100]),np.array([246,236,208]); neu_=np.where(t<.45,P0+(P1-P0)*t/.45,P1+(P2-P1)*(t-.45)/.55); glut=np.stack([np.clip(r+20,0,255),g*.55,b*.45],-1)
    a[...,:3]=np.where(rot[...,None],glut,neu_); Image.fromarray(np.clip(a,0,255).astype(np.uint8)).quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'_a.png')
