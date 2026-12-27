"""Region 2, Glutwüste: fünf Kolox, Solkaron, der Riese Dürrmahr, Gegner, Bauteile und Hintergründe."""
from px3 import *
from PIL import ImageDraw
from kolox import K,MATS,RIESE,limb,lines,neu
import kulisse
pi=np.pi
def boese(m,um,dorn):
    """von der Fahlen Dürre befallen: ausgeblichene Farben, Glut und Knochendornen"""
    m.mats={**MATS,**um}
    for x,y,z,a in dorn: m.cap((x,y,z),(x-9*a-3,y+13,z*1.8),2.6,.6,'w'); m.cap((x-5*a-2,y+7,z*1.4),(x+5,y+15,z*2.2),1.5,.3,'w')
def bein(m,A,B,C,r,a,b): m.cap(A,B,r,r*.86,b); m.ell(B,(r*1.05,)*3,'dm'); m.cap(B,C,r*.92,r*.25,a)
def skorpion(lauf=0,hieb=0,neig=0,befallen=False,schlaff=0):
    """hieb: -1 Stachel zurückgezogen, 1 Stachel vorn; schlaff: erschlafft"""
    m=K(); m.push((0,0,0),rz(neig))
    if befallen: boese(m,{'r':('#a05a3a',.6),'r2':('#50282a',.5),'gr':('#ff3a7a',-1)},((-14,12,10,.4),(4,14,-10,-.2),(14,12,12,-.5)))
    m.ell((0,0,0),(1,1,1),'r')
    for n in range(5): x=20-n*11; R=17-abs(n-1.4)*1.6; m.ell((x,2,0),(9,9-n*.5,R),'r' if n%2==0 else 'r2'); m.push((x-2,8-n*.5,0),rz(.24)); m.box((0,0,0),(6.4,2.4,R*.74),'r2' if n%2==0 else 'r',r=2); m.pop(); m.box((x-2,11-n*.5,0),(1,1.2,R*.5),'gr',r=.5)
    m.ell((30,2,0),(10,8,13),'r'); m.box((37,-1,0),(4,3.6,7),'k',r=1.6)
    for s in(1,-1):
        for z in(4,8): m.ell((36,7-z*.2,s*z),(2.4,2.2,2),'gr')
        m.cap((39,-3,s*4),(46,-7,s*2),2.4,.6,'m')
        for n in range(4):
            g=lauf+n*1.8+(s>0)*pi; w=(lauf!=0); x=18-n*11; bein(m,(x,0,s*13),(x+(1.5-n)*4,13,s*34),(x+(1.5-n)*8+np.cos(g)*5*w,-24+max(0,np.sin(g))*7*w,s*42),3.4,'r','r2')
        h=max(0,hieb)*8-max(0,-hieb)*6; m.cap((32,0,s*12),(44+h,4,s*28),5,4.6,'dm'); m.ell((44+h,4,s*28),(6,6,6),'r2'); m.push((46+h,4,s*28),ry(s*.3)@rz(.12-.52*schlaff)); m.ell((10,0,0),(13,9,8),'r'); m.box((8,8,0),(5,1.2,2.4),'gr',r=.5)
        m.poly([(14,3),(20,11),(34,12),(48,3),(36,5),(24,1)],0,5,'r',bev=4); m.poly([(14,-2),(20,-9),(33,-9),(46,-1),(34,-3),(24,-1)],0,4,'r2',bev=3); m.pop()
    # Schwanz im Bogen
    q=v(-28,4,0); bg=stufe(hieb,.23,.29,.2,.10,schlaff); w=stufe(hieb,-.9,-.9,.12,-1.25,schlaff)
    for n in range(10):
        L=12.4+1.2*max(0,hieb); e=q+v(np.sin(w),np.cos(w),0)*L; m.cap(tuple(q),tuple(e),8-n*.32,7.4-n*.3,'r' if n%2==0 else 'r2'); m.ell(tuple(e),(6-n*.1,)*3,'dm'); m.push(tuple((q+e)/2),rz(-w)); m.box((-7.4+n*.3,0,0),(1,3.4,1.6),'gr',r=.5); m.pop(); q=e; w+=bg
    m.ell(tuple(q),(9.6,9,8.6),'r'); u=v(np.sin(w+.5),np.cos(w+.5),0); m.cap(tuple(q+u*4),tuple(q+u*27),5,.4,'gr'); m.cap(tuple(q+u*2),tuple(q+u*12),6.4,4.4,'m')
    m.pop(); return m
def kobra(wieg=0,hieb=0,neig=0,maul=0,befallen=False):
    """hieb: -1 zurückgebogen, 1 vorgeschnellt"""
    m=K(); m.push((0,0,0),rz(neig))
    if befallen: boese(m,{'t':('#5a8a78',.6),'t2':('#28403e',.5),'gt':('#ff3a7a',-1)},((-20,-2,20,.5),(-26,-4,-20,.3),(12,-6,24,-.4)))
    m.ell((0,0,0),(1,1,1),'t')
    # drei Windungen am Boden
    for k,(R,y,r) in enumerate(((36,-15,9.6),(29,-3,9),(20,8,8.4))):
        for i in range(22):
            a=i*2*pi/22+wieg*.12*(k-1); b=a+2*pi/22; m.cap((np.cos(a)*R-6,y,np.sin(a)*R*.8),(np.cos(b)*R-6,y,np.sin(b)*R*.8),r,r,'t' if (i+k)%2 else 't2')
            if i%2==0: m.ell((np.cos(a)*(R+r-1)-6,y,np.sin(a)*(R+r-1)*.8),(2,2.2,2),'gt')
    q=v(-36,-16,-20)
    for i in range(6): e=q+v(-7,2+i*1.6,-1); m.cap(tuple(q),tuple(e),6-i*.8,5.2-i*.8,'t2' if i%2 else 't'); q=e
    m.ell(tuple(q),(3,4,3),'gt')
    # aufgerichteter Leib
    q=v(-2,14,0); w=stufe(hieb,-.75,-.25,.55)+wieg*.12; dw=stufe(hieb,.24,.10,.16)
    for i in range(7):
        e=q+v(np.sin(w),np.cos(w),0)*9.6; m.cap(tuple(q),tuple(e),9.6-i*.2,9.4-i*.2,'t' if i%2 else 't2'); m.push(tuple((q+e)/2),rz(-w)); m.box((7.4,0,0),(2.6,3.6,6),'i',r=1.4); m.pop(); q=e; w+=dw*(1 if i<4 else 2*min(1,abs(hieb))-1)
        if i==4: kap=(q.copy(),w)
    # Haube
    m.push(tuple(kap[0]),rz(-kap[1]*.8)@ry(pi/2)); m.poly([(-7,30),(-22,22),(-31,4),(-26,-14),(-10,-26),(10,-26),(26,-14),(31,4),(22,22),(7,30)],-3,5,'t',bev=8,pat=lambda q:(np.abs(np.hypot(np.abs(q[...,0])-15,(q[...,1]-2)*.8)-7)<1.2),mat2='gt'); m.poly([(-6,24),(-12,2),(-6,-22),(6,-22),(12,2),(6,24)],1,5,'t2',bev=4); m.pop()
    m.push(tuple(q),rz(stufe(hieb,.25,0,-.15))); m.ell((4,4,0),(14,9,11),'t'); m.poly([(0,10),(16,8),(30,1),(28,-3),(10,-1),(-6,2)],0,9,'t',bev=5); m.box((8,13,0),(9,1.4,2),'gt',r=.6)
    m.push((4,-1,0),rz(-.18-maul*.6)); m.box((11,-3,0),(12,2.4,7),'t2',r=2); m.pop()
    if maul: m.ell((12,-2,0),(9,4,6),'gt')
    for s in(1,-1): m.ell((15,7.6,s*7.4),(4,2.6,2.6),'gt'); m.cap((25,0,s*4.4),(23,-11,s*4.4),2,.3,'w')
    m.pop(); m.pop(); return m
