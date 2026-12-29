"""Jeder Kolox als Mech, kleiner als die Riesen. w ist die Verwandlung: 0 Tiergestalt, 1 Mech. Dieselben Teile wandern von einer Gestalt in die andere."""
from px3 import *
from kolox import K,MATS,limb,lines,RIESE,wirbel
pi=np.pi
def fenster(w,a,b): t=min(1,max(0,(w-a)/(b-a))); return t*t*(3-2*t)
def misch(a,b,t): return tuple(misch(x,y,t) for x,y in zip(a,b)) if isinstance(a,(tuple,list)) else a+(b-a)*t
def dreh(A,B,t):
    """zwischen zwei Lagen drehen, auf dem kürzesten Weg um eine Achse"""
    Q=A.T@B; c=np.clip((np.trace(Q)-1)/2,-1,1); a=float(np.arccos(c))
    if a<1e-3: return B
    ax=np.array([Q[2,1]-Q[1,2],Q[0,2]-Q[2,0],Q[1,0]-Q[0,1]])
    if np.linalg.norm(ax)<1e-3: ax=np.array([0,0,1.])
    x,y,z=ax/np.linalg.norm(ax); W=np.array([[0,-z,y],[z,0,-x],[-y,x,0]]); return (A@(np.eye(3)+np.sin(a*t)*W+(1-np.cos(a*t))*W@W)).astype(F)
def lage(m,pos=(0,0,0),R=None): return m.t+m.R@v(*pos),m.R if R is None else m.R@R
def wander(m,A,B,t):
    """Teil zwischen zwei festen Lagen; danach m.pop()"""
    m.st.append((m.R,m.t)); m.t=(A[0]+(B[0]-A[0])*t).astype(F); m.R=dreh(A[1],B[1],t); return m
vorn=ry(pi/2) # Platten zeigen nach vorn: x wird zur Seite, z nach vorn
SEHNE=dict(kopf=0,maul=0,tw=0)
TIER={ # Haltung in Tiergestalt: der Mech liegt nach vorn, die Beine bilden den Schwanz
 'hai':dict(SEHNE,roll=-1.5,lean=0,lg=[(-.04,-.16,.05),(.04,-.16,.05)],R=(-.5,.75,-.7,.9),L=(-.5,.75,-.7,.9)),
 'fang':dict(SEHNE,roll=-1.25,lean=-.25,lg=[(-.1,-.16,.25),(.0,-.16,.25)],R=(.9,.2,2.7,.2),L=(.7,.2,2.5,.2)),
 'narwal':dict(SEHNE,roll=-1.45,lean=0,lg=[(-.04,-.16,.05),(.04,-.16,.05)],R=(-.3,.6,-.6,.7),L=(-.3,.6,-.6,.7)),
 'krabbe':dict(SEHNE,roll=-1.1,lean=-.2,lg=[(.9,.7,1.5),(1.2,.7,1.5)],R=(1.5,.6,2.7,-.1),L=(1.4,.6,2.6,-.1)),
 'rochen':dict(SEHNE,roll=-1.5,lean=0,lg=[(-.02,-.2,.02),(.02,-.2,.02)],R=(-.2,.3,-.2,.1),L=(-.2,.3,-.2,.1))}
def auge(m,f,b=3.4,x=12.4): # Sehschlitze
    for s in(1,-1): m.push((x,.6,s*b),vorn@rz(-s*.28)); m.box((0,0,0),(3.2,1.3,1.8),f,r=.5); m.pop()
def fuss(m,a,b,kl='m'): # flacher Panzerfuß mit drei Krallen
    m.box((1,-3,0),(10,8,10),b,r=3.6); m.poly([(-16,-1),(0,7),(20,-3),(26,-13),(-18,-13)],0,11,a,bev=6); m.box((4,-13,0),(20,2.4,12),'dm',r=1.2); [m.poly([(17,-5),(31,-10),(33,-14),(17,-14)],z,3,kl,bev=2) for z in(-7.4,0,7.4)]
def knie(m,a,g): m.ell((1,0,0),(8.4,8.4,9.4),'dm'); m.push((7,1,0),vorn); m.poly([(-9,-3),(-7,8),(0,13),(7,8),(9,-3),(0,-11)],2,5,a,bev=5); m.poly([(-3,-2),(0,5),(3,-2),(0,-6)],6,2,g,bev=2); m.pop()
def hand(m,a,y=-33):
    m.box((0,y,0),(7.6,3,7.6),'k',r=1.6); m.box((0,y-7.6,0),(7,5.4,6.4),'dm',r=2.6); [m.box((5,y-9,z),(3.4,4.4,1.5),a,r=1.2) for z in(-4.6,-1.5,1.6,4.7)]
def mix(a,b,t): return '#%02x%02x%02x'%tuple(int(x+(y-x)*t) for x,y in zip(rgb(a),rgb(b)))
def truebe():
    """Farben der Schattenmechs: ausgeblichen, nachtdunkel, mit trübem Glühen"""
    M={n:((mix(c,'#2a1c48' if len(n)==1 else '#140c26',.72 if len(n)==1 else .7),g) if g>0 else ('#ff3a6a',-1)) for n,(c,g) in MATS.items()}; M.update(w=('#a89ac8',1.1),m=('#6a5f88',1.),dm=('#352c4c',.8),x=('#c25aff',-1),x2=('#7a4ab0',1.2)); return M
