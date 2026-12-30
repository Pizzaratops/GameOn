"""Region 4, das Amt: Falenor und seine Nachfolger als Mechs. Bauplan und Verwandlung wie in mechs.py."""
from mechs3 import *
import mechs
MATS.update({'pz':('#fff0d8',.15),'pz2':('#e0b48c',.15),'ms':('#d8a448',1.2),'ms2':('#80562a',.9),'pp':('#efe4c8',.15),'pp2':('#c8b48c',.15),'wx':('#c0242e',1.2),'au':('#fff2b0',-1),'ho':('#7a4a30',.4),'s':('#eef2f8',.7),'s2':('#5a7a9a',.7),'s3':('#c4d2e2',.5),'gn':('#52ff9e',-1),'tn':('#34d886',.9),'nap':('#ffc4ee',.3),'tin':('#12142c',1.5)})
mechs.TIER.update({'motte':dict(SEHNE,roll=-1.4,lean=0,lg=[(.3,.1,-.3),(.45,.1,-.2)],R=(1.2,.3,1.5,.1),L=(1.,.3,1.3,.1)),
 'laeufer':dict(SEHNE,roll=-1.5,lean=0,lg=[(-.04,-.16,.05),(.04,-.16,.05)],R=(1.4,.3,1.8,.1),L=(1.2,.3,1.6,.1)),
 'krake':dict(SEHNE,roll=-.5,lean=0,lg=[(1.55,.75,1.8),(-.55,.75,-.7)],R=(1.1,.7,1.5,.4),L=(1.3,.8,1.7,.5)),
 'kroete':dict(SEHNE,roll=-1.35,lean=0,lg=[(1.3,.6,1.6),(1.6,.6,1.8)],R=(1.5,.6,1.8,.2),L=(1.3,.6,1.6,.2)),
 'fuchs':dict(SEHNE,roll=-1.35,lean=0,lg=[(1.3,.6,1.6),(1.6,.6,1.8)],R=(1.5,.6,1.8,.2),L=(1.3,.6,1.6,.2))})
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
class Tintaron:
    """Krake: der Mantel wird zum Rückentank, vier Fangarme greifen über die Schultern, zwei Federn verbinden sich zur Federlanze"""
    masse=(14,37,41); kopfhoehe=69; schulter=36
    fleck=staticmethod(lambda q:(np.sin(q[...,0]*.5+1)*np.sin(q[...,1]*.42)*np.sin(q[...,2]*.5+.6))>.4)
    def ober(m,s,w): m.cap((0,0,0),(0,-35,0),8,7.4,'k'); m.ell((1,-15,0),(11,16,11),'p',pat=Tintaron.fleck,mat2='gp'); [m.ell((10.4-abs(n)*.8,-15+n*7,0),(2.4,2.8,3.4),'nap') for n in(-1,0,1)]; m.ell((0,-30,0),(9.4,4.4,9.4),'p2')
    def unter(m,s,w):
        knie(m,'p','gp'); m.cap((0,-4,0),(0,-36,0),7,6.4,'dm'); m.cap((0,-10,0),(0,-33,0),9.6,11.4,'p',pat=lines(1,8,1.4),mat2='p2'); [m.ell((9.6+n*.5,-13-n*7,0),(2.6,2.6,3.4),'nap') for n in range(3)]
        q=v(-7,-10,s*4)
        for n in range(6): e=q+v(-3.4+n*1.5,-4.6+n*.5,s*.8)*(1-.04*n); m.cap(tuple(q),tuple(e),4.2-n*.55,3.7-n*.55,'p2' if n%2 else 'p'); q=e
    def fuss(m,s,w): m.box((0,-3,0),(7,7,7),'p2',r=3); m.poly([(-14,0),(-3,6),(13,-2),(24,-12),(-14,-12)],0,7.4,'p',bev=5); [(m.cap((10,-8,z),(22,-11,z*1.5),4,2.6,'p'),m.cap((22,-11,z*1.5),(28,-6,z*1.7),2.6,.9,'p2')) for z in(-5,5)]
    def huefte(m,w): schurz(m,'p','p2','gp',17)
    def rumpf(m,w):
        m.ell((0,33,0),(18,21,26),'p'); m.push((10,37,0),vorn); m.poly([(-27,12),(-13,18),(0,13),(13,18),(27,12),(21,-8),(0,-25),(-21,-8)],0,9,'p',bev=8); m.poly([(-13,8),(13,8),(10,-6),(0,-16),(-10,-6)],7,3,'p2',bev=3); m.ell((0,-1,9),(8,8.6,5),'ms'); m.ell((0,-1,12),(6,6.6,4),'tin'); m.ell((-1.6,1.6,15),(1.6,1.6,1.2),'w'); m.pop() # Tintenfass in der Brust
        [m.ell((17-n*1.4,16-n*5,0),(4,2.6,9-n),'nap') for n in range(2)]
        A=lage(m,(-6,44,0),rz(.2)); B=lage(m,(-15,40,0),rz(.42)); auf(m,A,B,fenster(w,.25,.9)); k=1-.34*fenster(w,.25,.9); m.ell((0,17*k,0),(23*k,33*k,22*k),'p',pat=Tintaron.fleck,mat2='gp'); m.ell((2,-3,0),(18*k,13*k,18*k),'p2'); [m.cap((-6*k,20*k,s*19*k),(-20*k,4*k,s*15*k),3.4,2,'ms') for s in(1,-1)]; m.pop()
        q=fenster(w,.2,.95)
        for s in(1,-1): # vier Fangarme
            for j in range(2):
                P=v(-9,(52,26)[j],s*(12,13)[j]); g=unit(v(misch(.5-j*1.1,-.25-j*.1,q),0,s)); a=misch(-1.1-j*.1,(1.15,-.35)[j],q); r=5.6-j*.5; u=v(0,1,0)
                for n in range(9):
                    d=unit(g*float(np.cos(a))+u*float(np.sin(a))+v(1,0,0)*q*(.12*n-.35)*(1-j*.3)); e=P+d*(7.4-j*.6); z=1-(n+1)/9.4; m.cap(tuple(P),tuple(e),r*(1-n/9.4)**.8+.8,r*z**.8+.8,'p' if n%3 else 'p2'); n%2 and m.ell(tuple(e+v(1.4+z*2,0,0)),(1.3+z,)*3,'nap'); P=e; a+=misch(.12+.03*n,((-.3 if n>2 else -.04),(.36 if n>2 else .06))[j],q)
        [m.nozzle((-20,22,s*8),5.2,'gp',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'p','m','gp'); m.push((-5,8,0),rz(.55)); m.ell((0,5,0),(11,16,10.6),'p',pat=Tintaron.fleck,mat2='gp'); m.pop(); m.push((3,7,0),vorn); m.poly([(-12,-3),(-9,6),(0,10),(9,6),(12,-3),(0,1)],5,4,'p2',bev=3.6); m.pop()
        for s in(1,-1):
            m.ell((4,7,s*9.4),(4.4,4.4,3.2),'ms'); m.ell((5,7,s*11.4),(3,3,2.2),'gp'); q=v(6,-9,s*5)
            for n in range(5): e=q+v(2-n*.9,-3.6+n*.3,s*(.5+n*.5)); m.cap(tuple(q),tuple(e),2.4-n*.4,2-n*.4,'p' if n%2 else 'p2'); q=e # Bart aus kleinen Armen
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.4,6.8,'dm'); m.ell((0,-13,0),(9,8,9),'p2')
    def elle(m,s,w): m.ell((0,0,0),(8.2,8.2,8.2),'dm'); m.cap((0,-4,0),(0,-28,0),9.2,10.6,'p',pat=lines(1,8,1.3),mat2='p2'); [m.ell((2,-8-n*7,s*9.4),(3,3,2.4),'nap') for n in range(3)]; hand(m,'p')
    def achsel(m,s,w): m.ell((0,3,0),(13,12,11.4),'p',pat=Tintaron.fleck,mat2='gp'); m.push((0,7,s*4),rx(s*.3)); m.poly([(13,-7),(11,4),(0,9),(-13,8),(-15,-6)],0,7,'p2',bev=5); m.poly([(7,-3),(6,3),(0,5),(-8,4),(-8,-3)],0,8.4,'ms',bev=2.4); m.pop()
    def beiwerk(m,w,H): # die Federlanze
        q=fenster(w,.3,.88); A=lage(m,(26,30,18),rz(.1)); B=(H[0][0],H[0][1]@rz(-.35)); auf(m,A,B,q); m.cap((-34,0,0),(46,0,0),2.6+q*.6,3+q*.6,'ms2',pat=lines(0,8,2),mat2='dm'); m.box((44,0,0),(6,5,5),'ms',r=2); m.ell((38,0,0),(3,6.4,6.4),'gp')
        m.poly([(49,-6.4),(58,-8.4),(88,0),(58,8.4),(49,6.4)],0,2.8,'w',bev=3,pat=lambda p:(np.abs(p[...,1])<.9)&(p[...,0]>62)|(np.hypot(p[...,0]-61,p[...,1])<2.6),mat2='tin'); m.ell((87,0,0),(2.6,2.6,2.6),'gp')
        m.poly([(-24,2),(-34,15),(-54,20),(-78,13),(-88,4),(-78,0),(-86,-7),(-66,-14),(-44,-14),(-28,-6)],0,1.8,'pp',bev=2,pat=lambda p:np.mod(p[...,0]+np.abs(p[...,1])*.9,8)<1.3,mat2='pp2'); m.poly([(-62,18),(-78,13),(-88,4),(-78,0),(-86,-7),(-70,-13)],0,2.2,'p',bev=1.6); m.cap((-24,0,0),(-80,2,0),2,.6,'ms'); m.pop()
