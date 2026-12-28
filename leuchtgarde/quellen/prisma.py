"""Region 3, das Prisma: fünf Kolox, Giga-Kolox Luminar, der Riese Umbragor, Gegner, Bauteile und Hintergründe."""
from px3 import *
from kolox import K,MATS,RIESE,limb,lines,neu
from wueste import WM,bein
import kulisse
pi=np.pi
def boese(m,um,dorn):
    """vom schwarzen Kristall befallen: dunkle Farben, rote Glut und Splitter aus schwarzem Glas"""
    m.mats={**m.mats,**um,'x':('#2c2440',1.3)}; m.names=list(m.mats)
    for x,y,z,a in dorn: scherbe(m,(x,y,z),20,4,a,z*.03,'x'); scherbe(m,(x-5,y-1,z*1.2),13,3,a+.5,z*.05,'x')
def scherbe(m,p,h,b,neig,kipp,mat,mat2=None,dreh=.4):
    """geschliffener Kristall, wächst bei p nach oben; neig kippt nach hinten, kipp zur Seite"""
    m.push(p,rx(kipp)@rz(neig)@ry(dreh)); m.poly([(-b,-2),(b,-2),(b*1.15,h*.6),(b*.1,h),(-b,h*.68)],0,b*.95,mat,bev=b*.85,pat=(lambda q:np.abs(q[...,0]+q[...,1]*.04)<b*.16) if mat2 else None,mat2=mat2); m.pop()
def K3(): m=K(); m.mats={**MATS,'x':('#2c2440',1.3),'q':('#cfe4ff',1.3)}; m.names=list(m.mats); return m
def hirsch(lauf=0,hieb=0,neig=0,befallen=False):
    """Hirsch mit Kristallgeweih; hieb: -1 Kopf erhoben, 1 Geweih gesenkt nach vorn"""
    m=K3(); m.push((0,0,0),rz(neig))
    if befallen: boese(m,{'r':('#7a2a48',.6),'r2':('#38162e',.5),'gr':('#ff3a7a',-1),'q':('#6a5a88',1.2)},((-18,14,8,.4),(0,16,-8,-.1),(-30,12,-4,.7)))
    m.ell((0,0,0),(1,1,1),'r'); m.ell((-2,2,0),(31,14,14),'r'); m.ell((14,3,0),(17,16.5,15.4),'r2'); m.ell((-22,3,0),(15,14.4,14),'r')
    for n in range(4): m.push((10-n*12,16-abs(n-1)*.8,0),rz(.12)); m.box((0,0,0),(5.4,2.4,8-n),'r2' if n%2 else 'r',r=1.6); m.box((0,2.4,0),(3.6,1,2),'gr',r=.5); m.pop()
    m.push((25,2,0),ry(pi/2)); m.poly([(-12,10),(12,10),(7,-9),(0,-18),(-7,-9)],0,6,'m',bev=5); m.poly([(-5,6),(5,6),(0,-8)],5,3,'gr',bev=2); m.pop()
    for s in(1,-1):
        for n,x in enumerate((18,-24)):
            g=lauf+n*2.2+(s>0)*pi; w=(lauf!=0); f=v(x+2+np.cos(g)*13*w,-43+max(0,np.sin(g))*11*w,s*12); k=v(x+(5 if n==0 else -9)+np.cos(g)*7*w,-20+max(0,np.sin(g))*7*w,s*13)
            m.ell((x,-3,s*11),(9,12,6.4),'r2' if n==0 else 'r'); m.cap((x,-6,s*12),tuple(k),6.4,4.4,'r'); m.ell(tuple(k),(4.6,4.6,4.4),'dm'); m.cap(tuple(k),tuple(f),4,3.2,'k'); m.box(tuple((k*.45+f*.55)+v(1.6,0,s*1.6)),(3,7,3),'r',r=1.6); m.poly([(f[0]-6,f[1]-3),(f[0]+7,f[1]-3),(f[0]+4,f[1]+6),(f[0]-4,f[1]+6)],f[2],4.4,'m',bev=2)
    scherbe(m,(-36,8,0),17,4,1.9,0,'q','gr')
    a=stufe(hieb,.3,0,-.75); hx=stufe(hieb,-4,0,7); hy=stufe(hieb,8,0,-13)
    m.cap((20,8,0),(34+hx,28+hy,0),11,7.4,'r',pat=lines(1,8,1.4),mat2='r2'); m.push((38+hx,34+hy,0),rz(a)); m.ell((0,0,0),(11,9,8.4),'r'); m.poly([(2,7),(14,5),(27,-3),(26,-8),(10,-7),(0,-6)],0,6,'r',bev=4); m.box((25,-5,0),(3,3,4),'k',r=1.4); m.poly([(-2,8),(8,9),(18,3),(4,5)],0,3.4,'m',bev=2)
    for s in(1,-1):
        m.ell((9,2.6,s*6.8),(3.2,2.4,2.2),'gr'); m.push((-6,5,s*7),rx(s*.9)@rz(.5)); m.poly([(-3,0),(3,0),(1,12),(-4,9)],0,1.6,'r2',bev=1.4); m.pop()
        P=[v(0,8,s*4),v(-5,22,s*10),v(-3,38,s*18),v(6,52,s*22)]
        for i in range(3): m.cap(tuple(P[i]),tuple(P[i+1]),3.8-i*.7,3.1-i*.7,'q')
        for i,(d_,L,w_) in enumerate(((1.0,19,3.4),(.75,24,3.6),(.35,21,3.2),(-.5,17,3))): p=P[min(3,i+1)] if i<3 else P[2]; scherbe(m,tuple(p),L,w_,-d_,s*.4,'q','gr')
        scherbe(m,(1,10,s*4.4),14,2.6,-1.25,s*.2,'q','gr')
    m.pop(); m.pop(); return m
def libelle(schlag=0,tilt=.05,klaue=0,befallen=False):
    """Libelle aus geschliffenem Glas"""
    m=K3(); m.push((0,0,0),rz(tilt))
    if befallen: boese(m,{'t':('#1f5c70',.7),'t2':('#1a2450',.6),'gt':('#ff3a7a',-1),'q':('#6a5a88',1.2)},((-4,10,5,.3),(-24,7,-3,.5),(8,10,-6,-.2)))
    m.ell((0,0,0),(1,1,1),'t'); m.ell((8,1,0),(18,13,12.4),'t'); m.box((6,12,0),(11,3,6),'t2',r=2.4); m.box((6,14.6,0),(7,1.2,2),'gt',r=.6); q=v(-7,1,0); w=pi/2+.10
    for n in range(9): e=q-v(np.sin(w),np.cos(w),0)*10.5; m.cap(tuple(q),tuple(e),8.4-n*.5,7.6-n*.5,'t' if n%2 else 't2'); m.ell(tuple(e),(2.4,8.4-n*.5,8.4-n*.5),'gt' if n%2 else 'dm'); q=e; w-=.045+klaue*.09
    for a in(-.5,.5): m.push(tuple(q),ry(a)@rz(w-pi/2)); m.poly([(2,3),(-9,5),(-24,0),(-9,-4),(2,-3)],0,2.2,'q',bev=2.4); m.pop()
    for s in(1,-1):
        for i,(x,L,o,ph) in enumerate(((12,84,.18,0),(-1,74,-.30,1.1))): # vordere und hintere Schwinge
            m.push((x,10,s*7),rx(s*(pi/2-.16)-np.sin(schlag+ph)*s*.5)@rz(o))
            m.poly([(4,0),(9,L*.4),(8,L*.78),(1,L),(-9,L*.92),(-15,L*.6),(-9,L*.2),(-3,0)],0,1.8,'q',bev=2.6,pat=lambda q:(np.abs(np.mod(q[...,1]+np.abs(q[...,0])*.7,13)-6)<.8)|(np.abs(q[...,0]+1.5)<.8),mat2='gt'); m.cap((4,0,0),(8,L*.8,0),2.4,1.2,'t2'); m.box((4.4,L*.8,0),(3.4,6,2.4),'gt',r=1); m.pop()
        for k in range(3): x=16-k*8; B=v(x+5+klaue*8,-16-klaue*3,s*12); m.cap((x,-8,s*7),tuple(B),2.8,2.2,'dm'); m.cap(tuple(B),tuple(B+v(3+klaue*9,-10+klaue*2,-s*3)),2.2,.4,'m')
    m.cap((22,2,0),(30,3,0),6,6,'k'); m.ell((33,2,0),(9,8.4,9),'t2'); [m.ell((36,5,s*8),(9.4,9,7),'gt',pat=lambda q:(np.mod(q[...,0],4)<.9)|(np.mod(q[...,1],4)<.9),mat2='t2') for s in(1,-1)]
    for s in(1,-1): m.cap((39,-4,s*4),(49,-9,s*2),2.8,.4,'m'); m.cap((36,11,s*3),(48,21,s*9),1.1,.3,'gt')
    m.pop(); return m