def geier(schlag=0,tilt=.05,klaue=0,befallen=False):
    m=K(); m.push((0,0,0),rz(tilt))
    if befallen: boese(m,{'p':('#6a4a72',.6),'p2':('#2e2036',.5),'gp':('#ff3a7a',-1)},((-12,9,6,.5),(4,11,-6,-.2),(-24,6,5,.6)))
    m.ell((0,0,0),(27,12,12),'p'); m.ell((8,-3,0),(17,10.5,11),'dm'); m.box((16,-2,0),(5,5,6),'gp',r=2)
    for s in(1,-1):
        m.push((4,6,s*8),rx(s*(pi/2-.12)-schlag*s*.62)); 
        for n in range(6):
            t=-.62+n*.27; L=82-abs(n-1.5)*9; c,sn=np.sin(t),np.cos(t); T=lambda x,y,c=c,sn=sn:(-x*c*1.15-y*sn+3-n*2,x*sn-y*c)
            m.poly([T(0,6),T(L*.6,8),T(L,1),T(L*.72,-6),T(0,-6)],n*.9*s,2,'p' if n%2==0 else 'p2',bev=3); m.poly([T(L*.4,1.6),T(L*.88,1.2),T(L*.4,-1)],n*.9*s,2.6,'gp',bev=.7)
        m.poly([(14,0),(12,30),(2,46),(-14,34),(-18,0)],0,4.6,'p2',bev=5); m.box((4,24,0),(3,12,5.4),'m',r=1.6); m.pop()
        m.nozzle((-20,3,s*9),4.6,'gp'); m.cap((2,-9,s*6),(6+klaue*8,-20-klaue*4,s*8),3.4,2.6,'dm'); [m.cap((6+klaue*8,-20-klaue*4,s*8),(13+klaue*10+k*2,-27-klaue*5,s*8+k*4),2.4,.4,'w') for k in(-1,0,1)]; m.cap((6+klaue*8,-20-klaue*4,s*8),(-1+klaue*8,-26-klaue*4,s*8),2,.4,'w')
    for n in range(5): a=(n-2)*.24; m.push((-22,1,0),ry(a)@rz(.1)@rx(pi/2)); m.poly([(0,-5),(-22,-6),(-38,0),(-22,6),(0,5)],0,1.8,'p' if n%2 else 'p2',bev=3); m.pop()
    # langer Hals mit Knochenkragen
    for i in range(8): a=i*pi/4; m.ell((22,5+np.cos(a)*8,np.sin(a)*9),(4,5,5),'i')
    m.cap((21,5,0),(35,15,0),5.4,4.4,'k'); m.cap((35,15,0),(43,14,0),4.6,4.6,'p2'); m.ell((45,15,0),(9,7.6,7),'p'); m.poly([(47,19),(58,17),(67,8),(65,3),(57,9),(48,10)],0,4.4,'m',bev=3); m.box((52,8.6,0),(6,1.6,3),'k',r=1); [m.ell((48,17,s*5.6),(3,2.2,2.2),'gp') for s in(1,-1)]
    [m.push((40,20,s*3),rx(s*.3)) and (m.poly([(5,-2),(0,5),(-13,12),(-24,13),(-12,3),(-5,-3)],0,1.6,'p2',bev=2),m.pop()) for s in(1,-1)]
    m.pop(); return m
def kaefer(lauf=0,hieb=0,neig=0,flug=0,befallen=False):
    """Nashornkäfer; hieb: -1 Horn gesenkt, 1 Horn hochgerissen; flug: Flügeldecken offen"""
    m=K(); m.push((0,0,0),rz(neig))
    if befallen: boese(m,{'o':('#8a7038',.6),'o2':('#483426',.5),'go':('#ff3a7a',-1)},((-20,18,10,.4),(0,20,-10,-.2),(-8,20,16,.2)))
    m.ell((0,0,0),(1,1,1),'o'); m.ell((-6,-2,0),(34,11,24),'dm')
    for s in(1,-1):
        m.push((12,6,s*2),rx(-s*flug*.7)@ry(s*flug*.35)); m.ell((-20,4,s*11),(29,15,14.4),'o',pat=lambda q,s=s:np.abs(np.mod(q[...,2]*s+q[...,0]*.12,7)-3)<.7,mat2='o2'); m.box((-20,16.6,s*12),(13,1.6,1.4),'go',r=.6); m.pop()
        if flug: m.push((4,10,s*8),rx(s*(pi/2-.5))); m.poly([(4,0),(-6,44),(-28,52),(-34,26),(-10,0)],0,.8,'go',bev=1,pat=lambda q:np.mod(q[...,0]+q[...,1]*.3,9)<1.3,mat2='o2'); m.pop()
        m.nozzle((-36,0,s*10),5,'go')
        for n in range(3): g=lauf+n*2.1+(s>0)*pi; w=(lauf!=0); x=14-n*17; bein(m,(x,-4,s*20),(x+(1-n)*5,3,s*36),(x+(1-n)*9+np.cos(g)*6*w,-24+max(0,np.sin(g))*7*w,s*42),4.4,'o','o2')
    m.ell((18,4,0),(14,14,20),'o2'); m.push((18,16,0)); m.poly([(8,-3),(4,5),(-8,7),(-12,0)],0,12,'o',bev=4); m.pop(); m.cap((18,18,0),(33,34,0),5,1,'m')
    h=stufe(hieb,-.55,0,.75); m.push((30,1,0),rz(h)); m.ell((4,0,0),(12,10,12),'o'); m.box((10,-6,0),(6,3,7),'k',r=1.4); [m.ell((10,3,s*9),(3.2,3,2.8),'go') for s in(1,-1)]
    q=v(12,3,0); w=1.2
    for i in range(6): e=q+v(np.sin(w),np.cos(w),0)*10; m.cap(tuple(q),tuple(e),7-i*.8,6.2-i*.8,'m',pat=lambda p:np.mod(p[...,0]+p[...,1],9)<1.2,mat2='go'); q=e; w-=.21
    for s in(1,-1): m.cap(tuple(q),tuple(q+v(7,8,s*7)),2.4,.4,'m')
    m.pop(); m.pop(); return m
