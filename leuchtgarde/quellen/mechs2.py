"""Region 2, Glutwüste: Skorvax, Kobrion, Geyrax, Skarabor und Panzorr als Mechs. Bauplan und Verwandlung wie in mechs.py."""
from mechs import *
import mechs
bein4=dict(lg=[(1.35,.35,.1),(1.6,.35,.35)]) # auf allen vieren: der Rumpf liegt vorn, die Glieder zeigen zum Boden
mechs.TIER.update({
 'skorpion':dict(SEHNE,roll=-1.3,lean=0,lg=[(1.3,.8,.5),(1.6,.8,.7)],R=(1.9,.7,2.9,-.1),L=(1.7,.7,2.8,-.1)),
 'kobra':dict(SEHNE,roll=-.1,lean=-.1,lg=[(1.35,.75,2.7),(1.25,.75,2.6)],R=(-.3,.15,.2,.0),L=(-.3,.15,.2,.0)),
 'geier':dict(SEHNE,roll=-1.35,lean=0,lg=[(.5,.12,-.4),(.7,.12,-.3)],R=(-.3,.4,-.4,.3),L=(-.3,.4,-.4,.3)),
 'kaefer':dict(SEHNE,roll=-1.35,lean=0,lg=[(1.3,.6,.3),(1.6,.6,.5)],R=(1.5,.6,1.7,.2),L=(1.3,.6,1.5,.2)),
 'guertel':dict(SEHNE,roll=-1.35,lean=0,R=(1.4,.3,1.6,.1),L=(1.6,.3,1.8,.1),**bein4)})
def kette(m,q,w,dw,n,L,r,dr,a,b,glut=None):
    """Schwanz aus Gliedern, w: Richtung von oben nach vorn; gibt Ende und Richtung zurück"""
    q=v(*q)
    for i in range(n):
        e=q+v(np.sin(w),np.cos(w),0)*L; m.cap(tuple(q),tuple(e),r-i*dr,r-(i+.8)*dr,a if i%2==0 else b); m.ell(tuple(e),((r-i*dr)*.78,)*3,'dm')
        if glut: m.push(tuple((q+e)/2),rz(-w)); m.box((-(r-i*dr)+.4,0,0),(1.2,3.2,1.7),glut,r=.5); m.pop()
        q=e; w+=dw(i) if callable(dw) else dw
    return q,w
def helm(m,a,b,g,breit=0): # Grundhelm mit Sehschlitzen und Kinn
    m.cap((-2,-18,0),(-2,-8,0),7,6,'k'); m.ell((0,0,0),(11.8,12,10.4+breit),a); m.ell((4.5,-1.8,0),(9,7,8.4+breit),'k'); auge(m,g,3.4+breit*.4,12.2); m.push((9.5,-7.6,0),vorn); m.poly([(-6-breit,3),(6+breit,3),(4,-4),(0,-7),(-4,-4)],0,3.6,b,bev=2.6); m.pop()
def schurz(m,a,b,g,z=18): # Hüftplatten
    m.box((0,0,0),(12,9,z-3),'dm',r=4); m.push((11,-2,0),vorn); m.poly([(-12,9),(12,9),(7,-7),(0,-18),(-7,-7)],0,5.6,a,bev=5); m.poly([(-4,4),(4,4),(0,-9)],4.6,2.4,g,bev=2); m.pop()
    for s in(1,-1): m.push((0,0,s*z),rx(-s*.34)); m.poly([(-12,9),(11,9),(13,-8),(1,-22),(-12,-13)],0,3.8,b,bev=5); m.pop()