def chamaeleon(lauf=0,hieb=0,neig=0,maul=0,befallen=False):
    """Chamäleon; hieb: -1 zusammengekauert, 1 vorgeschnellt; maul: offen"""
    m=K3(); m.push((0,0,0),rz(neig))
    if befallen: boese(m,{'p':('#5a3a7a',.6),'p2':('#241848',.5),'gp':('#ff3a7a',-1),'q':('#6a5a88',1.2)},((-10,22,6,.3),(-26,16,-6,.6)))
    m.ell((0,0,0),(1,1,1),'p'); m.ell((-3,3,0),(33,19,13),'p',pat=lambda q:np.abs(np.mod(q[...,0]+np.sin(q[...,1]*.25)*4,15)-7)<1.3,mat2='gp'); m.ell((-3,-5,0),(29,12,11.4),'p2')
    for n in range(7): x=20-n*8; scherbe(m,(x,17+3*np.sin((n+1)*.42),0),12-abs(n-3),3,.25,0,'q','gp')
    q=v(-31,4,0); w=pi*.44 # eingerollter Schwanz
    for n in range(22): L=8.6-n*.28; e=q+v(-np.sin(w),np.cos(w)*1.,0)*L; m.cap(tuple(q),tuple(e),8.4-n*.3,8.1-n*.3,'p' if n%4<2 else 'p2'); q=e; w+=.14+n*.022
    h=stufe(hieb,-7,0,16); y=stufe(hieb,3,0,-4)
    for s in(1,-1):
        for n,x in enumerate((19,-20)):
            g=lauf+n*pi+(s>0)*pi; w=(lauf!=0); f=v(x+5+np.cos(g)*9*w+h*(n==0)*.4,-27+max(0,np.sin(g))*9*w,s*19); k=v(x+(-6 if n else 5)+np.cos(g)*4*w,-7,s*23); m.cap((x,-3,s*10),tuple(k),6.4,5.2,'p'); m.ell(tuple(k),(5.2,)*3,'dm'); m.cap(tuple(k),tuple(f),4.8,3.8,'p2'); [m.cap(tuple(f),tuple(f+v(a*9,-2,s*b)),3,1.2,'m') for a,b in((1,2),(-.8,-2),(.8,-3))]
    m.push((26+h,7+y,0),rz(stufe(hieb,.2,0,-.12))); m.cap((-14,-2,0),(2,0,0),13,11,'p'); m.ell((7,1,0),(16,11,11),'p'); m.poly([(6,7),(22,4),(33,-2),(31,-5),(10,-4)],0,8,'p',bev=5); m.poly([(8,8),(2,18),(-14,31),(-21,28),(-17,12),(-10,4)],0,6,'p2',bev=6,pat=lambda q:np.abs(np.mod(q[...,0]*.8+q[...,1],10)-5)<.9,mat2='gp')
    m.push((8,-5,0),rz(-maul*.62)); m.box((9,-3,0),(13,2.8,7),'p2',r=2.4); m.pop(); maul and m.ell((17,-3-maul*2,0),(10,2.4+maul*2,5),'gp')
    for s in(1,-1): m.ell((12,5.6,s*9.4),(7.4,7.2,6),'p2',pat=lines(1,3,.7),mat2='p'); m.ell((14.6,6,s*14.6),(3.6,3.6,2.4),'gp'); m.ell((16,6.2,s*16.4),(1.4,1.6,1),'k')
    m.pop(); m.pop(); return m
def baer(lauf=0,hieb=0,neig=0,befallen=False):
    """Bär; hieb: -1 aufgerichtet mit erhobenen Pranken, 1 niedergeschmettert"""
    m=K3(); m.push((0,0,0),rz(neig)); a=max(0,-hieb); b=max(0,hieb)
    if befallen: boese(m,{'o':('#8a6a3a',.6),'o2':('#4a3038',.5),'go':('#ff3a7a',-1),'q':('#6a5a88',1.2)},((-18,20,10,.4),(-2,22,-10,0)))
    m.ell((0,0,0),(1,1,1),'o'); m.push((-20,-2,0),rz(a*.72-b*.1)); m.push((20,2,0)); m.ell((-14,1,0),(25,20,21),'o'); m.ell((12,4,0),(24,21.5,23),'o'); m.ell((0,-8,0),(30,13,18),'dm')
    m.push((8,20,0),rx(pi/2)); m.poly([(20,-12),(24,0),(20,12),(-8,17),(-22,0),(-8,-17)],0,5,'o2',bev=6); m.pop(); m.push((-20,18,0),rz(.3)@rx(pi/2)); m.poly([(12,-12),(15,0),(12,12),(-9,11),(-14,0),(-9,-11)],0,4.4,'o2',bev=5); m.pop()
    for x,y,z,h,n in((10,24,0,27,.1),(2,23,9,20,.25),(0,23,-9,21,.3),(20,22,5,16,-.25),(19,22,-6,15,-.2),(-18,21,0,17,.5),(-27,17,5,12,.8)): scherbe(m,(x,y,z),h,5,n,z*.045,'q','go')
    # Kopf
    m.push((32,8-b*5,0),rz(-a*.55-b*.1)); m.ell((2,3,0),(15,13.4,14),'o'); m.ell((14,-1,0),(10,7,7.4),'o2'); m.box((22,1.6,0),(2.6,2.4,3.4),'k',r=1.2); m.push((8,-6,0),rz(-.22-max(a,b)*.35)); m.box((7,-2,0),(8,2.4,5.4),'k',r=1.6); [m.cap((13,0,s*3.4),(14,4,s*3.4),1.4,.3,'w') for s in(1,-1)]; m.pop()
    for s in(1,-1): m.ell((13,6,s*7),(3,2.6,2.4),'go'); m.ell((-3,14,s*10),(5.4,6,3.6),'o2'); m.ell((-1,14,s*11),(3,3.6,2.4),'go'); m.cap((21,-3,s*4),(22,-9,s*4),1.8,.3,'w')
    m.poly([(-6,12),(8,14),(18,6),(8,8)],0,5,'m',bev=3); m.pop()
    for s in(1,-1): # Vorderbeine und Pranken
        g=lauf+(s>0)*pi; w=(lauf!=0); f=v(20+np.cos(g)*10*w+a*22+b*14,-28+max(0,np.sin(g))*9*w+a*46+b*1,s*22); k=v(17+np.cos(g)*4*w+a*14+b*3,-10+a*18+b*3,s*25); m.ell((14,-1,s*18),(12,14,9),'o2'); m.cap((14,-3,s*19),tuple(k),9.6,8.6,'o'); m.cap(tuple(k),tuple(f),9,10,'o',pat=lines(1,6,1.2),mat2='o2'); m.ell(tuple(f+v(4,-1,0)),(11,7.4,10),'dm'); [m.cap(tuple(f+v(12,0+a*5,j*5)),tuple(f+v(23,-4+a*16,j*6)),2.8,.4,'w') for j in(-1,0,1)]; m.box(tuple(f+v(1,8,s*9)),(5,4,1.6),'go',r=.8)
    m.pop(); m.pop()
    for s in(1,-1): g=lauf+pi/2+(s<0)*pi; w=(lauf!=0); f=v(-20+np.cos(g)*9*w,-28+max(0,np.sin(g))*8*w,s*20); m.ell((-19,-7,s*15),(13,15,9),'o'); m.cap((-19,-11,s*17),tuple(f),10,9,'o2'); m.ell(tuple(f+v(4,-1,0)),(12,7,9.4),'dm'); [m.cap(tuple(f+v(13,-1,j*5)),tuple(f+v(20,-5,j*5)),2.2,.4,'w') for j in(-1,0,1)]
    m.pop(); return m
