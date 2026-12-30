"""Region 4, das Amt für verlorenes Licht: Falenor, der Falter vor der Tür, Gegner aus Papier und Siegellack, Bauteile und Hintergründe."""
from px3 import *
from kolox import K,MATS,lines,neu
from prisma import scherbe,PM
import kulisse
pi=np.pi
AM={**PM,'sa':('#d8bc90',.1),'sa2':('#a88a68',.1),'bt':('#3a4ad0',.8),'gelb':('#e8b830',.6),'gelb2':('#a87818',.4),'kr1':('#ff4a4a',1.6),'kr2':('#2ad8c0',1.6),'kr3':('#b060ff',1.6),'kr4':('#ffb030',1.6),'kr5':('#7affb0',1.6),'pp':('#efe4c8',.15),'pp2':('#c8b48c',.15),'pp3':('#8e7a58',.1),'bl':('#5c6a62',.7),'bl2':('#3c4844',.6),'bl3':('#232c2c',.4),'ms':('#c89a4a',1.1),'ms2':('#7c5a2c',.9),'ho':('#6e4630',.3),'ho2':('#462c24',.2),'ho3':('#2a1a1c',.15),'wx':('#b8242c',1.2),'wx2':('#6e1220',.8),'ti':('#1a1c2c',.5),'la':('#ffd878',-1),'la2':('#a8ffb8',-1),'rt':('#ff4a4a',-1),'gl':('#9ab8a8',1.5),'ws':('#fff6dc',-1)}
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
def taube(t,auf=0):
    """Brieftaube aus gefaltetem Papier; auf: lässt den Brief los"""
    m=_m(); f=np.sin(t); m.push((0,0,0),rz(.12+auf*.2)); m.poly([(22,2),(10,8),(-6,7),(-20,2),(-8,-6),(8,-6)],0,5.4,'pp',bev=5); m.poly([(20,4),(28,2),(20,-1)],0,2,'ms',bev=1.6); m.ell((17,4,0),(5.6,5.4,5),'pp'); [m.ell((20,5.6,s*4),(1.6,1.6,1.4),'rt') for s in(1,-1)]
    m.poly([(-16,3),(-34,10),(-38,2),(-32,-4)],0,1.4,'pp2',bev=1.4); m.box((2,7,0),(5,1.2,5.6),'wx',r=.6)
    for s in(1,-1): m.push((4,5,s*3),rx(s*(pi/2-.2)-s*f*.8)); m.poly([(9,0),(12,16),(2,34),(-8,40),(-10,22),(-12,4)],0,1.1,'pp',bev=2,pat=lambda q:np.abs(q[...,0]*.9+q[...,1]*.36-6)<.7,mat2='pp3'); m.poly([(2,34),(-8,40),(-10,30)],0,1.4,'bl',bev=1); m.pop()
    if auf<.9: m.push((3,-13-auf*8,0),rz(auf*.5)); m.box((0,0,0),(10,6.6,1.2),'ws' if auf else 'pp',r=.4); m.poly([(-9,6),(9,6),(0,-1)],1.2,.7,'pp2',bev=.5); m.ell((0,0,2),(2.2,2.2,1),'wx'); m.pop()
    m.pop(); return m
def paket(t,auf=0):
    """Paket auf Beinen; auf: -1 geduckt mit offenem Deckel, 1 springt und schnappt"""
    m=_m(); w=(t!=0); a=max(0,-auf); b=max(0,auf); y=17-a*7+b*5
    for s in(1,-1):
        for x in(-10,10): g=t+(s>0)*pi+(x>0)*pi*.5; f=v(x+np.cos(g)*5*w-b*7,max(0,np.sin(g))*5*w+b*4,s*11); m.cap((x*.8,y-6,s*9),tuple(f+v(0,2,0)),2.4,1.8,'ho3'); m.ell(tuple(f+v(1.6,1.6,0)),(4,2,3),'ti')
    m.push((0,y+8,0),rz(b*.22)); m.box((0,0,0),(20,14,17),'ms2',r=1.6,pat=lambda q:(np.abs(q[...,2])<2.2)|(np.abs(q[...,0]+2)<1.6),mat2='pp2'); m.box((20.4,-3,-3),(.7,5,6),'pp',r=.3,pat=lambda q:(np.mod(q[...,1],3)<.9)&(q[...,2]<1),mat2='ti'); m.box((20.6,4,8),(.7,3,3),'wx',r=.3)
    o=max(a,b); m.push((-20,14,0),rz(o*.75)); m.box((20,2,0),(21,2.4,18),'ms2',r=1.2,pat=lambda q:np.abs(q[...,2])<2.2,mat2='pp2'); o>.2 and [m.cap((30-i*0,0,-14+i*5.6),(34,-6,-14+i*5.6),2,.3,'pp') for i in range(6)]; m.pop()
    if o>.2: m.box((0,13,0),(17,1.6,14),'ti',r=.6); [m.ell((12,17,s*5),(2.8,3.4,2.8),'rt') for s in(1,-1)]; [m.cap((20,13,-14+i*5.6),(22,19,-14+i*5.6),2,.3,'pp') for i in range(6)]
    m.pop(); return m
def laeufer(lauf=0,hieb=0,neig=0,schlaff=0,lang=0,befallen=False):
    """Skolendor, der Tausendfüßer der Rohrpost. hieb: -1 aufgebäumt, 1 nach vorn gestoßen; lang: gestreckt im Rohr"""
    m=K(); g=befallen; m.mats={**MATS,'t':('#a08a5c' if g else '#12a3a4',.7),'t2':('#5a4a34' if g else '#0c4a68',.5),'gt':('#ff5a3a' if g else '#b8ff5a',-1),'ms':('#c89a4a',1.1),'pp':('#efe4c8',.1),'wx':('#c0242e',1.2),'ti':('#1a1c2c',.5)}; m.names=list(m.mats)
    m.push((0,0,0),rz(neig)); hoch=(1-lang)*(1-schlaff); N=13
    # Rückenlinie von hinten nach vorn
    P=[]
    for i in range(N):
        u=i/(N-1); x=-78+u*118; y=-26+7*np.sin(i*.9+lauf)*(1-lang)*.5; r=float(np.interp(u,(.5,1),(0,1)))**1.4*hoch
        x+=r*stufe(hieb,-34,-6,34); y+=r*stufe(hieb,62,40,14); P.append(v(x,y+lang*26,0))
    for i in range(N):
        q=P[i]; e=unit(P[min(N-1,i+1)]-P[max(0,i-1)]); w=float(np.arctan2(e[1],e[0])); R_=9+5*np.sin(pi*min(1,(i+2)/N*.86)); m.push(tuple(q),rz(w))
        m.ell((0,0,0),(8.4,R_*.72,R_),'t2'); m.poly([(-7,2),(-5,R_*.86),(4,R_*.92),(8.6,R_*.5),(7,0)],0,R_*1.08,'t' if i%2 else 't2',bev=R_*.7,pat=lambda p:np.abs(p[...,2])<1.4,mat2='gt'); m.box((1,R_*.8,0),(1.4,1,R_*.5),'ms',r=.5)
        if i<N-1:
            for s in(1,-1):
                a=lauf*1.+i*.95+(s>0)*.5; hebt=max(0,np.sin(a))*(lauf!=0); vor=np.cos(a)*7*(lauf!=0); bo=-34-q[1] if q[1]<-8 and not lang else -20; c,si=np.cos(w),np.sin(w); fx,fy=(vor*c+bo*si,-vor*si+bo*c) if q[1]<-8 and not lang else (7+vor*.5,-15)
                m.cap((0,-1,s*R_*.8),(vor*.5,6,s*(R_+12)),2.7,2.1,'t2'); m.cap((vor*.5,6,s*(R_+12)),(fx,fy+hebt*7,s*(R_+19)),2.1,.5,'gt' if i%4==1 else 'ms')
        if g and i in(3,6,9): m.box((1,R_*.95,R_*.3),(5,.9,5),'pp',r=.3); m.ell((2,R_*1.02,R_*.3),(2.6,1.2,2.6),'wx')
        m.pop()
    for s in(1,-1): m.cap(tuple(P[0]+v(-6,2,s*4)),tuple(P[0]+v(-26,12,s*13)),2.6,.5,'t'); m.cap(tuple(P[0]+v(-26,12,s*13)),tuple(P[0]+v(-34,8,s*15)),1.2,.2,'gt')
    # Kopf mit Fühlern und Giftklauen
    m.push(tuple(P[-1]+v(9,2,0)),rz(stufe(hieb,.35,-.05,-.12)*(1-schlaff)-.5*schlaff)); m.ell((3,0,0),(13,9.6,12.6),'t'); m.poly([(-6,4),(2,10),(13,7),(16,1),(4,3)],0,10,'t2',bev=5); m.box((14.4,-2,0),(2.4,3,6),'k',r=1.4)
    for s in(1,-1):
        m.ell((11,4,s*7.6),(4.4,3.6,3.6),'gt'); A=v(12,7,s*4); B=A+v(16,17,s*9); C_=B+v(20,-3,s*7); m.cap(tuple(A),tuple(B),1.6,1.2,'ms'); m.cap(tuple(B),tuple(C_),1.2,.4,'gt')
        z=stufe(hieb,8,3,0); m.cap((6,-6,s*9),(19,-9,s*(12+z*.5)),4,3.2,'t2'); m.cap((19,-9,s*(12+z*.5)),(31,-12,s*(3+z)),3.2,.4,'w')
    m.pop()
    if g: # Paketschnur um den Leib
        for i in(2,5,8): q=P[i]; m.push(tuple((P[i]+P[i+1])/2)); m.ell((0,0,0),(1.4,13,15),'wx'); m.pop()
    m.pop(); return m
def fangarm(m,q,w,g,n,L,r,k,mat,nap,sp=None):
    """Fangarm aus n Gliedern: Start q, Anfangswinkel w in der Ebene aus g und oben, k(i) krümmt; gibt Spitze und Richtung zurück"""
    q=np.asarray(q,F); u=v(0,1,0); d=v(1,0,0)
    for i in range(n):
        d=unit(g*float(np.cos(w))+u*float(np.sin(w))); e=q+d*L; a=1-i/n; b=1-(i+1)/n; m.cap(tuple(q),tuple(e),r*a**.8+1.1,r*b**.8+1.1,mat if i%3 or not sp else sp)
        if i%1==0 and nap: c=np.cross(d,np.cross(u,g)); m.ell(tuple(e+unit(c)*(r*b**.8*.62)*(1 if c[1]<0 or True else -1)),(1.5+2*b,)*3,nap)
        q=e; w+=k(i)
    return q,d
