"""Region 5, das Haus: Kukkorax als Mech. Bauplan und Verwandlung wie in mechs.py."""
from mechs4 import *
import mechs
MATS.update({'ku':('#d8303c',.45),'ku2':('#8a1830',.4),'kf':('#ffb84a',.4),'zf':('#fff6e0',.2),'kg':('#e0ac4c',1.2),'kg2':('#80562a',.9),'kz':('#ff8a3a',-1),'hk':('#7a4630',.4),'hk2':('#4c2a28',.3),'kt':('#1a1430',.5)})
mechs.TIER['kuckuck']=dict(SEHNE,roll=-1.3,lean=0,lg=[(1.2,.3,1.5),(1.5,.3,1.7)],R=(-.3,.4,-.4,.3),L=(-.3,.4,-.4,.3))
def blattuhr(m,r,d,w=0.): # Zifferblatt mit dreizehn Strichen, Blick in Richtung z
    m.ell((0,0,0),(r,r,d),'kg'); m.ell((0,0,d*.4),(r*.83,r*.83,d*.85),'zf',pat=lambda q:(np.hypot(q[...,0],q[...,1])>r*.55)&(np.hypot(q[...,0],q[...,1])<r*.76)&(np.mod(np.arctan2(q[...,0],q[...,1])*13/2/pi+.1,1)<.24),mat2='kt'); z=d*1.2
    for l,b,a in((.6,.05,.6+w),(.42,.08,-1.1+w*.3)): m.push((0,0,z),rz(a)); m.poly([(-r*b,0),(r*b,0),(r*b*2.4,r*l*.7),(0,r*l),(-r*b*2.4,r*l*.7)],0,1.2,'kz',bev=.6); m.pop()
    m.ell((0,0,z),(r*.12,r*.12,1.6),'kg')
def schindeln(m,n,b,l,t,mat=('ku','ku2')): # Reihen aus Dachschindeln, wachsen nach unten
    for i in range(n): m.push((-i*1.2,-i*l*.62,0),rz(-.22)); m.box((0,0,0),(t,l*.5,b-i*b*.06),mat[i%2],r=1.6,pat=lambda q,i=i:np.mod(q[...,2]+i*2.6,5.2)<.8,mat2='hk2'); m.pop()