class Skorvax:
    """Skorpion: der Schwanz ragt über den Helm und sticht nach vorn, die Scheren bleiben an den Armen, die Laufbeine werden zu Rückendornen"""
    masse=(16,36,38); kopfhoehe=66; schulter=37
    def ober(m,s,w):
        m.cap((0,0,0),(0,-34,0),8.6,8,'k')
        for n in range(3): m.push((1,-7-n*9.4,0),rz(-.2)); m.box((0,0,0),(11-n*.8,5.2,11.2-n*.8),'r' if n%2==0 else 'r2',r=3); m.pop()
        m.box((12,-15,0),(1.6,7,2),'gr',r=.6)
    def unter(m,s,w):
        knie(m,'r','gr'); m.cap((0,-4,0),(0,-34,0),8,8,'k'); m.box((0,-20,0),(11.4,14,11.4),'r2',r=4.4); m.push((10,-21,0),vorn); m.poly([(-8,13),(0,18),(8,13),(5,-12),(0,-18),(-5,-12)],0,5,'r',bev=5); m.poly([(-1.6,9),(1.6,9),(0,-11)],4.4,1.8,'gr',bev=.9); m.pop()
        for n in range(2): m.cap((-6,-12-n*11,s*6),(-19,-3-n*11,s*12),3.6,.5,'m')
    def fuss(m,s,w): fuss(m,'r','r2','m')
    def huefte(m,w): schurz(m,'r','r2','gr')
    def rumpf(m,w):
        m.ell((0,34,0),(19,21,29),'r2')
        for n in range(4): m.push((13-n*.9,47-n*10,0),vorn); q=30-n*5.4; m.poly([(-q,7),(-q*.4,11),(0,8),(q*.4,11),(q,7),(q-5,-5),(0,-9),(-q+5,-5)],0,9.4-n*.4,'r' if n%2==0 else 'r2',bev=7); m.pop()
        m.push((22,42,0),vorn); m.poly([(-6,7),(0,12),(6,7),(5,-5),(0,-12),(-5,-5)],0,4.4,'m',bev=3); m.poly([(-3.4,4),(0,8),(3.4,4),(0,-8)],3,3.4,'gr',bev=2.4); m.pop()
        [m.push((21,49,s*17),vorn@rz(-s*.3)) and (m.box((0,0,0),(6,1.6,2),'gr',r=.6),m.pop()) for s in(1,-1)]
        for s in(1,-1): # Laufbeine
            for n in range(4):
                a=v(-8,50-n*11,s*16); K0=v(-4+4*n,56-n*13,s*38); K1=v(-20,60-n*10,s*(33-n*2)); F0=v(26,54-n*15,s*46); F1=v(-34,86-n*17,s*(46-n*3)); k_=a+(K0-a)*(1-w)+(K1-a)*w; f_=F0*(1-w)+F1*w; m.cap(tuple(a),tuple(k_),3.2,2.8,'dm'); m.ell(tuple(k_),(3.4,)*3,'r2'); m.cap(tuple(k_),tuple(f_),3.2,.5,'r')
    def kopf(m,w):
        helm(m,'r','m','gr'); m.push((3,8,0),vorn); m.poly([(-13,-3),(-16,8),(-8,6),(0,13),(8,6),(16,8),(13,-3),(0,1)],4,4.4,'r',bev=4); m.poly([(-2,3),(0,9),(2,3),(0,0)],7.6,2,'gr',bev=1.2); m.pop()
        for s in(1,-1): m.cap((9,-8,s*6),(16,-13,s*3.4),2.4,.5,'m')
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8,7.4,'dm'); m.box((0,-14,0),(9.2,7,9.2),'r2',r=3)
    def elle(m,s,w):
        m.ell((0,0,0),(8.6,8.6,8.6),'dm'); m.cap((0,-4,0),(0,-24,0),10,11.4,'r',pat=lines(1,7,1.3),mat2='r2'); m.box((9.6,-15,0),(2,7,2.2),'gr',r=.7); m.push((0,-26,0),rz(-pi/2)); m.box((3,0,0),(7,9,8.6),'r2',r=3.4)
        m.poly([(2,3),(5,14),(18,18),(38,13),(52,2),(36,5),(22,5),(12,1)],0,7,'r',bev=5.4,pat=lambda q:np.abs(q[...,1]-10+np.abs(q[...,0]-20)*.16)<.9,mat2='gr'); m.poly([(2,-1),(6,-11),(20,-14),(44,-3),(32,-4),(20,-4),(12,-1)],0,5.8,'r2',bev=4.6); m.pop()
    def achsel(m,s,w):
        m.ell((0,3,0),(13.4,12,12),'r2')
        for n in range(3): m.push((0,11-n*6,s*(1+n*4)),rx(s*(.14+n*.24))); m.poly([(14,-5),(10,5),(-6,9),(-20,8),(-14,-6)],0,6.4,'r' if n%2==0 else 'r2',bev=5); m.pop()
        m.cap((2,12,s*8),(4,27,s*16),3.4,.5,'m')
    def beiwerk(m,w,H):
        st=m.pose['maul']; t=fenster(w,.15,.95); q,a=kette(m,misch((-6,2,0),(-17,28,0),t),misch(-2.7,-.75-.2*st,t),misch(.27,.255-.045*st,t),11,misch(11.4,13+1.4*st,t),8.4,.3,'r','r2','gr')
        m.ell(tuple(q),(11,10,9.6),'r'); u=v(np.sin(a+.3),np.cos(a+.3),0); m.cap(tuple(q+u*2),tuple(q+u*14),7,4.8,'m'); m.cap(tuple(q+u*12),tuple(q+u*33),5,.4,'gr')
