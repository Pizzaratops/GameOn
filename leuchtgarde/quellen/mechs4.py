"""Region 4, das Amt: Falenor und seine Nachfolger als Mechs. Bauplan und Verwandlung wie in mechs.py."""
from mechs3 import *
import mechs
MATS.update({'pz':('#fff0d8',.15),'pz2':('#e0b48c',.15),'ms':('#d8a448',1.2),'ms2':('#80562a',.9),'pp':('#efe4c8',.15),'pp2':('#c8b48c',.15),'wx':('#c0242e',1.2),'au':('#fff2b0',-1)})
mechs.TIER.update({'motte':dict(SEHNE,roll=-1.4,lean=0,lg=[(.3,.1,-.3),(.45,.1,-.2)],R=(1.2,.3,1.5,.1),L=(1.,.3,1.3,.1)),
 'laeufer':dict(SEHNE,roll=-1.5,lean=0,lg=[(-.04,-.16,.05),(.04,-.16,.05)],R=(1.4,.3,1.8,.1),L=(1.2,.3,1.6,.1))})
def loch(cx=0,cy=0,z=1.): # Schlüsselloch als Muster
    return lambda q:(np.hypot(q[...,0]-cx,q[...,1]-cy-3*z)<5.2*z)|((np.abs(q[...,0]-cx)<2.2*z+(cy+3*z-q[...,1])*.22)&(q[...,1]<cy+3*z)&(q[...,1]>cy-11*z))
def achse(y,x=(.8,-.3,0)): # Rahmen mit der Spitze in Richtung y
    y=unit(y); x=v(*x); x=unit(x-y*float(x@y)); return np.stack([x,y,np.cross(x,y)],1).astype(F)