def eule(schlag=0,tilt=.05,klaue=0,befallen=False):
    m=K3(); m.push((0,0,0),rz(tilt))
    if befallen: boese(m,{'i':('#7a80a0',.6),'i2':('#2e3454',.5),'gi':('#ff3a7a',-1),'q':('#6a5a88',1.2)},((-10,14,6,.4),(-22,9,-5,.7)))
    m.ell((0,0,0),(1,1,1),'i'); m.ell((-4,0,0),(28,15,15),'i'); m.ell((4,-4,0),(22,12.6,13.4),'i2',pat=lambda q:np.mod(q[...,0]+np.abs(q[...,2])*.7,8)<1.6,mat2='i')
    for s in(1,-1):
        m.push((4,7,s*9),rx(s*(pi/2-.1)-schlag*s*.62))
        for n in range(7):
            t=-.72+n*.25; L=86-abs(n-2)*7; c,sn=np.cos(t),np.sin(t); T=lambda x,y,c=c,sn=sn:(-x*sn*1.1-y*c*.9+4-n*1.6,x*c-y*sn); m.poly([T(0,7),T(L*.7,8),T(L,3),T(L*.96,-4),T(L*.6,-7),T(0,-7)],n*.8*s,2,'i' if n%2==0 else 'i2',bev=3); m.poly([T(L*.78,3),T(L*.97,1.6),T(L*.78,-2)],n*.8*s,2.8,'gi',bev=1)
        m.poly([(16,0),(15,30),(4,50),(-14,38),(-18,0)],0,4.8,'i2',bev=5); m.poly([(9,8),(9,28),(2,40),(-6,30),(-6,8)],0,6,'q',bev=4,pat=lambda q:np.abs(q[...,0]-1)<1,mat2='gi'); m.pop()
        m.cap((0,-10,s*7),(5+klaue*10,-20-klaue*5,s*8),4,3.2,'dm'); [m.cap((5+klaue*10,-20-klaue*5,s*8),(13+klaue*12,-27-klaue*6,s*8+k*5),2.8,.4,'w') for k in(-1,0,1)]
    for n in range(5): a=(n-2)*.22; m.push((-24,0,0),ry(a)@rz(.08)@rx(pi/2)); m.poly([(0,-6),(-22,-7),(-34,0),(-22,7),(0,6)],0,1.8,'i' if n%2 else 'i2',bev=3); m.pop()
    # großer Kopf mit Gesichtsscheibe
    m.push((26,11,0),rz(.05)); m.ell((0,0,0),(15,15,17),'i'); m.push((9,0,0),ry(pi/2)); m.poly([(-17,9),(-9,15),(0,9),(9,15),(17,9),(16,-7),(6,-14),(0,-11),(-6,-14),(-16,-7)],0,6,'q',bev=6); m.pop()
    for s in(1,-1): m.ell((14,2.4,s*7.6),(4,6.4,6.2),'i2'); m.ell((16.6,2.4,s*7.8),(3,4.6,4.4),'gi'); m.ell((19,2.4,s*7.8),(1.2,2,1.8),'k'); scherbe(m,(-1,11,s*10),21,4,.35,s*.5,'q','gi')
    m.poly([(14,1),(24,-3),(22,-11),(14,-8)],0,3.4,'m',bev=2.6); m.poly([(4,16),(10,12),(16,6),(10,18),(2,24)],0,3,'gi',bev=2); m.pop(); m.pop(); return m