class Kobrion:
    """Kobra: die Haube steht als Kragen hinter dem Helm, der Schlangenkopf wird zur rechten Faust, der Schwanz zur Peitsche"""
    masse=(14,38,40); kopfhoehe=68; schulter=33
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),9.6,8.6,'t',pat=lines(1,8,3.4),mat2='t2'); m.push((8.6,-16,0),vorn); [m.box((0,8-n*8,0),(4.6,3,2.4),'i',r=1.2) for n in range(3)]; m.pop()
    def unter(m,s,w): knie(m,'t','gt'); m.cap((0,-4,0),(0,-36,0),9.4,10.6,'t',pat=lines(1,8,3.4),mat2='t2'); m.push((10,-21,0),vorn); m.poly([(-7,14),(0,18),(7,14),(5,-12),(0,-17),(-5,-12)],0,4.2,'i',bev=4); m.pop(); m.poly([(-6,0),(-8,-26),(-16,-12),(-24,10),(-13,6)],0,2.6,'t2',bev=3.6); [m.ell((-3,-13-n*9,s*10.6),(2.2,2.4,2),'gt') for n in range(3)]
    def fuss(m,s,w): fuss(m,'t','t2','i')
    def huefte(m,w): schurz(m,'i','t2','gt',17)
    def rumpf(m,w):
        m.ell((0,34,0),(18,21,25),'t'); m.push((13,34,0),vorn)
        for n in range(4): q=17-n*2.4; m.poly([(-q,17-n*11),(0,20-n*11),(q,17-n*11),(q-2,9-n*11),(0,6-n*11),(-q+2,9-n*11)],0,7.4-n*.5,'i',bev=4)
        for s in(1,-1): m.poly([(s*17,20),(s*29,15),(s*27,0),(s*17,-12)],0,7,'t' if s>0 else 't',bev=6); m.poly([(s*20,14),(s*25,12),(s*24,2),(s*20,-3)],5,3,'gt',bev=1.6)
        m.pop()
        A=lage(m,(-8,64,0),vorn); B=lage(m,(-13,66,0),vorn@rx(-.12)); wander(m,A,B,w) # Haube
        m.poly([(-9,32),(-27,25),(-39,4),(-34,-18),(-14,-34),(14,-34),(34,-18),(39,4),(27,25),(9,32)],-3,5.4,'t',bev=9,pat=lambda q:np.abs(np.hypot(np.abs(q[...,0])-22,(q[...,1]-5)*.8)-7.6)<1.4,mat2='gt'); m.poly([(-9,28),(-14,4),(-8,-28),(8,-28),(14,4),(9,28)],1.4,5,'t2',bev=4); m.pop()
        [m.nozzle((-17,26,s*11),5.4,'gt',(-.8,-.6,0)) for s in(1,-1)]
    def kopf(m,w):
        helm(m,'t','i','gt'); m.push((4,8,0),vorn); m.poly([(-13,-5),(-12,5),(-5,11),(5,11),(12,5),(13,-5),(5,1),(0,-3),(-5,1)],3,5,'t2',bev=4.4); m.pop(); m.poly([(2,14),(12,11),(19,4),(16,2),(8,6),(-4,8)],0,5,'t',bev=3); [m.cap((11,-7,s*5),(11.6,-18,s*4.4),2,.3,'w') for s in(1,-1)]; [m.ell((8,12.4,s*5),(3,1.8,2),'gt') for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8.6,8,'t',pat=lines(1,6,2.6),mat2='t2')
    def elle(m,s,w):
        m.ell((0,0,0),(8.8,8.8,8.8),'dm'); m.cap((0,-3,0),(0,-27,0),9.4,10.4,'t',pat=lines(1,6,2.6),mat2='t2')
        if s<0: m.box((9,-15,0),(1.6,7,2),'gt',r=.6); hand(m,'t',-30)
    def achsel(m,s,w): m.ell((0,3,0),(12.6,11.6,11.4),'t2'); m.push((0,7,s*4),rx(s*.32)); m.poly([(15,-7),(13,5),(2,12),(-14,14),(-22,8),(-14,-7)],0,6,'t',bev=6,pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1]-2)-7)<1,mat2='gt'); m.pop()
    def beiwerk(m,w,H):
        q=fenster(w,.35,.9); A=lage(m,(4,92,0),rz(.05)); B=(H[0][0]+H[0][1]@v(0,11,0),H[0][1]@rz(-pi/2)); wander(m,A,B,q); z=1.24-.0*q; j=.16+.5*m.pose['maul'] # Schlangenkopf, x zeigt nach vorn
        m.cap((-10,0,0),(2,0,0),10,9.4,'t2'); m.ell((8*z,3,0),(16*z,9.6*z,12*z),'t'); m.poly([(2,11),(20,10),(38,2),(36,-2),(14,-1),(-6,2)],0,10.4,'t',bev=5.4); m.box((9,13.6,0),(10,1.5,2.2),'gt',r=.6)
        m.push((5,-2,0),rz(-j)); m.box((14,-4,0),(15,3,8.4),'t2',r=2.2); m.pop(); [(m.ell((19,8.6,s*8.6),(4.6,3,2.8),'gt'),m.cap((31,0,s*5.4),(28.6,-14,s*5.2),2.4,.3,'w')) for s in(1,-1)]; m.pop()
        P,R=H[1]; g=-(R@v(0,1,0)); a0=float(np.arctan2(g[0],g[1])); A=lage(m,(-24,-28,-16))[0] # Peitsche: biegt sich immer nach vorn, nie in den Boden
        m.st.append((m.R,m.t)); m.t=(A+(P-A)*q).astype(F); m.R=np.eye(3,dtype=F); a0=-2.4*(1-q)+a0*q; zi=-1.*(1-q)+1.75*q; b=lambda i:(zi-a0)*(.34 if i<2 else .12 if i<4 else -.03)+(-.14 if i>3 else 0)*q
        e,a=kette(m,(0,0,0),a0,b,9,misch(7,10.5,q),5.2,.42,'t','t2'); u=v(np.sin(a),np.cos(a),0); m.ell(tuple(e),(4.4,4.4,4.4),'t2'); m.cap(tuple(e+u*2),tuple(e+u*19),4.4,.3,'gt'); m.pop()