def splitter(m): # trübe Splitter wachsen aus Schultern und Rücken
    for x,y,z,a,b,l,r in((-6,58,22,-.35,.45,30,5),(-10,56,14,-.55,.15,24,4),(-4,60,-24,-.3,-.5,28,5),(-14,44,-8,-.9,-.1,30,5),(-13,40,8,-1.1,.2,22,4)):
        q=v(x,y,z); e=q+v(np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b))*l; m.cap(tuple(q),tuple(q+(e-q)*.55),r,r*.8,'x2'); m.cap(tuple(q+(e-q)*.55),tuple(e),r*.8,.3,'x')
def mech(k,w=1,schatten=False,**p):
    p={**RIESE,**p}
    if w<1: B={**p,**TIER[k]}; t=fenster(w,.08,.86); tb=fenster(w,.2,.95); p={q:misch(B[q],p[q],tb if q=='lg' else t) for q in p}
    T=TEILE[k]; m=K(); m.pose=p
    if schatten: m.mats=truebe(); m.names=list(m.mats)
    m.push(*wirbel(p)); h,l1,l2=T.masse; e=fenster(w,.1,.8)
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*(6+(h-6)*e)); B,R=limb(m,A,(a,o,l1,s)); E,R2=limb(m,B,(a-kn,o*.5,l2,s))
        m.push(A,R); T.ober(m,s,w); m.pop(); m.push(B,R2); T.unter(m,s,w); m.pop(); m.push(E,dreh(R2@rz(-1.45),np.eye(3,dtype=F),fenster(w,.35,.9))); T.fuss(m,s,w); m.pop()
    T.huefte(m,w); m.push((0,8,0),ry(-.16*e+p['tw'])@rz(-p['lean'])); m.cap((0,-4,0),(0,16,0),11,13,'k'); T.rumpf(m,w)
    m.push((2,36+(T.kopfhoehe-36)*fenster(w,.55,.95),0),ry(-.2*e)); T.kopf(m,w); m.pop(); H=[]
    for s,q in((1,p['R']),(-1,p['L'])):
        A=v(-1,42,s*(22+(T.schulter-22)*e)); B,R=limb(m,A,(q[0],q[1],26,s)); E,R2=limb(m,B,(q[2],q[3],30,s))
        m.push(A,R); T.arm(m,s,w); m.pop(); m.push(B,R2); T.elle(m,s,w); H.append(lage(m,(0,-41,0))); m.pop(); m.push(A,rx(s*.35)); T.achsel(m,s,w); m.pop()
    T.beiwerk(m,w,H); schatten and w>.6 and splitter(m); m.pop(); m.pop(); return m