def luminar(**p):
    """Giga-Kolox des Prismas: Bär Beine, Hirsch Rumpf, Chamäleon rechts, Eule links und Kopf, Libelle Schwingen"""
    p={**RIESE,**p}; m=K3(); m.push((0,0,0),rz(p['roll']-.03))
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o*1.1,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s)); m.push(A,R); m.cap((0,0,0),(0,-38,0),10,9,'k'); m.ell((1,-15,0),(14,19,14),'o'); m.push((13,-14,0),ry(pi/2)); m.poly([(-7,10),(7,10),(5,-12),(-5,-12)],0,3,'o2',bev=3); m.poly([(-2,6),(2,6),(0,-8)],2.6,1.6,'go',bev=1); m.pop(); m.pop()
        m.push(B,R2); m.ell((3,0,0),(11,11,11),'o2'); scherbe(m,(10,-2,0),20,5,-.35,0,'q','go'); m.cap((0,-9,0),(0,-36,0),12.4,16,'o',pat=lines(1,8,1.3),mat2='o2'); m.box((14,-22,0),(2.4,10,4),'m',r=1.4); m.box((16,-22,0),(1.4,7,1.6),'go',r=.7); m.pop(); m.push(E); m.poly([(-19,3),(4,8),(24,-3),(28,-13),(-21,-13)],0,15,'o',bev=7); m.box((-2,3,0),(10,4,12),'o2',r=3); [m.cap((23,-6,z),(39,-12,z),4,.5,'w') for z in(-11,0,11)]; m.pop()
    m.box((0,0,0),(14,11,19),'dm',r=4); m.push((13,-3,0),ry(pi/2)); m.poly([(-14,10),(14,10),(9,-9),(0,-22),(-9,-9)],0,5,'r2',bev=5); m.poly([(-6,7),(6,7),(0,-13)],4,3.4,'q',bev=3); m.pop(); [m.push((-1,0,s*21),rx(-s*.35)) and (m.poly([(-13,10),(12,10),(13,-10),(0,-24),(-12,-14)],0,4,'r',bev=5),m.pop()) for s in(1,-1)]; m.cap((0,8,0),(0,24,0),13,15,'k')
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.02-p['lean']))
    m.ell((0,36,0),(22,21,32),'r'); m.push((14,37,0),ry(pi/2)); m.poly([(-31,14),(-14,20),(0,13),(14,20),(31,14),(22,-9),(9,-22),(0,-27),(-9,-22),(-22,-9)],0,10,'r',bev=9); m.poly([(-24,11),(-13,14),(-7,2),(-11,-10),(-19,-5)],8,3.2,'r2',bev=2.4); m.poly([(24,11),(13,14),(7,2),(11,-10),(19,-5)],8,3.2,'r2',bev=2.4)
    # das Prisma in der Brust: fünf Farben um einen weißen Kern
    for i,c in enumerate(('gr','gt','gp','go','gi')): a=pi/2+i*2*pi/5; m.push((0,2,10),rz(a)); m.poly([(4,-3.4),(13,-4.4),(16.4,0),(13,4.4),(4,3.4)],0,3,c,bev=2); m.pop()
    m.poly([(0,9),(6,4),(6,-2),(0,-8),(-6,-2),(-6,4)],12,4.6,'q',bev=4); m.pop()
    m.push((0,44,0),ry(.62)) # Libellenschwingen
    for f in(1,-1):
        for i,(t,L) in enumerate(((.78,112),(.34,104),(-.16,82))):
            c,sn=np.cos(t),np.sin(t); T=lambda x,y,c=c,sn=sn:(f*(x*c-y*sn),x*sn+y*c); m.poly([T(8,5),T(L*.5,13),T(L*.88,12),T(L,3),T(L*.8,-7),T(L*.4,-6),T(8,-4)],-34-i*3,2,'q',bev=3,pat=lambda q,f=f,c=c,sn=sn:(np.abs(np.mod(q[...,0]*f*c+q[...,1]*sn,17)-8)<1)|(np.abs(-q[...,0]*f*sn+q[...,1]*c-2)<.9),mat2='gt'); m.cap((*T(6,4),-33-i*3),(*T(L*.86,12),-33-i*3),2.8,1.4,'t')
    m.pop()
    for s in(1,-1): # Schultern: Kristallgeweih
        m.ell((0,51,s*36),(15,13,13),'r2'); m.push((0,57,s*38),rx(s*.2)); m.poly([(-13,-5),(-9,7),(9,8),(15,-5)],0,11,'r',bev=6); m.pop(); [scherbe(m,(x,60,s*(38+z)),h,5,n,s*k,'q','gr') for x,z,h,n,k in((-4,2,40,.12,.35),(6,5,27,-.35,.55),(-11,-2,26,.6,.2),(4,-6,22,-.2,.05))]
    m.cap((0,52,0),(1,60,0),8,7,'k'); m.push((3,70,0),ry(-.2)); m.ell((0,0,0),(12,12.4,12),'i'); m.push((8,0,0),ry(pi/2)); m.poly([(-13,6),(-7,12),(0,6),(7,12),(13,6),(11,-6),(0,-11),(-11,-6)],0,5,'i2',bev=5); m.pop(); [m.ell((13,2,s*5),(2.6,3,3.8),'gi') for s in(1,-1)]; m.poly([(12,1),(20,-3),(17,-9),(11,-6)],0,3,'m',bev=2.4); [scherbe(m,(-2,8,s*8),24,3.6,.5,s*.45,'q','gi') for s in(1,-1)]; m.poly([(4,11),(12,8),(6,20),(-6,28),(-4,14)],0,2.6,'gi',bev=2); m.pop()
    A=v(0,45,42); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'p2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-2,0),(0,-30,0),11,13,'p',pat=lambda q:np.abs(np.mod(q[...,1]+np.sin(q[...,0]*.3)*3,11)-5)<1,mat2='gp'); m.ell((2,-39,0),(13,13,12),'p'); [m.ell((9,-37,s*10),(5.4,5.4,4.4),'p2') or m.ell((12,-37,s*12.6),(2.6,2.6,2),'gp') for s in(1,-1)]; m.poly([(-6,-32),(-16,-26),(-22,-44),(-12,-50)],0,5,'p2',bev=4); m.poly([(-8,-48),(8,-48),(9,-76),(2,-104),(-6,-80)],0,6,'q',bev=6,pat=lambda q:np.abs(q[...,0]-1)<1.2,mat2='gp'); m.pop()
    A=v(0,45,-42); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'i2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-2,0),(0,-32,0),11,13,'i',pat=lines(1,8,1.4),mat2='i2'); m.box((0,-42,0),(13,10,13),'i2',r=5); [m.cap((x,-50,z),(x*1.3+4,-66,z*1.3),4,.5,'w') for x,z in((-7,-7),(8,-7),(-7,7),(8,7))]; m.push((-12,-22,0)); [m.poly([(2,14-n*9),(-10-n*3,30-n*10),(-22-n*2,40-n*11),(-14,16-n*9),(2,-2-n*9)],(n-1)*1.4,2,'i' if n%2 else 'i2',bev=3) for n in range(3)]; m.pop(); m.pop()
    m.pop(); m.pop(); return m
def umbragor(**p):
    """Umbragor, der Riese ohne Licht: schwarzes Glas um einen leeren weißen Kern"""
    p={**RIESE,**p}; m=K(); m.mats={'x':('#33294f',1.4),'x2':('#1c1630',1.2),'x3':('#0f0c1c',.8),'v':('#5a4a8a',1.3),'g':('#f4f0ff',-1),'g2':('#b06aff',-1),'w':('#e2ebf7',1.3)}; m.names=list(m.mats); m.push((0,0,0),rz(p['roll']-.02)); ad=lambda q:np.abs(np.sin(q[...,1]*.13+q[...,0]*.09)+np.sin(q[...,2]*.16-q[...,1]*.05)*.6)<.055
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.ell((0,-4,0),(12,12,12),'x3'); m.poly([(-13,4),(12,6),(15,-14),(8,-38),(-7,-38),(-13,-18)],0,12,'x',bev=8,pat=ad,mat2='g2'); m.pop()
        m.push(B,R2); m.poly([(-9,6),(8,14),(16,2),(13,-14),(9,-40),(-8,-40),(-13,-12)],0,12,'x2',bev=8,pat=ad,mat2='g2'); scherbe(m,(10,0,0),25,6,-.4,0,'v'); [scherbe(m,(-9,-14-k*10,0),17,4,1.9,0,'x') for k in(0,1)]; m.pop(); m.push(E); m.poly([(-18,4),(3,9),(20,-3),(37,-13),(-20,-13)],0,12,'x',bev=8); [m.poly([(14,-3),(27,-6),(41,-13),(14,-13)],z,4,'v',bev=3) for z in(-9,9)]; m.pop()
    m.box((0,2,0),(13,11,18),'x3',r=4); m.push((12,-2,0),ry(pi/2)); m.poly([(-17,12),(17,12),(8,-12),(0,-32),(-8,-12)],0,6,'v',bev=6); m.pop(); [m.push((-3,2,s*20),rx(-s*.4)) and (m.poly([(-12,10),(10,10),(6,-14),(-4,-38),(-12,-14)],0,4,'x',bev=5),m.pop()) for s in(1,-1)]
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.01-p['lean'])); M=p['maul']
    m.cap((0,2,0),(0,22,0),11,13,'x3'); m.ell((-2,38,0),(20,21,31),'x2'); m.push((13,40,0),ry(pi/2))
    for f in(1,-1): m.poly([(f*8,20),(f*30,17),(f*36,4),(f*22,-12),(f*9,-22),(f*11,-4)],0,11,'x',bev=8,pat=ad,mat2='g2'); m.poly([(f*13,15),(f*28,13),(f*25,2),(f*14,0)],8,3.4,'v',bev=3)
    m.ell((0,-1,3),(11+M*3,17+M*3,8),'g'); m.ell((0,-1,9),(6+M*2,11+M*2,4),'g2') if not M else m.ell((0,-1,9),(4,8,4),'g')
    for a in np.arange(6)*pi/3+.3: m.push((np.cos(a)*(13+M*5),-1+np.sin(a)*(19+M*5),9),rz(a)); m.poly([(-6,0),(0,3.4),(7,0),(0,-3.4)],0,3,'v',bev=2.4); m.pop()
    m.pop()
    # Splitterkranz hinter den Schultern
    m.push((-20,52,0),ry(.45))
    for i in range(9): a=(i-4)*.36; L=(62,44)[i%2]+8*np.cos(a); m.push((0,0,0),rx(-a)@ry(pi/2)); m.poly([(-6,16),(6,16),(8,L*.62),(0,L+16),(-8,L*.62)],0,4,'x' if i%2 else 'v',bev=5,pat=(lambda q:np.abs(q[...,0])<.9) if i%2==0 else None,mat2='g2'); m.pop()
    m.pop()
    for s in(1,-1): m.ell((-1,52,s*37),(15,13,14),'x2'); [scherbe(m,(x,58,s*(38+z)),h,6.4,n,s*k,mt) for x,z,h,n,k,mt in((2,2,34,-.1,.5,'x'),(-8,4,27,.4,.7,'v'),(8,-4,20,-.45,.25,'x2'))]
    m.cap((0,52,0),(3,62,0),8,7,'x3'); m.push((5,72,0),ry(-.2)); m.ell((0,0,0),(11,13,10.4),'x2'); m.push((8,-1,0),ry(pi/2)); m.poly([(-9,9),(0,4),(9,9),(8,-7),(0,-16),(-8,-7)],0,5,'x',bev=5); m.pop(); [m.push((12.4,1,s*4.4),ry(pi/2)@rz(s*.4)) and (m.box((0,0,0),(3.4,1.3,1.8),'g',r=.5),m.pop()) for s in(1,-1)]
    for i in range(5): a=(i-2)*.42; m.push((-1,6,(i-2)*4.4),rx(-a)); m.poly([(-4,0),(4,0),(3,17-abs(i-2)*2),(0,31-abs(i-2)*5),(-4,15)],0,3,'v' if i%2==0 else 'x',bev=3); m.pop()
    m.pop()
    A=v(-1,46,42); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],32,1)); m.push(A,R); m.poly([(-9,3),(9,3),(7,-27),(-7,-27)],0,9,'x2',bev=5); m.pop()
    m.push(B,R2); m.poly([(-10,6),(9,8),(12,-10),(9,-36),(-8,-36),(-12,-12)],0,10,'x',bev=6,pat=ad,mat2='g2'); m.box((2,-40,0),(8,7,8),'x3',r=3); m.poly([(-10,-34),(10,-32),(15,-56),(34,-78),(52,-86),(30,-92),(6,-84),(-8,-62)],0,4.6,'v',bev=7,pat=lambda q:np.abs(q[...,0]*.5+q[...,1]*.12+4.5)<1,mat2='g'); m.pop() # Sichelklinge
    A=v(-1,46,-42); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.poly([(-9,3),(9,3),(7,-27),(-7,-27)],0,9,'x2',bev=5); m.pop()
    m.push(B,R2); m.poly([(-11,6),(10,8),(13,-10),(10,-34),(-9,-34),(-13,-12)],0,11,'x',bev=6,pat=ad,mat2='g2'); m.ell((0,-42,0),(12,11,12),'x2'); [m.cap((np.cos(a)*9,-46,np.sin(a)*9),(np.cos(a)*15+3,-71,np.sin(a)*13),4.4,.4,'v') for a in np.arange(5)*2*pi/5]; m.ell((0,-55,0),(5,5,5),'g2'); m.pop(); m.pop(); m.pop(); return m