def guertel(lauf=0,hieb=0,neig=0,rolle=None,befallen=False):
    """Gürteltier; rolle: Drehwinkel als Kugel"""
    m=K(); m.push((0,0,0),rz(neig))
    um={'i':('#a89a86',.6),'i2':('#54483e',.5),'gi':('#ff3a7a',-1)}
    if rolle is not None:
        if befallen: m.mats={**MATS,**um}
        m.push((0,4,0),rz(-rolle)); m.ell((0,0,0),(28,28,24),'i2')
        for n in range(10): a=n*2*pi/10; m.push((np.cos(a)*23,np.sin(a)*23,0),rz(a)); m.box((2,0,0),(5,6.6,20-abs(n%2)*2),'i' if n%2 else 'i2',r=3); m.box((7,0,0),(1.2,2.2,12),'gi',r=.6); m.cap((6,4,0),(14,5,0),2.4,.4,'w'); m.pop()
        for s in(1,-1): m.ell((0,0,s*21),(14,14,6),'dm'); m.ell((0,0,s*26),(6,6,3),'gi')
        m.pop(); m.pop(); return m
    if befallen: boese(m,um,((-20,18,8,.4),(0,20,-8,-.2),(8,18,12,-.2)))
    m.ell((0,0,0),(1,1,1),'i'); m.ell((-2,-4,0),(32,11,18),'dm')
    for n in range(7):
        x=22-n*9; R=20-abs(n-2.6)*2.0; m.push((x,-1,0),rz(.12-n*.1)); m.ell((0,2,0),(7.4,R*.95,R+2),'i' if n%2==0 else 'i2'); m.push((-1,R*.9,0),rz(.3)); m.box((0,0,0),(5.4,2,R*.6),'i2' if n%2==0 else 'i',r=1.6); m.pop()
        if n%2==0: m.box((0,R+1.6,0),(1.4,1.2,R*.4),'gi',r=.6)
        m.pop()
    q=v(-36,-2,0)
    for i in range(6): e=q+v(-8,-1.6+i*.3,0); m.cap(tuple(q),tuple(e),7-i,6.2-i,'i' if i%2 else 'i2'); q=e
    m.ell(tuple(q),(3,3,3),'gi'); H=max(0,hieb); Z=max(0,-hieb)
    m.cap((24,2,0),(35,3-Z*4,0),9,8,'k'); m.push((37,3-Z*4+H*4,0),rz(-.12+H*.2)); m.ell((4,1,0),(13,9,9.6),'i'); m.poly([(6,8),(18,5),(33,-3),(31,-7),(10,-6),(-4,-3)],0,7,'i',bev=4); m.push((2,8,0),rx(pi/2)); m.poly([(10,-6),(12,0),(10,6),(-8,9),(-12,0),(-8,-9)],0,3,'i2',bev=3); m.pop(); m.box((30,-5,0),(3,2,4),'k',r=1); [m.ell((14,3,s*7.4),(3,2.4,2.4),'gi') for s in(1,-1)]; [m.push((-4,7,s*6),rx(s*.4)) and (m.poly([(4,0),(0,14),(-9,12),(-6,-1)],0,2,'i2',bev=2),m.pop()) for s in(1,-1)]; m.pop()
    for s in(1,-1):
        for n,x in enumerate((20,-24)):
            g=lauf+n*pi+(s>0)*pi; w=(lauf!=0); f=v(x+4+np.cos(g)*8*w,-22+max(0,np.sin(g))*8*w,s*19)
            if n==0 and hieb: e=min(1,abs(hieb)*1.6); f=f*(1-e)+v(x+4+H*26-Z*2,-8+Z*26-H*2,s*20)*e
            m.cap((x,-6,s*14),tuple((v(x,-6,s*14)+f)/2+v(-2,1,s*2)),7,6.4,'i2'); m.cap(tuple((v(x,-6,s*14)+f)/2+v(-2,1,s*2)),tuple(f),6.4,6,'i',pat=lines(1,5,1.2),mat2='i2'); m.ell(tuple(f),(7,3.4,6),'dm'); [m.cap(tuple(f+v(3,-.5,k*4)),tuple(f+v(14 if n==0 else 10,-1.6-Z*2,k*5)),2.4,.4,'w') for k in(-1,0,1)]
    m.pop(); return m
def solkaron(**p):
    """Giga-Kolox der Glutwüste: Gürteltier Beine, Skorpion Rumpf und Schwanz, Kobra rechts, Käfer links, Geier Kopf und Schwingen"""
    p={**RIESE,**p}; m=K(); m.push((0,0,0),rz(p['roll']-.03)); st=p.get('stich',0)
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o*1.2,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s)); m.push(A,R); m.cap((0,0,0),(0,-38,0),10,9,'k'); m.ell((2,-15,0),(14,19,14),'i',pat=lines(1,7,1.4),mat2='i2'); m.box((14.6,-15,0),(1.6,7,2),'gi',r=.6); m.pop()
        m.push(B,R2); m.ell((4,0,0),(11,11,11),'i2'); m.ell((13,1,0),(3,5,3.6),'gi'); m.cap((0,-10,0),(0,-36,0),12.5,16,'i',pat=lines(1,7,1.4),mat2='i2'); m.box((14.6,-24,0),(2.4,9,2),'gi',r=.8); [m.cap((-10,-14-k*9,0),(-20,-10-k*9,0),3,.5,'m') for k in(0,1,2)]; m.pop(); m.push(E); m.poly([(-19,2),(4,7),(26,-4),(30,-13),(-21,-13)],0,15,'i2',bev=7); [m.cap((24,-8,z),(37,-13,z),3.6,.6,'w') for z in(-11,0,11)]; m.pop()
    m.box((0,0,0),(14,11,19),'dm',r=4); m.push((13,-3,0),ry(pi/2)); m.poly([(-12,10),(12,10),(0,-22)],0,6,'r',bev=5); m.poly([(-4,5),(4,5),(0,-9)],5,2.6,'gr',bev=2); m.pop(); m.cap((0,8,0),(0,24,0),13,15,'k')
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.02-p['lean']))
    m.ell((0,36,0),(22,20,32),'r2'); m.push((14,36,0),ry(pi/2))
    for n in range(4): w=30-n*6; m.poly([(-w,18-n*11),(0,22-n*11),(w,18-n*11),(w-4,7-n*11),(0,4-n*11),(-w+4,7-n*11)],n*.6,9,'r' if n%2==0 else 'r2',bev=6)
    for s in(1,-1): m.poly([(s*24,13),(s*12,15),(s*13,11),(s*23,9)],8,2.6,'gr',bev=1)
    m.poly([(-7,9),(0,17),(7,9),(0,-8)],8,4,'m',bev=3); m.poly([(-5,8),(0,14),(5,8),(0,-6)],10,4,'gr',bev=3); m.pop()
    q=v(-20,26,6); w=-.5 # Schwanz hinter dem Kopf, sticht mit stich nach vorn
    for n in range(12): e=q+v(np.sin(w),np.cos(w),0)*(12.6+st*1.6); m.cap(tuple(q),tuple(e),7.6-n*.24,7-n*.24,'r' if n%2==0 else 'r2'); m.ell(tuple(e),(5.8,)*3,'dm'); q=e; w+=.25+(.02 if n>5 else 0)-st*.03
    m.ell(tuple(q),(10,9,9),'r'); u=v(np.sin(w),np.cos(w),0); m.cap(tuple(q+u*3),tuple(q+u*30),5.4,.4,'gr')
    m.push((0,42,0),ry(.62))
    for f in(1,-1):
        for n in range(6):
            t=.75-n*.27; L=100-n*9; c,sn=np.cos(t),np.sin(t); T=lambda x,y,c=c,sn=sn:(f*(x*c-y*sn),x*sn+y*c+4)
            m.poly([T(0,6),T(L*.6,9),T(L,2),T(L*.74,-5),T(0,-6)],-32-n*2,2.4,'p' if n%2==0 else 'p2',bev=3); m.poly([T(L*.35,2.6),T(L*.9,2.4),T(L*.35,-.4)],-31-n*2,2.8,'gp',bev=.8)
    m.pop()
    for s in(1,-1): m.ell((0,50,s*36),(16,13,13),'o'); m.push((0,58,s*38),rz(.2)); m.poly([(-12,-6),(-9,6),(8,8),(14,-6)],0,11,'o2',bev=6); m.box((2,6,0),(6,1.6,5),'go',r=.7); m.pop()
    m.cap((0,52,0),(1,60,0),8,7,'k'); m.push((3,69,0),ry(-.2)); m.ell((0,0,0),(11.5,12,10.5),'p'); m.ell((4.4,-2,0),(9,7,8.4),'k'); [m.box((12.4,.4,s*3.8),(1.8,1.4,3),'gp',r=.5) for s in(1,-1)]; m.poly([(2,9),(12,7),(23,0),(21,-6),(12,1),(4,3)],0,4.6,'m',bev=3); [m.push((-2,7,s*6),rx(s*.4)) and (m.poly([(6,-2),(2,6),(-10,15),(-25,18),(-12,4),(-8,-4)],0,2,'p2',bev=3),m.pop()) for s in(1,-1)]; m.pop()
    A=v(0,44,42); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'t',pat=lines(1,6,1.6),mat2='t2'); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-2,0),(0,-30,0),9.6,10.6,'t',pat=lines(1,6,1.6),mat2='t2'); m.push((-2,-36,0),ry(pi/2)); m.poly([(-7,20),(-22,8),(-25,-6),(-14,-18),(14,-18),(25,-6),(22,8),(7,20)],0,5,'t',bev=6,pat=lambda q:np.abs(np.abs(q[...,0])-15+q[...,1]*.2)<1,mat2='gt'); m.pop(); m.ell((5,-47,0),(12,14,12),'t'); m.ell((7,-56,0),(8,8,9),'t2'); [m.ell((14,-45,s*6),(3,3.6,2.6),'gt') for s in(1,-1)]; [m.cap((10,-58,s*5),(13,-73,s*4),2.4,.3,'w') for s in(1,-1)]; m.pop()
    A=v(0,44,-42); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'o2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-2,0),(0,-30,0),11,14,'o',pat=lines(1,9,1.4),mat2='o2'); m.box((-12,-16,0),(3,12,3),'go',r=1); m.box((12,-16,0),(2.4,9,2.4),'go',r=1); m.ell((0,-36,0),(13,10,13),'o2'); m.poly([(-7,-38),(9,-38),(7,-62),(0,-86),(-10,-106),(-9,-84),(-9,-62)],0,6,'m',bev=5,pat=lambda q:np.mod(q[...,1],12)<1.6,mat2='go'); m.poly([(8,-40),(14,-42),(24,-60),(20,-76),(16,-58),(8,-50)],0,4,'o',bev=4); m.pop()
    m.pop(); m.pop(); return m