def krake(schlag=0,tilt=.05,klaue=0,befallen=False):
    """Tintaron, der Krake der Schreibstube: vorn halten zwei Arme Federn. klaue: die vorderen Arme strecken sich nach vorn"""
    m=K(); g=befallen; m.mats={**MATS,'a':('#4a4a62' if g else '#8a48f0',.9),'b':('#25263a' if g else '#43208a',.7),'n':('#b8ac90' if g else '#ffc4ee',.3),'gp':('#ff5a3a' if g else '#ff7ae0',-1),'au':('#efe4c8' if g else '#fff2b0',-1 if not g else .3),'ti':('#0e1022',1.5),'ms':('#d8a448',1.2),'pp':('#efe4c8',.1),'pp2':('#a89674',.1),'wx':('#c0242e',1.2)}; m.names=list(m.mats)
    fleck=lambda q:(np.sin(q[...,0]*.42+1)*np.sin(q[...,1]*.38)*np.sin(q[...,2]*.4+.6))>.36
    m.push((0,0,0),rz(tilt)); f=1+schlag*.05
    # Mantel: ein großer, nach hinten geneigter Kopfsack
    m.push((-9,25,0),rz(.42)); m.ell((0,17,0),(23*f,33/f,21*f),'a',pat=fleck,mat2='gp' if not g else 'ti'); m.ell((2,-6,0),(19.5,17,19),'a',pat=fleck,mat2='b'); [(m.push((-4,24,s*17),rx(s*.95)),m.poly([(-13,-6),(-4,-4),(8,-6),(12,8),(0,19),(-15,12)],0,2.2,'b',bev=3),m.pop()) for s in(1,-1)]; m.pop()
    m.ell((7,8,0),(19,14,17),'a'); m.ell((14,2,0),(11,8,11),'b')
    for s in(1,-1): # Augen mit waagerechtem Schlitz
        m.ell((15,14,s*12),(7.6,7.4,5.4),'b'); m.ell((18,14.4,s*13.6),(5.6,5.6,4.6),'au',pat=lambda q:np.abs(q[...,1]-14.4)<1.5,mat2='ti'); m.push((17,20,s*13),rz(-.42 if g else -.1)); m.box((0,0,0),(7,1.9,5),'b',r=1.4); m.pop()
    m.cap((9,5,14),(15,4,21),4.4,3.4,'b'); m.ell((16,4,22),(1.6,2.6,2.6),'ti') # Trichter
    H=[]
    for i in range(8):
        s=1 if i%2 else -1; j=i//2; a=(-.15,.62,1.75,2.7)[j]; d=v(np.cos(a),0,s*max(.3,np.sin(a))); d=unit(d); ph=schlag*1.0; w0=(-.95,-.8,-.9,-1.)[j]+ph*.34; o=(-1 if j%2 else 1)
        if j==0: w0=-.55+klaue*.62+schlag*.12; kr=lambda i,s=s:(.24-klaue*.27 if i<4 else -.02+klaue*.06) if s>0 else (.3-klaue*.3 if i<4 else -.08+klaue*.1); n,L,r=9,8.4,6.4
        else: kr=lambda i,j=j,ph=ph:(.02-ph*.1) if i<3 else (.2+ph*.12+.05*j); n,L,r=9,8.,7.4-j*.5
        q,e=fangarm(m,v(3-j*4,-3,0)+d*9,w0,d,n,L,r,kr,'a','n','b'); 
        if j==0: H.append((q,e,s))
    for q,e,s in H: # Schreibfedern
        A=q-e*6; k=unit(e*.55+v(0,-.7,0)*(1-max(0,klaue)*.8)+v(0,.5*max(0,-klaue),0)); m.push(tuple(A),achse_x(k)); m.cap((-14,0,0),(15,0,0),1.6,1.6,'ms'); m.poly([(15,-3.2),(21,-3.6),(33,0),(21,3.6),(15,3.2)],0,1.4,'w',bev=1.2,pat=lambda p:np.abs(p[...,1])<.6,mat2='ti'); m.poly([(-10,0),(-18,7),(-34,9),(-46,3),(-38,-5),(-20,-5)],0,1.1,'pp',bev=1.2,pat=lambda p:np.mod(p[...,0]+np.abs(p[...,1])*.8,5)<1,mat2='pp2'); m.ell((33,0,0),(2.6,2.6,2.6),'ti' if g else 'gp'); m.pop()
    if g: # Aktenbänder und Siegel um den Mantel
        for y,r in((30,24.5),(44,20)): m.push((-9,25,0),rz(.42)); m.ell((0,y-22,0),(r+.6,2.6,r-1),'pp',pat=lambda q:np.mod(q[...,0]+q[...,2],9)<1.4,mat2='pp2'); m.pop()
        for x,y,z in((8,32,17),(-10,52,14)): m.push((x,y,z),ry(.3)); m.ell((0,0,0),(6,6,3),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.6)<.7,mat2='ti'); m.box((2,-9,-1),(3.6,6,.8),'pp',r=.4); m.pop()
    m.pop(); return m
def achse_x(x): # Rahmen, dessen x-Achse in Richtung x zeigt
    x=unit(x); z=unit(np.cross(x,v(0,1,0)) if abs(float(x[1]))<.98 else v(0,0,1)); return np.stack([x,np.cross(z,x),z],1).astype(F)
def feder(t,auf=0):
    """Schreibfeder, die von selbst schreibt; auf: -1 aufgerichtet, 1 Spitze voraus gestürzt"""
    m=_m(); a=max(0,-auf); b=max(0,auf); m.push((0,0,0),rz(-.95+np.sin(t)*.12+a*.75-b*.42)@rx(np.sin(t)*.3))
    m.cap((-12,0,0),(18,0,0),1.9,2.2,'ms'); m.box((16,0,0),(2.6,3,3),'ti',r=1); m.poly([(18,-4.4),(26,-5),(41,0),(26,5),(18,4.4)],0,1.7,'gl',bev=1.6,pat=lambda q:(np.abs(q[...,1])<.7)|(np.hypot(q[...,0]-26,q[...,1])<1.7),mat2='ti'); m.ell((41,0,0),(3,3,3),'rt' if a or b else 'ti')
    P=[(-6,1),(-14,10),(-30,15),(-48,14),(-61,5),(-54,1),(-59,-5),(-46,-7),(-40,-11),(-24,-9),(-12,-5)]; m.poly(P,0,1.5,'pp',bev=1.6,pat=lambda q:np.mod(q[...,0]*.9+np.abs(q[...,1])*.9,6)<1,mat2='pp2'); m.cap((-6,0,0),(-56,3,0),1.5,.5,'ms'); m.poly([(-44,13),(-48,14),(-61,5),(-54,1),(-59,-5),(-48,-6)],0,1.9,'bl2',bev=1.4)
    for s in(1,-1): m.ell((8,1.6,s*2.8),(3,3,1.8),'ws'); m.ell((9.6,1.2,s*3.8),(1.5,1.7,1.3),'rt')
    m.pop(); return m
def klecks(t,auf=0):
    """Tintenklecks; auf: -1 breit geduckt, 1 lang gestreckt im Sprung"""
    m=_m(); m.mats['ti2']=('#26305e',1.4); m.names=list(m.mats); a=max(0,-auf); b=max(0,auf); q=np.sin(t)*.12; h=17*(1+q-a*.38+b*.35); w=19*(1-q*.8+a*.3-b*.2)
    m.ell((0,h*.86,0),(w,h,w*.86),'ti2'); m.ell((-3,h*.4,0),(w*1.12,h*.46,w),'ti'); [m.ell((np.cos(i*1.26+t*.4)*w*1.05,2.4,np.sin(i*1.26+t*.4)*w*.9),(5.4+i%2*2,3,5),'ti') for i in range(5)]
    [m.cap((x*w*.5,h*1.5,z),(x*w*.8,h*(1.95+b*.2)+k,z*1.4),3.2,1,'ti2') for x,z,k in((-.7,5,4),(.1,-6,7),(-.2,3,9))]; m.ell((w*.4,h*1.42,w*.4),(3.6,3,2),'gl')
    for s in(1,-1): m.ell((w*.72,h*1.02,s*6.4),(4.4,5.4-a*2,4),'ws'); m.ell((w*.72+3.2,h*1.,s*6.9),(2,2.8-a,2),'rt')
    m.box((w*.86,h*.52,0),(2.4,1.4+b*4,7),'rt' if b else 'ti',r=1); return m
def tipper(t,auf=0):
    """Schreibmaschine auf Beinen; auf: -1 die Hebel heben sich, 1 sie schlagen an"""
    m=_m(); a=max(0,-auf); b=max(0,auf); w=(t!=0)
    for s in(1,-1):
        for x in(-13,0,13): g=t+(s>0)*pi+(x==0)*pi; f=v(x*1.3+np.cos(g)*6*w,max(0,np.sin(g))*6*w,s*22); k=v(x*1.15,22,s*20); m.cap((x*.8,14,s*12),tuple(k),2.6,2.2,'ms2'); m.cap(tuple(k),tuple(f),2.2,1.1,'bl3')
    m.push((0,18-a*2,0),rz(a*.1-b*.06)); m.poly([(-20,-6),(20,-6),(25,1),(6,9),(3,18),(-17,20),(-22,8)],0,17,'bl2',bev=4); m.box((-7,14,0),(9,2,15),'ms',r=1)
    for r in range(3): [m.cap((22-r*6,4+r*2.7,z),(22.6-r*6,6.6+r*2.7-(b*2 if (z+r)%2>1 else 0),z),2.1,2.3,'pp') for z in np.arange(-12,13,6)]
    for i in range(7): z=(i-3)*3.6; q=(.25+a*1.15 if i%2 else .25+a*.5)+b*1.7; m.cap((1,14,z),(1+np.cos(q)*13,14+np.sin(q)*13,z*.5),1.1,.9,'gl'); m.box((1+np.cos(q)*14,14+np.sin(q)*14,z*.5),(1.6,2,1.6),'ms',r=.5)
    m.cap((-11,23,-22),(-11,23,22),5.6,5.6,'ti'); m.cap((-11,23,-26),(-11,23,-21),3,3.6,'ms'); m.cap((-11,23,26),(-11,23,21),3,3.6,'ms'); m.push((-13,28,0),rz(.16)); m.box((0,13,0),(1,16,15),'pp',r=.4,pat=lambda q:(np.mod(q[...,1],5)<1.2)&(np.abs(q[...,2])<11),mat2='ti'); m.pop()
    for s in(1,-1): m.ell((8,21,s*8),(4,4.6,4),'ws'); m.ell((11,21,s*8.6),(1.9,2.6,2.2),'rt')
    m.pop(); return m
def schubfach(m,b,h,mat,mat2='ms',schild='pp'): # eine Schublade, zeigt nach +z
    m.box((0,0,0),(b,h,2.4),mat,r=1.2); m.box((0,h*.3,2.6),(b*.5,h*.24,.8),schild,r=.3); m.box((0,-h*.34,3.2),(b*.34,1.1,1.5),mat2,r=.5)
