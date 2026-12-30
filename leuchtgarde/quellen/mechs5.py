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
TEILE.update(kuckuck=Kukkorax)