DM={**MATS,'s':('#c89a5c',.3),'s2':('#7a5236',.25),'s3':('#4a3028',.2),'b':('#e4d8b8',.5),'x':('#2c2436',1.),'x2':('#1a1424',.8),'g':('#ffa020',-1),'g2':('#ff4a3a',-1),'z':('#f4ead0',1.)}
def duerr(**p):
    """Dürrmahr, Riese der Fahlen Dürre: geborstener Sandstein, Wurmmaul statt Kopf, Klinge aus Obsidian, Felsfaust"""
    p={**RIESE,**p}; m=K(); m.mats=dict(DM); m.names=list(DM); m.push((0,0,0),rz(p['roll']-.02)); riss=lambda q:np.abs(np.sin(q[...,1]*.24+np.sin(q[...,0]*.3+q[...,2]*.2)*1.4))<.09
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*18); B,R=limb(m,A,(a,o,40,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.box((0,-6,0),(13,12,13),'s2',r=4); m.box((1,-24,0),(11.6,9,12),'s',r=3,pat=riss,mat2='g'); m.pop()
        m.push(B,R2); m.box((4,0,0),(12,9,12),'s3',r=4); m.cap((13,2,0),(22,10,0),4.4,.6,'x'); m.box((0,-18,0),(13,9,13),'s',r=3,pat=riss,mat2='g'); m.box((0,-34,0),(15,8,15),'s2',r=3); m.pop()
        m.push(E); m.box((4,-5,0),(21,9,16),'s',r=4,pat=riss,mat2='g'); [m.box((23,-9,z),(6,4.4,4),'x',r=2) for z in(-10,0,10)]; m.pop()
    m.box((0,2,0),(15,12,22),'s3',r=4); m.push((15,-4,0),ry(pi/2)); m.poly([(-14,10),(14,10),(9,-14),(0,-24),(-9,-14)],0,4,'b',bev=4,pat=lambda q:np.mod(q[...,1],8)<1.4,mat2='s2'); m.pop()
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.01-p['lean'])); M=p['maul']
    m.box((0,14,0),(15,9,20),'s2',r=4); m.box((-2,38,0),(23,19,34),'s',r=7,pat=riss,mat2='g'); m.box((14,46,0),(10,8,29),'s2',r=4); m.push((22,38,0),ry(pi/2)); m.poly([(0,17),(12,5),(12,-6),(0,-17),(-12,-6),(-12,5)],0,5,'x',bev=5); m.poly([(0,10),(7,3),(7,-4),(0,-10),(-7,-4),(-7,3)],4,3,'g2',bev=3); m.pop()
    for z in(-1,1):
        for n in range(3): m.cap((16,28-n*7,z*(26-n*3)),(24,26-n*7,z*8),3.4,2.6,'b')
    # Rücken: Obsidiankamm
    for x,y,z,h in((-20,50,-20,32),(-22,54,0,44),(-20,50,20,34),(-22,34,-30,24),(-22,34,30,24)): m.push((x,y,z),rz(.62)@rx(z*.012)); m.poly([(-7,-4),(7,-4),(4,h*.6),(0,h),(-5,h*.6)],0,5,'x',bev=5); m.pop()
    # Wurmkopf
    m.push((2,60,0),rz(-.18+M*.12)); q=v(0,0,0); w=.15
    for n in range(5): e=q+v(np.sin(w),np.cos(w),0)*8; m.cap(tuple(q),tuple(e),14-n*.7,13.4-n*.7,'s2' if n%2 else 's3'); q=e; w+=.3
    m.push(tuple(q),rz(-w+.3)); m.ell((0,3,0),(14,12,14),'s2'); m.ell((0,11,0),(11+M*2,5,11+M*2),'x2'); m.ell((0,12,0),(6+M*2,4,6+M*2),'g2')
    for n in range(10): a=n*2*pi/10; r=12+M*4; m.cap((np.cos(a)*r,8,np.sin(a)*r),(np.cos(a)*(r-6+M*7),19+M*2,np.sin(a)*(r-6+M*7)),3,.3,'z')
    [m.ell((np.cos(a)*13,2,np.sin(a)*13),(2.8,2.8,2.8),'g') for a in(-.9,-.3,.3,.9)]; m.pop(); m.pop()
    for s in(1,-1): m.box((-2,54,s*39),(16,12,14),'s2',r=5,pat=riss,mat2='g'); [m.push((x,62,s*(42+z)),rz(-x*.03)) and (m.poly([(-5,0),(5,0),(2,18),(0,24),(-3,16)],0,4,'x',bev=4),m.pop()) for x,z in((-9,0),(5,4))]
    A=v(-1,46,42); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],32,1)); m.push(A,R); m.box((0,-13,0),(10,13,10),'s3',r=4); m.pop()
    m.push(B,R2); m.box((0,-2,0),(11,9,11),'s2',r=4); m.box((0,-20,0),(12,10,12),'s',r=3,pat=riss,mat2='g'); m.box((0,-34,0),(9,6,9),'s3',r=3); m.push((0,-36,0)); m.poly([(-9,4),(12,4),(20,-18),(24,-44),(14,-70),(4,-84),(6,-56),(-2,-30)],0,5,'x',bev=6,pat=lambda q:np.abs(q[...,0]-4-(q[...,1]+40)*-.16)<1,mat2='g2'); m.pop(); m.pop()
    A=v(-1,46,-42); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.box((0,-13,0),(10,13,10),'s3',r=4); m.pop()
    m.push(B,R2); m.box((0,-2,0),(11,9,11),'s2',r=4); m.box((0,-18,0),(13,9,13),'s',r=3); m.box((0,-42,0),(20,17,20),'s2',r=6,pat=riss,mat2='g'); [m.cap((x,-56,z),(x*1.2,-68,z*1.2),5,.5,'x') for x,z in((-10,-9),(10,-9),(-10,9),(10,9),(0,0))]; m.pop(); m.pop(); m.pop(); return m
# ---------- Gegner
def _g(**k): m=neu(); m.mats.update({'e':('#c08a4a',.5),'e2':('#6a4430',.3),'g':('#ff7a2a',-1),'x':('#2c2436',1.),'gr':('#5a9a52',.4),'gr2':('#2e5a40',.3),'z':('#f4ead0',.8),'fl':('#ffe0a0',.8),**k}); m.names=list(m.mats); return m
def wurm(auf=0):
    """Sandwurm, bricht senkrecht aus dem Sand"""
    m=_g(); q=v(0,-6,0); w=-.1
    for n in range(11): e=q+v(np.sin(w),np.cos(w),0)*9; m.cap(tuple(q),tuple(e),14-abs(n-5)*.4,13.6-abs(n-5)*.4,'e' if n%2 else 'e2'); (n%2==0) and m.ell(tuple(q+v(12.6,2,0)),(2,2.4,4),'g'); q=e; w+=.03+n*.012*(1-auf)
    m.push(tuple(q),rz(-w)); m.ell((0,2,0),(14,9,14),'e'); m.ell((0,8,0),(10+auf*3,4,10+auf*3),'x'); m.ell((0,9,0),(5+auf*3,3,5+auf*3),'g')
    for n in range(9): a=n*2*pi/9; r=12+auf*3; m.cap((np.cos(a)*r,6,np.sin(a)*r),(np.cos(a)*(r-8+auf*14),18-auf*2,np.sin(a)*(r-8+auf*14)),2.8,.3,'z')
    m.pop(); return m