# ---------- Gegner
def _g(**k): m=neu(); m.mats.update({'e':('#6a5aa8',.9),'e2':('#2e2658',.7),'z':('#e8f0ff',1.3),'q':('#b8d4ff',1.3),'g':('#ff5ac8',-1),'h':('#7af0ff',-1),'x':('#1c1630',1.),**k}); m.names=list(m.mats); return m
def spinne(t,auf=0):
    """Kristallspinne; auf: duckt sich zum Sprung"""
    m=_g(); y=18-auf*7; m.ell((6,y,0),(11,8,9),'e'); m.ell((-13,y+5,0),(16,13,13),'e2'); [scherbe(m,(x,y+13-abs(x+13)*.2,z),h,4,n,z*.06,'q','g') for x,z,h,n in((-13,0,22,.2),(-6,5,14,-.1),(-20,-4,15,.6),(-17,7,13,.5),(-8,-7,14,0))]
    for s in(1,-1):
        for k in(0,1): m.ell((15-k*2,y+2+k*4,s*(3+k*2)),(2.4,2.4,2.2),'g')
        m.cap((15,y-4,s*3),(20,y-10,s*2),2.2,.4,'z')
        for n in range(4): g=t+n*1.7+(s>0)*pi; x=11-n*6; k=v(x+(1.5-n)*7,y+15+auf*3,s*21); m.cap((x,y,s*7),tuple(k),2.6,2.2,'e'); m.cap(tuple(k),(x+(1.5-n)*12+np.cos(g)*4,max(0,np.sin(g))*5,s*(29+auf*4)),2.4,.5,'q')
    return m
def falter(t,auf=0):
    """Lichtfalter; auf: Flügel gespreizt zum Strahlen"""
    m=_g(fl=('#ffd0f4',.9),fl2=('#a06ae8',.7)); m.push((0,0,0),rz(.35)); m.cap((-14,-8,0),(6,2,0),3,5,'e2'); m.ell((9,3,0),(6,6,6),'e'); [m.ell((12,5,s*3.6),(2.6,2.6,2.2),'h') for s in(1,-1)]
    for s in(1,-1):
        m.cap((12,8,s*2),(22,19,s*8),1,.4,'z'); m.push((2,4,s*3),rx(s*((.55+np.sin(t)*.62)*(1-auf)+auf*1.25)))
        m.poly([(8,0),(20,24),(14,38),(-2,34),(-8,12),(-4,0)],0,1.2,'fl',bev=1.6,pat=lambda q:np.abs(np.hypot(q[...,0]-7,q[...,1]-25)-6)<1.4,mat2='g'); m.poly([(-2,0),(-6,18),(-18,28),(-27,20),(-18,4),(-8,-2)],.4,1.2,'fl2',bev=1.6,pat=lambda q:np.hypot(q[...,0]+15,q[...,1]-17)<3.6,mat2='h'); m.pop()
    m.pop(); return m
def golem(t,auf=0):
    """Prismagolem; auf: -1 Fäuste erhoben, 1 niedergeschmettert"""
    m=_g(); a=max(0,-auf); b=max(0,auf); w=(t!=0); y=-b*7
    for s in(1,-1): g=t+(s>0)*pi; x=np.cos(g)*8*w; m.box((x*.5,16+y*.4,s*12),(8,11,8),'e2',r=3); m.box((x+3,5+max(0,np.sin(g))*5*w,s*13),(12,6,9),'e',r=3)
    m.push((0,34+y,0),rz(a*.18-b*.35)); m.box((0,0,0),(12,8,15),'e2',r=4); m.poly([(-16,2),(-12,34),(4,40),(17,28),(16,4)],0,20,'e',bev=10); m.poly([(2,8),(14,10),(19,22),(10,30),(0,24)],0,12,'q',bev=8); m.ell((17,20,0),(4,6,6),'h')
    [scherbe(m,(x,32,z),h,6,n,z*.04,'q','g') for x,z,h,n in((-6,0,30,.25),(-2,13,24,.1),(-4,-13,25,.2),(-13,6,18,.6),(-13,-7,17,.6))]; m.ell((12,40,0),(10,9,10),'e2'); m.box((19,41,0),(3,2,7),'h',r=1)
    for s in(1,-1): A=v(2,28,s*22); k=v(8+a*2+b*12,14+a*30-b*4,s*31); f=v(18-a*2+b*24,-6+a*68-b*10,s*28); m.ell(tuple(A),(9,9,8),'e2'); m.cap(tuple(A),tuple(k),6.4,6,'e2'); m.cap(tuple(k),tuple(f),7,10,'e'); m.push(tuple(f)); m.ell((0,0,0),(11,11,11),'q',pat=lambda q:np.abs(q[...,0]+q[...,1])<1,mat2='g'); m.pop()
    m.pop(); return m