class Geyrax:
    """Geier: die Schwingen stehen als Federfächer am Rücken, der Kopf legt sich auf die Brust, Federklingen an den Unterarmen"""
    masse=(14,38,42); kopfhoehe=68; schulter=33
    def ober(m,s,w): m.cap((0,0,0),(0,-36,0),7.8,7.2,'k'); m.box((1,-15,0),(10,14,10),'p',r=4,pat=lambda q:np.abs(q[...,1]+q[...,0]*.6+16)<.9,mat2='gp'); m.box((0,-29,0),(8.6,4,9),'p2',r=2)
    def unter(m,s,w): knie(m,'p','gp'); m.cap((0,-4,0),(0,-38,0),6.8,6,'m',pat=lines(1,5,1.2),mat2='dm'); [m.push((-1,-9-n*7,0),rz(-.3)) and (m.poly([(9-n,-5),(8-n,5),(-6,7),(-18+n*2,11),(-10,-3)],0,9.6-n*1.2,'p' if n%2==0 else 'p2',bev=4.6),m.pop()) for n in range(3)]
    def fuss(m,s,w): m.box((0,-3,0),(6.6,7,6.6),'dm',r=3); m.ell((0,-7,0),(9,6,8.4),'p2'); [m.push((2,-9,z),ry(-a)) and (m.cap((0,1,0),(14,-1,0),4,3.4,'m'),m.cap((14,-1,0),(27,-6.4,0),3.4,.5,'w'),m.pop()) for z,a in((-4,-.36),(0,0),(4,.36))]; m.cap((-4,-8,0),(-19,-10,0),3.6,.5,'w')
    def huefte(m,w): schurz(m,'p','p2','gp',16); [m.push((-9,-4,0),ry(a)@rz(.5-.3*(1-w))@rx(pi/2)) and (m.poly([(0,-5),(-22,-6),(-40,0),(-22,6),(0,5)],0,1.9,'p' if a else 'p2',bev=3),m.pop()) for a in(-.5,-.25,0,.25,.5)]
    def rumpf(m,w):
        m.ell((0,34,0),(17,21,25),'p'); m.push((10,36,0),vorn); m.poly([(-26,12),(-12,19),(0,14),(12,19),(26,12),(20,-6),(8,-16),(0,-24),(-8,-16),(-20,-6)],0,9,'p2',bev=8); m.pop()
        for i in range(9): a=-1.9+i*.475; m.ell((15-np.cos(a)*2,45-np.cos(a)*9*.8,np.sin(a)*15),(5,5.6,5.4),'i') # Federkragen
        A=lage(m,(4,66,0),rz(pi/2)); B=lage(m,(17,36,0),rz(-.5)); wander(m,A,B,fenster(w,.35,.85)); m.ell((0,0,0),(11,9,8.6),'p'); m.poly([(2,5),(13,4),(24,-5),(22,-11),(12,-4),(2,-4)],0,5,'m',bev=3.4); m.box((8,-5.4,0),(6,1.6,3.4),'k',r=1); [m.ell((4,2.6,s*6.8),(3.6,2.6,2.4),'gp') for s in(1,-1)]; m.pop()
        [m.nozzle((-15,28,s*9),5.4,'gp',(-.8,-.6,0)) for s in(1,-1)]
        for s in(1,-1):
            A=lage(m,(-8,40,s*9),rz(pi/2)@rx(s*pi/2)); y=unit((-.5,.5,s*.8)); x=unit(v(.35,1,0)-y*float(v(.35,1,0)@y)); B=lage(m,(-14,46,s*8),np.stack([x,y,np.cross(x,y)],1).astype(F)); wander(m,A,B,fenster(w,.2,.9))
            for n in range(7):
                t=.95-n*.27*(.8+.2*w); L=88-abs(n-1.6)*8; m.push((0,2,n*1.2),rz(t-.5)); m.poly([(-5,0),(-7,L*.6),(-1,L),(6,L*.72),(5,0)],0,2.2,'p' if n%2==0 else 'p2',bev=3); m.poly([(-1.4,L*.4),(-1,L*.88),(1.4,L*.4)],0,2.9,'gp',bev=.8); m.pop()
            m.poly([(14,-4),(13,18),(2,34),(-14,24),(-18,-4)],4,6.4,'p2',bev=5); m.box((-1,14,4),(4,8,7.2),'m',r=1.8); m.pop()
    def kopf(m,w):
        helm(m,'p','i','gp'); m.poly([(4,8),(15,7),(27,-3),(24,-8),(14,1),(5,3)],0,5,'m',bev=3.2); m.push((0,8,0),vorn); m.poly([(-12,-4),(-10,6),(0,9),(10,6),(12,-4),(0,0)],2,5,'p2',bev=4); m.pop()
        for n,a in enumerate((-.34,0,.34)): m.push((-2,9,a*16),rx(a)); m.poly([(6,-1),(2,6),(-11,16-abs(a)*8),(-27,20-abs(a)*12),(-13,4),(-7,-2)],0,2,'gp' if n==1 else 'p',bev=2.8); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),7.2,6.6,'dm'); m.box((0,-14,0),(8.4,7,8.4),'p2',r=3)
    def elle(m,s,w):
        m.ell((0,0,0),(8,8,8),'dm'); m.cap((0,-4,0),(0,-28,0),9,9.4,'p',pat=lines(1,6,1.2),mat2='p2'); hand(m,'p',-31)
        for n in range(3): m.push((2-n*3,-12,s*(9+n*.8)),rz(.18-n*.3-.5*(1-w))); m.poly([(-5,8),(-6,-18),(-3,-44+n*6),(2,-58+n*8),(4,-40+n*6),(5,8)],0,2.2,'w' if n==0 else 'p' if n==1 else 'p2',bev=3); m.poly([(-1,0),(-1.4,-20),(1,-44+n*8),(1.6,0)],0,2.8,'gp',bev=.8); m.pop()
    def achsel(m,s,w): m.ell((0,3,0),(12,11,10.6),'p2'); [m.push((0,8-n*5,s*(2+n*3.6)),rx(s*(.2+n*.24))) and (m.poly([(14,-5),(10,5),(-6,10),(-24+n*3,14-n*2),(-14,-6)],0,4,'p' if n%2==0 else 'p2',bev=4.4),m.pop()) for n in range(3)]; m.box((10,3,s*7),(3,2,4),'gp',r=.8)
    def beiwerk(m,w,H): pass
