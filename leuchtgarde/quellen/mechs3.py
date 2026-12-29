"""Region 3, das Prisma: Cervox, Libellor, Chamyx, Ursaro und Strigara als Mechs. Bauplan und Verwandlung wie in mechs.py."""
from mechs2 import *
from prisma import scherbe
import mechs
MATS['q']=('#cfe4ff',1.3) # geschliffener Kristall
mechs.TIER.update({
 'hirsch':dict(SEHNE,roll=-1.25,lean=0,R=(1.35,.12,1.5,.05),L=(1.05,.12,1.3,.05),lg=[(1.3,.15,.1),(1.05,.15,-.2)]),
 'libelle':dict(SEHNE,roll=-1.5,lean=0,lg=[(-.04,-.16,.05),(.04,-.16,.05)],R=(.6,.2,1.8,-.1),L=(.5,.2,1.7,-.1)),
 'chamaeleon':dict(SEHNE,roll=-1.35,lean=0,lg=[(1.2,.6,.2),(1.5,.6,.5)],R=(1.5,.6,1.9,.2),L=(1.3,.6,1.7,.2)),
 'baer':dict(SEHNE,roll=-1.3,lean=0,lg=[(1.2,.35,.1),(1.5,.35,.4)],R=(1.5,.3,1.5,.1),L=(1.1,.3,1.2,.1)),
 'eule':dict(SEHNE,roll=-1.4,lean=0,lg=[(.5,.12,-.4),(.7,.12,-.3)],R=(-.3,.4,-.4,.3),L=(-.3,.4,-.4,.3))})
def geweih(m,g,k=1.,s=1): # eine Stange, wächst nach oben (y), Sprossen nach vorn (x)
    P=[v(0,0,0),v(-5,15,s*5),v(-3,32,s*10),v(5,48,s*12)]; P=[p*k for p in P]
    for i in range(3): m.cap(tuple(P[i]),tuple(P[i+1]),(4.2-i*.7)*k,(3.5-i*.7)*k,'q')
    for i,d_,L,w_ in((1,1.0,19,3.4),(2,.75,24,3.6),(3,.35,21,3.2),(2,-.5,17,3)): scherbe(m,tuple(P[i]),L*k,w_*k,-d_,s*.2,'q',g)