def lade(m,b,h,z=0,mat='o2'): # Schublade, zeigt nach +z
    m.box((0,0,z),(b,h,2.4),mat,r=1.2); m.box((0,h*.3,z+2.6),(b*.5,h*.24,.8),'pp',r=.3); m.box((0,-h*.34,z+3.2),(b*.34,1.1,1.5),'ms',r=.5)
class Testugor:
    """Schildkröte: der Panzer aus Schubladen wird zu Rückenschild und Armschild, der Hammerschwanz zum Richterhammer"""
    masse=(19,31,35); kopfhoehe=64; schulter=44
    def ober(m,s,w): m.cap((0,0,0),(0,-29,0),10.4,9.8,'k'); m.box((1,-13,0),(12.6,13,12.8),'o',r=5); m.push((13.6,-13,0),vorn); lade(m,7.4,8,0); m.pop(); m.box((0,-26,0),(11,3.4,11.4),'o2',r=1.6)
    def unter(m,s,w): knie(m,'o','go'); m.cap((0,-4,0),(0,-30,0),9,9,'dm'); m.box((1,-20,0),(13,11.6,13),'o',r=5,pat=lambda q:np.mod(q[...,1]*1.1+np.abs(q[...,2])*.5,8)<1.4,mat2='o2'); m.push((14.6,-20,0),vorn); m.poly([(-6,9),(6,9),(5,-9),(0,-13),(-5,-9)],0,2.6,'ms',bev=2.4); m.box((0,-1,2.6),(1.8,6,1.2),'go',r=.7); m.pop()
    def fuss(m,s,w): m.box((0,-3,0),(12,7,12.6),'o2',r=4); m.poly([(-19,0),(2,8),(20,-3),(25,-13),(-20,-13)],0,14,'o',bev=6); m.box((2,-13,0),(21,2.4,14.6),'dm',r=1.2); [m.cap((20,-8,z),(31,-12,z),3.6,1,'w') for z in(-9,0,9)]
    def huefte(m,w): schurz(m,'o','o2','go',23); m.push((14.4,1,0),vorn); lade(m,10,5.6,0,'ms2'); m.pop()
    def rumpf(m,w):
        m.ell((0,33,0),(22,22,34),'o'); m.push((13,36,0),vorn); m.poly([(-30,12),(-16,18),(16,18),(30,12),(24,-10),(12,-22),(-12,-22),(-24,-10)],0,10,'o',bev=8); m.pop()
        for y,z,b,h in((44,-12,10,6),(44,12,10,6),(29,0,14,6.6),(17,0,11,4.6)): m.push((23.4-abs(36-y)*.16,y,z),vorn); lade(m,b,h,0,'o2'); m.pop()
        m.ell((25,36.6,0),(3,3,3),'go')
        A=lage(m,(-12,38,0),rz(pi/2-.1)); B=lage(m,(-20,36,0),rz(pi/2+.12)); auf(m,A,B,fenster(w,.2,.9)); k=1-.14*w # Rückenpanzer
        m.ell((0,0,0),(40*k,8,37*k),'ms',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*3.2,1.)<.14,mat2='o2'); m.ell((0,3,0),(36*k,25,33*k),'o',pat=lambda q:(np.mod(q[...,0]+4,20)<1.6)|(np.abs(np.abs(q[...,2])-12)<.8),mat2='o2')
        for x,y,t in((-22,17,.7),(-1,26.6,0),(20,17.6,-.7)): m.push((x*k,y,0),rz(t)@rx(-pi/2)); lade(m,8,9,0,'o2'); m.pop(); [(m.push((x*k,y-7,s*18*k),rz(t)@rx(-s*.75)@(ry(0) if s>0 else ry(pi))),lade(m,7,6,0,'ms2'),m.pop()) for s in(1,-1)]
        m.pop(); [m.nozzle((-26,20,s*13),6,'go',(-.8,-.5,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'o','m','go',1.4); m.poly([(8,3),(15,1),(18,-5),(12,-4)],0,5,'ms',bev=3); m.push((2,8,0),rz(-.05)); m.poly([(12,-3),(9,5),(-2,9),(-13,6),(-15,-4)],0,10,'o2',bev=5.4); m.pop(); m.push((1,13,0),rx(-pi/2)@rz(pi/2)); lade(m,6,5,2,'ms2'); m.pop(); [m.box((-2,3,s*11.6),(5,5,2),'ms',r=1.6) for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),9.6,9,'dm'); m.box((0,-13,0),(10.6,7,10.6),'o2',r=4)
    def elle(m,s,w):
        m.ell((0,0,0),(10,10,10),'o2'); m.cap((0,-3,0),(0,-27,0),11.4,13.4,'o',pat=lines(1,8,1.4),mat2='o2'); m.box((0,-16,s*13),(7,7,2),'ms',r=1); m.box((0,-16,s*15),(1.6,4,1),'go',r=.6); hand(m,'o',-34)
        if s<0: q=fenster(w,.3,.9); m.push((6,-18,-16),rx(pi/2+.12)@ry(.2)); m.ell((0,0,0),(22*q+4,6,24*q+4),'ms',pat=lambda p:np.mod(np.arctan2(p[...,2],p[...,0])*2.6,1.)<.14,mat2='o2'); m.ell((0,-3,0),(18*q+3,9,20*q+3),'o'); m.push((0,-11.6,0),rx(pi/2)); lade(m,9*q+1,9*q+1,0,'o2'); m.pop(); m.pop()
    def achsel(m,s,w): m.ell((0,3,0),(15.6,13.6,13),'o'); m.push((0,10,s*4),rx(s*.3)); m.poly([(-16,-6),(-12,6),(0,9),(12,6),(16,-6)],0,10,'o2',bev=6); m.pop(); m.push((2,4,s*14),rx(-s*.2)@(ry(0) if s>0 else ry(pi))); lade(m,8.6,6,0,'ms2'); m.pop()
    def beiwerk(m,w,H): # Richterhammer
        q=fenster(w,.3,.88); A=lage(m,(-6,-34,0),rz(-pi/2-.2)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); m.cap((-26*q,0,0),(50,0,0),3.4,4,'ms2',pat=lines(0,9,2),mat2='dm'); m.ell((-28*q,0,0),(5,5,5),'ms'); X=56; k=.55+.45*q; m.push((X,0,0)); m.cap((0,-20*k,0),(0,20*k,0),17*k,17*k,'ho'); [m.cap((0,(y-2)*k,0),(0,(y+2)*k,0),18.6*k,18.6*k,'ms') for y in(-15,15)]; [m.cap((0,y*k,0),(0,(y+np.sign(y)*6)*k,0),16*k,14*k,'o2') for y in(-24,24)]; m.box((0,0,16*k),(7*k,7*k,3),'go',r=1.4); m.box((0,0,-16*k),(7*k,7*k,3),'go',r=1.4); m.pop(); m.pop()
class Volparon:
    """Fuchs: die neun Pinselschweife stehen als Fächer hinter den Schultern, der Fuchskopf wird zur Brustplatte, zwei Schweife verbinden sich zur Gleve"""
    masse=(14,38,42); kopfhoehe=69; schulter=34
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),7.6,7,'k'); m.box((1,-15,0),(9.4,14,9.6),'s',r=4); m.push((10.4,-15,0),vorn); m.poly([(-5,10),(5,10),(3,-8),(0,-13),(-3,-8)],0,2.4,'s2',bev=2.4); m.pop(); m.box((0,-30,0),(8.6,3,9),'ms',r=1.6)
    def unter(m,s,w): knie(m,'s','gn'); m.cap((0,-4,0),(0,-38,0),6.8,6,'dm'); m.box((1,-23,0),(8.6,14,8.8),'s',r=4,pat=lambda q:q[...,1]<-4,mat2='s2'); m.push((-6,-14,0),rz(.3)); m.poly([(2,-6),(-3,-10),(-10,8),(-12,22),(-4,12),(3,6)],0,2.4,'s3',bev=2.4); m.pop()
    def fuss(m,s,w): m.box((0,-3,0),(6.6,7,6.6),'s2',r=3); m.poly([(-13,0),(-3,6),(13,-2),(24,-12),(-13,-12)],0,7,'s',bev=5); [m.cap((14,-8,z),(29,-12,z*1.3),2.6,.4,'tin') for z in(-4.6,0,4.6)]
    def huefte(m,w): schurz(m,'s','s2','gn',16)
    def rumpf(m,w):
        m.ell((0,33,0),(17,21,25),'s2'); m.push((10,38,0),vorn); m.poly([(-27,12),(-13,18),(0,13),(13,18),(27,12),(20,-8),(8,-18),(-8,-18),(-20,-8)],0,8,'s',bev=8); m.pop()
        A=lage(m,(12,58,0),rz(.05)); B=lage(m,(15,40,0),rz(-.62)); auf(m,A,B,fenster(w,.3,.9)) # Fuchskopf auf der Brust
        m.ell((2,3,0),(10.6,9.6,10),'s'); m.poly([(5,7),(16,3),(27,-3),(26,-7),(14,-8),(4,-5)],0,5.2,'s3',bev=4); m.poly([(-2,12),(12,8),(25,-1),(12,4),(2,6)],0,3.4,'s2',bev=2.4); m.ell((27,-3.4,0),(2.3,2.1,2.5),'tin'); [(m.push((11,5,s*7.4),rz(-.3)),m.box((0,0,0),(4.4,1.6,1.8),'gn',r=1),m.pop(),m.push((-2,9,s*6),rx(s*.4)@rz(.3)),m.poly([(-6,0),(6,0),(3,13),(-4,23)],0,2.5,'s',bev=2.6),m.poly([(-3,2),(3.4,2),(1.4,10),(-3,17)],s*1.6,1.7,'tn',bev=1.4),m.pop()) for s in(1,-1)]; m.pop()
        q=fenster(w,.15,.9)
        for n in range(9): # Fächer
            u=(n-4)/4; P=v(-13,misch(20,42,q),u*5); d0=unit(v(-1,.5+u*.3,u*.25)); d1=unit(v(-.55,np.cos(u*1.45)*.95,np.sin(u*1.45)*1.12)); d=unit(d0*(1-q)+d1*q); L=7.4+(n%2)*.8
            for i in range(7): e=P+d*L+v(-1.4+i*.5,0,0)*q; r=2.6+3.2*np.sin(min(1,(i+1)/6.4)*pi*.62); m.cap(tuple(P),tuple(e),r-.4,r,'s' if (n+i)%4 else 's3'); P0=P; P=e
            z=unit(P-P0); m.cap(tuple(P-z*2),tuple(P+z*4),5.4,5.8,'ms'); m.cap(tuple(P+z*4),tuple(P+z*14),6,5,'s3'); m.cap(tuple(P+z*14),tuple(P+z*28),5,.5,'tn')
        [m.nozzle((-17,24,s*9),5,'gn',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'s','m','gn'); m.poly([(6,-1),(14,-3),(23,-8),(13,-10),(6,-8)],0,4.6,'s3',bev=3); m.push((3,7,0),vorn); m.poly([(-12,-3),(-9,6),(0,10),(9,6),(12,-3),(0,1)],4,4,'s2',bev=3.4); m.pop()
        for s in(1,-1): m.push((-2,8,s*7),rx(s*.3)@rz(.2)); m.poly([(-6,0),(7,0),(3,17),(-4,29)],0,2.8,'s',bev=3); m.poly([(-3,2),(4,2),(1.6,13),(-3,22)],s*1.8,1.9,'tn',bev=1.6); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.4,7,'dm'); m.box((0,-13,0),(8.4,6,8.4),'s2',r=3.4)
    def elle(m,s,w): m.ell((0,0,0),(8,8,8),'dm'); m.cap((0,-4,0),(0,-28,0),9,9.8,'s',pat=lambda q:q[...,0]>7,mat2='s3'); m.box((0,-26,0),(10.2,2.6,10.2),'ms',r=1.6); m.poly([(-6,-6),(-15,4),(-22,14),(-13,-8),(-7,-22)],0,2,'s2',bev=2); m.box((9.6,-14,0),(1.6,7,2.4),'gn',r=1); hand(m,'s')
    def achsel(m,s,w): m.ell((0,3,0),(12.4,11.2,11),'s2'); m.push((0,8,s*4),rx(s*.3)); m.poly([(14,-7),(12,5),(0,11),(-12,9),(-20,14),(-15,-6)],0,7,'s',bev=6); m.poly([(8,-3),(7,3),(0,6),(-8,4),(-8,-3)],0,8.4,'ms',bev=2.4); m.pop()
    def beiwerk(m,w,H): # Doppelgleve aus zwei Pinseln
        q=fenster(w,.3,.88); A=lage(m,(-14,34,0),rz(2.4)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.35+.65*q; m.cap((-34*k,0,0),(34*k,0,0),2.8,2.8,'ms2',pat=lines(0,8,2),mat2='dm')
        for s in(1,-1): x=s*34*k; m.cap((x-s*3,0,0),(x+s*4,0,0),5.6,6,'ms'); m.cap((x+s*4,0,0),(x+s*16,0,0),6.2,5.4,'s3'); m.poly([(x+s*14,-7),(x+s*26,-9),(x+s*52,4),(x+s*32,7),(x+s*14,6)][::s],0,2.4,'tn',bev=2.4,pat=lambda p:np.abs(p[...,1]-p[...,0]*.02*s)<.8,mat2='gn')
        m.pop()
TEILE.update(motte=Falenor,laeufer=Skolendor,krake=Tintaron,kroete=Testugor,fuchs=Volparon)