class Skarabor:
    """Nashornkäfer: das Horn wird zum Rammarm, die Flügeldecken zu Schilden auf den Schultern"""
    masse=(19,31,35); kopfhoehe=63; schulter=43
    def ober(m,s,w): m.cap((0,0,0),(0,-29,0),10.4,9.6,'k'); m.box((1,-13,0),(13,11.6,13),'o',r=5.4); m.box((13.4,-13,0),(1.6,6,2.2),'go',r=.6); m.box((0,-24,0),(11,3.6,11.4),'o2',r=2)
    def unter(m,s,w): knie(m,'o2','go'); m.cap((0,-4,0),(0,-30,0),9.4,10,'k'); m.cap((0,-10,0),(0,-29,0),12.6,15,'o',pat=lines(1,8,1.4),mat2='o2'); m.push((13,-20,0),vorn); m.poly([(-8,10),(0,14),(8,10),(6,-10),(0,-14),(-6,-10)],0,4.4,'m',bev=4.2); m.pop(); [m.cap((-9,-11-n*9,s*5),(-22,-5-n*9,s*9),3.4,.5,'o2') for n in range(2)]
    def fuss(m,s,w): m.box((0,-3,0),(12,7,13),'o2',r=4); m.poly([(-20,-1),(0,7),(22,-3),(28,-13),(-22,-13)],0,14,'o',bev=6); m.box((3,-13,0),(23,2.4,15),'dm',r=1.2); [m.poly([(18,-5),(32,-10),(34,-14),(18,-14)],z,4,'o2',bev=2.4) for z in(-7,7)]
    def huefte(m,w): schurz(m,'o','o2','go',23)
    def rumpf(m,w):
        m.ell((0,33,0),(23,22,35),'o2'); m.ell((6,26,0),(20,17,26),'dm'); m.push((17,42,0),vorn); m.poly([(-32,8),(-20,18),(0,13),(20,18),(32,8),(22,-8),(0,-14),(-22,-8)],0,10,'o',bev=9); m.poly([(-7,6),(0,10),(7,6),(8,-2),(0,-9),(-8,-2)],8,5,'go',bev=4); m.pop()
        for n in range(3): m.push((20-n*1.4,24-n*8.4,0),vorn); q=17-n*2.6; m.poly([(-q,4),(0,6),(q,4),(q-3,-4),(0,-6),(-q+3,-4)],0,6,'o2' if n%2 else 'o',bev=3.6); m.pop()
        for s in(1,-1): m.nozzle((-22,30,s*12),7,'go',(-.8,-.5,0)); [m.cap((-10,20-n*12,s*26),(-14*w+20*(1-w),14-n*12,s*42),3.6,3,'dm') for n in range(0)]
        for s in(1,-1): # Flügeldecken
            A=lage(m,(-17,28,s*12),rz(pi/2)@np.eye(3,dtype=F)); B=lage(m,(-14,54,s*50),rx(s*.3)@rz(pi/2-.24)); wander(m,A,B,fenster(w,.2,.9)); m.ell((-2,4,0),(31,16,14),'o',pat=lambda q,s=s:np.abs(np.mod(q[...,2]*s+q[...,0]*.1,8)-3)<.8,mat2='o2'); m.box((-2,18.6,0),(13,1.8,1.6),'go',r=.7); m.pop()
        for n in range(4): m.push((-19,56-n*13,0),rz(.1)); m.box((0,0,0),(8,5.4,13-n),'o' if n%2 else 'o2',r=3); m.pop()
    def kopf(m,w): helm(m,'o','m','go',1.4); m.push((3,7,0),vorn); m.poly([(-15,-3),(-12,6),(0,10),(12,6),(15,-3),(0,1)],4,5,'o2',bev=4.4); m.pop(); m.cap((9,8,0),(18,18,0),4.4,3,'m'); m.cap((18,18,0),(19,31,0),3,.5,'m'); [m.cap((2,9,s*9),(-4,20,s*14),3,.5,'o2') for s in(1,-1)]
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),9.4,8.6,'dm'); m.box((0,-13,0),(10.6,7,10.6),'o2',r=3)
    def elle(m,s,w): m.ell((0,0,0),(10,10,10),'o2'); m.cap((0,-3,0),(0,-26,0),11.4,13,'o',pat=lines(1,8,1.4),mat2='o2'); m.box((12,-15,0),(2,7,2.4),'go',r=.7); hand(m,'o',-31) if s<0 else m.cap((0,-26,0),(0,-35,0),13,12,'o2')
    def achsel(m,s,w): m.ell((0,4,0),(15,13,13),'o2')
    def beiwerk(m,w,H): # Horn
        A=lage(m,(4,70,0),rz(pi/2-.9)); B=(H[0][0]+H[0][1]@v(0,6,0),H[0][1]@rz(-pi/2+.22)); wander(m,A,B,fenster(w,.3,.85)); q=v(0,0,0); a=pi/2; z=1.
        for i in range(7): e=q+v(np.sin(a),np.cos(a),0)*10.4*z; m.cap(tuple(q),tuple(e),(9.6-i*.9)*z,(8.8-i*.9)*z,'m',pat=lambda p:np.mod(p[...,0]+p[...,1]*.4,10)<1.5,mat2='go'); q=e; a-=.115
        for s in(1,-1): m.cap(tuple(q-v(3,1,0)),tuple(q+v(13,9,s*10)),4.2,.5,'m')
        m.pop()