def kroete(lauf=0,hieb=0,neig=0,zu=0,kreis=0,befallen=False):
    """Testugor, die Schildkröte aus Aktenschränken. befallen trägt sie eine Richterperücke; zu: in den Panzer gezogen, kreis: Drehung als Kreisel"""
    m=K(); g=befallen; m.mats={**MATS,'o':('#7a6a4c' if g else '#f0a41c',.7),'o2':('#3e3428' if g else '#96480f',.5),'pl':('#8c7c5c' if g else '#ffc85a',.5),'go':('#ff4a3a' if g else '#5ae8ff',-1),'ho':('#5c3828',.4),'ms':('#d8a448',1.2),'pp':('#efe4c8',.1),'pe':('#f4f0e6',.1),'pe2':('#c4bcae',.1),'wx':('#c0242e',1.2),'ti':('#1a1c2c',.5)}; m.names=list(m.mats); f=1-zu
    m.push((0,0,0),rz(neig)@ry(kreis)); a=max(0,-hieb); b=max(0,hieb)
    m.push((-4,2,0),rz(a*.42*f-b*.12*f)); m.ell((0,-4,0),(43,11,33),'o2'); m.ell((0,0,0),(46,6,36),'pl',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*3.2,1.)<.12,mat2='ms') # Rand
    m.ell((0,3,0),(40,31,31),'o',pat=lambda q:(np.mod(q[...,0]+4,22)<1.6)|(np.abs(np.abs(q[...,2])-13)<.8),mat2='o2')
    for x,y,t in((-24,18,.72),(-2,31.4,.04),(20,20,-.66)): # Schubladen im Panzer
        for s in(1,-1): m.push((x,y-8,s*(21 if x else 18.6)),rz(t)@rx(-s*.75)@(ry(0) if s>0 else ry(pi))); schubfach(m,8.6,6.4,'o2' if x else 'ho'); m.pop()
        m.push((x,y+(1.4 if x else 2),0),rz(t)@rx(-pi/2)); schubfach(m,8.4,9,'ho' if x else 'o2'); m.pop()
    if not zu: m.push((-14,27,12),rz(.5)@rx(-.8)); m.box((0,0,4),(7,5.4,6),'ho',r=1); [m.box((-5+i*2.4,5,5),(.8,5,4),('pp','pe2')[i%2],r=.3) for i in range(5)]; m.pop()
    if g: # Aktenband und Siegel über dem Panzer
        m.push((-4,4,0),rx(0)); m.ell((0,0,0),(3,32.4,32.4),'pp',pat=lambda q:np.mod(q[...,2]+q[...,1],10)<1.6,mat2='pe2'); m.pop(); m.push((1,20,25),rx(-.6)); m.ell((0,0,0),(8,8,3),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-4.6)<.8,mat2='ti'); m.box((2,-11,-1),(4,7,.8),'pp',r=.4); m.pop()
    m.pop()
    if zu<.9: # Kopf, Beine und Hammerschwanz
        hx=40*f+a*4+b*15; hy=6+a*24-b*9; m.cap((26,0,0),(hx+4,hy+2,0),10,9,'o2',pat=lines(0,5,1.2),mat2='o'); m.push((hx+14,hy+5,0),rz(a*.3-b*.2))
        m.ell((0,0,0),(14,11,11),'o'); m.poly([(4,-9),(12,-8),(21,-2),(22,4),(12,7),(2,6)],0,8,'o2',bev=5); m.poly([(16,4),(24,1),(25,-7),(18,-4)],0,5,'pl',bev=3); m.push((5,-7,0),rz(-.12-.5*max(a,b))); m.box((8,-2,0),(9,2,6),'o2',r=1.4); m.pop()
        for s in(1,-1): m.ell((9,5,s*8.4),(4,3.6,2.8),'go'); m.push((9,9,s*8.6),rz(-.35 if g else .1)); m.box((0,0,0),(5.4,1.6,3),'o2',r=1); m.pop()
        if g: # Perücke
            m.ell((-3,8,0),(13,8,12),'pe'); [m.ell((-3-i*3.4,6-i*6.4,s*(12-i*.4)),(4.6,3.8,4),'pe' if i%2 else 'pe2') for s in(1,-1) for i in range(4)]; [m.ell((x,14-abs(x+3)*.24,z),(3.6,3,3.6),'pe2' if (i+j)%2 else 'pe') for i,x in enumerate((-11,-5,1,7)) for j,z in enumerate((-6,0,6))]
        m.pop()
        for s in(1,-1):
            for v_,x0 in((1,22),(0,-24)):
                q=lauf+(s>0)*pi+(v_*pi); w=(lauf!=0); F_=v(x0+np.cos(q)*8*w+v_*(a*12+b*6),-27+max(0,np.sin(q))*7*w+v_*a*(26 if s>0 else 14),s*25); m.cap((x0*.86,-5,s*21),tuple(F_+v(-1,5,0)),10,9,'o',pat=lambda q:np.mod(q[...,1]*1.3+q[...,0],7)<1.4,mat2='o2'); m.box(tuple(F_+v(2,0,0)),(10,4.6,8.6),'o2',r=3); [m.cap(tuple(F_+v(11,-1,j*5)),tuple(F_+v(16,-3.4,j*5)),2.2,.6,'pe2') for j in(-1,0,1)]
        T=v(-44,-2,0); E=T+v(-19,10+a*9-b*4,0); m.cap(tuple(T),tuple(E),6,4.4,'o2',pat=lines(0,5,1.3),mat2='o'); m.push(tuple(E),rz(.55+a*.3)); m.cap((0,-9,0),(0,9,0),7.4,7.4,'ho'); [m.cap((0,y-1.4,0),(0,y+1.4,0),8,8,'ms') for y in(-7,7)]; m.pop()
    else: [m.box((x,-6,0),(3,4,16),'ti',r=1) for x in(37,-41)]; [m.ell((39,-4,s*6),(2,2,2.4),'go') for s in(1,-1)]
    m.pop(); return m
def hammer(t,auf=0):
    """Richterhammer auf Beinen; auf: -1 lehnt sich weit zurück, 1 schlägt mit dem Kopf auf den Boden"""
    m=_m(); a=max(0,-auf); b=max(0,auf); w=(t!=0)
    for s in(1,-1): g=t+(s>0)*pi; F_=v(np.cos(g)*9*w,max(0,np.sin(g))*6*w,s*7); m.cap((0,14,s*4),tuple(F_+v(0,3,0)),3,2.6,'ho3'); m.ell(tuple(F_+v(3,2.4,0)),(6.4,2.8,4.2),'ti')
    m.push((0,13,0),rz(a*.62-b*1.32)); m.cap((0,0,0),(0,38,0),4.4,3.6,'ho',pat=lines(1,9,1.4),mat2='ms'); m.push((0,47,0)); m.cap((-15,0,0),(15,0,0),12.4,12.4,'ho'); [(m.cap((x-1.6,0,0),(x+1.6,0,0),13.4,13.4,'ms')) for x in(-12,12)]; m.cap((-24,0,0),(-20,0,0),10,11,'ho2'); m.cap((22,0,0),(26,0,0),11,10,'ho2')
    for s in(1,-1): m.ell((3,3,s*11.4),(4.6,4.6,2.6),'ws'); m.ell((5,2.6,s*13.2),(2,2.4,1.4),'rt'); m.push((3,8,s*12.4),rz(-.3)); m.box((0,0,0),(5.4,1.4,1.6),'ho3',r=.7); m.pop()
    m.pop(); [m.cap((0,24,s*3),(8+a*4,18+a*10,s*13),2.2,1.8,'ho3') or m.ell((8+a*4,18+a*10,s*13),(3,3,3),'pp') for s in(1,-1)]; m.pop(); return m
def paragraf(t,auf=0):
    """Ein Paragrafenzeichen als fliegende Schlange; auf: gestreckt zum Biss"""
    m=_m(); P=[]; n=26
    for i in range(n):
        u=i/(n-1); w=u*2*pi*1.0; y=25-50*u; x=11*np.sin(u*4*pi+.5)*(1-.0*u); z=6*np.cos(u*4*pi+.5); k=1-auf*.75; P.append(v(x*k+auf*(25-y)*-.8+np.sin(t+u*7)*2.4,y*(1-auf*.7),z*k))
    for i in range(n-1): q=1-abs(i/(n-2)-.45)*1.1; m.cap(tuple(P[i]),tuple(P[i+1]),2+4*q,2+4*q,'ms' if i%4 else 'ms2')
    h=P[0]; m.push(tuple(h+v(3,2,0)),rz(-.1)); m.ell((2,0,0),(8,6,6.4),'ms'); m.box((8,-2.4-auf*1.6,0),(4,1.3,4.4),'ms2',r=.8); [m.ell((5,3,s*4),(2.4,2.2,1.8),'rt') for s in(1,-1)]; [m.cap((10,-1,s*2.6),(11,-6,s*2.6),1,.2,'ws') for s in(1,-1)]; m.cap((10,-1,0),(17+auf*5,-1.6,0),.8,.5,'wx'); m.pop()
    e=P[-1]; m.cap(tuple(e),tuple(e+v(-7,-4,0)),2.4,.4,'ms2'); return m
def fessel(t,auf=0):
    """Eisenkugel mit Kette und Maul; auf: offenes Maul"""
    m=_m(); m.push((0,19,0),rz(-t)); m.ell((0,0,0),(18,18,18),'bl3',pat=lambda q:np.abs(q[...,2])<1.4,mat2='ms2'); [m.cap(tuple(v(np.cos(a),np.sin(a),0)*16),tuple(v(np.cos(a),np.sin(a),0)*23),4,1,'bl') for a in np.arange(8)*pi/4]; m.pop()
    m.push((0,19,0),rz(auf*.3)); m.box((15,-5-auf*3,0),(5,2+auf*5,10),'ti',r=1.6); [m.cap((18,-1+auf*2,z),(19,-5,z),1.7,.3,'pp') for z in(-7,-2.4,2.4,7)]; auf and [m.cap((18,-13,z),(19,-8,z),1.7,.3,'pp') for z in(-5,0,5)]; [m.ell((13,8,s*7),(4,3.6,3.4),'ws') for s in(1,-1)]; [m.ell((16,7.6,s*7.6),(1.8,2,1.8),'rt') for s in(1,-1)]; m.pop()
    q=v(-15,30,0)
    for i in range(5): e=q+v(-7,np.sin(t*2+i)*2-3-i*.6,0); m.push(tuple((q+e)/2),rx(pi/2*(i%2))); m.ell((0,0,0),(5.4,3.4,1.5),'bl'); m.ell((0,0,0),(2.8,1.4,2),'ti'); m.pop(); q=e
    return m
def pinsel(m,A,E,r,mat,spitz): # Schweif, der in einen Pinsel ausläuft
    d=unit(np.asarray(E,F)-np.asarray(A,F)); E=np.asarray(E,F); m.push(tuple(E),achse_x(d)); m.cap((-3,0,0),(6,0,0),r*1.02,r*1.12,'ms'); m.cap((6,0,0),(17,0,0),r*1.2,r*1.0,mat); m.cap((17,0,0),(33,0,0),r*1.0,.5,spitz); m.pop()