def linse(t,auf=0):
    """schwebendes Linsenauge; auf: Blende offen"""
    m=_g(); m.ell((0,0,0),(11,13,13),'e2'); m.push((5,0,0),ry(pi/2)); m.ell((0,0,0),(13,13,4),'z'); m.ell((0,0,4),(10,10,4),'q'); m.ell((0,0,7),(3+auf*4.4,3+auf*4.4,2.4),'g'); m.pop()
    for i in range(6): a=i*pi/3+t; r=20-auf*3; m.push((-1,np.cos(a)*r,np.sin(a)*r),rx(a)); m.poly([(-4,-4),(5,-3),(3,9),(-2,12),(-5,5)],0,4,'e' if i%2 else 'q',bev=3); m.pop()
    return m
def wolf(t,auf=0):
    """Splitterwolf; auf: duckt sich zum Satz"""
    m=_g(); y=27-auf*8; w=(t!=0); m.ell((-3,y,0),(21,8.6,8),'e'); m.ell((10,y+1,0),(12,11,9.6),'e2'); [scherbe(m,(14-n*7,y+7,((n%2)*2-1)*2.4),15-abs(n-1.5)*1.6,3.4,.55,((n%2)*2-1)*.18,'q','g') for n in range(6)]; q=v(-22,y+3,0)
    for n in range(4): scherbe(m,tuple(q),16-n*2,4-n*.5,1.25+n*.12,0,'q' if n%2 else 'e'); q=q+v(-8,4-n*.4,0)
    m.cap((15,y+4,0),(25,y+9-auf*3,0),7.4,6,'e2'); m.push((29,y+11-auf*4,0),rz(-.1)); m.ell((0,0,0),(8.4,7,7),'e'); m.poly([(2,4),(12,2),(20,-2),(18,-5),(3,-4)],0,4.4,'q',bev=3); m.push((4,-4,0),rz(-.15-auf*.4)); m.box((6,-1.4,0),(7,1.4,3),'x',r=1); [m.cap((k,0,s*2.4),(k+.6,3.4,s*2.4),1,.2,'z') for k in(6,10) for s in(1,-1)]; m.pop()
    for s in(1,-1): m.ell((5,2.4,s*5),(2.6,2,2),'h'); m.push((-4,5,s*4),rx(s*.25)); m.poly([(-3,0),(4,0),(0,12)],0,2,'e2',bev=2); m.pop()
    m.pop()
    for s in(1,-1):
        for n,x in enumerate((12,-16)): g=t+n*pi*.8+(s>0)*.9; f=v(x+3+np.cos(g)*13*w+auf*(4 if n==0 else -5),max(0,np.sin(g))*9*w,s*8); k=v(x+(3 if n==0 else -7)+np.cos(g)*6*w,y*.45+max(0,np.sin(g))*5*w,s*9); m.cap((x,y-3,s*7),tuple(k),5,3.4,'e'); m.cap(tuple(k),tuple(f+v(0,3,0)),3.2,2.2,'e2'); m.ell(tuple(f+v(2,2,0)),(5,2.4,3.4),'q')
    return m