def skarabaeus(t,auf=0):
    """rollt eine Glutkugel vor sich her"""
    m=_g(b1=('#2f7a8a',1.),b2=('#1c3c56',.7)); m.push((0,13,0),rz(-.1+auf*.35)); m.ell((0,0,0),(18,9,12),'e2')
    for s in(1,-1): m.ell((-4,3,s*5.6),(16,10,8.4),'b1',pat=lambda q:np.abs(np.mod(q[...,2],5)-2)<.5,mat2='b2'); m.ell((20,3,s*4),(2.2,2.2,2.2),'g'); m.cap((22,0,s*4),(29,4,s*6),1.8,.5,'e')
    m.ell((13,1,0),(9,8,10),'b2'); m.pop()
    for s in(1,-1):
        for n in range(3): g=t+n*2.1+(s>0)*pi; x=10-n*10; m.cap((x,10,s*9),(x+np.cos(g)*3,9,s*18),2.2,2,'e2'); m.cap((x+np.cos(g)*3,9,s*18),(x+np.cos(g)*6,max(0,np.sin(g))*4,s*21),2,.6,'e')
    return m
def glutkugel(t): m=_g(); m.push((0,0,0),rz(-t)); m.ell((0,0,0),(15,15,15),'e2',pat=lambda q:np.abs(np.sin(q[...,0]*.36+np.sin(q[...,1]*.3)*1.5))<.16,mat2='g'); [m.ell((np.cos(a)*12,np.sin(a)*12,6),(4.4,4.4,4.4),'e') for a in np.arange(5)*1.257]; m.pop(); return m
def kaktus(auf=0):
    """Stachelkaktus, schlägt aus wie eine Klette"""
    m=_g(); p=lambda q:np.mod(np.arctan2(q[...,2],q[...,0]),pi/6)<.1; k=1+auf*.1
    m.cap((0,4,0),(0,48,0),15*k,13*k,'gr',pat=p,mat2='gr2'); m.cap((12,22,0),(27,28,4),7,6.6,'gr'); m.cap((27,28,4),(28,46,4),6.6,6,'gr',pat=p,mat2='gr2'); m.cap((-12,30,0),(-25,35,-2),6,6,'gr'); m.cap((-25,35,-2),(-26,50,-2),6,5,'gr')
    [m.ell((11.4,40,s*6),(3,3.6,3),'g') for s in(1,-1)]; m.box((13,28,0),(2.4,2+auf*4,6),'x',r=1); [m.cap((14,31+auf*3,z),(16,28,z),1.2,.2,'z') for z in(-4,0,4)]
    for i in range(16): y=8+(i*11)%46; a=i*2.4; m.cap((np.cos(a)*13,y,np.sin(a)*13),(np.cos(a)*(19+auf*7),y+2,np.sin(a)*(19+auf*7)),1.2,.2,'z')
    [m.ell((np.cos(a)*5,62,np.sin(a)*5),(4,3,4),'g') for a in np.arange(5)*1.257]; return m
def wespe(t,auf=0):
    """Glutwespe, stößt im Sturzflug zu"""
    m=_g(); m.push((0,0,0),rz(-.1-auf*.7)); m.ell((9,2,0),(9,8,8),'e2'); q=v(-1,1,0)
    for n in range(4): m.ell((-7-n*7,-1-n*2.4,0),(6.4,8.6-n*1.4,8.4-n*1.4),'g' if n%2 else 'x')
    m.cap((-31,-10,0),(-46,-19,0),2.4,.3,'z'); m.ell((20,3,0),(7,7,7),'e')
    for s in(1,-1): m.ell((23,5,s*5),(3.4,4,2.8),'g'); m.cap((24,8,s*3),(33,15,s*6),1,.5,'x'); m.push((7,9,s*4),rx(s*(.75+np.sin(t)*.65))); m.poly([(4,0),(6,26),(-6,36),(-14,22),(-4,0)],0,.8,'fl',bev=1); m.poly([(-3,0),(-8,18),(-19,24),(-20,12),(-8,0)],0,.8,'fl',bev=1); m.pop(); [m.cap((10-k*6,-5,s*4),(13-k*7,-14,s*8),1.4,.6,'x') for k in range(3)]
    m.pop(); return m
def echse(t,auf=0):
    """Kragenechse: rennt an, stellt den Kragen und speit"""
    m=_g(kr=('#e0503a',.4)); m.push((0,16,0),rz(.12+auf*.22)); m.ell((0,0,0),(20,8.4,8.4),'e',pat=lambda q:np.mod(q[...,0]+q[...,1]*.4,9)<2.2,mat2='e2'); q=v(-16,0,0)
    for n in range(7): e=q+v(-7,np.sin(t+n*.5)*1.2+.6,0); m.cap(tuple(q),tuple(e),6-n*.75,5.4-n*.75,'e' if n%2 else 'e2'); q=e
    m.cap((16,2,0),(24,7,0),6.4,5.6,'e'); m.push((22,7,0),ry(pi/2))
    R=9+auf*17; m.poly([(np.cos(a)*R*(1 if i%2 else .84),np.sin(a)*R*(1 if i%2 else .84)) for i,a in enumerate(np.arange(16)*pi/8)],0,1.8,'kr',bev=2,pat=lambda q:np.mod(np.arctan2(q[...,1],q[...,0]),pi/8)<.09,mat2='g'); m.pop()
    m.ell((31,8,0),(9,6,6),'e'); m.poly([(30,11),(42,7),(41,4),(28,4)],0,4.6,'e',bev=3); m.push((30,4,0),rz(-auf*.5)); m.box((6,-1,0),(6,1.4,4),'e2',r=1); m.pop(); auf and m.ell((37,4,0),(4,2.4,3),'g'); [m.ell((32,11.6,s*4),(2.6,2.4,2.2),'g') for s in(1,-1)]; [m.cap((8-k*8,8,0),(5-k*8,14-abs(k-1),0),1.8,.3,'z') for k in range(4)]; m.pop()
    for s in(1,-1):
        for n,x in enumerate((13,-12)): g=t+n*pi+(s>0)*pi; m.cap((x,13,s*7),(x+np.cos(g)*4,8,s*13),3.2,2.8,'e2'); m.cap((x+np.cos(g)*4,8,s*13),(x+np.cos(g)*8,1+max(0,np.sin(g))*4,s*14),2.6,1.6,'e')
    return m
# ---------- Bauteile
WM={'sa':('#e0a860',.2),'sa2':('#b07844',.2),'sa3':('#7a4c38',.15),'ro':('#c45a34',.2),'ro2':('#8a3a30',.15),'ro3':('#54242c',.1),'ob':('#3a2c50',1.),'ob2':('#1e1630',.9),'obg':('#c05aff',-1),'we':('#efe6d2',.4),'we2':('#b8a48c',.3),'we3':('#7c6a68',.2),'gd':('#f0b838',1.),'so':('#ffc040',-1),'so2':('#fff0a0',-1),'tu':('#2f9a94',.5),'gn':('#4f9a54',.3),'gn2':('#2a5a40',.2),'bl':('#ff6a8a',-1),'hz':('#8a5a38',.2),'hz2':('#4e3024',.15),'ei':('#6a7484',.7),'kn':('#e0d4b8',.3),'dk':('#1c1428',.3),'st':('#c8443a',.2)}
def WMats(tint=None,t=0):
    if not tint: return dict(WM)
    a=rgb(tint); return {k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in WM.items()}
PROPS=['kaktus1','kaktus2','palme','obelisk','grabtor','waechter','saeule6','sandplatte','sandplatte2','tempelplatte','tempelplatte2','felsplatte','felsplatte2','obsplatte','obsplatte2','sonnplatte','sonnplatte2','trommel','trommel2','stampfer','brocken','schuetze','mesa','felsbogen','felsnadel','obsidian','obsidian2','stuetze','lore','laterne','banner','sonnentor','sonnenturm','strahler','knochen','duese']
glyph=lambda q:(np.sin(np.floor(q[...,0]/5)*12.9+np.floor(q[...,1]/6)*78.2)>.45)&(np.mod(q[...,0],5)>1.2)&(np.mod(q[...,1],6)>1.4)
def platte(m,w,a,b,c,ex):
    m.box((0,-6,0),(w,6,15),a,r=2,pat=lambda q:np.mod(q[...,0]+w,23)<1.2,mat2=b); m.box((0,-13,0),(w-7,4,12),b,r=2); ex and m.box((0,-5,15.4),(w-6,1.2,.9),ex,r=.4); [m.ell((x,-17,0),(9,6,8),c) for x in(-w*.5,0,w*.5)]