class Falenor:
    """Nachtfalter: die großen Flügel stehen hinter den Schultern, die kleinen fallen als Mantel, der Leib wird zur Schlüsselaxt"""
    masse=(14,38,42); kopfhoehe=69; schulter=35
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),8,7.4,'k'); m.box((1,-15,0),(10.4,14,10.4),'r',r=4.4); m.push((11,-15,0),vorn); m.poly([(-5,9),(0,13),(5,9),(3,-8),(0,-12),(-3,-8)],0,2.4,'ms',bev=2.4); m.pop(); m.ell((0,-30,0),(10,4.4,10),'pz')
    def unter(m,s,w): knie(m,'r','gr'); m.cap((0,-4,0),(0,-38,0),7,6.2,'dm'); m.box((1,-23,0),(9.4,14,9.6),'r',r=4,pat=lambda q:np.mod(q[...,1]+np.abs(q[...,2])*.6,8)<1.4,mat2='r2'); m.ell((0,-9,0),(10.6,4.6,10.6),'pz'); m.push((-7,-18,0),rz(.24)); m.poly([(2,-12),(-4,-16),(-14,0),(-20,20),(-9,14),(2,8)],0,2,'r2',bev=3,pat=lambda q:np.abs(q[...,0]*.8+q[...,1]*.4+6)<.9,mat2='gr'); m.pop()
    def fuss(m,s,w): m.box((0,-3,0),(7,7,7),'r2',r=3); m.poly([(-14,0),(-3,6),(13,-2),(25,-12),(-14,-12)],0,7.4,'r',bev=5); [m.cap((12,-7,z),(29,-12,z*1.3),2.8,.5,'ms') for z in(-5,5)]
    def huefte(m,w): schurz(m,'r','r2','gr',17); m.ell((0,6,0),(13,4.6,16),'pz')
    def rumpf(m,w):
        m.ell((0,33,0),(18,21,26),'r'); m.push((10,37,0),vorn); m.poly([(-27,11),(-13,17),(0,11),(13,17),(27,11),(20,-8),(8,-17),(0,-24),(-8,-17),(-20,-8)],0,9,'r',bev=8); m.poly([(0,14),(12,8),(10,-7),(0,-17),(-10,-7),(-12,8)],6.6,3.4,'ms',bev=3); m.poly([(0,11),(9,6),(7.4,-5),(0,-13),(-7.4,-5),(-9,6)],8.6,3,'pz',bev=2,pat=loch(0,0,.8),mat2='gr'); m.pop()
        for n in range(9): a=(n-4)*.36; m.ell((6+np.cos(a)*8,54-abs(n-4)*.7,np.sin(a)*19),(7,7,6),'pz' if n%2 else 'pz2') # Pelzkragen
        for s in(1,-1):
            A=lage(m,(-6,44,s*8),rz(pi/2)@rx(s*(pi/2-.14))); B=lage(m,(-14,48,s*9),achse((-.38,.72,s*.66),(.6,.4,0))); auf(m,A,B,fenster(w,.2,.9)) # große Flügel mit Schlüsselloch
            m.poly([(11,-2),(22,20),(29,48),(30,74),(20,84),(5,78),(-10,60),(-18,34),(-11,4)],0,2,'r',bev=3.4,pat=lambda q:np.abs(np.mod(np.hypot(q[...,0]-6,q[...,1]+6)+2*np.sin(q[...,0]*.5),21)-10)<2.4,mat2='r2')
            m.poly([(26,50),(30,74),(20,84),(5,78),(-10,60),(-6,57),(8,69),(18,73),(24,66)],0,2.8,'ms',bev=2); m.push((7,45,0)); m.ell((0,0,0),(13,15,3.8),'r2'); m.ell((0,0,0),(10.4,12,4.8),'pz',pat=loch(0,0,.86),mat2='gr'); m.pop(); [m.cap((4,2,0),(23-k*11,68-k*8,0),2.6,1,'r2') for k in range(4)]; m.pop()
            A=lage(m,(-14,34,s*8),rz(pi/2)@rx(s*(pi/2+.12))); B=lage(m,(-13,40,s*13),achse((-.4,-.8,s*.44))); auf(m,A,B,fenster(w,.25,.92)) # kleine Flügel
            m.poly([(8,0),(10,28),(4,54),(-8,64),(-20,58),(-18,44),(-26,32),(-20,10),(-8,-2)],0,1.8,'r2',bev=3,pat=lambda q:np.abs(np.mod(np.hypot(q[...,0]+4,q[...,1]),15)-7)<1.6,mat2='r'); m.ell((-8,34,0),(5.4,6.4,3),'gr'); m.poly([(4,54),(-8,64),(-20,58),(-18,50),(-8,56),(2,48)],0,2.4,'ms',bev=1.4); m.pop()
        [m.nozzle((-16,27,s*10),5.4,'gr',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'r','m','gr'); m.push((3,7,0),vorn); m.poly([(-12,-3),(-10,6),(-4,8),(0,14),(4,8),(10,6),(12,-3),(0,1)],4,4.4,'ms',bev=3.6); m.pop()
        for s in(1,-1): # Federfühler
            P=[v(3,10,s*4),v(8,21,s*9),v(6,33,s*15),v(-2,42,s*20)]; [m.cap(tuple(a),tuple(b),1.6,1.2,'ms') for a,b in zip(P,P[1:])]
            for i in range(9): t=i/8*2.99; k=int(t); q=P[k]+(P[k+1]-P[k])*(t-k); L=9-abs(i-4)*1.1; [m.cap(tuple(q),tuple(q+v(sx*L*.85,L*.45,s*1.6)),1,.35,'pz') for sx in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.6,7,'dm'); m.ell((0,-13,0),(9.4,7.4,9.4),'pz')
    def elle(m,s,w): m.ell((0,0,0),(8.2,8.2,8.2),'dm'); m.cap((0,-4,0),(0,-28,0),9.4,10,'r',pat=lines(1,8,1.3),mat2='r2'); m.ell((0,-7,0),(10.6,4,10.6),'pz2'); hand(m,'r')
    def achsel(m,s,w): m.ell((0,3,0),(12.6,11.4,11),'r2'); m.push((0,8,s*4),rx(s*.3)); m.poly([(14,-7),(12,5),(0,11),(-14,10),(-16,-6)],0,7,'r',bev=6); m.poly([(8,-3),(7,3),(0,6),(-9,5),(-9,-3)],0,8.4,'ms',bev=2.4); m.pop(); m.ell((1,-6,s*2),(12.4,5,11),'pz')
    def beiwerk(m,w,H): # Hinterleib: im Tier hinter der Hüfte, im Mech eine Axt mit Schlüsselbart
        q=fenster(w,.3,.88); A=lage(m,(-3,-26,0),rz(-pi/2)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q)
        if q<.45: k=1-q/.45; [m.ell((n*8,0,0),(6.6,(11.6-n*1.4)*k+3,(11.4-n*1.4)*k+3),'pz2' if n%2 else 'r') for n in range(6)]
        m.cap((-40*q,0,0),(62*q+.1,0,0),3.4,3.2,'ms2',pat=lines(0,8,2),mat2='dm')
        if q>.25:
            m.ell((-44*q,0,0),(9*q,9*q,3.6),'ms',pat=lambda p:np.hypot(p[...,0]+44*q,p[...,1])<4.4,mat2='k'); X=52*q; m.box((X-3,0,0),(3,5.6,5.6),'ms',r=1.4); m.ell((X+12*q,0,0),(5,5,5),'gr')
            m.poly([(X-7,3),(X-12*q,16*q),(X-12*q,34*q),(X-3,34*q),(X-3,25*q),(X+4,25*q),(X+4,38*q),(X+13,38*q),(X+13,25*q),(X+20*q,25*q),(X+20*q,34*q),(X+28*q,32*q),(X+27*q,12*q),(X+16,3)],0,3,'w',bev=3.4,pat=lambda p:np.abs(p[...,1]-13*q)<1,mat2='gr') # Schlüsselbart
            m.poly([(X-4,-3),(X-9*q,-14*q),(X-2,-28*q),(X+10,-34*q),(X+22*q,-28*q),(X+18*q,-12*q),(X+14,-3)],0,2.8,'ms',bev=4); m.poly([(X+14,-3),(X+34*q,0),(X+14,3)],0,2.6,'w',bev=2)
        m.pop()
def platte(m,b,mat,k=1.): # eine Rückenplatte des Tausendfüßers, zeigt nach vorn
    m.poly([(-b,6*k),(-b*.5,11*k),(0,9*k),(b*.5,11*k),(b,6*k),(b*.8,-5*k),(0,-9*k),(-b*.8,-5*k)],0,6*k,mat,bev=5*k); m.poly([(-1.4*k,6*k),(1.4*k,6*k),(0,-6*k)],5*k,2.4*k,'gt',bev=1)
class Skolendor:
    """Tausendfüßer: die Beine werden zu Rippen und Rückendornen, der Leib zur Gliederklinge, die Giftklauen sitzen an der linken Hand"""
    masse=(13,40,43); kopfhoehe=69; schulter=33
    def ober(m,s,w):
        m.cap((0,0,0),(0,-38,0),7.4,6.8,'k')
        for n in range(3): m.push((2,-7-n*10,0),rz(-.2)); m.box((0,0,0),(9.8-n*.5,5.6,10.2-n*.5),'t' if n%2==0 else 't2',r=3); m.pop()
        m.box((11,-16,0),(1.4,9,1.8),'gt',r=.6)
    def unter(m,s,w): knie(m,'t','gt'); m.cap((0,-4,0),(0,-40,0),6.8,6.2,'k'); [m.push((0,-11-n*9,0),rz(-.18)) and (m.box((0,0,0),(9.4-n*.7,5,9.4-n*.7),'t2' if n%2==0 else 't',r=2.8),m.cap((-6,0,s*5),(-19+n*2,8,s*11),1.7,.3,'ms' if n!=1 else 'gt'),m.pop()) for n in range(4)]
    def fuss(m,s,w): m.box((0,-3,0),(6.8,7,7),'t2',r=3); m.poly([(-13,0),(-3,6),(13,-3),(27,-12),(-13,-12)],0,7,'t',bev=5); [m.cap((-2+x,-7,s*6),(4+x,-13,s*13),1.8,.4,'ms') for x in(-6,3,12)]
    def huefte(m,w): schurz(m,'t','t2','gt',16)
    def rumpf(m,w):
        m.ell((0,34,0),(16,21,24),'t2')
        for n in range(4): m.push((9.4-n*1.2,49-n*10,0),vorn); platte(m,24-n*4.4,'t' if n%2==0 else 't2',1-n*.06); m.pop()
        for s in(1,-1):
            for n in range(4): a=fenster(w,.3,.9); A=v(-6,50-n*10,s*13); B=A+v(-10*a,8*a,s*(13-4*a)); m.cap(tuple(A),tuple(B),2.8,2.2,'t2'); m.cap(tuple(B),tuple(B+v(-16*a+6*(1-a),20*a-16*(1-a),s*(3-n))),2.2,.4,'gt' if n%2 else 'ms') # Beine am Rücken
            for n in range(3): m.cap((8-n,42-n*10,s*(21-n*3)),(17-n,38-n*10,s*(11-n*2)),2.2,.5,'ms') # Rippen
        for n in range(4): m.push((-13,54-n*11,0),rz(-.45)); m.poly([(4,-6),(6,5),(-9,9),(-15,2),(-7,-6)],0,11-n*1.6,'t' if n%2==0 else 't2',bev=5); m.pop()
        [m.nozzle((-15,25,s*9),5,'gt',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'t','m','gt'); m.push((1,6,0),rz(-.08)); m.poly([(12,-2),(6,7),(-10,11),(-20,7),(-10,-3)],0,8,'t2',bev=5.4); m.pop(); m.poly([(11,5),(4,12),(-9,16),(-3,6)],0,2.4,'gt',bev=1.8)
        for s in(1,-1): m.cap((7,8,s*4),(20,24,s*10),1.7,1.3,'ms'); m.cap((20,24,s*10),(2,42,s*16),1.3,.3,'gt'); m.cap((9,-8,s*8),(19,-11,s*7),2.8,2.2,'t2'); m.cap((19,-11,s*7),(23,-15,s*1.6),2.2,.3,'w')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),6.8,6.2,'dm'); m.box((0,-14,0),(7.8,7,7.8),'t2',r=3)
    def elle(m,s,w):
        m.ell((0,0,0),(7.8,7.8,7.8),'dm'); [m.push((0,-6-n*7.4,0),rz(.14)) and (m.box((0,0,0),(8.6+n*.5,4.4,8.8+n*.5),'t' if n%2==0 else 't2',r=2.8),m.cap((-7,0,0),(-16,5,s*2),1.7,.3,'gt' if n==1 else 'ms'),m.pop()) for n in range(4)]; hand(m,'t',-32)
        if s<0: [m.cap((5,-36,z*7),(16,-50,z*9),3.6,2.8,'t2') or m.cap((16,-50,z*9),(13,-68,z*2),2.8,.4,'w') for z in(1,-1)]
    def achsel(m,s,w): m.ell((0,2,0),(11,10.6,10),'t2'); [(m.push((0,9-n*6,s*(2+n*4)),rx(s*(.1+n*.26))),m.poly([(13,-4),(9,5),(-8,8),(-18,6),(-13,-5)],0,5.4,'t' if n%2==0 else 't2',bev=5),m.cap((-4,3,s*4),(-12,15-n*3,s*9),1.8,.3,'gt'),m.pop()) for n in range(2)]
    def beiwerk(m,w,H): # hinterer Leib: im Tier hinter den Beinen, im Mech eine gegliederte Klinge
        q=fenster(w,.3,.88); A=lage(m,(-2,-70,0),rz(-pi/2)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); m.cap((-14*q,0,0),(8*q+.1,0,0),3.4,3.4,'dm'); m.box((9*q,0,0),(2.6,3+7*q,4+2*q),'ms',r=1.4); X=11*q; Y=0
        for n in range(8):
            g=.05*n*q; L=11.5; r=(8.6-n*.55)*(1-q)+(7.6-n*.62)*q; m.push((X,Y,0),rz(g)); m.poly([(0,-r),(-2,0),(0,r),(L-2,r*.9),(L+3,0),(L-2,-r*.9)],0,r*(1-q)+2.8*q,'t' if n%2==0 else 't2',bev=3); [m.poly([(1,sg*r*.8),(6,sg*(r+7*q+2)),(L-2,sg*r*.8)],0,1.6,'w' if q>.5 else 'ms',bev=1.4) for sg in(1,-1)]; m.ell((L-1,0,0),(2.2,2.2,r*(1-q)+3.2*q),'gt'); m.pop(); X+=np.cos(g)*L; Y+=np.sin(g)*L
        m.push((X,Y,0),rz(.4*q)); m.poly([(0,-4),(-1,0),(0,4),(8,5),(27,0),(8,-5)],0,2.6,'w',bev=3,pat=lambda p:np.abs(p[...,1])<.8,mat2='gt'); m.pop(); m.pop()
TEILE.update(motte=Falenor,laeufer=Skolendor)