class Kukkorax:
    """Kuckuck: das Zifferblatt sitzt auf der Brust, die Flügel hängen als Schindeldach an Schultern und Rücken, der Minutenzeiger wird zum Schwert"""
    masse=(15,37,41); kopfhoehe=70; schulter=36
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),8.4,7.8,'k'); m.box((1,-15,0),(10.8,14,10.8),'ku',r=4); m.push((11.6,-14,0),vorn); m.poly([(-4,9),(4,9),(4,-7),(0,-11),(-4,-7)],0,2.2,'kg',bev=2); m.pop(); m.box((0,-30,0),(9.6,3,10),'hk',r=1.6)
    def unter(m,s,w): knie(m,'ku','kz'); m.cap((0,-4,0),(0,-38,0),6.4,6,'kg',pat=lines(1,5,1.4),mat2='kg2'); m.push((2,-12,0)); schindeln(m,3,9.6,9,8.6); m.pop(); m.cap((-9,-12,s*7),(-9,-20,s*7),1,1,'kg'); m.ell((-9,-27,s*7),(4,7.4,4),'hk2',pat=lambda q:np.mod(q[...,1]+np.abs(q[...,0])*.8,3.6)<1,mat2='kg')
    def fuss(m,s,w): m.box((0,-3,0),(7,7,7),'kg2',r=3); m.poly([(-13,0),(-3,6),(12,-2),(20,-12),(-13,-12)],0,7.4,'ku2',bev=5); [m.cap((9,-7,z*.6),(28,-12,z*1.7),3,.5,'kg') for z in(-6,0,6)]; m.cap((-8,-8,0),(-22,-12,0),2.8,.5,'kg')
    def huefte(m,w): schurz(m,'ku','ku2','kz',17); [m.push((-9,-4,0),ry(a)@rz(.45-.3*(1-w))@rx(pi/2)) and (m.poly([(0,-5),(-22,-7),(-42,0),(-22,7),(0,5)],0,1.9,'kf' if n%2 else 'ku',bev=3),m.pop()) for n,a in enumerate((-.5,-.25,0,.25,.5))]
    def rumpf(m,w):
        m.ell((0,33,0),(18,21,27),'ku2'); m.push((8,38,0),vorn); m.poly([(-29,12),(-14,19),(0,15),(14,19),(29,12),(21,-9),(8,-19),(-8,-19),(-21,-9)],0,9,'ku',bev=8); m.pop()
        m.push((15,36,0),vorn); blattuhr(m,17.5,6,(1-w)*3); m.pop(); m.box((14,14,0),(6,4,11),'hk',r=1.6); m.push((17,55,0),vorn); m.poly([(-20,-2),(20,-2),(0,10)],0,6,'hk',bev=2.6); m.pop() # Giebel über dem Zifferblatt
        [m.nozzle((-16,26,s*10),5.6,'kz',(-.8,-.6,0)) for s in(1,-1)]
        for s in(1,-1): # Flügel aus Schindeln
            A=lage(m,(-6,40,s*9),rz(pi/2)@rx(s*pi/2)); B=lage(m,(-14,48,s*9),achse((-.5,.62,s*.78),(.5,.7,0))); auf(m,A,B,fenster(w,.2,.9))
            for n in range(6): t=.75-n*.3*(.8+.2*w); L=80-abs(n-1.4)*7; m.push((0,2,n*1.3),rz(t-.4)); m.poly([(-6,0),(-8,L*.62),(-6,L*.86),(0,L),(6,L*.86),(7,L*.6),(5.6,0)],0,2.2,'ku' if n%2==0 else 'ku2',bev=2.4,pat=lambda q:np.mod(q[...,1],13)<1.7,mat2='hk2'); m.poly([(-6.6,L*.8),(6.6,L*.8),(5,L*.9),(0,L+3),(-5,L*.9)],0,3,'kf',bev=1.8); m.pop()
            m.box((0,10,4),(15,10,6),'hk',r=3); m.ell((0,10,10),(5,5,2.6),'kg'); m.pop()
    def kopf(m,w):
        helm(m,'ku','m','kz'); m.poly([(5,2),(14,1),(26,-6),(14,-7),(5,-6)],0,4.8,'kg',bev=3); m.push((3,7,0),vorn); m.poly([(-13,-3),(-10,5),(0,12),(10,5),(13,-3),(0,1)],4,4.4,'hk',bev=3); m.pop()
        for i,(l,a) in enumerate(((22,.05),(27,.4),(23,.8),(16,1.2))): m.push((-1-i*2.4,9,0),rz(a)); m.poly([(-4,0),(4,0),(4.6,l*.6),(0,l),(-4.6,l*.6)],0,2.8,'kf' if i%2 else 'ku',bev=2.4); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8,7.4,'dm'); m.box((0,-13,0),(9.2,6.6,9.2),'hk',r=3)
    def elle(m,s,w):
        m.ell((0,0,0),(8.6,8.6,8.6),'dm'); m.cap((0,-4,0),(0,-28,0),9.6,10.6,'ku',pat=lines(1,7,1.3),mat2='ku2'); m.box((0,-27,0),(11,2.6,11),'kg',r=1.6); hand(m,'ku')
        if s<0: q=fenster(w,.3,.9); m.push((4,-16,-14),ry(pi)); blattuhr(m,8+11*q,4.4,.8); m.pop() # kleiner Schild: die Rückseite der Uhr
    def achsel(m,s,w): # kleines Dach auf jeder Schulter
        m.ell((0,2,0),(13,11,11),'hk'); m.push((0,12,s*5),rx(s*.55)); [m.push((0,-j*3,s*(j*6-4))) and (m.box((0,0,0),(17-j,2.4,5),'ku' if j%2==0 else 'ku2',r=1.4,pat=lambda q,j=j:np.mod(q[...,0]+j*3,6)<.9,mat2='hk2'),m.pop()) for j in range(4)]; m.pop(); m.cap((-17,13,s*1),(17,13,s*1),2,2,'kg'); m.ell((14,2,s*7),(3,3,3),'kz')
    def beiwerk(m,w,H): # der große Zeiger
        q=fenster(w,.3,.88); A=lage(m,(-12,30,0),rz(2.6)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.3+.7*q
        m.cap((-20*k,0,0),(14*k,0,0),3.2,3,'kg2',pat=lines(0,7,2),mat2='dm'); m.ell((-24*k,0,0),(6*k,6*k,3),'kg'); m.ell((18*k,0,0),(9*k,9*k,3.4),'kg',pat=lambda p:np.hypot(p[...,0]-18*k,p[...,1])<4.6*k,mat2='kz')
        m.poly([(24*k,-3.4),(24*k,3.4),(58*k,5),(62*k,13*k),(92*k,0),(62*k,-13*k),(58*k,-5)],0,2.8,'w',bev=3,pat=lambda p:np.abs(p[...,1])<1,mat2='kz'); m.push((46*k,0,0)); m.ell((0,0,0),(5*k,9*k,3),'kg'); m.pop(); m.pop()
MATS.update({'wp':('#3aa8a4',.4),'wp2':('#1c5a6c',.4),'wc':('#eafff4',.35),'wm':('#123a4c',.5),'we':('#f0f6fa',1.1),'wt':('#4ae0f0',1.5),'wg':('#b8ff5a',-1),'wx2':('#ff6a7a',.6),'wh':('#c08a5a',.4),'wh2':('#80522e',.4)})
mechs.TIER['waschbaer']=dict(SEHNE,roll=-1.3,lean=0,lg=[(1.2,.35,.1),(1.5,.35,.4)],R=(1.5,.3,1.5,.1),L=(1.1,.3,1.2,.1))
def trommel(m,r,d,w=0.): # Bullauge mit Wäsche, Blick in Richtung z
    m.ell((0,0,0),(r,r,d),'kg'); m.ell((0,0,d*.35),(r*.84,r*.84,d*.9),'we'); m.ell((0,0,d*.6),(r*.68,r*.68,d*.86),'wt',pat=lambda q:q[...,1]>r*.12+np.sin(q[...,0]*.5+w)*r*.07,mat2='we')
    for j in range(4): a=w+j*pi/2; m.ell((np.cos(a)*r*.38,np.sin(a)*r*.38-r*.06,d*1.35),(r*.17,r*.11,1.3),('wx2','wp2','kg','wg')[j])
    m.box((r*.93,0,d*.5),(r*.13,r*.24,d*.5),'dm',r=1.2)
class Prokyrax:
    """Waschbär: die Trommel sitzt offen in der Brust, der Ringelschwanz steht über der Schulter, eine zweite Trommel wird zum Hammer"""
    masse=(15,38,42); kopfhoehe=69; schulter=37
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),8.6,8,'k'); m.box((1,-15,0),(11,14,11),'wp',r=6); m.push((11.6,-14,0),vorn); m.poly([(-5,9),(5,9),(4,-8),(-4,-8)],0,2.2,'we',bev=2); m.pop(); [m.box((0,-28-i*4,0),(10,1.5,10.4),'wc' if i%2 else 'wp2',r=1.4) for i in range(2)]
    def unter(m,s,w): knie(m,'wp','wg'); m.cap((0,-4,0),(0,-38,0),7.4,6.4,'dm'); [m.box((1,-13-i*5.6,0),(10-i*.5,2.7,10.2-i*.5),'wc' if i%2 else 'wp2',r=2.4) for i in range(4)]
    def fuss(m,s,w): m.box((0,-3,0),(7.4,7,7.6),'wm',r=3); m.poly([(-14,0),(-3,6),(13,-1),(20,-12),(-14,-12)],0,8.4,'wm',bev=6); [m.cap((15,-7,z),(29,-12,z*1.5),3,.6,'we') for z in(-6,-2,2,6)]
    def huefte(m,w): schurz(m,'wp','wp2','wg',17); m.push((14,-6,0),vorn); [m.poly([(x-3.6,4),(x+3.6,4),(x+4.4,-13-abs(x)*.2),(x-4.4,-13-abs(x)*.2)],0,1.8,'wc' if i%2 else 'wp',bev=1.6) for i,x in enumerate((-9,0,9))]; m.pop()
    def rumpf(m,w):
        m.ell((0,33,0),(19,21,27),'wp2'); m.push((8,38,0),vorn); m.poly([(-30,12),(-14,20),(0,15),(14,20),(30,12),(23,-9),(9,-20),(-9,-20),(-23,-9)],0,9,'wp',bev=8); m.pop()
        m.push((15,35,0),vorn); trommel(m,18,6.4,(1-w)*6); m.pop(); m.push((15,56,0),vorn); m.box((0,0,0),(17,3.6,3.4),'we',r=1.6); m.ell((-10,0,3.4),(2.4,2.4,1.4),'wx2'); m.ell((9,0,3.4),(3.2,3.2,1.4),'kg'); m.pop()
        for n in range(9): a=(n-4)*.36; m.ell((2+np.cos(a)*8,59-abs(n-4)*.7,np.sin(a)*18),(6,5.6,5.4),'wc' if n%2 else 'wp')
        q=fenster(w,.15,.9); P=v(-14,misch(14,26,q),-6); a0=misch(3.1,2.5,q) # Ringelschwanz
        for i in range(11): e=P+v(np.cos(a0),np.sin(a0),-.22)*misch(6.5,9.6,q); r=6.4+5.6*np.sin(min(1,(i+1)/9)*pi*.8); m.cap(tuple(P),tuple(e),r,r,'wp2' if i%2 else 'wc'); P=e; a0-=misch(.02,.19,q)
        for s in(1,-1): m.nozzle((-17,24,s*11),5.6,'wg',(-.8,-.6,0)); m.cap((-10,48,s*17),(-14,66,s*19),3.4,3.4,'we'); m.cap((-14,66,s*19),(-20,69,s*20),3.6,4.4,'kg')
    def kopf(m,w):
        helm(m,'wp','we','wg'); m.push((9,1,0),vorn); [m.poly([(s*2,3),(s*7,6),(s*14,2),(s*12,-4),(s*5,-3)][::s],0,3.4,'wm',bev=2) or m.poly([(s*4,2),(s*10,2.6),(s*9,-.6),(s*5,-.8)][::s],3.6,1.4,'wg',bev=.8) for s in(1,-1)]; m.pop(); m.cap((10,-6,0),(17,-7,0),5,3,'wc'); m.ell((20,-6,0),(2.4,2.2,2.6),'wm')
        for s in(1,-1): m.push((-2,9,s*9),rx(s*.45)); m.ell((0,4,0),(6.4,8.4,3.4),'wp2'); m.ell((2,4,s*.6),(4,5.6,3),'wc'); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8.4,7.8,'dm'); m.box((0,-13,0),(9.4,6.6,9.4),'wp2',r=4)
    def elle(m,s,w):
        m.ell((0,0,0),(8.8,8.8,8.8),'dm'); m.cap((0,-4,0),(0,-28,0),10,11.4,'wp'); [m.box((0,-9-i*6,0),(11+i*.4,2,11+i*.4),'wc',r=1.8) for i in range(3)]; hand(m,'wm'); [m.cap((6,-33,z),(13,-41,z*1.3),2,.4,'we') for z in(-5,0,5)]
        if s<0: q=fenster(w,.3,.9); m.push((3,-16,-15)); m.box((0,-1,0),(12,20*(.5+.5*q),2.4),'wh',r=2); m.box((0,-1,-2),(9,15*(.5+.5*q),2),'we',r=1,pat=lambda p:np.mod(p[...,1],5)<1.8,mat2='s2'); m.pop() # Waschbrett als Schild
    def achsel(m,s,w): m.ell((0,4,0),(15,12.6,13),'wp'); m.push((1,5,s*10),np.eye(3) if s>0 else ry(pi)); trommel(m,10.4,4.4,1.); m.pop(); [m.cap((-6+i*6,14,0),(-8+i*7,21,s*3),3,.6,'wc') for i in range(3)]
    def beiwerk(m,w,H): # Trommelhammer
        q=fenster(w,.3,.88); A=lage(m,(-14,32,0),rz(2.6)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.35+.65*q
        m.cap((-26*k,0,0),(48*k,0,0),3,3,'wh',pat=lines(0,8,2.4),mat2='wh2'); m.ell((-28*k,0,0),(4.4,4.4,4.4),'kg'); m.push((60*k,0,0)); r=19*k; m.box((0,0,0),(r*.8,r*1.15,r*.8),'we',r=6*k); [m.box((0,y*r*.72,0),(r*.88,2*k,r*.88),'wp2',r=1.4) for y in(1,-1)]
        for s in(1,-1): m.push((0,0,s*r*.78),np.eye(3) if s>0 else ry(pi)); trommel(m,r*.66,4*k,.6); m.pop(); m.push((0,s*r*1.16,0)); m.cap((0,0,0),(0,s*4*k,0),r*.62,r*.5,'kg'); m.pop()
        m.pop(); m.pop()
MATS.update({'kn':('#3a5ccc',.5),'kn2':('#1c2a72',.45),'kn3':('#e4ecff',.4),'mo':('#ffe08a',-1),'mg':('#e8b84a',1.4),'mg2':('#8a5a24',1.),'gk':('#c8ff7a',-1),'hb':('#d04a8a',.7),'kc':('#f4f0ff',1.4)})
mechs.TIER['katze']=dict(SEHNE,roll=-1.3,lean=0,lg=[(1.2,.35,.1),(1.5,.35,.4)],R=(1.5,.3,1.5,.1),L=(1.1,.3,1.2,.1))
def mond(m,r,d,mat='mo',mat2='kn2'): m.ell((0,0,0),(r,r,d),mat,pat=lambda q:np.hypot(q[...,0]-r*.42,q[...,1]-r*.22)<r*.84,mat2=mat2) # Mondsichel, Blick in Richtung z
class Lynxor:
    """Katze: schlank, Monde auf Brust und Schultern, der Schwanz trägt den Vollmond, die Mondsichel wird zur Sense"""
    masse=(13,37,42); kopfhoehe=70; schulter=33
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),7.4,6.4,'k'); m.poly([(-9,4),(8,6),(11,-10),(6,-27),(-6,-27),(-11,-8)],0,8.6,'kn',bev=6); m.push((0,-13,s*9),np.eye(3) if s>0 else ry(pi)); mond(m,6.4,2.4); m.pop()
    def unter(m,s,w): knie(m,'kn','mo'); m.cap((0,-4,0),(0,-38,0),6,5.4,'dm'); m.poly([(-6,-6),(8,-8),(9,-22),(4,-37),(-5,-37),(-9,-20)],0,7.4,'kn',bev=5); m.poly([(-7,-9),(-18,-2),(-9,-25)],0,2,'kn2',bev=2); m.box((0,-35,0),(8,2,8.4),'mg',r=1.4)
    def fuss(m,s,w): m.box((0,-3,0),(6.4,7,6.6),'kn2',r=3); m.poly([(-13,0),(-3,6),(12,-1),(20,-12),(-13,-12)],0,7.4,'kn3',bev=6); [m.cap((14,-6,z),(29,-12,z*1.4),2.6,.3,'kc') for z in(-5,0,5)]
    def huefte(m,w): schurz(m,'kn','kn2','mo',15); m.box((0,5,0),(14,2.6,15.6),'hb',r=1.6)
    def rumpf(m,w):
        m.ell((0,33,0),(15,21,22),'kn2'); m.push((9,38,0),vorn); m.poly([(-25,13),(-12,18),(0,13),(12,18),(25,13),(17,-8),(7,-20),(-7,-20),(-17,-8)],0,8,'kn',bev=8); m.poly([(-9,-4),(9,-4),(5,-21),(-5,-21)],6,3,'kn3',bev=2.4); m.pop()
        m.push((17.5,38,0),vorn); m.ell((0,0,0),(12.4,12.4,3),'mg'); m.ell((0,0,1.6),(10.4,10.4,3),'kn2'); m.push((0,0,2.6)); mond(m,8.6,3); m.pop(); m.pop()
        m.push((3,57,0),rz(-.15)); m.cap((-1,-4,0),(-1,-1,0),12,10.5,'hb'); m.pop(); m.ell((17,52,0),(5,5.4,5),'mg'); m.box((21,51,0),(1.4,.9,3),'dm',r=.4)
        q=fenster(w,.15,.9); P=v(-12,misch(16,22,q),0); a=misch(2.7,2.9,q) # Schwanz mit Vollmond
        for i in range(13): e=P+v(np.cos(a),np.sin(a),-.12)*misch(5.6,7.6,q); m.cap(tuple(P),tuple(e),4.8-.12*i,4.7-.12*i,'kn2' if i%3==2 else 'kn'); P=e; a+=(-.2 if i<8 else .42)*(.6+.4*q)
        m.ell(tuple(P),(8,8,7),'mo'); m.cap(tuple(P+v(0,0,-9)),tuple(P+v(0,0,9)),2,2,'mg')
        for s in(1,-1): m.nozzle((-15,25,s*9),5,'mo',(-.8,-.6,0)); m.push((-10,44,s*10),ry(-s*.5)@rz(.5)); m.poly([(0,-6),(-16,4),(-30,24),(-14,20),(3,8)],0,2.4,'kn',bev=2.4); m.poly([(-12,8),(-30,24),(-16,18)],0,3.2,'mg',bev=1.4); m.pop()
    def kopf(m,w):
        helm(m,'kn','kn3','gk'); m.push((3,8,0),vorn); mond(m,7,3.4,'mo','kn'); m.pop(); m.ell((11,-6,0),(5,3.6,5.4),'kn3'); m.ell((15.6,-4.6,0),(1.8,1.5,2),'hb'); [m.cap((12,-6,s*4),(17-k*2,-5-k*2.4,s*(14+k)),.5,.2,'kc') for s in(1,-1) for k in range(2)]
        for s in(1,-1): m.push((-2,8,s*7),rx(s*.32)@rz(.16)); m.poly([(-7,-2),(7,-2),(3,13),(-2,25)],0,3,'kn',bev=2.6); m.poly([(-3.4,1),(4.4,1),(1.8,10),(-1.6,18)],s*1.8,1.9,'hb',bev=1.6); m.cap((-2,23,0),(-5,32,0),1.4,.3,'mg'); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),6.8,6.2,'dm'); m.poly([(-7,-6),(7,-6),(6,-20),(-6,-20)],0,7,'kn',bev=4)
    def elle(m,s,w):
        m.ell((0,0,0),(7.4,7.4,7.4),'dm'); m.cap((0,-4,0),(0,-28,0),8,9.6,'kn'); m.box((0,-26,0),(10,2.4,10),'mg',r=1.4); hand(m,'kn3'); m.poly([(-7,-5),(-18,8),(-9,-22)],0,2,'kn2',bev=2)
        q=fenster(w,.4,.95); [m.poly([(6,-26),(10,-27),(14+4*q,-44-10*q),(9+2*q,-38-4*q)],z,1.1,'kc',bev=.9) for z in((-6,0,6) if s<0 else (-5,5))]
    def achsel(m,s,w): m.ell((0,3,0),(12,10.6,10.6),'kn'); m.poly([(-13,2),(12,2),(9,11),(-4,15),(-17,12)],0,8,'kn2',bev=5); m.push((1,5,s*9.4),np.eye(3) if s>0 else ry(pi)); m.ell((0,0,0),(8.4,8.4,2.4),'mg'); m.push((0,0,1.4)); mond(m,6.6,2.6); m.pop(); m.pop()
    def beiwerk(m,w,H): # Mondsense
        q=fenster(w,.3,.88); A=lage(m,(-14,32,0),rz(2.5)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.35+.65*q
        m.cap((-40*k,0,0),(52*k,0,0),2.7,2.7,'kn2',pat=lines(0,9,2),mat2='mg'); m.ell((-42*k,0,0),(4,4,4),'mo'); m.ell((52*k,0,0),(7*k,7*k,4.6),'mg'); m.ell((52*k,0,0),(4*k,4*k,5.6),'mo')
        a_=np.linspace(-.35*pi,.95*pi,12); aus=[(52*k+np.cos(t)*34*k+4*k,np.sin(t)*34*k) for t in a_]; inn=[(52*k+np.cos(t)*24*k+12*k*np.cos(.3*pi),np.sin(t)*24*k-6*k*np.sin(.3*pi)) for t in a_[::-1]][1:-1]
        P=aus+inn
        for i in range(11): # Sichel aus kurzen Stücken, zu den Spitzen hin schmal
            f=lambda j:1.2+8.4*np.sin(pi*j/11)**.8; t0,t1=a_[i],a_[i+1]; p=lambda t,r:(52*k+np.cos(t)*r*k,np.sin(t)*r*k); m.poly([p(t0,33-f(i)),p(t0,34),p(t1,34),p(t1,33-f(i+1))],0,2.2,'kc',bev=.6); m.poly([p(t0,33-f(i)),p(t0,34.6-f(i)*.62),p(t1,34.6-f(i+1)*.62),p(t1,33-f(i+1))],0,2.9,'mo',bev=.5)
        m.pop()
MATS.update({'pf':('#f0a83a',.45),'pf2':('#a8562a',.4),'pf3':('#fff0d0',.35),'pm':('#7a2e1c',.35),'pr':('#d8303a',.7),'pr2':('#8a1a2c',.6),'pg':('#ffd36a',1.5),'pk':('#3a9a78',.7),'pk2':('#1e5c50',.6),'pl':('#8affd0',-1),'pe':('#cfd8e4',1.7),'pe2':('#7a889c',1.4)})
mechs.TIER['pferd']=dict(mechs.TIER['waschbaer'])
def stern_(r,i=.46): return [(np.cos(pi/2+j*pi/5)*r*(1 if j%2==0 else i),np.sin(pi/2+j*pi/5)*r*(1 if j%2==0 else i)) for j in range(10)]
def bogen_(m,r,a0,a1,n,dick,z,mats,y=0.): # gebogene Kufe um den Mittelpunkt
    A=np.linspace(a0,a1,n+1); [m.cap((np.cos(A[i])*r,np.sin(A[i])*r+y,z),(np.cos(A[i+1])*r,np.sin(A[i+1])*r+y,z),dick,dick,mats[i%2]) for i in range(n)]; return [(np.cos(t)*r,np.sin(t)*r+y,z) for t in(a0,a1)]
class Kaballor:
    """Schaukelpferd: Mähne über dem Helm, Sattel als Brustpanzer, die Kufen stehen als Bögen auf dem Rücken und bilden die Klingen der Axt"""
    masse=(17,37,42); kopfhoehe=70; schulter=38
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),9.4,8.6,'k'); m.box((1,-15,0),(12,14,11.6),'pf',r=6); m.push((0,-13,s*11.4),np.eye(3) if s>0 else ry(pi)); m.poly(stern_(7.4),0,2.4,'pg',bev=1.4); m.pop()
    def unter(m,s,w): knie(m,'pf','pl'); m.cap((0,-4,0),(0,-38,0),7.6,6.8,'dm'); m.poly([(-8,-6),(10,-8),(11,-22),(6,-36),(-7,-36),(-11,-20)],0,8.8,'pf',bev=5); m.box((0,-31,0),(10,3,10),'pr',r=2); [m.cap((-6+i*5,-34,z),(-8+i*7,-42,z*1.3),3.4,1,'pm') for i in range(3) for z in(-6,6)]
    def fuss(m,s,w): m.box((0,-3,0),(8,7,8),'pf2',r=3); m.poly([(-13,0),(-4,6),(10,2),(19,-7),(20,-12),(-14,-12)],0,9.2,'dm',bev=4); m.poly([(-14,-8),(20,-8),(21,-12.6),(-15,-12.6)],0,10.4,'pe',bev=1.6)
    def huefte(m,w): schurz(m,'pf','pf2','pg',18); m.box((0,5,0),(15,3,17),'pr',r=2); m.push((15,4,0),vorn); m.poly(stern_(5.4),0,2.4,'pg',bev=1.2); m.pop()
    def rumpf(m,w):
        m.ell((0,33,0),(18,22,25),'pf2'); m.push((10,38,0),vorn); m.poly([(-30,12),(-14,20),(14,20),(30,12),(22,-9),(9,-21),(-9,-21),(-22,-9)],0,9,'pf',bev=8); m.poly([(-19,17),(19,17),(15,-5),(0,-17),(-15,-5)],6,4.4,'pr',bev=4); m.poly([(-14,13),(14,13),(11,-3),(0,-11),(-11,-3)],9,3.4,'pr2',bev=2.4); m.push((0,3,12)); m.poly(stern_(9.4),0,2.6,'pg',bev=1.6); m.ell((0,0,2.4),(3.2,3.2,2),'pl'); m.pop(); [m.ell((x,y,8),(2.2,2.2,2),'pg') for x,y in((-24,9),(24,9),(-17,-6),(17,-6))]; m.pop()
        m.push((2,57,0),rz(-.1)); m.cap((-1,-4,0),(-1,0,0),14,12,'pr'); m.pop()
        q=fenster(w,.15,.9)
        for s in(1,-1): # Kufen auf dem Rücken
            m.push((-20,34,s*15),ry(-s*.38)); r=misch(22,40,q); e=bogen_(m,r,pi*.42,pi*1.36,9,4.4,0,('pk','pk2')); [m.ell(p,(6,6,6),'pg') for p in e]; m.pop(); m.nozzle((-17,24,s*9),5.4,'pl',(-.8,-.6,0))
        P=v(-15,14,0); a=2.7 # Schweif
        for i in range(8): e=P+v(np.cos(a),np.sin(a),0)*misch(4.6,6.4,q); k=4+4*np.sin(min(1,(i+1)/6)*pi*.7); m.cap(tuple(P),tuple(e),k,k*.95,'pm' if i%3 else 'pf2'); P=e; a+=.3
    def kopf(m,w):
        helm(m,'pf','pf3','pl'); m.cap((10,-6,0),(17,-8,0),5.4,4,'pf3'); [m.ell((20.4,-7,s*2),(1.2,1.4,1.1),'dm') for s in(1,-1)]; m.box((13,-3,0),(1.6,2,8.4),'pr',r=1); [m.ell((12.4,-3,s*7.6),(2.8,2.8,1.8),'pg') for s in(1,-1)]
        [m.cap((8-i*3.4,10-i*2.2+(1.6 if i<2 else 0),0),(1-i*4.6,22-i*6.4,0),5.4,1.8,'pm' if i%2 else 'pr2') for i in range(6)]; m.push((9.6,8,0),vorn); m.poly(stern_(4.8),0,2.6,'pg',bev=1.2); m.pop()
        for s in(1,-1): m.push((-1,9,s*7),rx(s*.3)@rz(.12)); m.poly([(-5,-2),(5,-2),(2.4,11),(-1.6,19)],0,3,'pf',bev=2.4); m.poly([(-2.6,1),(2.8,1),(1.2,8),(-1.2,13)],s*1.8,1.8,'pf3',bev=1.4); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),9,8.2,'dm'); m.box((0,-13,0),(10,6.8,10),'pf2',r=4)
    def elle(m,s,w):
        m.ell((0,0,0),(9.2,9.2,9.2),'dm'); m.cap((0,-4,0),(0,-28,0),10.4,12.4,'pf'); m.box((0,-26,0),(12.6,2.8,12.6),'pr',r=2); m.box((0,-9,0),(11.6,1.8,11.6),'pg',r=1.4); hand(m,'pf3')
        m.push((1,-17,s*13),np.eye(3) if s>0 else ry(pi)); bogen_(m,7.2,-.25*pi,1.25*pi,8,2,0,('pe','pe')); m.pop() # Hufeisen
    def achsel(m,s,w): m.ell((0,4,0),(16,13.4,14),'pf'); m.push((0,6,s*4),rx(s*.36)); m.poly([(-16,-3),(16,-3),(13,7),(0,12),(-13,7)],0,9,'pr',bev=6); m.pop(); m.push((1,3,s*13.4),np.eye(3) if s>0 else ry(pi)); m.ell((0,0,0),(9.4,9.4,2.4),'pf2'); m.poly(stern_(8.4),1.8,2.4,'pg',bev=1.4); m.pop()
    def beiwerk(m,w,H): # Kufenaxt
        q=fenster(w,.3,.88); A=lage(m,(-14,32,0),rz(2.6)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.35+.65*q
        m.cap((-34*k,0,0),(62*k,0,0),3,3,'pf2',pat=lines(0,9,2.4),mat2='pr'); m.ell((-36*k,0,0),(4.8,4.8,4.8),'pg'); m.box((52*k,0,0),(9*k,7*k,6),'pf',r=2.4); m.push((52*k,0,6)); m.poly(stern_(7*k),0,1.8,'pg',bev=1); m.pop(); m.poly([(60*k,-4*k),(80*k,0),(60*k,4*k)],0,2.6,'pe',bev=1.6)
        for s,r in((1,34*k),(-1,24*k)): # zwei Klingen, geschwungen wie Kufen
            m.push((52*k,0,0),np.eye(3) if s>0 else rx(pi)); ang=np.linspace(.1*pi,.9*pi,9); p=lambda t,l:(np.cos(t)*l,np.sin(t)*l); f=lambda j:.42+.4*np.sin(pi*j/8)
            for i in range(8): t0,t1=ang[i],ang[i+1]; m.poly([p(t0-.09,r*(1-f(i)*.6)),p(t0-.09,r),p(t1+.09,r),p(t1+.09,r*(1-f(i+1)*.6))],0,2.4,'pe',bev=.15); m.cap((*p(t0,r*.62),0),(*p(t1,r*.62),0),3.6*k,3.6*k,'pk' if i%2 else 'pk2')
            m.cap((0,4*k,0),(0,r*.72,0),4*k,3*k,'pf2'); m.pop()
        m.pop()
MATS.update({'eo':('#f4f8fa',.8),'eo2':('#b4c8d8',.6),'eb':('#2f8ad0',.7),'eb2':('#1a3f8a',.6),'em_':('#4ae0a0',-1),'eg_':('#ffd36a',1.5),'ed':('#3aa890',.6),'ez':('#fff0d8',.8),'et':('#e09a3a',.9)})
mechs.TIER['elefant']=dict(mechs.TIER['waschbaer'])
def ranken(q): return np.abs(np.sin(q[...,0]*.32+np.sin(q[...,1]*.25)*1.6)+np.sin(q[...,1]*.36+np.sin(q[...,0]*.2)*1.4))<.24
def scheibe_(m,r,d,innen=1): m.ell((0,0,0),(r,r,d),'eo',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-r*.8)<r*.09,mat2='eb'); innen and m.ell((0,0,d*.5),(r*.55,r*.55,d*.8),'eo2',pat=ranken,mat2='eb') # Untertasse, Blick in Richtung z
class Olifaron:
    """Elefant aus Porzellan: Untertassen als Schultern und Ohren, der Rüssel hängt als Tülle vom Helm, die Kanne liegt auf dem Rücken, die Gleve hat zwei Stoßzähne"""
    masse=(17,37,43); kopfhoehe=71; schulter=39
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),9.6,8.8,'k'); m.box((1,-15,0),(12.6,14,12),'eo',r=8,pat=ranken,mat2='eb')
    def unter(m,s,w): knie(m,'eo','em_'); m.cap((0,-4,0),(0,-38,0),7.8,7,'dm'); m.cap((0,-14,0),(0,-26,0),10,11.6,'eo',pat=ranken,mat2='eb'); m.box((0,-35,0),(12.4,2.2,12.4),'eg_',r=2)
    def fuss(m,s,w): m.box((0,-3,0),(9,7,9),'eo2',r=4); m.poly([(-14,0),(-4,6),(11,3),(20,-6),(21,-12),(-15,-12)],0,10.6,'eo',bev=6); [m.ell((18,-9,z),(4.6,3.8,3),'ez') for z in(-6.6,0,6.6)]
    def huefte(m,w): schurz(m,'eo','eb','em_',18); m.box((0,5,0),(15.4,2.8,17.4),'eg_',r=2)
    def rumpf(m,w):
        m.ell((0,33,0),(18.6,22,25.6),'eo2'); m.push((10,38,0),vorn); m.poly([(-30,12),(-13,20),(13,20),(30,12),(23,-10),(9,-21),(-9,-21),(-23,-10)],0,9,'eo',bev=9,pat=ranken,mat2='eb'); m.push((0,1,8)); m.ell((0,0,0),(14.6,14.6,3.4),'eg_'); m.ell((0,0,1.8),(12.4,12.4,3.2),'eb2'); m.ell((0,0,3),(9.6,9.6,2.8),'et'); m.ell((-3,3,4.6),(3,1.8,1.4),'ez'); m.pop(); m.pop()
        m.push((2,57,0),rz(-.1)); m.cap((-1,-4,0),(-1,0,0),14,12,'eb'); m.pop(); q=fenster(w,.15,.9)
        m.push((-24-4*q,36,0),rz(.18)); m.ell((0,0,0),(15,19,19),'eo',pat=ranken,mat2='eb'); m.ell((-1,18,0),(10,3.6,12),'eg_'); m.ell((-1,21,0),(7.6,3.6,9),'eo'); m.ell((-1,26,0),(3.4,3.8,3.4),'eg_'); [m.cap((-13+np.cos(t)*8,np.sin(t)*10,0),(-13+np.cos(t+.4)*8,np.sin(t+.4)*10,0),2.6,2.6,'eb2' if i%2 else 'eg_') for i,t in enumerate(np.arange(1.5,4.7,.4))]; m.pop()
        [m.nozzle((-17,22,s*13),5.4,'em_',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'eo','eo2','em_'); q=fenster(w,.2,.9); m.ell((1,9,0),(9,5,8.4),'eb'); m.ell((9.6,6,0),(3,3,3),'eg_')
        P=v(12,-3,0); a=-.3 # Rüssel
        for i in range(8): e=P+v(np.cos(a),np.sin(a),0)*3.7; r=4.2-i*.28; m.cap(tuple(P),tuple(e),r,r-.2,'eo' if i%3 else 'eb'); P=e; a+=-.34 if i<3 else .36*q+.05
        m.ell(tuple(P),(3,3,3),'eg_')
        for s in(1,-1): m.push((-3,3,s*13),ry(s*(-.55))@rx(-s*.1)); m.ell((-5*q,0,0),(14*(.6+.4*q),15,2.6),'eo',pat=lambda p:np.abs(np.hypot(p[...,0]+5*q,p[...,1])-11)<1.3,mat2='eb'); m.ell((-5*q,0,s*1.4),(7,8,2),'eo2',pat=ranken,mat2='eb'); m.pop(); m.cap((9,-8,s*6),(18,-13,s*8),2.4,1.6,'ez'); m.cap((18,-13,s*8),(26,-9,s*8.4),1.6,.3,'ez')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),9,8.2,'dm'); m.box((0,-13,0),(10.2,6.8,10.2),'eb',r=5)
    def elle(m,s,w): m.ell((0,0,0),(9.4,9.4,9.4),'dm'); m.cap((0,-5,0),(0,-26,0),10,13.4,'eo',pat=ranken,mat2='eb'); m.box((0,-30,0),(14,2,14),'eg_',r=2); hand(m,'eo2')
    def achsel(m,s,w): m.ell((0,4,0),(15,13,13),'eo2'); m.push((0,9,s*5),rx(s*(pi/2-.5))@np.eye(3)); m.push((0,0,0),np.eye(3) if s>0 else ry(pi)); scheibe_(m,19,4.4); m.ell((0,0,5),(4.4,4.4,4.4),'eg_'); m.pop(); m.pop()
    def beiwerk(m,w,H): # Doppelgleve aus zwei Stoßzähnen
        q=fenster(w,.3,.88); A=lage(m,(-14,32,0),rz(2.6)); B=(H[0][0],H[0][1]@rz(-.5)); auf(m,A,B,q); k=.35+.65*q
        m.cap((-44*k,0,0),(50*k,0,0),2.9,2.9,'eb2',pat=lines(0,9,2.4),mat2='eg_')
        for s in(1,-1):
            m.push((s*48*k,0,0),np.eye(3) if s>0 else rz(pi)); m.ell((0,0,0),(5.6*k+1,5.6*k+1,5.6),'eg_'); m.ell((3*k,0,0),(4.4,5,6.6),'em_'); P=v(3,0,0); a=-.5; n=9 if s>0 else 7
            for i in range(n): e=P+v(np.cos(a),np.sin(a),0)*5.6*k; r=(5.4-5.*(i/n)**1.3)*k; r2=(5.4-5.*((i+1)/n)**1.3)*k; m.cap(tuple(P),tuple(e),r,max(.4,r2),'ez'); P=e; a+=.2
            m.pop()
        m.pop()
TEILE.update(kuckuck=Kukkorax,waschbaer=Prokyrax,katze=Lynxor,pferd=Kaballor,elefant=Olifaron)