def fuchs(lauf=0,hieb=0,neig=0,faecher=1.,befallen=False):
    """Volparon, der neunschwänzige Fuchs: jeder Schweif ist ein Pinsel. befallen: voller Tinte und verklebt; hieb: -1 geduckt mit gespreiztem Fächer, 1 gestreckter Satz"""
    m=K(); g=befallen; m.mats={**MATS,'s':('#5a649a' if g else '#eef2f8',.6),'s2':('#343c70' if g else '#5a7a9a',.5),'s3':('#1e2450' if g else '#c4d2e2',.4),'gn':('#ff5a4a' if g else '#52ff9e',-1),'tn':('#2a38c8' if g else '#34d886',.7),'ms':('#c89a4a',1.1),'pp':('#efe4c8',.1),'wx':('#c0242e',1.2),'wx2':('#700f1e',.8),'ti':('#14162c',.5)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); m.push((0,0,0),rz(neig+a*.12-b*.1))
    for n in range(9): # neun Schweife im Fächer
        u=(n-4)/4; z=(1 if n%2 else -1)*(3+abs(n-4)*1.6); w=pi*.80+u*(.62+.2*a)*faecher-b*.28*(1-u*.4)+.05*np.sin(lauf*2+n*1.3)*(lauf!=0); q=v(-25,5,z*.5); L=6.6-abs(u)*.6+(n%2)*.5
        for i in range(8): w2=w+(i-2.5)*(.085*(1-u)-.03)*(1-b*.5)+.09*np.sin(i*.9+n+lauf*2); e=q+v(np.cos(w2)*L,np.sin(w2)*L,z*.24); r=3.1+3.5*np.sin(min(1,(i+1)/7)*pi*.62); m.cap(tuple(q),tuple(e),r-.4,r,'s' if (n+i)%4 else 's3',pat=lambda p:np.mod(p[...,0]*.7+p[...,1],8)<1.2,mat2='s2'); p0=q; q=e
        pinsel(m,p0,q,5.4,'s3','tn')
    m.ell((0,0,0),(29,14.6,14),'s',pat=lambda q:(q[...,1]<-7),mat2='s3'); m.ell((15,4,0),(16,16,15),'s'); m.ell((-18,0,0),(15,15,14),'s')
    m.poly([(28,17),(16,20),(2,15),(-12,15),(-26,13),(-14,8),(2,8),(16,10)],0,9,'s2',bev=5); m.ell((25,-3,0),(9,14,10),'s3') # Rückenplatte und Brustfell
    for n in range(4): m.push((18-n*12,15.6-n*.6,0),rz(.5)); m.poly([(-4,0),(4,0),(-5,12-n)],0,2.4,'ms',bev=1.8); m.pop()
    m.push((36+b*7-a*3,16-a*7+b*2,0),rz(-.1-b*.1+a*.05)); m.cap((-12,-8,0),(0,0,0),10,9,'s'); m.ell((2,3,0),(11.6,10.4,10.6),'s'); m.poly([(5,7),(16,3),(29,-3),(28,-7),(14,-8),(4,-5)],0,5.4,'s3',bev=4); m.poly([(-2,12),(12,8),(27,-1),(12,4),(2,6)],0,3.4,'s2',bev=2.4); m.ell((29,-3.4,0),(2.4,2.2,2.6),'ti')
    m.push((8,-7,0),rz(-.1-.5*max(a*.6,b))); m.box((8,-1.6,0),(8,1.8,3.8),'s2',r=1.4); [m.cap((14,-.4,s*2.6),(14.6,2.6,s*2.6),1.2,.2,'pp') for s in(1,-1)]; m.pop()
    for s in(1,-1):
        m.push((12,5,s*7.6),rz(-.3)); m.box((0,0,0),(4.6,1.6,1.8),'gn',r=1); m.pop(); m.push((-2,10,s*6.4),rx(s*.32)@rz(.24+a*.5)); m.poly([(-6,0),(6,0),(3,14),(-4,25)],0,2.6,'s',bev=3); m.poly([(-3,2),(3.4,2),(1.4,11),(-3,19)],s*1.6,1.8,'tn',bev=1.6); m.pop(); m.cap((0,-4,s*9),(-7,-9,s*15),3.4,.8,'s3')
    if g: m.push((9,13.4,0),rx(-pi/2)); m.ell((-9,0,0),(5,5,1.8),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-2.8)<.6,mat2='ti'); m.pop()
    m.pop()
    for s in(1,-1): # Läufe
        for x0,ph in((17,0),(-20,pi)):
            t=lauf+ph+(s>0)*pi*.75; o=(lauf!=0); fx=x0+np.cos(t)*12*o+(b*(20 if x0>0 else -14))+a*(6 if x0>0 else 4); fy=-34+max(0,np.sin(t))*9*o+b*(12 if x0>0 else 4)+a*0; k=v(x0+(4 if x0>0 else -7)+np.cos(t)*5*o+b*(9 if x0>0 else -8),-16+b*5,s*11.6); m.ell((x0,-4,s*9),(9.4,11,6.4),'s'); m.cap((x0,-7,s*10),tuple(k),6.2,4.8,'s'); f=v(fx,fy,s*11.6); m.cap(tuple(k),tuple(f+v(-2,3,0)),4.6,3.8,'s2'); m.ell(tuple(f+v(1.6,0,0)),(7.4,3.8,5),'s3'); [m.cap(tuple(f+v(6,-.6,j*2.6)),tuple(f+v(11.4,-2.6,j*2.8)),1.3,.3,'ti') for j in(-1,0,1)]; m.cap(tuple(f+v(-2,5,0)),tuple(f+v(-2,7.6,0)),5,5,'ms')
    if g:
        for x,w in((-8,.24),(7,-.2)): m.push((x,0,0),rz(w)); m.ell((0,1,0),(2.6,15.8,15.6),'pp',pat=lambda q:np.mod(q[...,1]*1.1+q[...,2],8)<1.3,mat2='ti'); m.pop()
        m.push((9,3,15.4),rx(-.1)); m.ell((0,0,0),(6.4,6.4,2.4),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.8)<.7,mat2='ti'); m.box((2,-9,-.6),(3,6,.7),'pp',r=.4); m.pop()
    m.pop(); return m
def tuerling(t,auf=0):
    """Eine Tür auf zwei Beinen; auf: 0 geschlossen bis 1 weit offen, dahinter ein Rachen"""
    m=_m(); w=(t!=0); o=max(0,auf)
    for s in(1,-1): g=t+(s>0)*pi; F_=v(np.cos(g)*8*w,max(0,np.sin(g))*6*w,s*11); m.cap((0,14,s*9),tuple(F_+v(0,3,0)),4,3.4,'ho3'); m.ell(tuple(F_+v(3.4,2.6,0)),(8,3,5),'ti')
    m.push((0,12,0),ry(.8)@rz(.05*np.sin(t)*w-.06*o)); m.box((-19,33,0),(3,35,4.4),'ho2',r=1); m.box((19,33,0),(3,35,4.4),'ho2',r=1); m.box((0,68,0),(23,3.4,5.4),'ho',r=1.2); m.box((0,1,0),(22,2.4,5),'ho',r=1); m.box((0,34,-2.6),(17,33,1),'ti',r=.6)
    if o: m.ell((0,30,-1),(13,24,1.6),'wx2'); [m.cap((x,60-abs(x)*.3,0),(x*.94,49-abs(x)*.2,2),2.8,.3,'ws') for x in(-13,-6.5,0,6.5,13)]; [m.cap((x,6,0),(x*.94,15,2),2.8,.3,'ws') for x in(-10,-3.4,3.4,10)]; m.push((0,14,1),rx(1.1)); m.cap((0,0,0),(3,20,0),5,3.6,'wx'); m.pop()
    m.push((16,34,1),ry(2.0*o)); m.box((-16,0,0),(16,32,2.2),'bl',r=1); [m.box((-16,y,2.2),(11.4,10.6,1),'bl2',r=1) for y in(-14,13)]; m.ell((-28,-1,3.4),(2.4,2.4,2.2),'ms'); m.box((-16,18,3.4),(7,3.4,.8),'pp',r=.3); [m.ell((-16+s*5.4,8.6,3.6),(3.4,2.4+(.9 if o else 0),1.4),'la') for s in(1,-1)]; [m.ell((-16+s*5.4+1,8.4,4.8),(1.1,1.6,.8),'ti') for s in(1,-1)]; m.pop(); m.pop(); return m
def moewe(schlag=0,sturz=0):
    """Eine aus einem Formular gefaltete Möwe"""
    m=_m(); m.push((0,24,0),rz(-sturz*.95)); m.poly([(24,3),(10,8),(-10,5),(-26,8),(-14,-3),(4,-6),(14,-2)],0,3,'pp',bev=2.4,pat=lambda q:np.mod(q[...,1]*1.+q[...,0]*.1,4)<.7,mat2='pp3'); m.poly([(24,3),(12,7),(12,0)],0,3.8,'pp2',bev=1.6); m.poly([(24,3.6),(33,1),(23,.6)],0,1.6,'wx',bev=1); [m.ell((17,4.4,s*3.2),(1.7,1.7,1.2),'rt') for s in(1,-1)]
    for s in(1,-1):
        w=schlag*(1-sturz)*.8+.2-sturz*.1; m.push((1,4,s*2),rx(s*(pi/2-w))); m.poly([(10,0),(5,17),(-3,20),(-12,2)],0,1.1,'pp2',bev=.8,pat=lambda q:np.mod(q[...,1],5)<.8,mat2='pp3'); m.push((1,18,0),rx(-s*(.5+schlag*.4)*(1-sturz)-s*sturz*.2)); m.poly([(4,0),(-6-sturz*14,27-sturz*4),(-6,0)],0,.9,'pp',bev=.7); m.pop(); m.pop()
    m.pop(); return m
def koffer(t,auf=0):
    """Einsiedlerkrebs, der in einem Koffer wohnt; auf: 1 klappt den Deckel auf, -1 ganz verkrochen"""
    m=_m(); w=(t!=0); z=max(0,-auf); o=max(0,auf); m.push((0,14-z*7,0),rz(.06*np.sin(t)*w))
    if z<.9:
        for s in(1,-1):
            for i,x in enumerate((-7,3,12)): g=t*2+i*2.1+(s>0)*pi; q=v(x+4+np.cos(g)*4*w,-14+max(0,np.sin(g))*4*w,s*20); m.cap((x,-3,s*9),(x+2,3,s*16),3,2.6,'wx'); m.cap((x+2,3,s*16),tuple(q),2.6,.6,'wx2')
            m.cap((10,-1,s*8),(22,2,s*12),3.4,3,'wx'); m.push((26,5+o*7,s*12),rz(.4+o*.5)); m.poly([(-6,-4),(-3,5),(8,8),(16,3),(7,2),(15,-4),(4,-7)],0,3.4,'wx',bev=2.6); m.pop(); m.cap((14,4,s*3.4),(19,13,s*4.4),1.3,1.3,'wx2'); m.ell((19.6,14.6,s*4.4),(3,3,2.8),'ws'); m.ell((21.6,14.4,s*4.6),(1.3,1.7,1.6),'ti')
    m.push((-7,9,0),rz(.16)); m.box((0,0,0),(21,13,14),'ho',r=2.6); [m.box((x,0,0),(1.8,13.6,14.6),'ho2',r=1) for x in(-12,12)]; [m.box((x,1,14.4),(2.6,3,1),'ms',r=.6) for x in(-12,12)]; m.box((-1,-3,14.3),(6,3.6,.6),'pp',r=.3); m.box((3,5,14.3),(3,3,.6),'wx',r=.3)
    m.push((-20,13,0),rz(o*1.05)); m.box((20,2.6,0),(21.4,3,14.4),'ho',r=2); m.box((20,6.6,0),(6,1.6,2),'ho3',r=1.2); o and m.box((22,-1,0),(17,1,12),'pp2',r=.6); m.pop(); m.pop(); m.pop(); return m