class Hammrak:
    """Hammerhai: der Hammerkopf wird zum Kriegshammer, das Maul zur Brust, die Schwanzflosse teilt sich auf die Waden"""
    masse=(16,36,38); kopfhoehe=68; schulter=38
    def ober(m,s,w): m.cap((0,0,0),(0,-34,0),9,8.4,'k'); m.box((1,-15,0),(11,13,11),'r',r=4,pat=lambda q:np.abs(q[...,1]+q[...,0]*.5+16)<.9,mat2='gr'); m.box((0,-26,0),(9.6,4,10),'r2',r=2)
    def unter(m,s,w):
        knie(m,'r','gr'); m.cap((0,-4,0),(0,-32,0),8.6,9,'k'); m.box((0,-21,0),(12,14,12),'r',r=4.4,pat=lambda q:(np.mod(q[...,1],7)<1.3)&(q[...,2]*s>2),mat2='r2'); m.push((10.6,-22,0),vorn); m.poly([(-7,12),(0,16),(7,12),(5,-12),(0,-17),(-5,-12)],0,4,'i2',bev=4); m.pop()
        m.push((-8,-16,0),ry(-s*.35)); m.poly([(3,-14),(-3,-18),(-18,-2),(-30,20),(-20,16),(-6,12),(3,10)],0,2.6,'r',bev=4); m.poly([(-6,-8),(-22,14),(-10,8)],0,3,'gr',bev=.9); m.pop()
    def fuss(m,s,w): fuss(m,'r','r2','w')
    def huefte(m,w): m.box((0,0,0),(12,9,16),'dm',r=4); m.push((11,-2,0),vorn); m.poly([(-12,9),(12,9),(8,-6),(0,-17),(-8,-6)],0,5.6,'r',bev=5); m.poly([(-4,4),(4,4),(0,-8)],4.6,2.4,'gr',bev=2); m.pop(); [m.push((0,0,s*19),rx(-s*.3)) and (m.poly([(-11,8),(11,8),(13,-9),(2,-18),(-11,-11)],0,3.6,'r2',bev=5),m.pop()) for s in(1,-1)]
    def rumpf(m,w):
        m.ell((0,34,0),(20,22,30),'r'); m.push((12,38,0),vorn); m.poly([(-30,10),(-18,20),(0,17),(18,20),(30,10),(24,-4),(-24,-4)],0,11,'r',bev=10); m.poly([(-20,-5),(20,-5),(14,-20),(0,-25),(-14,-20)],0,9,'i2',bev=8); m.pop() # Kiefer
        m.box((21,31.5,0),(4,3.4,18),'k',r=1.4); [(m.cap((24.4-abs(n)*.55,35.6,n*4.4),(26-abs(n)*.55,29.4,n*4.4),2.3,.3,'w'),m.cap((22.8-abs(n)*.6,26.6,n*4.4+2.2),(24.4-abs(n)*.6,32,n*4.4+2.2),2.1,.3,'w')) for n in range(-3,4)]
        [m.push((23,44,s*10),vorn@rz(-s*.35)) and (m.box((0,0,0),(5,1.7,2),'gr',r=.6),m.pop()) for s in(1,-1)]
        m.push((-14,38,0),rz(.25-.2*w)); m.poly([(4,-16),(4,14),(-10,20),(-30,34),(-40,36),(-34,18),(-22,0),(-10,-14)],0,3,'r',bev=4.6,pat=lambda q:np.abs(q[...,0]*.8+q[...,1]*.5+12)<1,mat2='gr'); m.pop(); [m.nozzle((-20,30,s*13),6,'gr',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        m.cap((-2,-18,0),(-2,-8,0),7,6,'k'); m.ell((0,0,0),(12,12,10.6),'r'); m.ell((4.6,-1.6,0),(9.2,7.2,8.6),'k'); auge(m,'gr'); m.push((9.6,-7.6,0),vorn); m.poly([(-6,3),(6,3),(4,-4),(0,-7),(-4,-4)],0,3.6,'i',bev=2.6); m.pop()
        m.push((3,8,0),vorn); m.poly([(-19,1),(-17,7),(-6,6),(0,10),(6,6),(17,7),(19,1),(6,0),(0,-3),(-6,0)],5,4.4,'r',bev=4); m.pop(); m.poly([(4,8),(6,13),(-6,24),(-18,28),(-13,12)],0,2.6,'r2',bev=2.4); [m.box((8,12,s*17),(3,3,2.4),'gr',r=1) for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8,7.4,'dm'); m.box((0,-14,0),(9.4,7,9.4),'r2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(8.6,8.6,8.6),'dm'); m.cap((0,-4,0),(0,-28,0),10.4,11.4,'r',pat=lambda q:(np.mod(q[...,1],5)<1.4)&(q[...,1]<-9)&(q[...,1]>-23)&(q[...,2]*s>-4),mat2='gr'); m.poly([(-6,4),(-7,-22),(-16,-10),(-27,8),(-14,8)],0,2.8,'r',bev=4); hand(m,'r')
    def achsel(m,s,w): m.ell((0,3,0),(13.6,12,12),'r'); m.push((0,6,s*5),rx(s*.35)); m.poly([(14,-6),(12,6),(-2,12),(-22,22),(-32,22),(-20,4),(-12,-8)],0,6,'r',bev=6); m.poly([(6,-2),(4,4),(-8,8),(-18,14),(-10,0)],0,7,'r2',bev=3); m.pop(); m.box((9,1,s*8),(3,2,5),'gr',r=.8)
    def beiwerk(m,w,H):
        A=lage(m,(0,84,0),rz(pi/2)); B=H[0]; B=(B[0],B[1]@rz(-.75)@rx(pi/2)); q=fenster(w,.3,.9); wander(m,A,B,q) # der Stiel liegt auf x
        L=q*52; m.cap((-10-10*q,0,0),(-14+L+1,0,0),4,4,'dm',pat=lines(0,6,2),mat2='k'); m.push((-14+L+6 if q>.02 else -4,0,0))
        m.box((2,0,0),(11,10,16),'r2',r=4); m.push((4,0,0),rx(pi/2)); m.poly([(-12,-12),(-10,-30),(-4,-38),(8,-38),(12,-30),(11,-14),(15,0),(11,14),(12,30),(8,38),(-4,38),(-10,30),(-12,12)],0,9,'r',bev=7,pat=lambda z:(np.abs(z[...,0]-1)<1.1)&(np.abs(z[...,1])<30),mat2='gr'); m.pop()
        for s in(1,-1): m.box((4,0,s*34),(9,9,6),'i',r=3); m.ell((13,2,s*33),(4,4,4),'gr')
        m.pop(); m.pop()
class Fangor:
    """Fangschreckenkrebs: die Fangarme werden zu Klingen, die Schwanzplatten zu den Beinen, der Schwanzfächer zu den Fersen"""
    masse=(14,38,42); kopfhoehe=68; schulter=33
    def ober(m,s,w):
        m.cap((0,0,0),(0,-36,0),7.6,7,'k')
        for n in range(3): m.push((2,-7-n*10,0),rz(-.24)); m.box((0,0,0),(10.4-n,5.4,10.8-n),'t' if n%2==0 else 't2',r=3); m.pop()
        m.box((11.6,-16,0),(1.6,8,1.8),'gt',r=.6)
    def unter(m,s,w):
        knie(m,'t','gt'); m.cap((0,-4,0),(0,-38,0),7,6.6,'k')
        for n in range(3): m.push((0,-12-n*10,0),rz(-.18)); m.box((0,0,0),(10.6-n*1.2,5.6,10.4-n*1.2),'t2' if n%2==0 else 't',r=3); m.pop()
        [(m.push((-7,-22,0),ry(a)@rz(.55-.25*w)),m.poly([(0,-10),(-4,-14),(-16,2),(-22,20),(-16,24),(-6,14),(0,2)],0,1.9,'t' if a else 't2',bev=3.4,pat=lambda q:np.abs(q[...,0]*.8+q[...,1]*.45+8)<.8,mat2='gt'),m.pop()) for a in(-.55,0,.55)]
    def fuss(m,s,w): m.box((1,-3,0),(8,7,8),'t2',r=3); m.poly([(-14,-2),(0,6),(16,-3),(20,-12),(-16,-12)],0,8.6,'t',bev=5); [m.poly([(12,-4),(30,-9),(33,-13),(12,-13)],z,2.6,'w',bev=2) for z in(-5,5)]
    def huefte(m,w): m.box((0,0,0),(10,9,14),'dm',r=4); m.push((9,-2,0),vorn); m.poly([(-10,9),(10,9),(5,-8),(0,-20),(-5,-8)],0,5,'t',bev=4); m.poly([(-3,4),(3,4),(0,-10)],4.4,2,'gt',bev=1.6); m.pop(); [(m.push((-2,-2,s*16),rx(-s*.4)),m.poly([(-10,8),(9,8),(8,-10),(-4,-22),(-12,-10)],0,3,'t2',bev=4),m.pop()) for s in(1,-1)]
    def rumpf(m,w):
        m.ell((0,33,0),(16,20,24),'t2')
        for n in range(3): m.push((9-n*.8,44-n*12,0),vorn); q=25-n*5; m.poly([(-q,8),(0,13),(q,8),(q-5,-5),(0,-9),(-q+5,-5)],0,9.6-n,'t' if n%2==0 else 't2',bev=7); m.pop()
        m.push((18,41,0),vorn); m.poly([(-5,6),(0,10),(5,6),(4,-4),(0,-10),(-4,-4)],0,4,'gt',bev=3); m.pop()
        for n in range(3): m.push((-14,48-n*13,0),rz(-.5)); m.poly([(4,-6),(6,5),(-10,10),(-18,2),(-8,-6)],0,13-n*2.4,'t' if n%2==0 else 't2',bev=6); m.pop()
        for s in(1,-1): # Laufbeine falten sich als Dornen auf den Rücken
            for n in range(3): a=.5+.9*w; m.cap((-10,46-n*12,s*14),(-14-8*w,50-n*12+10*w,s*(28-4*w)),2.6,2,'dm'); m.cap((-14-8*w,50-n*12+10*w,s*(28-4*w)),(8-34*w,40-n*12+30*w,s*(36-2*w)),2.2,.5,'t')
    def kopf(m,w):
        m.cap((-2,-18,0),(-2,-8,0),6.4,5.4,'k'); m.ell((0,0,0),(11,11.6,9.6),'t'); m.ell((4.4,-2,0),(8.4,6.8,7.8),'k'); auge(m,'gt',3.2,11.4); m.push((9,-7.4,0),vorn); m.poly([(-5,3),(5,3),(3,-4),(0,-8),(-3,-4)],0,3.4,'m',bev=2.4); m.pop()
        m.push((2,6,0),rz(-.1)); m.poly([(11,-2),(4,6),(-12,10),(-20,6),(-10,-3)],0,7,'t2',bev=5); m.pop()
        for s in(1,-1): m.cap((3,7,s*7),(6,15,s*11),2,1.7,'dm'); m.ell((7,17,s*11.6),(3.6,3.6,4),'gt'); m.cap((6,8,s*4),(12,24,s*9),1.3,1,'m'); m.cap((12,24,s*9),(-16,42,s*15),1.1,.4,'gt')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7,6.4,'dm'); m.box((0,-14,0),(8,7,8),'t2',r=3)
    def elle(m,s,w): # Klinge: im Tier nach vorn geklappt, im Mech am Unterarm nach unten
        m.ell((0,0,0),(8,8,8),'dm'); m.cap((0,-3,0),(0,-28,0),8.6,8.8,'t',pat=lambda q:np.mod(q[...,1],9)<1.4,mat2='t2'); hand(m,'t',-31); m.push((5,-16,s*8),rz(-pi/2+.02-.7*(1-w)))
        m.poly([(-16,4),(-8,9),(16,10),(44,5),(64,-6),(44,-4),(16,-3),(-8,-5)],0,3,'w',bev=4.4); m.poly([(-6,-4.4),(16,-2.4),(44,-3),(60,-6),(44,-5.6),(16,-6),(-6,-7)],0,2.6,'gt',bev=.8); m.poly([(-18,2),(-10,10),(6,12),(12,2),(-6,-6)],0,4.4,'t',bev=3); m.pop()
    def achsel(m,s,w): m.ell((0,2,0),(11,10.6,10),'t2'); [(m.push((0,8-n*6,s*(2+n*4)),rx(s*(.1+n*.25))),m.poly([(13,-4),(9,5),(-8,8),(-20,6),(-14,-5)],0,5.6,'t' if n%2==0 else 't2',bev=5),m.pop()) for n in range(3)]
    def beiwerk(m,w,H): pass
class Narvox:
    """Narwal: der Stoßzahn wird zur Lanze, der Kopf zur Brust, die Fluke zum Schild"""
    masse=(15,36,40); kopfhoehe=67; schulter=36
    def ober(m,s,w): m.cap((0,0,0),(0,-34,0),8.6,8,'k'); m.ell((1,-15,0),(11.6,16,11.6),'p',pat=lambda q:np.abs(q[...,0]-3*np.sin(q[...,1]*.24))<1,mat2='gp')
    def unter(m,s,w): knie(m,'p','gp'); m.cap((0,-4,0),(0,-34,0),8,8,'k'); m.cap((0,-10,0),(0,-32,0),11,12.4,'p',pat=lines(1,9,1.3),mat2='p2'); m.push((10,-22,0),vorn); m.poly([(-7,13),(0,18),(7,13),(5,-12),(0,-17),(-5,-12)],0,4.6,'i',bev=4.4); m.pop(); m.box((-1,-22,s*12.4),(1.4,8,1.4),'gp',r=.5)
    def fuss(m,s,w): fuss(m,'p','p2','i')
    def huefte(m,w): m.box((0,0,0),(12,9,15),'dm',r=4); m.push((11,-2,0),vorn); m.poly([(-12,9),(12,9),(7,-8),(0,-18),(-7,-8)],0,5.6,'i',bev=5); m.poly([(-4,4),(4,4),(0,-9)],4.6,2.4,'gp',bev=2); m.pop(); [(m.push((-1,-1,s*18),rx(-s*.34)),m.poly([(-13,9),(11,9),(12,-8),(-2,-24),(-13,-14)],0,3.6,'p2',bev=5),m.pop()) for s in(1,-1)]
    def rumpf(m,w):
        m.ell((0,34,0),(19,21,29),'p'); m.push((10,24,0),vorn); m.poly([(-20,6),(20,6),(13,-12),(0,-18),(-13,-12)],0,10,'i',bev=8); m.pop()
        for n in range(3): m.push((-17,50-n*15,0),rz(pi/2+.1)); m.poly([(8,-3),(5,3),(-6,8),(-12,6),(-8,-3)],0,10-n*1.6,'p2',bev=5); m.pop()
        [m.nozzle((-18,30,s*13),6,'gp',(-.8,-.6,0)) for s in(1,-1)]
        A=lage(m,(0,58,0),rz(pi/2)); B=lage(m,(12,41,0),rz(-.2)); wander(m,A,B,fenster(w,.35,.85)); m.ell((0,0,0),(18,13.6,14.6),'p'); m.ell((4,-6,0),(14,8,12),'i'); m.push((-2,11,0)); m.poly([(10,-3),(6,4),(-8,8),(-16,6),(-10,-3)],0,7,'p2',bev=5); m.pop()
        for s in(1,-1): m.ell((10,3,s*10.4),(3.8,2.6,2.8),'gp')
        m.cap((12,3,0),(19,5,0),7,5.6,'m'); m.ell((20,5,0),(3,4,4),'gp'); m.pop()
    def kopf(m,w):
        m.cap((-2,-18,0),(-2,-8,0),6.8,6,'k'); m.ell((0,0,0),(11.6,12,10.4),'p'); m.ell((4.4,-2,0),(9,7,8.4),'k'); auge(m,'gp'); m.push((9.4,-7.6,0),vorn); m.poly([(-6,3),(6,3),(4,-4),(0,-7),(-4,-4)],0,3.6,'i',bev=2.6); m.pop()
        m.cap((8,7,0),(18,30,0),3,.4,'w',pat=lambda q:np.mod(q[...,1]+q[...,2]*1.4,5)<1.5,mat2='gp'); m.push((3,7,0),vorn); m.poly([(-12,-4),(-13,6),(0,11),(13,6),(12,-4),(0,0)],5,4.2,'i',bev=4); m.pop(); [(m.push((-3,4,s*9),rx(s*.3)),m.poly([(4,-4),(2,5),(-12,16),(-20,16),(-8,-2)],0,2.2,'p2',bev=3),m.pop()) for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.8,7.2,'dm'); m.ell((0,-13,0),(9.6,9,9.6),'p2')
    def elle(m,s,w):
        m.ell((0,0,0),(8.6,8.6,8.6),'dm'); m.cap((0,-4,0),(0,-28,0),10,11,'p',pat=lambda q:np.abs(q[...,0]-3*np.sin(q[...,1]*.22))<1,mat2='gp'); hand(m,'p')
        if s<0: # Fluke als Schild
            m.push((4,-20,-14),rx(-.1)@rz(.25-.6*(1-w))); m.poly([(0,34),(-16,26),(-20,6),(-12,-18),(0,-36),(12,-18),(20,6),(16,26)],0,3.4,'p',bev=6,pat=lambda q:np.abs(np.abs(q[...,0])+np.abs(q[...,1])*.45-13)<1,mat2='gp'); m.poly([(0,18),(-8,8),(0,-16),(8,8)],0,5,'i',bev=4); m.pop()
    def achsel(m,s,w): m.ell((0,3,0),(13,11.6,11.6),'p'); m.push((-1,7,s*4),rx(s*.3)); m.poly([(13,-7),(12,4),(0,10),(-20,20),(-28,18),(-18,2),(-10,-8)],0,5.6,'i',bev=5.6); m.pop(); m.box((9,0,s*8),(3,2,5),'gp',r=.8)
    def beiwerk(m,w,H): # Stoßzahn
        A=lage(m,(-4,74,0),rz(pi/2)); B=(H[0][0],H[0][1]@rz(-pi/2)); q=fenster(w,.3,.85); wander(m,A,B,q); x=-30*q
        m.cap((x,0,0),(6,0,0),3.4,3.4,'dm'); m.cap((4,0,0),(10,0,0),8.4,6.4,'m'); m.cap((8,0,0),(66,0,0),5.4,.5,'w',pat=lambda z:np.mod(z[...,0]*.9+np.arctan2(z[...,2],z[...,1])*1.4,8)<2.4,mat2='gp'); m.pop()
class Krabrok:
    """Panzerkrabbe: die Scheren bleiben die Hände, der Panzer wird zum Rückenschild, die Laufbeine zu Dornen"""
    masse=(20,30,34); kopfhoehe=62; schulter=44
    def ober(m,s,w): m.cap((0,0,0),(0,-28,0),10.4,9.6,'k'); m.box((1,-13,0),(13,11,13),'o',r=5,pat=lambda q:np.abs(q[...,1]+17)<1,mat2='o2')
    def unter(m,s,w): knie(m,'o','go'); m.cap((0,-4,0),(0,-28,0),9.4,10,'k'); m.box((0,-19,0),(14.4,13,14.4),'o',r=5.4); m.push((12.6,-20,0),vorn); m.poly([(-9,11),(0,15),(9,11),(7,-10),(0,-15),(-7,-10)],0,4.4,'o2',bev=4.4); m.poly([(-3,4),(3,4),(0,-7)],4,2,'go',bev=1.6); m.pop(); [m.cap((-6,-12-n*9,s*12),(-10,-9-n*9,s*21),3,.4,'m') for n in range(2)]
    def fuss(m,s,w): m.box((0,-3,0),(12,7,13),'o2',r=4); m.poly([(-20,-1),(0,7),(22,-3),(28,-13),(-22,-13)],0,14,'o',bev=6); m.box((3,-13,0),(23,2.4,15),'dm',r=1.2); [m.poly([(18,-5),(33,-10),(35,-14),(18,-14)],z,3.6,'m',bev=2) for z in(-9.4,0,9.4)]
    def huefte(m,w): m.box((0,0,0),(14,10,20),'dm',r=4); m.push((13,-2,0),vorn); m.poly([(-14,9),(14,9),(9,-7),(0,-15),(-9,-7)],0,6,'o2',bev=5); m.poly([(-4,4),(4,4),(0,-7)],5,2.4,'go',bev=2); m.pop(); [(m.push((1,1,s*24),rx(-s*.3)),m.poly([(-13,8),(13,8),(14,-9),(2,-17),(-13,-11)],0,4.4,'o',bev=5),m.pop()) for s in(1,-1)]
    def rumpf(m,w):
        m.ell((0,33,0),(24,22,36),'o'); m.ell((8,28,0),(20,17,26),'dm')
        for n in range(4): m.push((22-n*1.2,40-n*9,0),vorn); q=22-n*3.4; m.poly([(-q,4),(0,6),(q,4),(q-3,-4),(0,-6),(-q+3,-4)],0,6,'o2' if n%2 else 'o',bev=3.6); m.pop()
        m.box((25,46,0),(4,4.4,13),'k',r=2); [m.box((28.4,46,z),(1.6,3,1),'go',r=.4) for z in(-9,-5,-1,3,7)]
        m.push((-10,36,0),rz(.08)@ry(-pi/2)); m.poly([(-46,8),(-36,30),(-14,42),(14,42),(36,30),(46,8),(38,-20),(18,-34),(-18,-34),(-38,-20)],4,11,'o',bev=15,pat=lambda q:np.abs(np.hypot(q[...,0]*.8,q[...,1])-22)<1.2,mat2='go'); m.poly([(-14,4),(0,18),(14,4),(8,-14),(-8,-14)],14,4,'o2',bev=4); m.pop()
        for s in(1,-1):
            for n in range(3): y=54-n*17; a=w; m.cap((-12,y,s*30),(-20,y+10*a-6*(1-a),s*48),4,3.4,'o2'); m.ell((-20,y+10*a-6*(1-a),s*48),(4.2,4.2,4.2),'dm'); m.cap((-20,y+10*a-6*(1-a),s*48),(-26*a+22*(1-a),y+32*a-4*(1-a),s*(54+4*(1-a))),3.8,.7,'o',pat=lambda q:np.mod(q[...,1],8)<1.2,mat2='o2')
    def kopf(m,w):
        m.cap((-2,-14,0),(-2,-6,0),8,7,'k'); m.ell((0,0,0),(12.4,10.6,12),'o'); m.ell((4.8,-1.6,0),(9.4,6.6,10),'k'); auge(m,'go',4.2,13); m.push((10,-6.6,0),vorn); m.poly([(-8,3),(8,3),(6,-4),(0,-6),(-6,-4)],0,3.8,'m',bev=2.6); m.pop(); m.push((2,6,0),vorn); m.poly([(-14,-3),(-10,6),(0,9),(10,6),(14,-3),(0,1)],5,4.6,'o2',bev=4); m.pop()
        for s in(1,-1): m.cap((4,7,s*7),(8,17,s*10),2.4,2,'dm'); m.ell((9,19,s*10.4),(4,4,4),'go')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),9,8.4,'dm'); m.box((0,-13,0),(10.4,7,10.4),'o2',r=3)
    def elle(m,s,w):
        m.ell((0,0,0),(10,10,10),'o2'); m.cap((0,-3,0),(0,-22,0),11,12.4,'o',pat=lines(1,8,1.3),mat2='o2'); m.push((0,-24,0),rz(-pi/2)); G=1 if s>0 else .86
        P=lambda L:[(x*G,y*G) for x,y in L]
        m.box((4,0,0),(9,12,11),'o2',r=4); m.poly(P([(2,3),(4,20),(18,28),(38,24),(54,6),(38,11),(26,10),(16,2)]),0,10,'o',bev=7,pat=lambda q:np.abs(q[...,1]-18+np.abs(q[...,0]-22)*.3)<1,mat2='go'); m.poly(P([(2,-1),(6,-15),(22,-20),(48,-4),(36,-6),(24,-6),(16,-1)]),0,8,'o2',bev=6)
        [m.cap((x*G,y*G,0),(x*G+1,y*G-6,0),2.4,.4,'w') for x,y in((25,10),(33,11),(41,9))]; m.pop()
    def achsel(m,s,w): m.ell((0,4,0),(15.6,13.4,13.4),'o'); m.push((0,10,s*4),rx(s*.3)); m.poly([(-16,-6),(-14,6),(0,11),(14,6),(16,-6)],0,10,'o2',bev=7); m.pop(); [m.cap((x,12,s*9),(x*1.3,25,s*17),3.6,.5,'m') for x in(-8,1,10)]
    def beiwerk(m,w,H): pass