def auf(m,A,B,t): return wander(m,A,B,t)
class Cervox:
    """Hirsch: das Kristallgeweih teilt sich auf beide Unterarme, eine kleine Krone bleibt am Helm"""
    masse=(15,38,42); kopfhoehe=69; schulter=36
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),8.2,7.6,'k'); m.box((1,-15,0),(10.6,14,10.6),'r',r=4.6); m.push((11,-15,0),vorn); m.poly([(-5,9),(0,13),(5,9),(3,-8),(0,-12),(-3,-8)],0,2.6,'q',bev=2.6,pat=lambda q:np.abs(q[...,0])<.9,mat2='gr'); m.pop(); m.box((0,-29,0),(8.8,4,9.2),'r2',r=2)
    def unter(m,s,w): knie(m,'r','gr'); m.cap((0,-4,0),(0,-38,0),7,6.4,'k'); m.box((1,-24,0),(9.6,14,9.6),'r',r=4); m.push((9,-24,0),vorn); m.poly([(-7,12),(0,17),(7,12),(4,-12),(0,-17),(-4,-12)],0,4,'r2',bev=4); m.pop(); scherbe(m,(-7,-14,0),19,3.4,.9,0,'q','gr')
    def fuss(m,s,w): m.box((0,-3,0),(7,7,7),'dm',r=3); [m.push((1,0,z),ry(-z*.03)) and (m.poly([(-13,-1),(-3,6),(11,0),(21,-12),(-14,-12)],0,5.4,'m',bev=4),m.pop()) for z in(-5.4,5.4)]; m.box((-2,1,0),(8,4,9.4),'r',r=3)
    def huefte(m,w): schurz(m,'r','r2','gr',17); scherbe(m,(-11,2,0),15,3.4,1.9,0,'q','gr')
    def rumpf(m,w):
        m.ell((0,34,0),(18,21,27),'r'); m.push((11,38,0),vorn); m.poly([(-29,12),(-13,18),(0,11),(13,18),(29,12),(21,-8),(8,-18),(0,-25),(-8,-18),(-21,-8)],0,9.6,'r',bev=9); m.poly([(-23,9),(-12,12),(-6,1),(-11,-9),(-18,-5)],7.6,3.2,'r2',bev=2.4); m.poly([(23,9),(12,12),(6,1),(11,-9),(18,-5)],7.6,3.2,'r2',bev=2.4); m.poly([(0,10),(6,4),(5,-6),(0,-13),(-5,-6),(-6,4)],8,5,'q',bev=4,pat=lambda q:np.abs(q[...,0])<1.1,mat2='gr'); m.pop()
        A=lage(m,(8,70,0),rz(.75)); B=lage(m,(-8,52,0),rz(.35)); auf(m,A,B,fenster(w,.35,.9)); m.cap((0,-20,0),(0,4,0),10,7.6,'r',pat=lines(1,7,1.3),mat2='r2')
        if w<.75: m.push((4,10,0),rz(-.95)); m.ell((0,0,0),(11,9,8.4),'r'); m.poly([(2,7),(14,5),(27,-3),(26,-8),(10,-7),(0,-6)],0,6,'r',bev=4); m.box((25,-5,0),(3,3,4),'k',r=1.4); [m.ell((9,2.6,s*6.8),(3.2,2.4,2.2),'gr') for s in(1,-1)]; m.pop()
        m.pop(); [m.nozzle((-16,28,s*11),5.4,'gr',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'r','m','gr'); m.push((3,7,0),vorn); m.poly([(-12,-3),(-11,6),(-4,8),(0,13),(4,8),(11,6),(12,-3),(0,1)],4,4.6,'r2',bev=4); m.poly([(-2,4),(0,10),(2,4),(0,0)],8,2,'gr',bev=1.2); m.pop()
        for s in(1,-1): m.push((-1,9,s*6),rx(s*.45)); geweih(m,'gr',.52,s); m.pop(); m.push((-3,3,s*9),rx(s*1.)@rz(.5)); m.poly([(-3,0),(3,0),(1,11),(-4,8)],0,1.6,'r2',bev=1.4); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.8,7.2,'dm'); m.box((0,-14,0),(9,7,9),'r2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(8.4,8.4,8.4),'dm'); m.cap((0,-4,0),(0,-28,0),9.6,10.4,'r',pat=lines(1,8,1.3),mat2='r2'); hand(m,'r')
    def achsel(m,s,w): m.ell((0,3,0),(13,11.6,11.4),'r2'); m.push((0,8,s*4),rx(s*.3)); m.poly([(14,-7),(12,5),(0,11),(-14,10),(-16,-6)],0,7,'r',bev=6); m.pop(); [scherbe(m,(x,11,s*(5+z)),h,3.8,n,s*k,'q','gr') for x,z,h,n,k in((-4,1,25,.25,.4),(5,3,17,-.25,.6))]
    def beiwerk(m,w,H):
        q=fenster(w,.3,.88)
        for s,(P,R) in zip((1,-1),H): A=lage(m,(2,88,s*7),rz(.95)@rx(s*.3)); B=(P+R@v(0,20,s*10),R@rz(pi-.12)); auf(m,A,B,q); m.cap((0,-8*q,0),(0,2,0),4.6,4.6,'dm'); geweih(m,'gr',1.,s); m.pop()
class Libellor:
    """Libelle: vier Glasschwingen am Rücken, der Schwanz wird zum Langschwert, die Facettenaugen wandern auf die Schultern"""
    masse=(13,40,44); kopfhoehe=69; schulter=32
    def ober(m,s,w): m.cap((0,0,0),(0,-38,0),7.4,6.8,'k'); m.box((1,-16,0),(9.2,14,9.4),'t',r=4); m.box((10,-16,0),(1.4,9,1.8),'gt',r=.6); m.cap((0,-31,0),(0,-34,0),8.6,8,'t2')
    def unter(m,s,w): knie(m,'t','gt'); [m.cap((0,-7-n*8,0),(0,-13-n*8,0),8-n*.5,7.4-n*.5,'t' if n%2 else 't2') or m.ell((0,-14-n*8,0),(7.6-n*.5,1.7,7.6-n*.5),'gt' if n%2 else 'dm') for n in range(4)]; m.push((-6,-14,0),rz(.32-.2*(1-w))); m.poly([(2,-12),(-4,-16),(-11,2),(-15,24),(-7,16),(2,8)],0,1.8,'q',bev=2.6,pat=lambda q:np.abs(np.mod(q[...,1],8)-4)<.8,mat2='gt'); m.pop()
    def fuss(m,s,w): m.box((0,-3,0),(6.6,7,6.8),'t2',r=3); m.poly([(-15,2),(-5,6),(13,-3),(30,-12),(-13,-12)],0,7,'t',bev=5); m.poly([(8,-2),(23,-8.4),(10,-8.6)],0,7.6,'gt',bev=.8)
    def huefte(m,w): schurz(m,'t','t2','gt',15)
    def rumpf(m,w):
        m.ell((0,34,0),(16,20,23),'t'); m.push((9,38,0),vorn); m.poly([(-24,11),(-12,17),(0,12),(12,17),(24,11),(17,-7),(6,-14),(0,-23),(-6,-14),(-17,-7)],0,9,'t2',bev=8); m.poly([(-13,9),(0,5),(13,9),(5,-6),(0,-15),(-5,-6)],5,5,'t',bev=5); m.poly([(0,5),(4,0),(0,-9),(-4,0)],9,3,'gt',bev=2.4); m.pop()
        for s in(1,-1):
            for i,(L,o0,o1,hz) in enumerate(((92,.18,.62,50),(80,-.3,-.28,38))):
                A=lage(m,(-8,hz+6-i*12,s*7),rz(pi/2)@rx(s*(pi/2-.16))@rz(o0)); y=unit((-.5,.78-i*.72,s*.78)); x=unit(v(.6,.5,0)-y*float(v(.6,.5,0)@y)); B=lage(m,(-14,hz,s*7),np.stack([x,y,np.cross(x,y)],1).astype(F)); auf(m,A,B,fenster(w,.2,.9))
                m.poly([(4,0),(9,L*.4),(8,L*.78),(1,L),(-9,L*.92),(-15,L*.6),(-9,L*.2),(-3,0)],0,1.8,'q',bev=2.6,pat=lambda q:(np.abs(np.mod(q[...,1]+np.abs(q[...,0])*.7,13)-6)<.8)|(np.abs(q[...,0]+1.5)<.8),mat2='gt'); m.cap((4,0,0),(8,L*.8,0),2.5,1.3,'t2'); m.box((4.4,L*.8,0),(3.4,6,2.4),'gt',r=1); m.pop()
        [m.nozzle((-14,26,s*8),5,'gt',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'t','m','gt'); [m.ell((3,5,s*8.6),(8,7.4,4.6),'gt',pat=lambda q:(np.mod(q[...,0],3.4)<.9)|(np.mod(q[...,1],3.4)<.9),mat2='t2') for s in(1,-1)]; m.poly([(12,6),(4,13),(-10,14),(-20,9),(-8,4)],0,4,'t2',bev=3); [m.cap((8,10,s*3),(20,25,s*9),1.3,.3,'gt') for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),6.8,6.2,'dm'); m.box((0,-14,0),(7.8,7,7.8),'t2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(7.6,7.6,7.6),'dm'); m.cap((0,-3,0),(0,-28,0),8.4,8.6,'t',pat=lines(1,8,1.6),mat2='gt'); hand(m,'t',-31); m.poly([(-4,4),(-6,-24),(-12,-8),(-18,12),(-10,8)],0,1.8,'q',bev=2.6)
    def achsel(m,s,w): m.ell((0,2,0),(10.6,10,9.6),'t2'); m.push((0,7,s*4),rx(s*.34)); m.poly([(14,-6),(12,4),(0,9),(-18,14),(-24,10),(-14,-6)],0,4.8,'t',bev=5); m.pop(); m.ell((2,5,s*10),(7,6.6,5),'gt',pat=lambda q:(np.mod(q[...,0],3.6)<.9)|(np.mod(q[...,1],3.6)<.9),mat2='t2')
    def beiwerk(m,w,H): # Schwanz: im Tier zwischen den Beinen nach hinten, im Mech Langschwert
        A=lage(m,(-2,-8,0),rz(-pi/2)); B=(H[0][0],H[0][1]@rz(-.55)); q=fenster(w,.3,.85); auf(m,A,B,q); m.cap((-14*q,0,0),(8*q+.1,0,0),3.4,3.4,'dm'); m.box((9*q,0,0),(2.6,3+9*q,3+3*q),'t2',r=2)
        for n in range(6): x=6+n*9.6; r=7.8*(1-q)+4.6*q-n*(.5-.2*q); m.cap((x,0,0),(x+9,0,0),r,r-.5,'t' if n%2 else 't2'); m.ell((x+9,0,0),(2,r,r),'gt' if n%2 else 'dm')
        if q>.25: L=78*q; m.poly([(10,3.4),(10,8*q+3),(L*.7,8*q+2),(L+22,0),(L*.7,-8*q-2),(10,-8*q-3),(10,-3.4)],0,2,'q',bev=4,pat=lambda p:np.abs(np.abs(p[...,1])-7)<.8,mat2='gt')
        else: [m.push((62,0,0),rx(a)) and (m.poly([(0,3),(9,5),(24,0),(9,-5),(0,-3)],0,2.2,'q',bev=2.4),m.pop()) for a in(-.5,.5)]
        m.pop()
class Chamyx:
    """Chamäleon: der eingerollte Schwanz wird zum Schild, die Zunge zur Lanze, die Drehaugen sitzen auf den Schultern"""
    masse=(16,35,38); kopfhoehe=66; schulter=37
    st=lambda q:np.abs(np.mod(q[...,1]+np.sin(q[...,0]*.3)*3,11)-5)<1
    def ober(m,s,w): m.cap((0,0,0),(0,-33,0),8.8,8.2,'k'); m.ell((1,-15,0),(11.6,15.6,11.6),'p',pat=Chamyx.st,mat2='gp')
    def unter(m,s,w): knie(m,'p2','gp'); m.cap((0,-4,0),(0,-34,0),8.4,8.6,'k'); m.cap((0,-11,0),(0,-31,0),10.6,11.6,'p',pat=Chamyx.st,mat2='gp'); m.poly([(-8,-4),(-9,-28),(-18,-18),(-24,2),(-14,2)],0,2.8,'p2',bev=3.6)
    def fuss(m,s,w): m.ell((0,-5,0),(10,7.6,10),'p2'); [m.push((3,-8,0),ry(-a)) and (m.cap((0,1,0),(14,-1,0),4.6,4,'p'),m.cap((14,-1,0),(26,-5.4,0),3.4,.8,'m'),m.pop()) for a in(-.4,.4)]; m.cap((-5,-7,0),(-17,-10,0),4,1,'m')
    def huefte(m,w): schurz(m,'p','p2','gp',18)
    def rumpf(m,w):
        m.ell((0,34,0),(19,21,29),'p',pat=lambda q:np.abs(np.mod(q[...,1]+np.abs(q[...,2])*.5,14)-7)<1.2,mat2='gp'); m.push((12,36,0),vorn)
        for n in range(4): q=19-n*3; m.poly([(-q,15-n*10),(0,18-n*10),(q,15-n*10),(q-3,7-n*10),(0,4-n*10),(-q+3,7-n*10)],0,8-n*.4,'p2' if n%2 else 'i2',bev=4)
        m.poly([(0,16),(5,11),(0,2),(-5,11)],7,4,'gp',bev=3); m.pop()
        for n in range(6): scherbe(m,(-15-np.sin(n*.6)*3,58-n*9,0),17-abs(n-2)*1.6,3.8,1.35,0,'q','gp')
        A=lage(m,(4,64,0),rz(pi/2)); B=lage(m,(-9,58,0),rz(.25)); auf(m,A,B,fenster(w,.35,.9)) # Kopf legt sich als Kragen in den Nacken
        q=1-w; m.ell((3,1,0),(15,11,12),'p'); m.poly([(8,8),(2,18),(-14,31),(-21,28),(-17,12),(-10,4)],0,6,'p2',bev=6,pat=lambda q:np.abs(np.mod(q[...,0]*.8+q[...,1],10)-5)<.9,mat2='gp')
        if q>.3: m.poly([(6,7),(22,4),(33,-2),(31,-5),(10,-4)],0,8,'p',bev=5); m.box((17,-8,0),(13,2.6,7),'p2',r=2.4)
        m.pop(); [m.nozzle((-17,26,s*12),5.4,'gp',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w): helm(m,'p','p2','gp',.8); m.poly([(9,8),(4,17),(-10,29),(-18,28),(-15,12),(-8,5)],0,4.6,'p',bev=4.6,pat=lambda q:np.abs(np.mod(q[...,0]*.8+q[...,1],9)-4)<.9,mat2='gp'); [scherbe(m,(-1,9,s*8),13,2.6,.4,s*.5,'q','gp') for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8,7.6,'dm'); m.ell((0,-13,0),(9.8,8.6,9.8),'p2')
    def elle(m,s,w): m.ell((0,0,0),(8.8,8.8,8.8),'dm'); m.cap((0,-4,0),(0,-28,0),10,11.4,'p',pat=Chamyx.st,mat2='gp'); hand(m,'p')
    def achsel(m,s,w): # Drehauge
        m.ell((0,3,0),(14,12.4,12),'p2'); m.push((3,6,s*5),rx(-s*.2)@ry(-s*.5)); m.ell((0,0,s*2),(11,11,10),'p',pat=lambda q:np.mod(np.hypot(q[...,0],q[...,1]),4)<.9,mat2='p2'); m.ell((0,0,s*10.6),(5.4,5.4,3.4),'gp'); m.ell((0,0,s*13.4),(2.2,2.4,1.4),'k'); m.pop()
    def beiwerk(m,w,H):
        q=fenster(w,.3,.88); A=lage(m,(-8,-16,0),rz(-.35)); P,R=H[1]; B=(P+R@v(8,16,-14),R@rz(-pi/2)); auf(m,A,B,q) # Spirale
        c0=pi*.95; N=26
        for n in range(N): r0=30*(1-n/N)**.8+3; r1=30*(1-(n+1)/N)**.8+3; a=c0+n*.42; b=a+.42; f=1.15; m.cap((np.cos(a)*r0*f,np.sin(a)*r0*f,0),(np.cos(b)*r1*f,np.sin(b)*r1*f,0),8-n*.18,7.8-n*.18,'p' if n%4<2 else 'p2')
        m.ell((0,0,-2),(9,9,8),'q'); m.ell((0,0,-8),(5,5,3.4),'gp'); m.pop()
        P,R=H[0]; A=lage(m,(10,72,0),rz(pi/2)); auf(m,A,(P,R@rz(-.8)),fenster(w,.4,.85)); L=66*fenster(w,.35,.9) # Zungenlanze
        if L>4: m.cap((-L*.42,0,0),(10,0,0),3.4,3.4,'dm'); m.cap((8,0,0),(14,0,0),8,6.4,'p2'); m.cap((12,0,0),(L,0,0),4.4,3.6,'gp',pat=lambda q:np.mod(q[...,0],7)<2,mat2='p'); m.poly([(L-3,-3),(L+3,-9),(L+13,-5),(L+30,0),(L+13,5),(L+3,9),(L-3,3)],0,4,'q',bev=4,pat=lambda q:np.abs(q[...,1])<1,mat2='gp')
        m.pop()
class Ursaro:
    """Bär: breite Pranken, der Kristallrücken bleibt, der Kopf wird zur Brustplatte"""
    masse=(20,31,34); kopfhoehe=63; schulter=45
    def ober(m,s,w): m.cap((0,0,0),(0,-29,0),10.6,10,'k'); m.ell((1,-13,0),(14.4,15,14),'o'); m.push((13,-13,0),vorn); m.poly([(-7,8),(7,8),(5,-9),(-5,-9)],0,2.6,'o2',bev=2.6); m.poly([(-2,5),(2,5),(0,-6)],2.2,1.6,'go',bev=1); m.pop()
    def unter(m,s,w): m.ell((2,0,0),(10.6,10.6,11),'o2'); scherbe(m,(9,-3,0),17,4.6,-.3,0,'q','go'); m.cap((0,-7,0),(0,-29,0),12,15.4,'o',pat=lines(1,8,1.3),mat2='o2'); m.box((13.4,-19,0),(2.2,8,4),'m',r=1.4); m.box((15.4,-19,0),(1.2,5.6,1.6),'go',r=.6)
    def fuss(m,s,w): m.box((0,-3,0),(12,7,13),'o2',r=4); m.poly([(-20,0),(2,8),(22,-3),(27,-13),(-21,-13)],0,14.4,'o',bev=6); m.box((3,-13,0),(22,2.4,15),'dm',r=1.2); [m.cap((21,-7,z),(37,-12.4,z),3.8,.5,'w') for z in(-10,0,10)]
    def huefte(m,w): schurz(m,'o','o2','go',24)
    def rumpf(m,w):
        m.ell((0,33,0),(24,23,37),'o'); m.ell((7,22,0),(20,15,27),'dm'); m.push((15,24,0),vorn); [m.poly([(-(16-n*3),4-n*8),(0,6-n*8),(16-n*3,4-n*8),(13-n*3,-3-n*8),(-13+n*3,-3-n*8)],0,6,'o2' if n%2 else 'o',bev=3.4) for n in range(3)]; m.pop()
        A=lage(m,(8,68,0),rz(pi/2-.05)); B=lage(m,(17,42,0),rz(-.06)); auf(m,A,B,fenster(w,.35,.88)); m.ell((2,3,0),(15,13.4,15),'o'); m.ell((13,-1,0),(9,7,7.6),'o2'); m.box((20.4,1.6,0),(2.6,2.4,3.4),'k',r=1.2); m.push((7,-6,0),rz(-.34)); m.box((7,-2,0),(8,2.4,5.4),'k',r=1.6); m.pop(); [m.cap((20,-3,s*4),(21,-9,s*4),1.8,.3,'w') or m.ell((13,6.4,s*7),(3.2,2.8,2.6),'go') or m.ell((-2,14,s*11),(5.4,6,3.6),'o2') for s in(1,-1)]; m.poly([(-6,12),(8,14),(18,6),(8,8)],0,5,'m',bev=3); m.pop()
        for x,y,z,h,n in((-18,60,0,30,.75),(-19,52,13,24,.9),(-19,52,-13,24,.9),(-21,42,0,25,1.1),(-19,36,14,18,1.2),(-19,36,-14,18,1.2)): scherbe(m,(x,y,z),h,5.4,n,z*.03,'q','go')
        [m.nozzle((-21,22,s*13),6.4,'go',(-.8,-.5,0)) for s in(1,-1)]
    def kopf(m,w): helm(m,'o','m','go',1.6); [m.ell((-1,11,s*9),(5.4,6,3.8),'o2') or m.ell((1.4,11.4,s*9.6),(3,3.6,2.6),'go') for s in(1,-1)]; m.push((3,7,0),vorn); m.poly([(-13,-3),(-10,6),(0,9),(10,6),(13,-3),(0,1)],4,5,'o2',bev=4.4); m.pop(); scherbe(m,(4,11,0),13,3.4,.1,0,'q','go')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),10,9.4,'dm'); m.ell((0,-12,0),(11.6,9,11.6),'o2')
    def elle(m,s,w): m.ell((0,0,0),(10.4,10.4,10.4),'o2'); m.cap((0,-3,0),(0,-26,0),12,15,'o',pat=lines(1,8,1.3),mat2='o2'); m.box((0,-14,s*14),(6,7,1.8),'go',r=.8); m.ell((1,-35,0),(13,10,13.6),'dm'); [m.push((7,-38,z),rz(.12)) and (m.poly([(-5,5),(5,4),(10,-12),(5,-31),(0,-18),(-5,-5)],0,3,'w',bev=3),m.pop()) for z in(-9,-3,3,9)]
    def achsel(m,s,w): m.ell((0,4,0),(16.6,14.4,14),'o'); m.push((0,11,s*4),rx(s*.3)); m.poly([(-16,-6),(-13,6),(0,10),(13,6),(16,-6)],0,10,'o2',bev=7); m.pop(); [scherbe(m,(x,14,s*(6+z)),h,4.8,n,s*k,'q','go') for x,z,h,n,k in((-6,0,26,.3,.35),(5,3,19,-.2,.6))]
    def beiwerk(m,w,H): pass
class Strigara:
    """Eule: die Schwingen legen sich als Mantel um die Schultern, das Eulengesicht wird zum Helm, die Krallen greifen eine Mondsichel"""
    masse=(14,38,42); kopfhoehe=69; schulter=34
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),7.8,7.2,'k'); m.box((1,-15,0),(9.8,14,10),'i',r=4,pat=lambda q:np.mod(q[...,1]+np.abs(q[...,2])*.7,7)<1.4,mat2='i2'); m.box((0,-29,0),(8.4,4,8.8),'i2',r=2)
    def unter(m,s,w): knie(m,'i','gi'); m.cap((0,-4,0),(0,-38,0),6.8,6.2,'dm',pat=lines(1,5,1.2),mat2='m'); [m.push((0,-9-n*7.6,0),rz(-.28)) and (m.poly([(9-n,-5),(8-n,5),(-7,8),(-19+n*2,12),(-10,-3)],0,9.4-n,'i' if n%2==0 else 'i2',bev=4.4),m.pop()) for n in range(3)]
    def fuss(m,s,w): m.box((0,-3,0),(6.6,7,6.6),'dm',r=3); m.ell((0,-6,0),(10,6.4,9),'i'); [m.push((2,-9,z),ry(-a)) and (m.cap((0,1,0),(13,-1,0),4,3.4,'i2'),m.cap((13,-1,0),(26,-6.4,0),3.4,.5,'w'),m.pop()) for z,a in((-4,-.36),(0,0),(4,.36))]; m.cap((-4,-8,0),(-18,-10,0),3.4,.5,'w')
    def huefte(m,w): schurz(m,'i','i2','gi',16)
    def rumpf(m,w):
        m.ell((0,34,0),(17,21,25),'i2',pat=lambda q:np.mod(q[...,1]+np.abs(q[...,2])*.6,8)<1.6,mat2='i'); m.push((10,38,0),vorn); m.poly([(-26,11),(-13,18),(0,12),(13,18),(26,11),(19,-7),(7,-15),(0,-24),(-7,-15),(-19,-7)],0,9,'i',bev=8); m.poly([(0,8),(5.4,3),(4.6,-5),(0,-11),(-4.6,-5),(-5.4,3)],7.6,4.6,'q',bev=3.6,pat=lambda q:np.abs(q[...,0])<1,mat2='gi'); m.pop()
        for s in(1,-1):
            A=lage(m,(-8,40,s*9),rz(pi/2)@rx(s*(pi/2-.1))); y=unit((-.42,-.62,s*.66)); x=unit(v(.8,-.3,0)-y*float(v(.8,-.3,0)@y)); B=lage(m,(-13,54,s*16),np.stack([x,y,np.cross(x,y)],1).astype(F)); auf(m,A,B,fenster(w,.2,.9))
            for n in range(7): t=.8-n*.25; L=84-abs(n-2.4)*7; m.push((0,2,n*1.1),rz(t)); m.poly([(-6,0),(-8,L*.62),(-3,L),(5,L*.9),(7,L*.5),(6,0)],0,2.1,'i' if n%2==0 else 'i2',bev=3); m.poly([(-4,L*.8),(-2,L*.97),(3,L*.8)],0,2.8,'gi',bev=1); m.pop()
            m.poly([(15,-4),(15,20),(4,42),(-14,32),(-18,-4)],3,5.6,'i2',bev=5); m.poly([(9,4),(9,20),(2,32),(-6,24),(-6,4)],3,6.6,'q',bev=4,pat=lambda q:np.abs(q[...,0]-1)<1,mat2='gi'); m.pop()
        [m.nozzle((-15,28,s*9),5.4,'gi',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w): # Eulengesicht mit großen Augen
        m.cap((-2,-18,0),(-2,-8,0),6.6,6,'k'); m.ell((0,0,0),(12,12.6,12.6),'i'); m.push((7.4,0,0),vorn); m.poly([(-14,7),(-7,12),(0,7),(7,12),(14,7),(13,-6),(5,-12),(0,-9),(-5,-12),(-13,-6)],0,5,'q',bev=5); m.pop(); [m.ell((11.6,1.6,s*5.8),(3.2,4.8,4.6),'i2') or m.ell((13.4,1.6,s*5.9),(2.4,3.4,3.2),'gi') or scherbe(m,(-1,9,s*8),20,3.4,.4,s*.5,'q','gi') for s in(1,-1)]; m.poly([(12,0),(20,-4),(18,-10),(12,-7)],0,3,'m',bev=2.4); m.poly([(4,12),(10,9),(13,5),(8,15),(0,20)],0,2.6,'gi',bev=2)
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.2,6.6,'dm'); m.box((0,-14,0),(8.4,7,8.4),'i2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(8,8,8),'dm'); m.cap((0,-4,0),(0,-28,0),9,9.6,'i',pat=lines(1,7,1.3),mat2='i2'); hand(m,'i',-31); s<0 and [m.cap((4,-40,z),(9,-54,z*1.3),2.6,.4,'w') for z in(-5,0,5)]
    def achsel(m,s,w): m.ell((0,3,0),(12,11,10.6),'i2'); [m.push((0,8-n*5,s*(2+n*3.6)),rx(s*(.2+n*.24))) and (m.poly([(14,-5),(10,5),(-6,10),(-22+n*3,13-n*2),(-14,-6)],0,4,'i' if n%2==0 else 'i2',bev=4.4),m.pop()) for n in range(3)]; scherbe(m,(1,11,s*6),16,3.4,.1,s*.4,'q','gi')
    def beiwerk(m,w,H): # Mondsichel: im Tier der Schwanzfächer, im Mech eine große Sense
        A=lage(m,(-3,-30,0),rz(-pi/2)); B=(H[0][0],H[0][1]@rz(-.4)); q=fenster(w,.3,.86); auf(m,A,B,q); m.cap((-36*q,0,0),(44*q+.1,0,0),3.2,3.2,'dm',pat=lines(0,7,2),mat2='i2'); q>.3 and m.ell((-38*q,0,0),(4,4,4),'gi')
        if q>.3: m.push((44*q,0,0),rz(-.2)); m.poly([(-5,-3),(-2,8),(10,14),(28,10),(40,-4),(43,-24),(32,-12),(20,-5),(8,-5)],0,2.6,'q',bev=4,pat=lambda p:np.abs(p[...,1]-3+np.abs(p[...,0]-14)*.36)<1.1,mat2='gi'); m.ell((0,0,0),(6.4,6.6,6),'i'); scherbe(m,(-1,4,0),17,3.6,.7,0,'q','gi'); m.pop()
        else: [m.push((0,0,0),ry(a)) and (m.push((0,0,0),rx(pi/2)),m.poly([(0,-6),(24,-7),(36,0),(24,7),(0,6)],0,1.8,'i' if n%2 else 'i2',bev=3),m.pop(),m.pop()) for n,a in enumerate((-.44,-.22,0,.22,.44))]
        m.pop()
TEILE.update(hirsch=Cervox,libelle=Libellor,chamaeleon=Chamyx,baer=Ursaro,eule=Strigara)