# ---------- Bauteile
PROPS=['schrank','schrank2','schrank3','aktenturm','aktenturm2','schalter','tuer','tuer2','uhr','bank','leuchte','nummer','regalplatte','regalplatte2','papierfeder','papierfeder2','stempelarm','rohr','gestell','leiter','blatt','archivtisch','rohrmund','rohrsaeule','paketberg','paketberg2','sortierer','briefkasten','sackwagen','waage','pult','pult2','tintenfass','federstaender','schreibmaschine','papierrolle','bogenlampe','tropfrohr','buchwand','richterpult','zeugenstand','kaefig','asservate','justitia','saeule','baenke','glocke','schale','schale2','strandtuer','strandtuer2','boot','sandburg','liegestuhl','staender','steine','steg','kissen','planke','planke2','fernrohr','flasche']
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
    if n=='rohrmund': m.box((0,3,0),(30,3,16),'bl3',r=1.4); [m.cap((x,0,0),(x,112,0),4,4,'ms2',pat=lambda q:np.mod(q[...,1],28)<4,mat2='ms') for x in(-22,22)]; m.cap((0,86,0),(0,250,0),17,17,'ms2',pat=lambda q:np.mod(q[...,1],30)<5,mat2='ms'); m.cap((0,78,0),(0,88,0),24,19,'ms'); m.ell((0,74,0),(20,3,20),'ti'); m.box((0,104,19),(12,7,2),'pp',r=.6); m.box((0,104,21),(8,1.4,.7),'wx',r=.3); [m.ell((x,82,17),(2.4,2.4,2),'la') for x in(-11,11)]; yaw=.15
    if n=='rohrsaeule': m.cap((0,-4,0),(0,240,0),17,17,'ms2',pat=lambda q:np.mod(q[...,1],30)<5,mat2='ms'); m.box((0,60,16),(8,20,2.6),'gl',r=2); m.box((0,62,18),(5,7,1),'pp',r=.5); yaw=.15
    if n[:9]=='paketberg':
        S_=((-26,0,20,14),(16,0,22,17),(-10,28,18,12),(22,34,14,10),(-6,52,13,9),(18,54,10,8)) if n=='paketberg' else ((-8,0,20,13),(12,26,13,9),(-14,26,11,8))
        for i,(x,y,b,h) in enumerate(S_): m.push((x,y+h,0),ry(R.uniform(-.4,.4))); m.box((0,0,0),(b,h,b*.7),('ms2','pp3','ho','ms2')[i%4],r=1.4,pat=lambda q:(np.abs(q[...,2])<1.8)|(np.abs(q[...,0])<1.4),mat2='pp2'); m.box((b*.45,h*.3,b*.72),(b*.36,h*.34,.6),'pp',r=.3); i%2 and m.box((-b*.5,h*.4,b*.72),(3,3,.6),'wx',r=.3); m.pop()
    if n=='sortierer':
        m.box((0,64,-4),(62,64,10),'ho2',r=2); [m.box((-50+i*20,20+j*22,5),(8.6,9.4,4),'ti',r=1) for i in range(6) for j in range(5)]; [m.box((-50+i*20+U,17+j*22+2,9.4),(6.4,5,.9),('pp','pp2','ms2','bl')[int(R.integers(4))],r=.3) for i in range(6) for j in range(5) for U in R.uniform(-2,2,1) if R.uniform()>.25]; m.box((0,132,-2),(66,4,13),'ho',r=1.4); yaw=.2
    if n=='briefkasten': m.cap((0,0,0),(0,40,0),4,4,'bl3'); m.box((0,3,0),(12,3,10),'bl3',r=1.4); m.box((0,62,0),(20,25,14),'ms',r=5); m.box((0,78,13.6),(13,2,1.6),'ti',r=.6); m.box((0,60,14),(11,7,.8),'pp',r=.4); m.push((3,82,15),rz(.4)); m.box((0,0,0),(9,6,.8),'pp',r=.3); m.pop(); m.push((-8,46,14),rz(-.2)); m.box((0,0,2),(8,5.4,.8),'pp2',r=.3); m.pop()
    if n=='sackwagen': [m.ell((0,8,s*12),(8,8,2.4),'ti') for s in(1,-1)]; m.push((0,8,0),rz(.32)); [m.cap((0,0,s*9),(0,86,s*9),2,2,'bl') for s in(1,-1)]; m.box((14,0,0),(15,1.6,11),'bl',r=.8); [m.box((13,14+i*25,0),(13-i,11.6,12),('ms2','pp3','ho')[i],r=1.2,pat=lambda q:np.abs(q[...,2])<1.7,mat2='pp2') for i in range(3)]; m.pop()
    if n=='waage': m.box((0,14,0),(26,14,14),'bl2',r=3); m.box((0,30,0),(30,2.4,17),'ms',r=1); m.cap((-20,28,-8),(-20,70,-8),2.6,2.6,'bl'); m.ell((-20,78,-6),(15,15,5),'ms2'); m.ell((-20,78,-1),(12,12,3),'pp'); m.push((-20,78,3),rz(-1.9)); m.box((0,5,0),(1,6,.7),'wx',r=.3); m.pop(); m.box((8,42,0),(12,9,10),'ms2',r=1.2,pat=lambda q:np.abs(q[...,2])<1.7,mat2='pp2')
    if n in('pult','pult2'):
        [m.box((x,17,z),(3,17,3),'ho2',r=1) for x in(-30,30) for z in(-9,9)]; m.box((0,30,0),(35,5,15),'ho',r=1.6); m.push((0,41,0),rx(.3)); m.box((0,0,0),(35,2,17),'ho',r=1); m.box((-6,2.4,1),(15,.8,11),'pp',r=.3,pat=lambda q:(np.mod(q[...,2],4)<1)&(np.abs(q[...,0]+6)<12),mat2='ti'); m.pop(); m.box((26,50,-9),(5,5,5),'ti',r=2); m.cap((26,54,-9),(33,76,-9),.9,.7,'ms'); m.poly([(30,62),(36,70),(40,86),(36,92),(31,80)],-9,1,'pp',bev=1)
        if n[-1]=='2': m.push((-22,46,-4)); [m.box((R.uniform(-1,1),2+k*4,0),(10,1.8,8),('pp','wx2','ms2','pp2')[k%4],r=.6) for k in range(7)]; m.pop()
        else: m.box((-46,14,2),(10,2.4,10),'ho2',r=1); [m.box((-46+x,7,z+2),(1.6,7,1.6),'ho3',r=.6) for x in(-7,7) for z in(-7,7)]
    if n=='tintenfass': m.poly([(-32,0),(32,0),(36,8),(34,44),(20,58),(-20,58),(-34,44),(-36,8)],0,24,'ti',bev=8); m.ell((0,62,0),(17,12,17),'ti'); m.ell((0,72,0),(20,4,20),'ms'); m.ell((0,74,0),(15,3,15),'ti'); m.box((0,28,24),(20,13,1.6),'pp',r=.6); m.poly([(-3,34),(3,34),(6,26),(0,19),(-6,26)],25.6,1,'ti',bev=1); [m.cap((x,70,17),(x,70-l,19),2.6,2,'ti') for x,l in((-9,22),(4,34),(12,14))]; yaw=.2
    if n=='federstaender': m.box((0,5,0),(24,5,14),'ho2',r=2); m.box((0,11,0),(18,2,10),'ms',r=1); m.push((0,12,0),rz(-.14)); m.cap((0,0,0),(0,58,0),3,2.6,'ms'); m.poly([(0,34),(12,50),(18,84),(14,122),(2,146),(-4,132),(-12,136),(-10,112),(-16,104),(-10,72),(-5,48)],0,2.4,'pp',bev=2.4,pat=lambda q:np.mod(q[...,1]-np.abs(q[...,0])*.9,8)<1.3,mat2='pp2'); m.cap((0,34,0),(3,140,0),2.2,.7,'ms'); m.pop(); yaw=.15
    if n=='schreibmaschine':
        m.box((0,24,0),(40,3,19),'ho',r=1.4); [m.box((x,12,0),(4,12,14),'ho2',r=1.4) for x in(-32,32)]; m.poly([(-28,27),(28,27),(30,36),(22,44),(20,60),(-20,60),(-22,44),(-30,36)],0,15,'bl2',bev=5); [m.ell((-20+i*8+(r%2)*4,35+r*5,17-r*3),(2.8,1.8,2.4),'pp') for r in range(3) for i in range(5)]; m.cap((-34,66,-3),(34,66,-3),6.4,6.4,'ti'); m.box((0,90,-5),(20,24,1),'pp',r=.4,pat=lambda q:(np.mod(q[...,1],5)<1.2)&(np.abs(q[...,0])<15),mat2='ti'); m.box((0,53,14.6),(11,3,1.2),'ms',r=.6); yaw=.2
    if n=='papierrolle': [m.box((x,66,0),(2.6,66,5),'ho2',r=1) for x in(-27,27)]; m.cap((-30,126,0),(30,126,0),10,10,'pp2'); m.cap((-33,126,0),(33,126,0),3,3,'ms'); m.box((0,62,6),(23,62,.9),'pp',r=.4,pat=lambda q:(np.mod(q[...,1],7)<1.5)&(np.abs(q[...,0])<17+np.sin(np.floor(q[...,1]/7)*2.3)*5),mat2='ti'); [m.box((R.uniform(-18,18),2+k,8+k*3),(15-k*2,1.2,6),'pp',r=.6) for k in range(3)]; yaw=.2
    if n=='bogenlampe': m.box((0,3,0),(9,3,9),'bl3',r=1.4); m.cap((0,4,0),(0,102,0),2.4,2,'ms2'); m.cap((0,102,0),(12,120,0),2,1.8,'ms2'); m.cap((12,120,0),(28,118,0),1.8,1.6,'ms2'); m.ell((30,110,0),(13,6,12),'gl'); m.ell((30,106,0),(9,4,8),'la'); [m.ell((x,60,0),(4,4,4),'ms') for x in(0,)]
    if n=='tropfrohr': m.cap((0,96,0),(0,250,0),9,9,'bl3',pat=lambda q:np.mod(q[...,1],36)<5,mat2='ms2'); m.cap((0,86,0),(0,98,0),13,11,'ms2'); m.ell((0,84,0),(8,3,8),'ti'); [m.cap((x,86,z),(x,86-l,z),2.8,1.6,'ti') for x,z,l in((-4,4,13),(3,5,24),(0,-2,8))]; yaw=.1
    if n=='buchwand':
        m.box((0,70,-6),(54,72,10),'ho3',r=2); [m.box((0,4+j*27,2),(54,2,11),'ho',r=.8) for j in range(6)]; [m.box((x,4+j*27+3+h_,3),(2.5,h_,8),('wx2','ms2','bl','pp2','ho','ti')[int(R.integers(6))],r=.7) for j in range(5) for x in np.arange(-48,50,5.8) for h_ in [R.uniform(8,11)] if R.uniform()>.1]; yaw=.2
    if n=='richterpult': m.box((0,40,-2),(40,40,16),'ho2',r=2); [m.box((x,40,14.6),(15,30,1.6),'ho',r=1.6) for x in(-20,20)]; m.box((0,83,0),(46,3.4,20),'ho',r=1.4); m.box((0,3,0),(45,3.4,20),'ho3',r=1.2); m.ell((0,42,16),(10,10,2.4),'ms'); m.poly([(-1.4,50),(1.4,50),(3,38),(-3,38)],18,1,'ti',bev=.8); m.ell((0,47,18),(3,3,1.4),'ti'); m.box((0,122,-14),(22,38,3),'wx2',r=3); m.box((0,122,-11),(17,32,1.6),'wx',r=2); m.box((0,161,-14),(25,4,5),'ho',r=1.6); m.ell((0,170,-14),(6,7,5),'ms'); m.push((27,90,4),ry(-.4)); m.cap((-7,3,0),(7,3,0),5,5,'ho'); m.cap((0,3,0),(-18,3,0),1.4,1.4,'ho2'); m.pop(); [m.box((-26,88+k*3,2),(11,1.3,8),('pp','wx2','pp2')[k%3],r=.5) for k in range(4)]
    if n=='zeugenstand': m.box((0,4,0),(32,4,18),'ho3',r=1.2); [m.box((x,30,z),(2.4,26,2.4),'ho2',r=1) for x in(-28,28) for z in(-14,14)]; [m.cap((x,8,14),(x,54,14),1.8,1.8,'ho') for x in range(-21,22,7)]; m.box((0,56,14),(32,2.6,4),'ho',r=1.2); m.box((-29,56,0),(3,2.6,16),'ho',r=1.2); m.box((0,63,15),(9,5,1.4),'pp',r=.4); m.box((0,63,16.6),(6,.9,.6),'ti',r=.2)
    if n=='kaefig': m.box((0,3,0),(38,3,20),'bl3',r=1.2); m.box((0,92,0),(38,3,20),'bl3',r=1.2); [m.cap((x,4,17),(x,92,17),1.7,1.7,'bl') for x in range(-34,35,9)]; [m.ell(((-22+i*15),12+i%2*3,0),(7.4,7.4,2.4),'pp') for i in range(4)]; m.box((-16,24,-4),(13,3,9),'ho',r=1); m.push((10,20,-2),rz(.5)); m.cap((0,0,0),(0,44,0),1.6,1.6,'ms'); m.poly([(-3,42),(3,42),(0,58)],0,1.6,'gl',bev=1.4); m.pop(); m.box((0,82,18.6),(13,6,1.2),'pp',r=.4); m.box((0,82,20),(9,1,.6),'wx',r=.2)
    if n=='asservate': # neun gleiche Teller mit Anhängern
        [m.box((x,66,-4),(2.4,66,10),'ho2',r=1) for x in(-46,46)]
        for j in range(4): m.box((0,4+j*42,-3),(48,2.2,12),'ho',r=.8)
        for i in range(9): x,y=-31+i%3*31,22+i//3*42; m.push((x,y+1,0),rx(-.12)); m.ell((0,0,0),(13,13,2.4),'pp'); m.ell((0,0,1.6),(8,8,1.6),'pp2'); m.pop(); i!=4 and m.box((x+9,y-13,8),(4.4,2.8,.7),'pp3',r=.3); i==4 and (m.ell((x,y+1,3),(3.4,3.4,1),'la2'),m.box((x+9,y-13,8),(5,3.4,.8),'wx',r=.3))
    if n=='justitia': # Statue mit Waage, statt der Augenbinde ein Schlüsselloch
        m.box((0,8,0),(24,8,17),'bl3',r=2); m.box((0,20,0),(18,5,13),'bl2',r=1.6); m.poly([(-13,24),(13,24),(10,60),(8,92),(-8,92),(-10,60)],0,8,'bl',bev=6,pat=lambda q:np.mod(q[...,0]+np.sin(q[...,1]*.08)*2,6)<1.1,mat2='bl2'); m.ell((0,86,0),(12,11,9),'bl'); m.cap((0,94,0),(0,101,0),4,4,'bl'); m.ell((0,111,0),(9,11,9),'bl'); m.ell((0,114,8),(2.6,2.6,1.6),'ti'); m.poly([(-1.2,113),(1.2,113),(2.6,105),(-2.6,105)],9,1,'ti',bev=.7); m.cap((-10,90,0),(-26,108,4),4,3.2,'bl'); m.cap((-26,108,4),(-26,126,4),3,3,'ms'); m.cap((-48,124,4),(-4,130,4),1.6,1.6,'ms')
        for x,y in((-48,124),(-4,130)): [m.cap((x,y,4),(x+d,y-26,4),.6,.6,'ms') for d in(-9,9)]; m.ell((x,y-28,4),(11,3,9),'ms')
        m.cap((10,88,0),(20,64,6),4,3.4,'bl'); m.cap((20,74,6),(20,20,6),2,1.4,'gl')
    if n=='saeule': m.box((0,5,0),(23,5,20),'ho3',r=1.6); m.box((0,13,0),(19,4,17),'ms2',r=1.6); m.cap((0,16,0),(0,222,0),14,13,'wx2',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*2.6,1)<.16,mat2='ho3'); [m.cap((0,y,0),(0,y+5,0),15.4,15.4,'ms') for y in(22,196)]; yaw=.1
    if n=='baenke': # leere Hüte auf den Zuschauerbänken
        for j in range(2): z=-j*18; y=j*17; m.box((0,17+y,z),(54,2.4,7),'ho',r=1); m.box((0,33+y,z-6),(54,9,1.8),'ho2',r=1.4); m.box((0,8+y*.5,z),(52,8+y*.5,5),'ho3',r=1)
        for i,(x,j) in enumerate(((-38,0),(-10,0),(20,0),(42,0),(-26,1),(6,1),(33,1))): y,z=21+j*17,-j*18; m.ell((x,y,z),(9,1.8,8),'ti'); m.box((x,y+5,z),(5.6,5,5.4),'ti',r=1.8); m.box((x,y+2.4,z),(5.9,1.1,5.7),('wx','ms2')[i%2],r=.4)
    if n=='glocke': [m.box((x,58,0),(3,58,5),'ho2',r=1) for x in(-24,24)]; m.box((0,118,0),(32,4,7),'ho',r=1.4); m.cap((0,112,0),(0,102,0),2,2,'bl3'); m.poly([(-6,102),(6,102),(11,84),(19,68),(-19,68),(-11,84)],0,11,'ms',bev=7); m.box((0,67,0),(20,2.4,13),'ms2',r=1); m.ell((0,61,0),(4,4.6,4),'bl3'); m.cap((0,58,0),(6,28,0),.8,.8,'pp3')
    if n[:6]=='schale': [m.cap((s*(w-6),0,z),(0,58,0),.9,.9,'ms') for s in(1,-1) for z in(-9,9)]; m.box((0,-3,0),(w,3,14),'ms',r=2); m.box((0,-9,0),(w*.7,3.4,10),'ms2',r=2.4); m.ell((0,60,0),(4,4,3),'ms'); yaw=.15
    if n=='strandtuer': m.box((-24,54,0),(3.4,55,6),'pp2',r=1); m.box((24,54,0),(3.4,55,6),'pp2',r=1); m.box((0,108,0),(28,4,7),'pp',r=1.4); m.box((0,54,-1),(21,52,1),'ws',r=.6); m.push((-21,54,2),ry(-1.15)); m.box((21,0,0),(21,52,2),'bl',r=1); [m.box((21,y,2),(15,19,1),'bl2',r=1) for y in(-23,24)]; m.ell((38,-2,3.4),(2.6,2.6,2.4),'ms'); m.pop(); m.box((0,118,2),(11,5.4,1.4),'pp',r=.6); m.box((-4,118,3.6),(3,.9,.5),'ti'); m.box((4,118,3.6),(3,3,.5),'ti',r=.6); [m.ell((x,0,4),(13,5,9),'sa') for x in(-26,22)]
    if n=='strandtuer2': c=('ho','ho2'); m.box((0,54,0),(27,55,5),'pp2',r=1.2); m.box((0,53,3),(21,51,3),c[0],r=1); [m.box((x,y,6),(8,18,1),c[1],r=1) for x in(-10,10) for y in(26,76)]; m.ell((15,52,7.4),(2.6,2.6,2.4),'ms'); m.box((0,100,7),(8,4.4,1),'pp',r=.4); m.box((0,40,7),(5,1.6,1),'ti',r=.4); [m.ell((x,0,4),(14,5.4,9),'sa') for x in(-24,8,27)]
    if n=='boot': m.push((0,3,0),rz(.05)); m.poly([(-50,20),(-34,0),(34,0),(50,20),(22,15),(0,34),(-22,15)],0,14,'pp',bev=9,pat=lambda q:np.mod(q[...,1],6)<.8,mat2='pp3'); m.poly([(0,56),(21,15),(-21,15)],0,3,'pp',bev=2.4,pat=lambda q:np.mod(q[...,1],6)<.8,mat2='pp3'); m.poly([(-50,20),(-34,0),(34,0),(50,20),(22,13),(-22,13)],13,2,'pp2',bev=2); m.ell((14,7,16),(4.4,4.4,1.6),'wx'); m.pop(); [m.ell((x,0,8),(18,4,10),'sa') for x in(-26,4,30)]
    if n=='sandburg': m.box((0,14,0),(34,15,18),'sa',r=3); [m.box((x,17,18),(8,5,1.4),'sa2',r=1) or m.box((x,16,20),(3,1,1),'ms',r=.4) for x in(-20,0,20)]; [(m.cap((x,20,0),(x,h,0),11,10,'sa',pat=lines(1,9,1.4),mat2='sa2'),m.cap((x,h,0),(x,h+17,0),12,.8,'sa2')) for x,h in((-27,44),(27,38),(0,62))]; m.cap((0,78,0),(0,98,0),.8,.8,'ms'); m.poly([(0,98),(14,93),(0,87)],0,1,'bt',bev=.6); m.ell((0,2,8),(44,5,16),'sa')
    if n=='liegestuhl': [m.cap((-26,2,z),(22,44,z),2,2,'ho') or m.cap((26,2,z),(-24,30,z),2,2,'ho') for z in(-13,13)]; m.push((-2,24,0),rz(.72)); m.box((0,2,0),(29,1.6,11),'pp',r=1,pat=lambda q:np.mod(q[...,2]+20,8)<3.4,mat2='bt'); m.pop(); m.ell((9,38,0),(10,2,9),'ti'); m.box((9,44,0),(6.4,6,6.4),'ti',r=2); m.box((9,41,0),(6.8,1.2,6.8),'wx',r=.4)
    if n=='staender': m.cap((0,4,0),(0,96,0),2.6,2.2,'ho'); m.ell((0,3,0),(16,3,13),'ho2'); [m.cap((0,y,0),(x,y+8,z),1.4,1.4,'ho') for y,x,z in((86,12,0),(80,-12,0),(88,0,10))]; m.ell((0,100,0),(4,4,4),'ms'); m.poly([(-14,82),(-4,86),(4,80),(9,54),(11,24),(-16,20),(-20,50)],4,7,'gelb',bev=6,pat=lambda q:np.abs(q[...,0]+2)<.8,mat2='gelb2'); m.ell((13,97,0),(10,2,9),'ti'); m.box((13,102,0),(6.4,5,6.4),'ti',r=2); m.cap((-14,10,10),(-8,60,10),1.6,2.6,'bt')
    if n=='steine': # fünf Mulden, eine sechste ist leer
        m.ell((0,2,0),(50,5,18),'sa')
        for i,(c,x) in enumerate(zip(('kr1','kr2','kr3','kr4','kr5'),(-38,-22,-6,10,26))): m.push((x,6,4+(i%2)*6),rz((i-2)*.1)); m.poly([(-5,0),(5,0),(6,10),(0,21),(-6,10)],0,4.4,c,bev=3.4); m.pop()
        m.ell((42,6,10),(7.4,2.6,5),'sa2'); m.ell((42,7,10),(5.4,2.2,3.6),'ti')
    if n=='steg': [m.cap((x,0,z),(x,h,z),4,3.6,'ho2',pat=lines(1,13,1.4),mat2='ho3') for x,z,h in((-24,8,46),(0,-8,58),(24,6,38))]; [m.cap((x,h,z),(x,h+3,z),4.6,4.4,'pp') for x,z,h in((-24,8,46),(0,-8,58),(24,6,38))]; [m.cap(p,q,1.2,1.2,'ms') for p,q in(((-24,38,12),(-12,29,4)),((-12,29,4),(0,48,-4)),((0,48,-4),(13,26,2)),((13,26,2),(24,32,10)))]
    if n=='kissen': m.box((0,3,0),(24,3.4,14),'ti',r=1.6); m.box((0,6.4,0),(20,2.2,11),'bt',r=1.6)
    if n[:6]=='planke': [m.box((x,-4,0),(5.2,3.4,15),'ho' if i%2 else 'pp3',r=1) for i,x in enumerate(range(-int(w)+6,int(w)-3,11))]; [m.box((0,-9,z),(w-5,2.2,2),'ho3',r=.8) for z in(-9,9)]; [m.cap((x,-10,11),(x,-22,11),1.2,1,'ms') for x in(6-w,w-6)]; yaw=.1
    if n=='fernrohr': m.cap((0,2,0),(0,44,0),4,3,'bl3'); m.ell((0,3,0),(14,3.4,12),'bl3'); m.push((0,54,0),rz(.3)); m.cap((-20,0,0),(16,0,0),6,8.6,'ms'); m.cap((16,0,0),(24,0,0),10,10.4,'ms2'); m.ell((25,0,0),(2,8.4,8.4),'la2'); m.cap((-20,0,0),(-26,0,0),4.4,5,'ti'); m.pop()
    if n=='flasche': m.push((0,9,0),rz(.24)); m.cap((-16,0,0),(10,0,0),8.6,8.6,'gl'); m.cap((14,0,0),(28,0,0),4,3.4,'gl'); m.cap((28,0,0),(33,0,0),3.6,3.2,'ho'); m.cap((-10,0,7),(8,1,7),3.4,3.4,'pp'); m.pop(); [m.ell((x,1,6),(18,4,10),'sa') for x in(-14,12)]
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
def welten17(OUT):
    """17 Die Poststelle: Rohrpost in allen Richtungen, dahinter Wände voller Fächer"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#140e14','#241a22','#3c2a2c','#6a4630','#a87a40']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(17); U=lambda a,b:float(R.uniform(a,b))
    for i in range(48): # Fächerwand mit hellen Fenstern
        X=i*10; c[:,X:X+1]=c[:,X:X+1]*.72
    for j in range(27):
        Y=j*10; c[Y:Y+1]=c[Y:Y+1]*.72; c[Y+1:Y+2]=c[Y+1:Y+2]*1.12
        for i in range(48):
            q=R.uniform(); 
            if q<.3: a=int(U(2,5)); c[Y+3:Y+8,i*10+a:i*10+a+4]=c[Y+3:Y+8,i*10+a:i*10+a+4]*.5+np.array([239,228,200],F)*.24
            elif q<.34: c[Y+3:Y+8,i*10+3:i*10+8]=np.array([255,210,120],F)*U(.5,.9)
    for sx,sy,r in((90,40,150),(300,-10,190),(420,150,90)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.1)/r,0,1)*4+by)/4; c+=g[...,None]*np.array([52,34,12],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel17.png')
    def ding(e,i):
        a=rgb(('#6a4a38','#33242a')[e]); t=(.6,.46)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.15 if e else .85; ring=lambda q:np.mod(q[...,1]+q[...,0],26*B)<4*B
        for j in range(3 if e else 4):
            X=(j-1.4)*32*B+U(-6,6); r=U(6,10)*B; h=U(60,170)*B; s=1 if U(0,1)>.5 else -1; m.cap((X,-10,-j*8),(X,h,-j*8),r,r,'ms2',pat=ring,mat2='ms'); m.ell((X,h,-j*8),(r*1.15,)*3,'ms'); L=U(26,60)*B; m.cap((X,h,-j*8),(X+s*L,h,-j*8),r,r,'ms2',pat=ring,mat2='ms'); m.ell((X+s*L,h,-j*8),(r*1.15,)*3,'ms'); m.cap((X+s*L,h,-j*8),(X+s*L,h+U(50,130)*B,-j*8),r,r,'ms2',pat=ring,mat2='ms')
            if j%2==0: m.box((X,h*.45,r-j*8),(r*.5,13*B,2),'gl',r=1); m.box((X,h*.45+3,r+2-j*8),(r*.34,4*B,1),'la',r=.6)
        if i%2: b=26*B; m.box((60*B,34*B,-6),(b,34*B,9),'ho2',r=2); [m.box((60*B-b*.66+u*b*.66,10*B+q*16*B,4),(b*.26,6*B,1),'pp' if (u+q+i)%3 else 'ti',r=.6) for u in range(3) for q in range(4)]
        else: [m.box((58*B+U(-7,7),9*B+q*17*B,0),(U(12,20)*B,8*B,10),('ms2','pp3','ho')[q%3],r=1.2) for q in range(int(U(2,5)))]
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,9),('mitte',205,7))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.25,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,30)+110)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}17')
    m=_m(); [m.box((i*40+20,-5,0),(19.6,5,13),'ho' if i%2 else 'ho2',r=1,pat=lambda q:np.mod(q[...,2]+13,6.5)<.7,mat2='ho3') for i in range(12)]; m.box((240,-3.4,12.6),(242,1.4,1),'ms',r=.4)
    for j in range(2): m.cap((-20,-20-j*16,2),(500,-20-j*16,2),6.6,6.6,'ms2',pat=lambda q,j=j:np.mod(q[...,0]+j*20,40)<4,mat2='ms')
    [m.box((i*80+40,-20,9),(9,3.4,1.6),'gl',r=1) for i in range(6)]; m.box((240,-44,-4),(260,40,4),'ho3',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden17')
def welten18(OUT):
    """18 Die Schreibstube: Pulte in endlosen Reihen unter grünen Lampen, unten steht die Tinte"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#0a0c1c','#141a36','#26305c','#4c4a7e','#8a7a9a']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(18); U=lambda a,b:float(R.uniform(a,b))
    for i in range(26): # hängende Papierbahnen mit Schrift
        X=int(i*19+U(-4,4)); w=int(U(6,13)); H_=int(U(60,215)); a=U(.12,.34); X=max(0,min(470,X)); q=c[0:H_,X:X+w]; c[0:H_,X:X+w]=q*(1-a)+np.array([214,206,220],F)*a
        for yy in range(6,H_-4,5): L_=int(w*U(.4,.9)); c[yy:yy+1,X+1:X+1+L_]*=.72
    for sx,sy,r in((80,60,110),(250,20,150),(410,80,120)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.1)/r,0,1)*4+by)/4; c+=g[...,None]*np.array([20,34,40],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel18.png')
    def ding(e,i):
        a=rgb(('#4a4c80','#1c2246')[e]); t=(.6,.44)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.1 if e else .8
        for j in range(2 if e else 3): # Türme aus Pulten mit Lampen
            X=(j-1)*50*B+U(-6,6); n=int(U(2,6)) if not e else int(U(2,5))
            for k in range(n): y0=k*30*B; m.box((X+U(-4,4),y0+22*B,-j*7),(19*B,2.6*B,11*B),'ho',r=1); [m.box((X+s*14*B,y0+10*B,-j*7),(2*B,11*B,8*B),'ho2',r=1) for s in(1,-1)]; k%2==0 and m.box((X-4*B,y0+26*B,-j*7+3),(8*B,1.6*B,6*B),'pp',r=.5); (k+j+i)%3==0 and (m.cap((X+11*B,y0+24*B,-j*7),(X+11*B,y0+34*B,-j*7),1,1,'ms'),m.ell((X+9*B,y0+35*B,-j*7),(6*B,3*B,5*B),'la2'))
            m.box((X,n*30*B+4*B,-j*7),(U(9,15)*B,5*B,8*B),('pp','ms2')[j%2],r=.8)
        if i%2: X=64*B; h=U(90,150)*B; m.cap((X,0,0),(X,h*.6,0),2.4*B,2*B,'ms'); m.push((X,h*.34,0),rz(-.12)); m.poly([(0,0),(10*B,20*B),(13*B,60*B),(4*B,100*B),(-5*B,88*B),(-11*B,52*B),(-7*B,18*B)],0,2,'pp',bev=2,pat=lambda q:np.mod(q[...,1]-np.abs(q[...,0])*.9,9)<1.5,mat2='pp2'); m.pop()
        else: m.box((62*B,52*B,-8),(17*B,54*B,1.2),'pp',r=.6,pat=lambda q:(np.mod(q[...,1],8)<1.7)&(np.abs(q[...,0]-62*B)<12*B),mat2='bl3'); m.cap((43*B,108*B,-8),(81*B,108*B,-8),5*B,5*B,'ms2')
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,9),('mitte',205,7))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.28,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,30)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}18')
    m=_m(); [m.box((i*48+24,-5,0),(23.6,5,13),'bl' if i%2 else 'ho2',r=1,pat=lambda q,i=i:(np.abs(q[...,2])<.6)|(np.abs(q[...,0]-i*48-24)<.6),mat2='ho3') for i in range(10)]; m.box((240,-3,12.8),(242,1.2,1),'ms',r=.4)
    for j in range(3):
        for i in range(-1,18): X=i*30+(15 if j%2 else 0)+7; h_=5.6; m.box((X,-17-j*12.4,2),(14,h_,8),('wx2','ho2','ho3')[j] if (i*7+j)%3 else 'bl2',r=1.4); m.box((X,-17-j*12.4,10.2),(9,.8,.6),'ms' if j==0 else 'ms2',r=.3)
    for X,l in((60,20),(150,31),(262,16),(355,27),(430,13)): m.cap((X,-9,12),(X,-9-l,12),3.2,2.2,'ti'); m.ell((X,-9-l,12),(3,3.8,3),'ti')
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden18')
def welten19(OUT):
    """19 Das Urteil: ein Gerichtssaal ohne Decke, auf den Rängen sitzen Hüte mit Augen"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#12060c','#240c16','#421620','#6a2c2a','#96603a']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(19); U=lambda a,b:float(R.uniform(a,b))
    for j in range(12): # Ränge mit Zuschauern
        Y=14+j*19; c[Y+12:Y+15]=c[Y+12:Y+15]*.55; c[Y+11:Y+12]=c[Y+11:Y+12]*1.25; n=26+j%2; 
        for i in range(n):
            if R.uniform()<.16: continue
            X=int((i+.5*(j%2))*480/26+U(-2,2)); d=np.array([20,8,14],F); c[Y+4:Y+12,max(0,X-4):X+5]=c[Y+4:Y+12,max(0,X-4):X+5]*.4+d*.4; c[Y+3:Y+4,max(0,X-6):X+7]*=.35; c[max(0,Y-3):Y+3,max(0,X-3):X+4]*=.42
            if R.uniform()<.6 and 3<X<474: q=np.array([255,206,110] if R.uniform()<.85 else [140,232,255],F)*U(.6,1); c[Y+6:Y+7,X-2:X-1]=q; c[Y+6:Y+7,X+1:X+2]=q
    for sx,sy,r in((240,40,190),(60,200,120),(420,190,120)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.1)/r,0,1)*4+by)/4; c+=g[...,None]*np.array([44,22,8],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel19.png')
    def ding(e,i):
        a=rgb(('#6e3030','#2c1220')[e]); t=(.62,.46)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.12 if e else .82; hut=lambda x,y,z:(m.ell((x,y,z),(8*B,1.6*B,7*B),'ti'),m.box((x,y+5*B,z),(5*B,5*B,5*B),'ti',r=1.6),[m.ell((x+s*2.6*B,y-3.6*B,z+3),(1.3*B,1.*B,1),'la') for s in(1,-1)],m.ell((x,y-5*B,z),(5*B,6*B,4*B),'bl3'))
        if i%2: # Säule mit Loge
            m.box((0,6*B,0),(20*B,6*B,14),'ho3',r=2); m.cap((0,10*B,0),(0,196*B,0),12*B,11*B,'wx2',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*2.6,1)<.18,mat2='ho3'); [m.cap((0,y*B,0),(0,(y+4)*B,0),13.4*B,13.4*B,'ms') for y in(16,150)]; m.box((44*B,66*B,-4),(30*B,3*B,12),'ho',r=1); m.box((44*B,56*B,4),(28*B,9*B,3),'ho2',r=2); [m.box(((28+k*16)*B,56*B,7.4),(5*B,6*B,1),'ms2',r=1) for k in range(3)]; [hut((26+k*18)*B,82*B,-6) for k in range(3)]; m.box((44*B,30*B,-6),(5*B,30*B,6),'ho3',r=1)
        else: # Zuschauerbänke
            for j in range(3): m.box((0,(12+j*24)*B,-j*10),(48*B,(12+j*12)*B*.6,6),'ho2' if j%2 else 'ho3',r=1.4); m.box((0,(21+j*24)*B,-j*10+4),(49*B,2*B,4),'ho',r=1); [hut((-36+k*18+(j%2)*8+U(-2,2))*B,(38+j*24)*B,-j*10-6) for k in range(5) if U(0,1)>.2]
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,9),('mitte',205,7))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl+(zahl%2)): im=ding(e,i).render(yaw=.25,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/(zahl+zahl%2)+U(0,24)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}19')
    m=_m(); [m.box((i*40+20,-5,0),(19.6,5,13),'wx2' if i%2 else 'ho3',r=1,pat=lambda q,i=i:(np.abs(np.abs(q[...,0]-i*40-20)+np.abs(q[...,2])*1.4-9)<.9),mat2='ms2') for i in range(12)]; m.box((240,-3,12.8),(242,1.3,1),'ms',r=.4); m.box((240,-28,-2),(260,18,8),'ho3',r=1)
    for i in range(8): X=i*60+30; m.box((X,-23,7.6),(24,9,2),'ho2',r=2); m.box((X,-23,9.8),(17,5,1),'ho',r=1.4); m.ell((X,-23,11),(3,3,1.4),'ms'); m.box((X+30,-23,9),(2.4,13,3),'ms2',r=1)
    m.box((240,-37,8),(260,2,2),'ms2',r=.6); m.box((240,-46,4),(260,6,5),'ti',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden19')
def welten20(OUT):
    """20 Zimmer 20: der Strand vom Anfang, nur steht er in einem Zimmer. Die Sonne ist eine Iris, der Himmel ist Tapete"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#1c2650','#3a4278','#6c5e92','#a87c98','#dca08c','#f0c49a','#f4d8b0']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(20); U=lambda a,b:float(R.uniform(a,b))
    d=np.hypot(x-330,(y-104)); g=np.floor(np.clip(1-d/170,0,1)*6+by)/6; c+=g[...,None]*np.array([60,40,16],F)
    w=np.arctan2(y-104,x-330); iris=(d<46); c[iris]=(np.array([255,226,150],F)+np.sin(w*34+np.sin(d*.5)*1.4)[...,None]*np.array([18,30,26],F)-((d-14)/32)[...,None]*np.array([10,60,70],F))[iris]; c[(d<47)&(d>43.5)]=np.array([214,120,84],F); c[d<13]=np.array([255,250,226],F); c[(np.hypot(x-336,y-98)<4)]=np.array([255,255,255],F) # Iris statt Sonne
    for i in range(9): # Wolken aus zerrissenem Papier
        X,Y,L=U(0,480),U(20,150),U(26,70); r=np.interp(np.arange(480),np.linspace(X-L,X+L,14),R.uniform(1.5,7,14),left=0,right=0); q=(np.abs(y-Y)<r[None,:])&(r[None,:]>0)&(d>54); c[q]=c[q]*.62+np.array([255,236,214],F)*.38; k=(y-Y>r[None,:]-1.6)&q; c[k]=c[k]*.8
    for X in range(0,480,60): c[:,X]=c[:,X]*.93 # Tapetenbahnen
    for X,Y,h in((62,0,62),(182,0,34),(422,0,82)): # abgelöste Bahnen, dahinter Dunkel mit Schubladen
        q=(np.abs(x-X)<14+4*np.sin(y*.21))&(y<h+6*np.sin(x*.4)); c[q]=np.array([26,18,34],F); e=q&(np.mod(y,15)<2); c[e]=np.array([64,44,56],F); e=q&(np.abs(x-X)<2)&(np.abs(np.mod(y,15)-8)<1.4); c[e]=np.array([200,154,74],F); e=(np.abs(x-X)<17+4*np.sin(y*.21))&(y<h+9+6*np.sin(x*.4))&~q; c[e]=np.array([240,214,190],F)
    H=196; n=(y>H); t=np.sin(x*.09+y*.7)+np.sin(x*.043-y*.9)+np.sin(x*.21+y*.3)*.6; m_=np.array([88,96,150],F)+((y-H)/74)[...,None]*np.array([40,30,10],F)+((t>1.1)*1.)[...,None]*np.array([90,70,50],F); m_+=(np.exp(-((x-330)/(14+(y-H)*.7))**2)*(t>-.3))[...,None]*np.array([130,96,40],F); c[n]=m_[n]
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel20.png')
    def ding(e,i):
        a=rgb(('#b08aa0','#5a4a78')[e]); t=(.58,.36)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.02 if e else .66
        def tuer(x,y,h,auf,w): m.push((x,y,0),rz(w)); m.box((0,h*.5,0),(h*.25,h*.5,4),'pp2',r=1); m.box((0,h*.49,4),(h*.2,h*.47,1),'ws' if auf else 'ho',r=.6); not auf and [m.box((0,h*q,5.4),(h*.13,h*.16,1),'ho2',r=1) for q in(.28,.72)]; auf and (m.push((-h*.2,h*.49,4),ry(-1.1)),m.box((h*.2,0,0),(h*.2,h*.47,1.4),'bl2',r=.8),m.pop()); m.pop()
        for k in range(4): m.ell((-48*B+k*32*B+U(-6,6),-4,U(-12,8)),(38*B,(10+U(0,9))*B,14),'sa' if k%2 else 'sa2')
        if i%3==0: tuer(-16*B,4*B,96*B,1,.03); tuer(30*B,8*B,78*B,0,-.09)
        elif i%3==1: [m.cap((x*B,0,-6),(x*B,(34+j%2*10)*B,-6),2.6*B,2.4*B,'ho2') for j,x in enumerate(range(-44,45,22))]; m.box((0,40*B,-6),(54*B,2.4*B,10),'ho',r=1); tuer(14*B,42*B,72*B,0,0); m.ell((-28*B,44*B,-4),(8*B,1.6*B,7*B),'ti'); m.box((-28*B,49*B,-4),(5*B,5*B,5*B),'ti',r=1.6)
        else: m.poly([(-44*B,26*B),(-30*B,6*B),(30*B,6*B),(44*B,26*B),(19*B,20*B),(0,64*B),(-19*B,20*B)],0,10,'pp',bev=7,pat=lambda q:np.mod(q[...,1],6)<.8,mat2='pp3'); [m.cap((x*B,4*B,8),((x+U(-7,7))*B,U(22,38)*B,8),.9*B,.4,'bt') for x in range(-52,53,8)]
        return m
    for e,(name,h,zahl) in enumerate((('fern',150,9),('mitte',150,6))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.25,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,24)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}20')
    m=_m(); [m.box((i*40+20,-5,0),(20.4,5,13),'sa',r=2.4,pat=lambda q,i=i:np.sin(q[...,0]*.32+np.sin(q[...,2]*.4+i)*1.4+q[...,2]*.5)>.86,mat2='sa2') for i in range(12)]
    for j in range(7): [m.box((i*48+24+(j%2)*20,-13-j*5.4,9-(j%3)*.8),(24.4,2.3,3),('pp','pp2','pp3')[(i*5+j*3)%3],r=.5) for i in range(-1,11)] # darunter liegen Formulare in Schichten
    for i in range(6): X=i*80+38; m.ell((X,-19-(i%3)*9,12),(3.4,3.4,1.4),'wx' if i%2 else 'bt')
    m.box((240,-48,4),(260,5,6),'ti',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden20')
def amtlich(OUT,k):
    """Fahle Figuren im Dienst des Amts: Papiergrau mit rotem Siegel"""
    im=Image.open(OUT+k+'.png').convert('RGBA'); a=np.array(im).astype(F); r,g,b=a[...,0],a[...,1],a[...,2]; t=(.35*r+.5*g+.15*b)[...,None]/255; rot=(r>g*1.5)&(r>140)
    P0,P1,P2=np.array([20,24,26]),np.array([112,118,100]),np.array([246,236,208]); neu_=np.where(t<.45,P0+(P1-P0)*t/.45,P1+(P2-P1)*(t-.45)/.55); glut=np.stack([np.clip(r+20,0,255),g*.55,b*.45],-1)
    a[...,:3]=np.where(rot[...,None],glut,neu_); Image.fromarray(np.clip(a,0,255).astype(np.uint8)).quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'_a.png')