class Mantaris:
    """Rochen: die Schwingen werden zum Umhang, der Schwanz zur Doppelgleve"""
    masse=(13,40,44); kopfhoehe=69; schulter=32
    def ober(m,s,w): m.cap((0,0,0),(0,-38,0),7.4,6.8,'k'); m.box((1,-16,0),(9.4,15,9.4),'i',r=4,pat=lambda q:np.abs(q[...,1]+q[...,0]*.7+16)<.9,mat2='gi'); m.box((0,-31,0),(7.6,4,8),'i2',r=2)
    def unter(m,s,w): knie(m,'i','gi'); m.cap((0,-4,0),(0,-40,0),6.8,6.4,'k'); m.box((0,-24,0),(9.4,17,9.4),'i',r=4); m.push((8,-24,0),vorn); m.poly([(-6,16),(0,21),(6,16),(4,-14),(0,-20),(-4,-14)],0,4,'i2',bev=4); m.poly([(-1.4,10),(1.4,10),(0,-12)],3.6,1.6,'gi',bev=.8); m.pop(); m.poly([(-4,2),(-6,-28),(-13,-16),(-21,8),(-12,4)],0,2.2,'i2',bev=3)
    def fuss(m,s,w): m.box((0,-3,0),(7,7,7),'i2',r=3); m.poly([(-16,2),(-6,6),(14,-3),(30,-12),(-13,-12)],0,7.4,'i',bev=5); m.poly([(6,-1),(22,-8),(10,-8)],0,7.8,'gi',bev=.8)
    def huefte(m,w): m.box((0,0,0),(10,8,13),'dm',r=4); m.push((9,-2,0),vorn); m.poly([(-10,8),(10,8),(4,-10),(0,-24),(-4,-10)],0,4.6,'i',bev=4); m.poly([(-2.6,4),(2.6,4),(0,-14)],4,2,'gi',bev=1.4); m.pop(); [(m.push((-1,-2,s*15),rx(-s*.34)),m.poly([(-10,8),(9,8),(7,-12),(-8,-32),(-12,-12)],0,2.8,'i2',bev=4),m.pop()) for s in(1,-1)]
    def rumpf(m,w):
        m.ell((0,34,0),(15,20,23),'i2'); m.push((9,38,0),vorn); m.poly([(-24,10),(-12,17),(0,11),(12,17),(24,10),(18,-6),(6,-14),(0,-24),(-6,-14),(-18,-6)],0,9.4,'i',bev=8); m.poly([(-4,4),(0,8),(4,4),(0,-12)],8,3,'gi',bev=2.6); m.pop()
        A=lage(m,(-3,54,0),rz(pi/2)); B=lage(m,(-8,52,0),rz(.5)); wander(m,A,B,fenster(w,.35,.9)); m.ell((0,0,0),(15,8,11),'i') # Rochenkopf legt sich als Kragen auf den Rücken
        for s in(1,-1): m.push((10,0,s*8),ry(-s*.24)); m.poly([(-6,-4),(4,-3),(20,-1),(27,5),(14,4),(2,5),(-6,4)],0,2.8,'i2',bev=2.6); m.pop(); m.ell((7,4,s*10),(3.6,2.6,2.6),'gi')
        m.pop(); [m.nozzle((-14,30,s*9),5,'gi',(-.8,-.6,0)) for s in(1,-1)]
        for s in(1,-1): # Schwingen: im Flug weit gespannt, im Mech hochgestellt und nach hinten
            A=lage(m,(-8,38,s*8),rz(pi/2)@rx(s*pi/2)); B=lage(m,(-14,46,s*8),ry(s*.95 if s>0 else pi+s*.95+.0)@rz(.5) if False else np.stack([v(0,1,0),unit((-.62,.34,s*.86)),np.cross(v(0,1,0),unit((-.62,.34,s*.86)))],1)); B=(B[0],np.stack([unit(B[1][:,0]-B[1][:,1]*float(B[1][:,0]@B[1][:,1])),B[1][:,1],np.cross(unit(B[1][:,0]-B[1][:,1]*float(B[1][:,0]@B[1][:,1])),B[1][:,1])],1).astype(F)); wander(m,A,B,fenster(w,.25,.9))
            m.poly([(24,0),(26,16),(18,36),(0,64),(-16,82),(-16,60),(-26,42),(-24,24),(-34,8),(-26,0)],0,3.2,'i',bev=11,pat=lambda q:(np.abs(np.mod(q[...,0]+q[...,1]*.62+3,18)-8)<1)&(q[...,1]>12)&(q[...,1]<66),mat2='gi'); m.poly([(16,2),(16,14),(4,38),(-8,38),(-14,16),(-16,2)],0,4.6,'i2',bev=5); m.pop()
    def kopf(m,w):
        m.cap((-2,-18,0),(-2,-8,0),6,5.4,'k'); m.ell((0,0,0),(10.8,11.6,9.4),'i'); m.ell((4.2,-2,0),(8.4,6.8,7.6),'k'); auge(m,'gi',3.2,11.2); m.push((9,-7.4,0),vorn); m.poly([(-5,3),(5,3),(3,-4),(0,-8),(-3,-4)],0,3.2,'m',bev=2.4); m.pop()
        m.push((2,7,0),vorn); m.poly([(-24,-10),(-16,4),(-7,9),(0,6),(7,9),(16,4),(24,-10),(12,-1),(5,0),(0,-4),(-5,0),(-12,-1)],5,4,'i',bev=3.6,pat=lambda q:np.abs(q[...,1]-4+np.abs(q[...,0])*.42)<.8,mat2='gi'); m.pop(); m.poly([(-3,7),(3,10),(-8,22),(-20,28),(-13,11)],0,2.2,'i2',bev=2.4)
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),6.8,6.2,'dm'); m.box((0,-14,0),(7.8,7,7.8),'i2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(7.6,7.6,7.6),'dm'); m.box((0,-16,0),(8.4,13,8.4),'i',r=4,pat=lambda q:np.abs(q[...,1]+q[...,0]*.6+18)<.9,mat2='gi'); m.poly([(-4,4),(-6,-24),(-14,-8),(-22,14),(-12,8)],0,2.2,'i2',bev=3.4); hand(m,'i',-31)
    def achsel(m,s,w): m.ell((0,2,0),(11,10,9.6),'i2'); m.push((0,6,s*3),rx(s*.3)); m.poly([(13,-6),(12,3),(0,9),(-18,20),(-28,20),(-18,2),(-10,-7)],0,4.6,'i',bev=5,pat=lambda q:np.abs(q[...,0]*.5+q[...,1]-3)<.8,mat2='gi'); m.pop()
    def beiwerk(m,w,H): # Schwanz: im Tier hinten zwischen den Beinen, im Mech Stab mit zwei Klingen
        A=lage(m,(-3,-60,0),rz(-pi/2)); B=(H[0][0],H[0][1]@rz(.12)); q=fenster(w,.3,.85); wander(m,A,B,q); m.cap((-26 if q<.01 else -34*q-26*(1-q),0,0),(34*q+26*(1-q),0,0),3.2,3.2,'dm',pat=lines(0,7,2),mat2='i2')
        for s in((1,-1) if q>.3 else (1,)): m.push((s*(30*q+24*(1-q)),0,0),rz(0 if s>0 else pi)); m.poly([(-4,-4),(-2,6),(12,9),(30,4),(42,-10),(26,-5),(12,-5)],0,2.4,'w',bev=3.6); m.poly([(2,5),(12,7.6),(28,3.4),(38,-7),(26,1),(12,4)],0,2.8,'gi',bev=.8); m.ell((-2,0,0),(5,5.4,5),'i'); m.pop()
        m.pop()
TEILE=dict(hai=Hammrak,fang=Fangor,narwal=Narvox,krabbe=Krabrok,rochen=Mantaris)