class Panzorr:
    """Gürteltier: die Panzergürtel legen sich um Schultern, Rücken und Waden, vorn bleiben die Grabkrallen"""
    masse=(16,35,38); kopfhoehe=66; schulter=39
    def ober(m,s,w):
        m.cap((0,0,0),(0,-33,0),8.6,8,'k')
        for n in range(3): m.push((1,-6-n*9.4,0),rz(-.14)); m.ell((0,0,0),(12.4-n*.6,6.4,12.6-n*.6),'i' if n%2==0 else 'i2'); m.pop()
        m.box((12.4,-15,0),(1.4,6,2),'gi',r=.6)
    def unter(m,s,w):
        knie(m,'i','gi'); m.cap((0,-4,0),(0,-34,0),8.6,9,'k')
        for n in range(3): m.push((0,-12-n*9,0),rz(.12)); m.ell((0,0,0),(11.6+n*1.2,6.4,11.6+n*1.2),'i' if n%2==0 else 'i2'); m.pop()
        m.box((-12.4,-20,0),(1.4,8,2),'gi',r=.6)
    def fuss(m,s,w): fuss(m,'i','i2','w'); m.push((4,2,0)); m.pop()
    def huefte(m,w): schurz(m,'i','i2','gi',19); q,a=kette(m,(-12,-2,0),misch(-pi,-2.3,w),misch(.0,.13,w),6,7.4,6.6,.8,'i','i2'); m.ell(tuple(q),(3.6,)*3,'gi')
    def rumpf(m,w):
        m.ell((0,34,0),(19,21,29),'i2'); m.push((12,38,0),vorn); m.poly([(-29,10),(-18,19),(0,15),(18,19),(29,10),(23,-7),(9,-13),(0,-19),(-9,-13),(-23,-7)],0,10,'i',bev=9); m.poly([(-6,6),(0,11),(6,6),(6,-3),(0,-10),(-6,-3)],8,4.6,'gi',bev=3.6); [m.poly([(s*12,9),(s*24,6),(s*21,1),(s*12,3)],8,2.8,'i2',bev=2) for s in(1,-1)]; m.pop()
        for n in range(7): # Rückenpanzer
            y=66-n*9.4; R=27-abs(n-2.4)*2.4; m.push((-9,y,0),rz(-.16+n*.08)); m.ell((-3,0,0),(R*.86,7.4,R+3),'i' if n%2==0 else 'i2'); n%2==0 and m.box((-3-R*.86,0,0),(1.4,1.6,R*.42),'gi',r=.6); m.pop()
    def kopf(m,w):
        helm(m,'i','i2','gi'); m.poly([(0,12),(12,10),(24,2),(26,-3),(16,1),(4,4)],0,6.4,'i',bev=4); m.push((-1,8,0),rx(pi/2)); m.poly([(11,-7),(13,0),(11,7),(-9,10),(-14,0),(-9,-10)],0,4,'i2',bev=3); m.pop()
        for s in(1,-1): m.push((-3,8,s*8),rx(s*.36)); m.poly([(5,-2),(3,12),(-2,19),(-9,14),(-7,-2)],0,2.6,'i',bev=2.8); m.poly([(1,2),(0,10),(-3,13),(-4,2)],0,3.2,'gi',bev=1.2); m.pop()
    def arm(m,s,w): m.cap((0,0,0),(0,-24,0),8.2,7.6,'dm'); [m.ell((0,-9-n*8,0),(9.8,5,9.8),'i2' if n else 'i') for n in range(2)]
    def elle(m,s,w): m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-4,0),(0,-28,0),11,13,'i',pat=lines(1,6,1.3),mat2='i2'); m.box((0,-16,s*12.4),(2,8,1.6),'gi',r=.6); m.box((0,-32,0),(10,4,10),'i2',r=2); m.box((1,-38,0),(8,5.4,9),'dm',r=2.6); [m.push((5,-38,z),rz(.1)) and (m.poly([(-4,4),(5,3),(9,-14),(4,-34),(0,-20),(-5,-6)],0,2.4,'w',bev=2.6),m.pop()) for z in(-7,0,7)]
    def achsel(m,s,w):
        for n in range(4): m.push((0,5-n*2.2,s*(-3+n*4.6)),rx(s*(.1+n*.2))); m.ell((0,2,0),(17-n*.9,14-n*.9,5.6),'i' if n%2==0 else 'i2'); m.pop()
        m.box((0,17,s*4),(6,1.6,1.8),'gi',r=.6)
    def beiwerk(m,w,H): # Rüsselkopf: im Tier vorn, im Mech verschwindet er in der Brust
        if w>.8: return
        t=fenster(w,.2,.78); wander(m,lage(m,(6,84,0),rz(pi/2-.25)),lage(m,(2,40,0),rz(0)),t); m.cap((-24,0,0),(0,0,0),10,8,'k'); m.ell((4,1,0),(14,9.6,10),'i'); m.poly([(6,9),(18,5),(35,-3),(33,-8),(10,-6),(-4,-3)],0,7.4,'i',bev=4); m.box((32,-5,0),(3,2,4),'k',r=1); [m.ell((14,3.4,s*7.8),(3.4,2.6,2.6),'gi') for s in(1,-1)]; [m.push((-4,7,s*6),rx(s*.4)) and (m.poly([(4,0),(0,15),(-9,13),(-6,-1)],0,2.2,'i2',bev=2),m.pop()) for s in(1,-1)]; m.pop()
TEILE.update(skorpion=Skorvax,kobra=Kobrion,geier=Geyrax,kaefer=Skarabor,guertel=Panzorr)