# ---------- Bauteile
PM={**WM,'pa':('#8a7ad0',.9),'pa2':('#5a4a9c',.7),'pa3':('#2e2560',.5),'ki':('#c8dcff',1.4),'ki2':('#8ab0f0',1.2),'ro_':('#ff8ab8',1.2),'tk':('#7ae8e0',1.2),'gb':('#ffd87a',1.2),'vi':('#b48aff',1.2),'gr_':('#8af0a8',1.2),'li':('#eaf6ff',-1),'li2':('#ff9ae8',-1),'li3':('#7af0ff',-1),'sp':('#a8c0e8',1.6),'ra':('#d8b86a',1.1),'na':('#1a1434',.6)}
BUNT=('ro_','gb','gr_','tk','ki2','vi')
PROPS=['kristallbaum','kristallbaum2','kristallgruppe','kristallgruppe2','lichtblume','lichtplatte','lichtplatte2','splitterplatte','splitterplatte2','spiegelplatte','spiegelplatte2','herzplatte','herzplatte2','spiegel','spiegel2','kronleuchter','lichtbogen','prismasaeule','schwebestein','ruine','regenbogen','kristallfeder','kristallfeder2','laserprisma','zacken','urstein','wolkenspitze','blitzstab']
def prop(n):
    m=Model({**PM}); w=34 if n[-1]=='2' else 48; yaw=.35
    def platte(a,b,c,ex): m.box((0,-6,0),(w,6,15),a,r=2,pat=lambda q:np.mod(q[...,0]+w,23)<1.2,mat2=b); m.box((0,-13,0),(w-7,4,12),b,r=2); m.box((0,-5,15.4),(w-6,1.2,.9),ex,r=.4); [scherbe(m,(x,-14,0),h,6,pi+k,0,c) for x,h,k in((-w*.5,18,.12),(0,27,0),(w*.5,16,-.14))]
    if n[:12]=='kristallbaum':
        F_=('ro_','vi','li2') if n[-1]!='2' else ('tk','ki2','li3'); q=v(0,-4,0); w0=.06
        for i in range(8): e=q+v(np.sin(w0)*13,np.cos(w0)*13,0); m.cap(tuple(q),tuple(e),8-i*.6,7.4-i*.6,'pa2' if i%2 else 'pa3'); q=e; w0+=(.04 if n[-1]!='2' else -.05)
        for a,L in((-.9,30),(.9,30),(-.45,40),(.5,36)): m.cap(tuple(q+v(0,-22+abs(a)*8,0)),tuple(q+v(np.sin(a)*L,np.cos(a)*L-14,0)),3.4,1.6,'pa2')
        R=np.random.default_rng(3 if w==48 else 7)
        for i in range(17): a=(i/16-.5)*3.1; r=26+R.uniform(0,17); scherbe(m,tuple(q+v(np.sin(a)*r,np.cos(a)*r-6,R.uniform(-10,10))),R.uniform(17,30),6.4,-a+R.uniform(-.3,.3),R.uniform(-.4,.4),F_[i%2],F_[2],dreh=R.uniform(0,1.4))
    if n[:14]=='kristallgruppe':
        B=1 if n[-1]!='2' else 1.7; R=np.random.default_rng(4 if B==1 else 9)
        for i in range(7): h=(54-abs(i-3)*11)*B*R.uniform(.8,1.1); scherbe(m,((i-3)*8*B**.6,-2,R.uniform(-7,7)),h,6.6*B**.6,-(i-3)*.21,0,BUNT[(i*(2 if B==1 else 1)+(B>1)*3)%6],'li',dreh=R.uniform(0,1.4))
    if n=='lichtblume':
        for x,h,c in((-16,34,'li2'),(4,52,'li3'),(20,28,'so')): m.cap((x*.6,0,0),(x,h,0),2,1.4,'gn2'); [m.push((x,h,0),ry(a)@rz(-.8)) and (m.poly([(-3,0),(3,0),(4,11),(0,17),(-4,11)],0,1.4,'ki',bev=2),m.pop()) for a in np.arange(5)*2*pi/5]; m.ell((x,h+5,0),(5,6,5),c)
        m.ell((0,0,0),(24,4,12),'pa3')
    if n[:11]=='lichtplatte': platte('ki','ki2','tk','li')
    if n[:14]=='splitterplatte': platte('pa','pa2','vi','li2')
    if n[:13]=='spiegelplatte': platte('sp','pa3','ki2','ra')
    if n[:10]=='herzplatte': platte('pa3','na','ro_','li')
    if n in('spiegel','spiegel2'):
        H_=128 if n=='spiegel' else 92; B=30 if n=='spiegel' else 22; m.box((0,4,0),(B+10,4,12),'ra',r=1.6); S=[(-B,8),(B,8),(B,H_-20),(B*.6,H_-4),(0,H_+4),(-B*.6,H_-4),(-B,H_-20)]; m.poly([(x*1.24,y+(6 if y>40 else -2)) for x,y in S],-3,6,'ra',bev=5); m.poly(S,2,4,'sp',bev=2,pat=lambda q:(np.mod(q[...,0]+q[...,1]*.55,58)<13),mat2='li'); m.ell((0,H_+12,0),(8,8,6),'li2'); [scherbe(m,(s*B*1.05,H_-14,0),20,4,-s*.7,0,'ro_') for s in(1,-1)]; yaw=.22
    if n=='kronleuchter': # hängt von oben
        m.cap((0,0,0),(0,-34,0),1.6,1.6,'ra'); m.ell((0,-38,0),(8,7,8),'ra'); [m.cap((0,-44,0),(np.cos(a)*32,-50,np.sin(a)*18),2.4,2,'ra') or m.ell((np.cos(a)*32,-44,np.sin(a)*18),(3.4,6,3.4),'so2') or scherbe(m,(np.cos(a)*32,-52,np.sin(a)*18),15,3,pi,0,'ki') for a in np.arange(6)*pi/3]; scherbe(m,(0,-46,0),32,6,pi,0,'ki','li2'); yaw=.1
    if n=='lichtbogen':
        for i in range(15): a=pi*(i+.5)/15; m.push((np.cos(a)*62,np.sin(a)*128,0),rz(a+pi/2)@ry(i*.6)); m.box((0,0,0),(8,17,11),BUNT[i%6],r=4); m.pop()
    if n=='prismasaeule': m.box((0,4,0),(20,4,16),'pa2',r=1.4); m.poly([(-12,8),(12,8),(10,112),(-10,112)],0,11,'pa',bev=5,pat=lambda q:np.abs(np.mod(q[...,1]+q[...,0]*.8,24)-12)<1.2,mat2='li2'); m.box((0,115,0),(17,4,15),'ra',r=1.4); m.push((0,122,0),ry(.5)); m.poly([(-17,0),(17,0),(0,32)],0,13,'ki',bev=9); m.pop()
    if n=='schwebestein': m.push((0,66,0)); [m.box((x,0,0),(17,8,14),'pa' if i%2 else 'pa2',r=5) for i,x in enumerate((-20,0,20))]; [scherbe(m,(x,-4,0),h,9,pi+k,0,c) for x,h,k,c in((-18,24,.2,'pa3'),(0,42,0,'pa2'),(18,28,-.15,'pa3'))]; [scherbe(m,(x,6,z),h,5,k,0,c,'li') for x,z,h,k,c in((-14,0,24,.2,'tk'),(-3,4,34,0,'ro_'),(9,-2,26,-.2,'gb'))]; m.pop()
    if n=='ruine':
        for x,h in((-44,96),(0,136),(44,70)): m.box((x,h/2,0),(11,h/2,11),'pa',r=2.4,pat=lambda q:np.mod(q[...,1],27)<1.6,mat2='pa3'); m.push((x,h,0),rz(.3)); m.box((0,0,0),(12,6,11),'pa2',r=3); m.pop()
        m.push((-22,112,0),rz(.32)); m.box((0,0,0),(34,7,13),'pa2',r=2); m.pop(); scherbe(m,(30,0,8),34,8,-.2,0,'vi','li2')
    if n=='regenbogen':
        for j,c in enumerate(BUNT):
            r=112-j*8
            for i in range(22): a=pi*(i+.5)/22; b=pi*(i+1.6)/22; m.cap((np.cos(a)*r,np.sin(a)*r*1.02,0),(np.cos(b)*r,np.sin(b)*r*1.02,0),4.2,4.2,c)
        m.ell((-92,4,0),(34,14,16),'li'); m.ell((92,4,0),(34,14,16),'li'); yaw=0
    if n[:13]=='kristallfeder': h=16 if n[-1]!='2' else 25; m.box((0,3,0),(26,3,15),'pa2',r=2); [m.ell((0,5+k*(h-6)/3,0),(20-k,2.4,12-k),'ki2' if k%2 else 'pa3') for k in range(3)]; m.poly([(-25,h-4),(25,h-4),(19,h+2),(-19,h+2)],0,14,'li3',bev=3); [scherbe(m,(x,0,6),12,3.4,-x*.02,.2,'ro_') for x in(-25,25)]
    if n=='laserprisma': m.box((0,-3,0),(12,4,10),'ra',r=1.6); m.push((0,-22,0),ry(.4)); m.poly([(-19,14),(19,14),(0,-20)],0,13,'ki',bev=8); m.pop(); m.ell((0,-20,11),(6,6,4),'li2'); yaw=.2
    if n=='zacken': [scherbe(m,(x,-4,z),h,6.4,-x*.022,0,c,'li') for x,z,h,c in((-15,4,38,'ro_'),(-5,-3,58,'vi'),(6,3,64,'ki'),(16,-2,42,'tk'))]
    if n=='urstein':
        m.box((0,7,0),(64,7,22),'pa2',r=3); m.box((0,18,0),(50,5,18),'ra',r=2)
        for i in range(9): x=(i-4)*11; scherbe(m,(x,20,(i%3-1)*7),(118-abs(i-4)*22),10,-(i-4)*.12,0,'ki' if i%2==0 else BUNT[i%6],'li',dreh=i*.5)
    if n=='wolkenspitze': [m.ell((x,y,z),(r*1.5,r,r),c) for x,y,z,r,c in((-34,14,0,19,'pa'),(0,24,0,27,'ki2'),(34,15,2,20,'pa'),(-14,10,8,17,'ki'),(18,9,9,16,'ki'))]
    if n=='blitzstab': m.box((0,4,0),(15,4,12),'pa3',r=1.4); m.cap((0,6,0),(0,108,0),4,2.4,'ra'); [m.ell((0,30+k*24,0),(9-k*1.4,3,9-k*1.4),'pa2') for k in range(3)]; m.ell((0,114,0),(8,8,8),'li3'); [scherbe(m,(0,116,0),24,3,a,0,'ki') for a in(-.7,0,.7)]
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten(OUT,n):
    """11 Scherbenhain, 12 Himmelsbrücken, 13 Spiegelsaal, 14 Farbensturm, 15 Herz des Prismas"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    st={11:['#141040','#3a2a7a','#8a4a9a','#e88aa8','#ffd0b8'],12:['#2a6ac0','#5aa8e0','#a0dcf0','#ffe0f0','#ffc8d8'],13:['#0a0c24','#1a1e4a','#34386e','#5a4a86','#8a5a90'],14:['#0c0a24','#2a1450','#5a1e6a','#a03a6a','#e06a5a'],15:['#ffffff','#e8e4ff','#c4b0f4','#8a6ad8','#4a2e98']}[n]
    c=kulisse.verlauf(480,270,st); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(90+n); U=lambda a,b:float(R.uniform(a,b)); BF=[rgb(q) for q in('#ff6a7a','#ffb04a','#ffe86a','#6ae89a','#5ac8ff','#a87aff')]
    if n in(11,14):
        for i in range(90): a,b=int(U(0,478)),int(U(0,170)); c[b:b+1+(i%7==0),a:a+1+(i%7==0)]=[255,250,255] if i%3 else [255,190,230]
    if n==11: # Nordlicht
        for i in range(5): f=46+i*15+18*np.sin(x*.012+i*.7)+7*np.sin(x*.035+i); g=np.clip(1-np.abs(y-f)/(12+i),0,1); g=np.floor(g*4+by)/4; c=c+g[...,None]*(BF[(i*2+3)%6]-90)*.34
    if n==12: # Regenbogen und Wolken
        d=np.hypot(x-330,(y-250)); 
        for i,f in enumerate(BF): g=np.floor(np.clip(1-np.abs(d-216+i*8)/6,0,1)*3+by)/3; c=c*(1-g[...,None]*.42)+f*g[...,None]*.42
        for cx,cy,L in((70,60,60),(200,96,44),(400,46,54),(330,130,70),(110,150,80)): 
            for k in range(6): g=np.hypot((x-cx-(k-2.5)*L*.3)/1.7,y-cy-3*np.sin(k*2.))<L*.2*(1-abs(k-2.5)*.17); c=np.where(g[...,None],c*.3+np.array([255,250,255],F)*.7,c)
    if n==13:
        for i,(sx,sy) in enumerate(((80,60),(240,40),(400,70),(160,130),(330,120))): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.2)/80,0,1)*4+by)/4; c+=g[...,None]*np.array([44,34,74],F)
    if n==14: # Farbwirbel
        a=np.arctan2(y-90,x-250); d=np.hypot(x-250,(y-90)*1.6); w=np.sin(a*3+d*.045); g=np.floor(np.clip(w,0,1)*np.clip(1-d/330,0,1)*4+by)/4; k=((a+d*.02)/(2*pi)*6).astype(int)%6; c+=g[...,None]*(np.stack(BF)[k]-60)*.42; c=np.where((d<20)[...,None],np.array([255,245,255],F),c)
    if n==15: # weißes Licht in der Mitte, Farben fächern nach außen
        a=np.arctan2(y-96,x-240); d=np.hypot(x-240,y-96); k=np.floor((a+pi)/(2*pi)*24).astype(int)%6; g=np.floor(np.clip((d-46)/260,0,1)*np.clip(1.5-d/300,0,1)*5+by)/5; c=c*(1-g[...,None]*.5)+np.stack(BF)[k]*g[...,None]*.5; c=np.where((d<44)[...,None],np.array([255,255,255],F),c)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+f'himmel{n}.png')
    tint={11:('#7a5ab0','#3a2a6a'),12:('#a8c8f0','#7a9ad8'),13:('#4a4a86','#26264e'),14:('#6a2a6a','#38163e'),15:('#b8a4ec','#7a5ac0')}[n]
    def ding(e,i):
        a=rgb(tint[e]); t=(.6,.48)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in PM.items()}); B=1 if e else .8
        def insel(b,y0): [m.box((x*b,y0,0),(b*.42,7*B,16),'pa' if j%2 else 'pa2',r=4) for j,x in enumerate((-.6,0,.6))]; [scherbe(m,(x*b,y0-3,0),h*B,b*.24,pi+k,0,'pa3' if j%2 else 'pa2') for j,(x,h,k) in enumerate(((-.62,30,.2),(0,56,0),(.6,36,-.18)))]
        if n==11:
            if i%3==0 and e: q=v(0,-8,0); [m.cap((0,-8+j*15,0),(np.sin(j)*3,8+j*15,0),8-j,7-j,'pa3') for j in range(5)]; [scherbe(m,(np.sin(b)*22,66+np.cos(b)*20,U(-6,6)),U(26,40),8,-b,0,('ro_','vi','tk')[i%3 if j%2 else (i+1)%3]) for j,b in enumerate(np.linspace(-1.5,1.5,9))]
            else: [scherbe(m,(U(-40,40),-8,U(-10,10)),U(50,150)*B,U(9,16)*B,U(-.3,.3),0,BUNT[int(U(0,6))],'li',dreh=U(0,1.4)) for j in range(4)]
        if n==12: b=U(36,60)*B; yy=U(60,130); insel(b,yy); h=U(24,60)*B; m.box((U(-14,14),yy+h/2,0),(9*B,h/2,8),'ki',r=2,pat=lambda q:np.mod(q[...,1],14)<2,mat2='ki2'); m.poly([(-14*B,yy+h),(14*B,yy+h),(0,yy+h+22*B)],0,10,'ro_' if i%2 else 'tk',bev=8); [scherbe(m,(U(-b*.8,b*.8),yy+4,8),U(12,26)*B,4,U(-.2,.2),0,BUNT[(i+j)%6]) for j in range(3)]
        if n==13:
            h=U(120,165)*B; b=U(20,30)*B; m.box((0,h*.5,-4),(b+7,h*.5+6,5),'ra',r=2); m.box((0,h*.5,2),(b,h*.5-2,3),'sp',r=1,pat=lambda q:np.mod(q[...,0]+q[...,1]*.5,46)<11,mat2='li'); m.poly([(-b-8,h+4),(b+8,h+4),(0,h+24)],0,6,'ra',bev=4); m.box((b+22,h*.4,0),(7,h*.4+8,7),'pa2',r=2)
        if n==14: b=U(26,52)*B; yy=U(40,140); m.push((0,yy,0),rz(U(-.35,.35))); insel(b,0); [scherbe(m,(U(-b*.7,b*.7),4,0),U(26,64)*B,7*B,U(-.4,.4),0,BUNT[(i+j*2)%6],'li') for j in range(3)]; m.pop()
        if n==15: [scherbe(m,((j-2)*17*B,-8,U(-8,8)),(U(120,175)-abs(j-2)*34)*B,12*B,-(j-2)*.09,0,'ki' if j%2==0 else BUNT[(i+j)%6],'li',dreh=U(0,1.2)) for j in range(5)]
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,11),('mitte',205,8))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.3,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,30)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}{n}')
    m=Model({**PM}); A,B,D,E={11:('pa','pa2','pa3','li2'),12:('ki','ki2','pa','li'),13:('sp','pa2','pa3','ra'),14:('pa2','pa3','na','li2'),15:('ki','vi','pa2','li')}[n]
    [m.box((i*40+20,-5,0),(19.5,5,13),A if i%(2 if n==13 else 3) else B,r=1.4,pat=(lambda q,i=i:np.abs(np.abs(q[...,0]-i*40-20)*.7+np.abs(q[...,2])-8)<.9) if i%3==0 else None,mat2=E) for i in range(12)]
    for j in range(3):
        for i in range(-1,14): X=i*40+(20 if j%2 else 0)+10; m.push((X+10,-17-j*13,4)); m.poly([(-19,5),(19,5),(14,-5),(0,-10),(-14,-5)],0,9,(B,D,D)[j],bev=5); m.pop(); m.box((X-10,-17-j*13,0),(19,7,8),D,r=2)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,f'boden{n}')
def prismatisch(OUT,k):
    """Fahle Figuren für das Prisma umfärben: Blaugrau wird Glas in Violett und Weiß, Rot wird Magenta"""
    im=Image.open(OUT+k+'.png').convert('RGBA'); a=np.array(im).astype(F); r,g,b=a[...,0],a[...,1],a[...,2]; t=(.35*r+.5*g+.15*b)[...,None]/255; blau=b>=r*.98
    P0,P1,P2=np.array([22,12,48]),np.array([126,100,206]),np.array([238,244,255]); neu_=np.where(t<.5,P0+(P1-P0)*t*2,P1+(P2-P1)*(t-.5)*2); rot=(r>g*1.5)&(r>140); glut=np.stack([r,g*.55+60,np.clip(b*.5+170,0,255)],-1)
    a[...,:3]=np.where(rot[...,None],glut,np.where(blau[...,None],neu_,a[...,:3]*.4+neu_*.6)); Image.fromarray(np.clip(a,0,255).astype(np.uint8)).quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'_p.png')