def prop(n):
    m=Model(WMats()); w=34 if n[-1]=='2' else 48; yaw=.35
    if n in('kaktus1','kaktus2'):
        h=70 if n=='kaktus1' else 104; p=lambda q:np.mod(np.arctan2(q[...,2],q[...,0]),pi/6)<.1; m.cap((0,0,0),(0,h,0),11,9,'gn',pat=p,mat2='gn2'); a=1 if n=='kaktus1' else -1
        m.cap((0,h*.36,0),(a*22,h*.42,0),6,6,'gn'); m.cap((a*22,h*.42,0),(a*22,h*.74,0),6,5,'gn',pat=p,mat2='gn2'); m.cap((0,h*.54,0),(-a*18,h*.58,0),5,5,'gn'); m.cap((-a*18,h*.58,0),(-a*18,h*.8,0),5,4.4,'gn',pat=p,mat2='gn2'); [m.ell((x,y,2),(4,3.4,4),'bl') for x,y in((0,h+9),(a*22,h*.74+5))]; m.ell((0,0,0),(22,4,12),'sa')
    if n=='palme':
        q=v(-8,0,0); w0=.05
        for i in range(10): e=q+v(np.sin(w0)*13,np.cos(w0)*13,0); m.cap(tuple(q),tuple(e),6-i*.2,6.8-i*.2,'hz' if i%2 else 'hz2'); q=e; w0+=.03
        for i in range(9):
            a=i*2*pi/9; p0=q; g=.9
            for k in range(6): e=p0+v(np.cos(a)*np.cos(g)*11,np.sin(g)*11,np.sin(a)*np.cos(g)*11); m.cap(tuple(p0),tuple(e),4.4-abs(k-2)*.8,4-abs(k-2)*.8,'gn' if (i+k)%2 else 'gn2'); p0=e; g-=.42
        [m.ell(tuple(q+v(x,-5,z)),(4.4,)*3,'sa2') for x,z in((6,4),(-4,6),(2,-6))]; m.ell((-8,0,0),(24,5,12),'sa')
    if n=='obelisk': m.box((0,5,0),(20,5,16),'sa2',r=1.4); m.poly([(-13,10),(13,10),(8,138),(-8,138)],0,11,'sa',bev=2,pat=glyph,mat2='tu'); m.poly([(-9,138),(9,138),(0,158)],0,9,'gd',bev=8)
    if n=='grabtor':
        for x in(-46,46): m.poly([(x-17,0),(x+17,0),(x+13,122),(x-13,122)],0,17,'sa',bev=3,pat=glyph,mat2='sa3')
        m.box((0,130,0),(70,10,19),'sa2',r=2); m.box((0,144,0),(76,4,21),'gd',r=1.4); m.box((0,60,-12),(32,60,3),'dk',r=1); m.push((0,130,20)); m.ell((0,0,0),(9,9,3),'so'); [m.poly([(s*11,4),(s*34,8),(s*44,2),(s*30,-3),(s*11,-4)],0,2.4,'gd',bev=1.6) for s in(1,-1)]; m.pop()
    if n=='waechter': # liegender Wächter mit Echsenkopf
        m.box((0,8,0),(62,8,24),'sa3',r=2); m.ell((-14,34,0),(42,20,18),'sa'); [m.cap((20,24,s*14),(56,20,s*14),7,6,'sa') for s in(1,-1)]; m.poly([(10,30),(40,30),(34,76),(18,82),(6,60)],0,15,'sa',bev=6); m.ell((28,92,0),(16,15,13),'sa'); m.poly([(30,98),(56,88),(54,82),(28,82)],0,8,'sa',bev=4); m.push((16,90,0),ry(pi/2)); m.poly([(-26,-20),(-22,18),(0,28),(22,18),(26,-20)],0,4,'tu',bev=3,pat=lambda q:np.mod(q[...,0],8)<3,mat2='gd'); m.pop(); [m.ell((40,95,s*8),(4,2.6,3),'so') for s in(1,-1)]
    if n=='saeule6': m.box((0,4,0),(17,4,15),'sa2',r=1); m.cap((0,8,0),(0,118,0),11,9.4,'sa',pat=lambda q:(np.mod(q[...,1],30)<5),mat2='tu'); [m.push((0,118,0),ry(a)) and (m.poly([(0,0),(9,0),(20,20),(12,18),(0,10)],0,6,'gn2',bev=4),m.pop()) for a in np.arange(6)*pi/3]; m.box((0,140,0),(19,4,17),'sa2',r=1)
    if n[:10]=='sandplatte': platte(m,w,'sa','sa2','sa3',None)
    if n[:12]=='tempelplatte': platte(m,w,'sa','sa3','sa3','tu')
    if n[:10]=='felsplatte': platte(m,w,'ro','ro2','ro3',None)
    if n[:9]=='obsplatte': platte(m,w,'ob','ob2','ob2','obg')
    if n[:10]=='sonnplatte': platte(m,w,'we','we3','we3','so')
    if n[:7]=='trommel':
        h=16 if n=='trommel' else 24; m.cap((0,4,0),(0,h-5,0),25,25,'hz',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*4+q[...,1]*.3,2)<.5,mat2='tu') if 0 else m.ell((0,h*.45,0),(27,h*.6,17),'st',pat=lambda q:np.mod(q[...,0]+np.abs(q[...,1]-h*.4),12)<2,mat2='gd'); m.ell((0,h,0),(25,2.6,15),'kn'); m.ell((0,h+1.6,0),(12,1.6,7),'so')
    if n=='stampfer': # Ursprung an der Unterkante
        m.box((0,30,0),(27,30,20),'sa2',r=3,pat=glyph,mat2='sa3'); m.box((0,58,0),(30,5,22),'gd',r=1.4); m.box((0,6,0),(29,5,21),'sa3',r=1.4); [m.poly([(x-6,2),(x+6,2),(x,-9)],0,12,'ei',bev=4) for x in(-20,-7,7,20)]; m.ell((0,34,20),(12,9,3),'dk'); [m.ell((x,35,22),(3.4,2.6,2),'so') for x in(-5,5)]
        yaw=.12
    if n=='brocken': m.ell((0,0,0),(20,19,18),'ro',pat=lambda q:np.abs(np.sin(q[...,0]*.2+np.sin(q[...,1]*.3)*1.4))<.08,mat2='ro3'); [m.ell((np.cos(a)*11,np.sin(a)*11,np.sin(a*2)*6),(10,9,10),'ro' if i%2 else 'ro2') for i,a in enumerate(np.arange(7)*.9)]
    if n=='schuetze': m.box((0,6,0),(18,6,16),'sa3',r=2); m.poly([(-14,12),(14,12),(12,64),(-12,64)],0,13,'sa',bev=4,pat=glyph,mat2='tu'); m.ell((0,74,0),(16,14,14),'sa2'); m.poly([(6,82),(30,72),(28,66),(4,64)],0,9,'sa2',bev=4); m.ell((28,70,0),(4,4,4),'dk'); [m.ell((12,80,s*9),(3.4,3,3),'so') for s in(1,-1)]; m.box((0,90,0),(13,3,12),'gd',r=1)
    if n=='mesa':
        for i in range(8): m.push((0,8+i*15,0),ry(i*.7)); m.box((0,0,0),(52-i*3.4+(i%3)*5,8.4,28-i),('ro','ro2','ro','ro3')[i%4],r=4); m.pop()
    if n=='felsbogen':
        for i in range(17): a=pi*(i+.5)/17; m.push((np.cos(a)*76,np.sin(a)*142,0),rz(a+.3*(i%3-1))@ry(i)); m.box((0,0,0),(18+(i%3)*3,17,14),('ro','ro2','ro3')[i%3],r=5); m.pop()
    if n=='felsnadel':
        for i in range(7): m.ell((np.sin(i*1.7)*4,8+i*15,0),(22-i*2.2,11,16-i*1.4),('ro','ro2')[i%2])
        m.ell((3,116,0),(18,9,14),'ro3')
    if n in('obsidian','obsidian2'):
        B=1 if n=='obsidian' else 1.8; R=np.random.default_rng(5 if B==1 else 8)
        for i in range(7): h=(56-abs(i-3)*11)*B*R.uniform(.8,1.1); k=6.4*B**.6; m.push(((i-3)*7*B**.6,0,R.uniform(-7,7)),rz(-(i-3)*.23)@ry(R.uniform(0,1.5))); m.poly([(-k,-3),(k,-3),(k*.8,h*.74),(k*.1,h),(-k*.9,h*.66)],0,k*.9,'ob' if i%2 else 'ob2',bev=k*.8,pat=lambda q:np.abs(q[...,0]+q[...,1]*.05)<.8,mat2='obg'); m.pop()
    if n=='stuetze': 
        for x in(-52,52): m.box((x,66,0),(6,66,7),'hz',r=1.4,pat=lambda q:np.abs(np.sin(q[...,1]*.12+q[...,0]*.6))<.1,mat2='hz2')
        m.box((0,136,0),(68,7,8),'hz',r=1.4,pat=lambda q:np.mod(q[...,0],27)<1.4,mat2='hz2'); [m.cap((s*50,104,0),(s*24,131,0),4,4,'hz2') for s in(1,-1)]; [m.box((s*52,130,8),(8,3,1.6),'ei',r=.6) for s in(1,-1)]; m.cap((14,130,4),(14,112,4),1,1,'ei'); m.box((14,102,4),(5,8,5),'so',r=2); m.box((14,111,4),(7,2,7),'ei',r=1)
    if n=='lore': m.poly([(-30,18),(30,18),(37,46),(-37,46)],0,20,'ei',bev=4,pat=lambda q:np.abs(np.abs(q[...,0])-22)<1.4,mat2='hz2'); m.box((0,46,0),(39,2.6,22),'hz2',r=1); [m.ell((x,50,z),(9,7,8),c) for x,z,c in((-20,2,'ob'),(-4,6,'ob2'),(14,-2,'ob'),(24,6,'ob2'),(4,-6,'ob'))]; [m.poly([(x-4,50),(x+4,50),(x+1,64)],2,3,'obg',bev=3) for x in(-12,10)]; [m.push((x,8,s*17)) and (m.cap((0,0,-2),(0,0,2),8,8,'hz2'),m.ell((0,0,s*4),(3,3,3),'ei'),m.pop()) for x in(-18,18) for s in(1,-1)]; m.box((0,14,0),(30,4,14),'hz2',r=1)
    if n=='laterne': m.box((0,3,0),(9,3,9),'ei',r=1); m.cap((0,5,0),(0,56,0),2.6,2.2,'ei'); m.box((0,66,0),(8,10,8),'so',r=3); [m.box((x,66,8),(1,11,1),'ei',r=.4) for x in(-7,7)]; m.box((0,78,0),(10,2.4,10),'ei',r=1); m.box((0,55,0),(10,2,10),'ei',r=1)
    if n=='banner': m.box((0,3,0),(12,3,9),'we3',r=1); m.cap((0,5,0),(0,140,0),3,2.6,'gd'); m.cap((-26,132,0),(26,132,0),2.4,2.4,'gd'); m.poly([(-23,130),(23,130),(23,50),(12,62),(0,44),(-12,62),(-23,50)],2,1.4,'st',bev=1.4,pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1]-98)-12)<1.8,mat2='gd'); m.ell((0,98,4),(6,6,2),'so'); m.ell((0,146,0),(5,6,5),'so')
    if n=='sonnentor':
        for x in(-50,50): m.box((x,64,0),(15,64,16),'we',r=2,pat=lambda q:np.mod(q[...,1],26)<1.6,mat2='we3'); m.box((x,60,16.6),(3,44,1),'gd',r=.6)
        for i in range(11): a=pi*(i+.5)/11; m.push((np.cos(a)*50,126+np.sin(a)*36,0),rz(np.arctan2(np.sin(a)*36,np.cos(a)*50)-pi/2)); m.box((0,4,0),(9.6,9,14),'we' if i%2 else 'gd',r=1.4); m.pop()
        m.ell((0,176,0),(13,13,6),'so'); [m.push((0,176,0),rz(a)) and (m.poly([(-4,14),(4,14),(0,28)],0,2,'gd',bev=2),m.pop()) for a in np.arange(8)*pi/4]
    if n=='sonnenturm': m.box((0,50,0),(24,50,20),'we',r=2,pat=lambda q:(np.mod(q[...,1],25)<1.6)|((np.abs(q[...,0])<4)&(np.mod(q[...,1],25)>8)&(np.mod(q[...,1],25)<18)),mat2='we3'); m.box((0,102,0),(30,4,25),'gd',r=1.4); [m.box((x,111,0),(5,6,24),'we',r=1) for x in(-24,-8,8,24)]; m.ell((0,122,0),(18,16,16),'gd'); m.cap((0,136,0),(0,160,0),2.6,.5,'gd')
    if n=='strahler': m.box((0,4,0),(20,4,13),'we3',r=1.4); m.ell((0,10,0),(14,7,10),'gd'); m.ell((0,15,0),(8,4,6),'so2')
    if n=='duese': m.ell((0,1,0),(27,5,13),'ro3'); m.ell((0,4,1),(18,3,8),'dk'); [m.ell((np.cos(a)*24,3,np.sin(a)*11),(7,5,5),'ro' if i%2 else 'ro2') for i,a in enumerate(np.arange(9)*.7)]
    if n=='knochen': # Schädel im Sand
        m.ell((0,18,0),(28,20,18),'kn'); m.poly([(16,26),(52,12),(50,2),(12,0)],0,11,'kn',bev=6); [m.ell((14,22,s*14),(7,6,5),'dk') for s in(1,-1)]; m.ell((44,12,9),(3,2.4,3),'dk'); [m.cap((-8,30,s*12),(-30,52,s*28),5,3,'kn') or m.cap((-30,52,s*28),(-16,70,s*34),3,.5,'kn') for s in(1,-1)]; [m.cap((x,4,10),(x+1,-3,10),2,.4,'kn') for x in(22,29,36,43)]; m.ell((0,0,0),(48,5,18),'sa')
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten(OUT,n):
    """6 Dünenmeer, 7 Tempelruinen, 8 Felsenschlucht, 9 Obsidianmine, 10 Sonnenfestung"""
    save=lambda im,k:im.quantize(200,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    st={6:['#1c5a8a','#4a94b0','#a8ccb0','#f4d890','#ffb860'],7:['#3a2050','#8a3a5a','#d8684a','#f8a850','#ffe090'],8:['#184a90','#3a8ac8','#8accde','#e8e8c8','#f8c890'],9:['#08060f','#160e28','#2a1a48','#4a2a6a','#7a3a7a'],10:['#142050','#3a4a90','#a878a0','#f8b880','#fff0b8']}[n]
    c=kulisse.verlauf(480,270,st); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]
    if n!=9:
        sx,sy,R0,co={6:(350,62,20,'#fff4c8'),7:(130,120,34,'#fff0a8'),8:(400,50,16,'#ffffff'),10:(240,132,42,'#fffbe0')}[n]; d=np.hypot(x-sx,y-sy); g=np.floor(np.clip(1-(d-R0)/(R0*3.2),0,1)*4+by)/4; c+=g[...,None]*np.array([46,40,10],F); c=np.where((d<R0)[...,None],rgb(co),c)
        if n==10:
            a=np.mod(np.arctan2(y-sy,x-sx),pi/8)<pi/16; c+=((a&(d>R0))*np.clip(1-d/330,0,1))[...,None]*np.array([40,30,6],F)
    if n in(6,8): # Wolkenstreifen
        for yy,xx,L in((40,90,70),(52,140,50),(84,300,90),(30,250,40),(96,60,60)): k=(np.abs(y-yy-2*np.sin(x*.1))<2.4)&(np.abs(x-xx)<L*(1-np.abs(y-yy)/5)); c=np.where(k[...,None],c*.55+np.array([255,244,224],F)*.45,c)
    if n==9:
        for i,(sx,sy) in enumerate(((60,60),(190,110),(330,50),(420,130),(260,30))): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.3)/70,0,1)*4+by)/4; c+=g[...,None]*np.array([40,10,60] if i%2 else [56,26,8],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(96,dither=Image.Dither.NONE).save(OUT+f'himmel{n}.png')
    R=np.random.default_rng(60+n); U=lambda a,b:float(R.uniform(a,b)); tint={6:('#d89a68','#a85a40'),7:('#a04a50','#5a2440'),8:('#a86a70','#7a3438'),9:('#38204a','#1c1028'),10:('#a88aa0','#5c4a78')}[n]
    def ding(M,e,i):
        m=Model(M); B=1 if e else .8
        if n==6:
            if i%3==1 and e: h=U(60,110); m.push((0,-10,0),rz(U(-.2,.2))); m.cap((0,0,0),(0,h,0),10,9,'sa3',pat=lambda q:np.mod(q[...,1],22)<3,mat2='sa2'); m.box((0,h,0),(14,4,12),'sa3',r=1); m.pop()
            h=U(34,74)*B; a=U(.3,.7); m.poly([(-110,-10),(110,-10),(60,h*.4),(110*(a-.5)+14,h),(110*(a-.5)-20,h*.86),(-70,h*.3)],0,40,'sa',bev=36)
        if n==7:
            k=int(R.integers(0,3))
            if k==0: s=int(R.integers(4,7)); [m.box((0,j*17*B+4,0),((s-j)*15*B,8.6*B,(s-j)*7),'sa' if j%2 else 'sa2',r=1.4) for j in range(s)]; m.box((0,s*17*B+2,0),(9,10*B,8),'gd',r=1)
            if k==1: h=U(90,150)*B; m.poly([(-12,-6),(12,-6),(8,h),(-8,h)],0,10,'sa',bev=2,pat=glyph,mat2='sa3'); m.poly([(-9,h),(9,h),(0,h+18)],0,8,'gd',bev=7)
            if k==2: h=U(60,100)*B; [m.cap((x,-6,0),(x,h*(1 if abs(x)<30 else U(.5,1)),0),8,7,'sa',pat=lambda q:np.mod(q[...,1],24)<4,mat2='sa3') for x in(-42,-14,14,42)]; m.box((0,h+4,0),(28,6,11),'sa2',r=1.4)
        if n==8:
            h=U(70,160)*B; b=U(28,60)*B; k=int(h/15)+1
            for j in range(k): m.box((U(-4,4),j*15,0),(b*(1-j/k*.3)+U(-5,5),8.4,24),('ro','ro2','ro','ro3')[j%4],r=3)
            m.box((0,k*15-4,0),(b*.78,4,24),'sa2',r=2)
        if n==9:
            if R.random()<.35: h=U(100,150); [m.box((x,h/2,0),(5,h/2,6),'hz',r=1) for x in(-40,40)]; m.box((0,h,0),(54,6,7),'hz2',r=1); m.box((10,h-20,2),(5,7,5),'so',r=2)
            for j in range(int(R.integers(3,6))): h=U(50,140)*B; k=U(10,20)*B; m.push((U(-34,34),-8,U(-14,14)),rz(U(-.35,.35))@ry(U(0,1.4))); m.poly([(-k,0),(k,0),(k*.8,h*.7),(k*.15,h),(-k*.7,h*.62)],0,k*.9,'ob' if j%2 else 'ob2',bev=k*.8,pat=lambda q:np.abs(q[...,0]+q[...,1]*.06)<1,mat2='obg'); m.pop()
        if n==10:
            h=U(60,120)*B; b=U(18,32); m.box((0,h/2,0),(b,h/2,b*.7),'we',r=1.5,pat=lambda q:(np.mod(q[...,0]+b,12)>4)&(np.mod(q[...,0]+b,12)<8)&(np.mod(q[...,1],22)>8)&(np.mod(q[...,1],22)<17),mat2='so'); m.box((0,h,0),(b+4,3,b*.7+4),'gd',r=1)
            if i%2: m.ell((0,h+3,0),(b*.9,b*.9,b*.7),'gd'); m.cap((0,h+b*.8,0),(0,h+b*1.7,0),2,.4,'gd')
            else: [m.box((x,h+8,0),(b*.16,6,b*.7),'we',r=1) for x in(-b*.8,-b*.27,b*.27,b*.8)]
            m.box((b+22,h*.24,0),(30,h*.24,b*.5),'we2',r=1)
        return m
    for e,(name,h,zahl,t) in enumerate((('fern',190,11,.64),('mitte',205,8,.52))):
        L=Image.new('RGBA',(1220*HD,h*HD)); M=WMats(tint[e],t)
        for i in range(zahl): im=ding(M,e,i).render(yaw=.3,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,30)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}{n}')
    m=Model(WMats()); A,B,D={6:('sa','sa2','sa3'),7:('sa','sa2','sa3'),8:('ro','ro2','ro3'),9:('ob','ob2','dk'),10:('we','we2','we3')}[n]
    if n in(6,8): m.box((240,-6,0),(239.5,5,12),A,r=2,pat=lambda q:np.mod(q[...,2]*1.4+np.sin(q[...,0]*2*pi/80)*3,8)<1.6,mat2=B); [m.ell((i*30+15,-3,U(-6,6)),(13,3.4,9),A) for i in range(16)]
    else: [m.box((i*40+20,-5,0),(19.5,5,13),A if i%3 else B,r=1.4,pat=(lambda q,i=i:np.abs(np.hypot(q[...,0]-i*40-20,(q[...,2])*1.4)-9)<.9) if i%3==0 else None,mat2={7:'tu',9:'obg',10:'gd'}[n]) for i in range(12)]
    for j in range(3):
        for i in range(-1,14):
            X=i*40+(20 if j%2 else 0)+10
            if n in(7,10): m.box((X+10,-16-j*13,4),(19.4,6,9),(B,D,D)[j],r=1.4)
            else: m.ell((X,-18-j*13,4),(22,9,11),(B,D,D)[j]) if n!=9 else m.box((X+10,-17-j*13,4),(19,7,10),(B,D,D)[j],r=5)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,f'boden{n}')
    if n==9:
        m=Model(WMats()); [m.box((i*40+20,10,0),(20,14+(i*7%9),14),'ob2' if i%2 else 'dk',r=4) for i in range(12)]
        for i in range(20): h=10+(i*37%26); m.push((i*24+10,-6,6)); m.poly([(-6,2),(6,2),(1,-h)],0,5,'ob' if i%3 else 'ob2',bev=5); m.pop()
        im=m.render(yaw=0,pitch=0,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,60*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-24*HD,int(ox)+480*HD,int(oy)+36*HD))); save(g,'decke9')
def sandig(OUT,k):
    """Fahle Figuren für die Wüste umfärben: Blaugrau wird Sand, Rot wird Glut"""
    im=Image.open(OUT+k+'.png').convert('RGBA'); a=np.array(im).astype(F); r,g,b=a[...,0],a[...,1],a[...,2]; y=.35*r+.5*g+.15*b; blau=b>=r*.98; t=y[...,None]/255
    neu_=np.where(t<.5,np.array([26,12,30])+(np.array([190,128,70])-np.array([26,12,30]))*t*2,np.array([190,128,70])+(np.array([255,244,214])-np.array([190,128,70]))*(t-.5)*2)
    rot=(r>g*1.5)&(r>140); glut=np.stack([r,np.clip(g*1.1+70,0,255),b*.35],-1); a[...,:3]=np.where(rot[...,None],glut,np.where(blau[...,None],neu_,a[...,:3]*.5+neu_*.5)); Image.fromarray(a.astype(np.uint8)).quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'_s.png')
