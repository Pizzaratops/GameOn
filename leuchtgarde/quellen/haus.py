"""Region 5, das Haus: Kukkorax, der Kuckuck aus der Wanduhr, lebende Möbel, Bauteile und das Wohnzimmer in Schublade 21."""
from amt import *
from amt import _m
import amt
AM.update({'tp':('#5a3f5c',.2),'tp2':('#3e2a46',.15),'sf':('#9a3c4a',.25),'sf2':('#6a2436',.2),'lk':('#fff0c4',-1),'nl':('#8ab4ff',-1),'hz':('#8a5636',.45),'hz2':('#5c3626',.35),'hz3':('#36202a',.25),'gd':('#e0ac4c',1.2),'gd2':('#946024',.9),'ww':('#efe8e0',.3),'ww2':('#b8b0c0',.25),'gr':('#4a7a5a',.3)})
def kuckuck(lauf=0,hieb=0,neig=0,flug=0,schlag=0,befallen=False):
    """Kukkorax: Leib aus Schnitzholz, Zifferblatt in der Brust, Flügel aus Schindeln. hieb: -1 Kopf zurück, 1 Schnabel vorn unten; flug: Beine angezogen, Flügel offen"""
    m=K(); g=befallen; m.mats={**MATS,'h1':('#7a6a62' if g else '#d8303c',.45),'h2':('#4c4048' if g else '#8a1830',.4),'h3':('#2c242e' if g else '#4c1026',.3),'fd':('#a08c78' if g else '#ffb84a',.4),'zb':('#d8ccb4' if g else '#fff6e0',.2),'gd':('#c89a4a' if g else '#ffd06a',1.2),'gd2':('#7c5a2c',.9),'au':('#ff5a3a' if g else '#fff6c0',-1),'zg':('#c0242e' if g else '#ff8a3a',-1),'ti':('#14162c',.5),'wx':('#c0242e',1.2),'pp':('#efe4c8',.1)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); m.push((0,0,0),rz(neig-b*.16+a*.1))
    m.ell((0,0,0),(23,20,18),'h1'); m.ell((-15,1,0),(17,14.6,14),'h2')
    for n in range(4): m.push((-6-n*7,14-n*2.4,0),rz(.35)); m.box((0,0,0),(6.4,2,13-n*1.8),'h2' if n%2 else 'fd',r=1.2); m.pop() # Dachschindeln auf dem Rücken
    # Zifferblatt: dreizehn Striche, die Zeiger gehen rückwärts
    m.push((17,1,0),ry(pi/2)); m.ell((0,0,0),(15.4,15.4,7),'gd'); m.ell((0,0,2.4),(12.8,12.8,6.4),'zb'); [m.push((np.sin(w)*10,np.cos(w)*10,8),rz(-w)) and (m.box((0,0,0),(.5,1.3,1.6),'ti',r=.2),m.pop()) for w in np.arange(13)*2*pi/13]; m.push((0,0,9.4),rz(lauf+hieb*1.2)); m.box((0,4,0),(1,4.6,.8),'zg',r=.4); m.pop(); m.push((0,0,9.6),rz(lauf*.3-1.9)); m.box((0,3,0),(1.3,3.4,.8),'zg',r=.4); m.pop(); m.ell((0,0,9.6),(1.8,1.8,1.4),'gd'); m.pop()
    # Hals und Kopf
    H=v(27+b*17-a*10,24-b*20+a*6,0); m.cap((12,12,0),tuple(H-v(3,2,0)),11,9,'h1',pat=lines(1,7,1.4),mat2='h2'); m.push(tuple(H),rz(-b*.55+a*.4)); m.ell((0,2,0),(12,11,11),'h1'); m.poly([(8,6),(20,3),(34,-3),(21,-3),(8,-3)],0,4.6,'gd',bev=3.4)
    m.push((8,-3,0),rz(-.12-.6*max(a*.5,b*.4))); m.poly([(0,1),(20,1),(15,-3.4),(0,-4)],0,3.8,'gd2',bev=2.6); m.pop()
    for s in(1,-1): m.ell((6,5,s*7.6),(4.6,4.8,3.6),'gd'); m.ell((7,5,s*9.4),(3.2,3.4,2.4),'au'); m.push((5,10,s*7.4),rz(-.3)@rx(s*.3)); m.box((0,0,0),(6,1.5,2),'h3',r=.8); m.pop()
    for i,(l,w) in enumerate(((22,.1),(27,.5),(24,.9),(17,1.3))): m.push((-2-i*2,9,0),rz(w)); m.poly([(-3.4,0),(3.4,0),(4.4,l*.6),(0,l),(-4,l*.62)],0,2.6,'fd' if i%2 else 'h2',bev=2.2); m.pop() # Kamm
    m.pop()
    # Schwanz aus Lindenblättern
    for n in range(5): u=(n-2); m.push((-27,4,u*2.4),rz(1.1+u*.16)@ry(u*.24)); m.poly([(-4,0),(4,0),(8,20),(6,34),(0,42),(-6,34),(-8,20)],0,2.2,'h1' if n%2 else 'fd',bev=2.6,pat=lambda q:np.abs(q[...,0])<.8,mat2='h3'); m.pop()
    # Flügel
    for s in(1,-1):
        w=flug*(1.15+schlag*.75)+(1-flug)*(.12+a*.35); m.push((-2,9,s*15),rx(s*(pi*.94-w*1.25))@rz(-.1+.2*flug))
        for k in range(5): m.push((9-k*6,2+k*1.2,(k-2)*1.2)); m.push((0,0,0),rz(.1+k*.1)); m.poly([(-5,0),(5,0),(6,24+flug*14-k*1.6),(0,33+flug*22-k*2.4),(-6,24+flug*14-k*1.6)],0,2,'h2' if k%2 else 'h1',bev=2.2,pat=lambda q:np.mod(q[...,1],9)<1.3,mat2='h3'); m.poly([(-4,26+flug*17-k*2),(4,26+flug*17-k*2),(0,34+flug*22-k*2.4)],0,2.6,'fd',bev=1.6); m.pop(); m.pop()
        m.box((0,4,0),(15,6,3.4),'gd',r=2.4); m.pop()
    # Beine: Ketten und Tannenzapfen
    for s in(1,-1):
        t=lauf+(s>0)*pi; o=(lauf!=0)*(1-flug); f=v(4+np.cos(t)*14*o-flug*16+b*3,-38+max(0,np.sin(t))*11*o+flug*13,s*9.4); k=v(-3+np.cos(t)*4*o-flug*8,-23+flug*6,s*10.4); m.cap((0,-10,s*8),tuple(k),7,5.4,'h2'); m.cap(tuple(k),tuple(f),3.4,3,'gd',pat=lines(1,4,1.4),mat2='gd2'); m.ell(tuple(k),(4.8,)*3,'gd'); [m.cap(tuple(f),tuple(f+v(x,-2.4+flug*-5,z)),2.6,.6,'gd2') for x,z in((13,0),(10,6),(10,-6),(-9,0))]
        z=v(-13,-19-3*np.sin(t)*o,s*15); m.cap((-10,-6,s*14),tuple(z),1,1,'gd'); m.ell(tuple(z-v(0,7,0)),(4.8,8.4,4.8),'h3',pat=lambda q:np.mod(q[...,1]+np.abs(q[...,0])*.8,3.4)<1,mat2='gd2')
    if g: m.push((-6,6,17.4),rx(-.2)); m.ell((0,0,0),(7,7,2.4),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-4)<.7,mat2='ti'); m.box((2,-10,-.4),(3.4,7,.8),'pp',r=.4); m.pop()
    m.pop(); return m
def stuhl(t,auf=0):
    """Ein Stuhl, der sich aufbäumt wie ein Pferd; auf: -1 aufgebäumt, 1 im Stoß"""
    m=_m(); w=(t!=0); a=max(0,-auf); b=max(0,auf); m.push((-10*a,0,0),rz(a*.55-b*.22)); m.push((0,3*abs(np.sin(t))*w,0))
    for x,ph in((15,0),(-15,pi)):
        for s in(1,-1): g=t+ph+(s>0)*pi*.5; f=v(x+np.cos(g)*8*w+(a*12+b*12)*(x>0)-b*8*(x<0),max(0,np.sin(g))*7*w+a*(x>0)*11,s*11); m.cap((x,27,s*11),tuple((v(x,27,s*11)+f)/2+v(2,0,0)),3.4,2.8,'hz'); m.cap(tuple((v(x,27,s*11)+f)/2+v(2,0,0)),tuple(f),2.8,2.2,'hz2'); m.ell(tuple(f+v(1,0,0)),(3.6,2.4,3),'gd')
    m.box((0,29,0),(20,3.4,14.6),'hz',r=1.6); m.box((1,34,0),(18,3.6,13),'sf',r=2.6); [m.cap((-16,30,s*12),(-22,72,s*12),2.8,2.4,'hz') for s in(1,-1)]; m.push((-21,60,0),rz(.12)); m.box((0,0,0),(2.4,15,11.4),'sf',r=2.2); m.box((0,16,0),(3,4,14),'hz2',r=2); m.ell((0,21,0),(3,4,4),'gd'); [m.ell((2.6,3,s*4.6),(1.6,3,2.6),'rt') for s in(1,-1)]; [m.cap((2.4,-6,z),(3.6,-9.6,z),1.2,.3,'ww') for z in(-6,-3,0,3,6)]; m.pop()
    m.pop(); m.pop(); return m
def gabel(t,auf=0):
    """Fliegendes Besteck: eine Gabel mit Flügeln aus Servietten; auf: 1 waagrecht im Stich"""
    m=_m(); m.push((0,26,0),rz(-auf*1.45+.08*np.sin(t))); m.cap((0,-24,0),(0,4,0),3.2,2.2,'ww'); m.ell((0,-25,0),(4.4,5,3),'gd'); m.poly([(-3,3),(3,3),(9,12),(9,20),(-9,20),(-9,12)],0,2.4,'ww',bev=2,pat=lambda q:np.abs(q[...,1]-14)<.7,mat2='ww2'); [m.cap((x,18,0),(x*1.05,38,0),1.7,.6,'ww') for x in(-7.4,-2.5,2.5,7.4)]; [m.ell((s*3.8,12,2.6),(2.3,2.6,1.4),'rt') for s in(1,-1)]; [m.ell((s*3.8,12,-2.6),(2.3,2.6,1.4),'rt') for s in(1,-1)]
    for s in(1,-1): m.push((s*2,-2,-1.5),rz(s*(.25+np.sin(t)*.5*(1-auf*.6)))@ry(s*.3)); m.poly([(0,-4),(0,4),(s*13,11),(s*25,8),(s*21,1),(s*27,-7),(s*12,-9)],0,1,'pp',bev=1,pat=lambda q:(np.mod(q[...,0],7)<1.4)|(np.mod(q[...,1],7)<1.4),mat2='sf'); m.pop()
    m.pop(); return m
def lampe(t,auf=0):
    """Stehlampe auf einem Bein; auf: beugt sich vor und blendet"""
    m=_m(); h=abs(np.sin(t))*9*(t!=0); o=max(0,auf); m.push((0,h,0)); m.box((0,3,0),(12,3,10),'gd2',r=1.6); [m.cap((x,4,z),(x*1.5,0,z*1.5),2.2,1.6,'gd') for x,z in((8,0),(-6,6),(-6,-6))]; p=v(-3-o*3,38-o*3,0); q=v(4+o*12,70-o*8,0); m.cap((0,4,0),tuple(p),2.6,2.4,'gd'); m.ell(tuple(p),(3.6,)*3,'gd2'); m.cap(tuple(p),tuple(q),2.4,2.2,'gd'); m.push(tuple(q),rz(-.1+o*.95)); m.poly([(-17,-9),(17,-9),(9,13),(-9,13)],0,14,'sf',bev=6,pat=lambda k:np.mod(k[...,0]+k[...,2]*.4,6)<1.2,mat2='sf2'); m.box((0,-10,0),(17.6,1.6,14.6),'gd',r=1); m.ell((0,-11,0),(10,5+o*3,9),'lk'); m.box((0,14,0),(8,1.4,7),'gd',r=1); m.ell((0,-12.6-o*2,0),(3,3,3),'rt'); m.pop(); m.cap((9+o*6,58-o*8,8),(9+o*6,46-o*8,8),.6,.6,'pp3'); m.ell((9+o*6,45-o*8,8),(1.8,1.8,1.8),'gd'); m.pop(); return m
# ---------- Bauteile
PROPS=['standuhr','kommode','bett','sessel','bilder','bilder2','esstisch','fensterh','herd','garderobe','treppe','puppenhaus','pendelbrett','brett','brett2','gewicht','kuckuckstuer','vogel']
ALLE=amt.PROPS+PROPS
def prop(n):
    if n not in PROPS: return amt.prop(n)
    m=_m(); yaw=.3; R=np.random.default_rng(sum(map(ord,n)))
    if n=='standuhr': m.box((0,7,0),(21,7,13),'hz2',r=2); m.box((0,62,0),(16,50,10),'hz',r=2); m.box((0,58,10),(10,38,1.6),'ti',r=1); m.cap((0,94,10),(4,40,11),.9,.9,'gd'); m.ell((4.4,36,11.6),(7,7,2),'gd'); m.box((0,128,0),(22,22,13),'hz',r=2.4); m.ell((0,128,12.6),(17,17,3),'gd'); m.ell((0,128,14),(14,14,3),'pp'); [m.push((np.sin(a)*11,128+np.cos(a)*11,17),rz(-a)) and (m.box((0,0,0),(.8,2,.7),'ti',r=.3),m.pop()) for a in np.arange(13)*2*pi/13]; m.push((0,128,17.6),rz(.5)); m.box((0,4,0),(1,5.6,.6),'wx',r=.3); m.pop(); m.poly([(-25,150),(25,150),(12,160),(0,170),(-12,160)],0,12,'hz2',bev=4); m.ell((0,171,0),(4,5,4),'gd')
    if n=='kommode': m.box((0,34,0),(36,30,14),'hz',r=2); [m.box((0,17+i*18,14),(32,7.6,1.6),'hz2',r=1) for i in range(3)]; [m.ell((x,17+i*18,16.6),(2.2,2.2,1.6),'gd') for i in range(3) for x in(-16,16)]; m.box((0,65,0),(39,2.4,16),'hz2',r=1); [m.box((x,3,0),(3,4,10),'hz3',r=1) for x in(-30,30)]; m.box((-18,80,0),(9,12,2),'gd',r=1); m.box((-18,80,2),(7,10,.8),'ti',r=.4); m.ell((-18,82,3),(3,3.6,.6),'pp2'); m.box((-18,75,3),(4.6,3,.6),'wx',r=.6); m.cap((14,67,0),(14,78,0),6,4,'nl'); [m.cap((14,78,0),(14+x,96+abs(x)*-.4,z),.8,.6,'gr') or m.ell((14+x,98-abs(x)*.4,z),(4,4,4),c) for x,z,c in((-9,0,'sf'),(0,3,'gelb'),(9,0,'sf'))]
    if n=='bett': m.box((0,17,0),(52,5,18),'hz',r=2); [m.box((x,h/2,0),(3,h/2,19),'hz2',r=1.4) for x,h in((-52,56),(52,36))]; [m.ell((x,h+3,z),(4,4,4),'gd') for x,h in((-52,56),(52,36)) for z in(-15,15)]; m.box((0,26,0),(48,6,17),'ww',r=4); m.box((12,31,0),(37,5,18.4),'sf',r=4,pat=lambda q:(np.mod(q[...,0],12)<1.4)|(np.mod(q[...,2]+20,12)<1.4),mat2='sf2'); m.box((-36,35,0),(11,5,14),'ww',r=4.4); m.ell((-24,36,0),(9,6,10),'hz3'); m.ell((12,38,0),(24,6,12),'sf') # jemand liegt darin
    if n=='sessel': m.box((0,20,0),(24,10,17),'sf',r=5); m.push((0,46,-10),rx(-.12)); m.box((0,0,0),(25,26,6),'sf',r=6); [m.ell((x,y,6),(1.6,1.6,1),'gd') for x in(-12,0,12) for y in(-6,8)]; m.pop(); [m.box((x,28,2),(6,14,17),'sf2',r=5) for x in(-26,26)]; [m.cap((x,8,z),(x,0,z),3,2,'gd2') for x in(-22,22) for z in(-10,12)]; m.box((2,33,4),(14,2,11),'pp',r=.8); m.box((2,35,4),(11,.8,8),'ti',r=.3)
    if n[:6]=='bilder': # dieselben sechs Kinder, in jedem Rahmen etwas älter
        for i,(x,y,a,b) in enumerate(((-34,110,13,17),(-2,122,15,12),(32,108,12,16),(-8,90,11,13)) if n=='bilder' else ((-20,118,20,15),(20,104,12,18),(-24,88,11,11))): m.push((x,y,0),rz(R.uniform(-.09,.09))); m.box((0,0,0),(a,b,2),'gd' if i%2 else 'hz2',r=1.2); m.box((0,0,1.8),(a-2.6,b-2.6,.8),('nl','pp2','tp')[i%3],r=.3); k=max(1,int(a/6)); [m.ell(((j-(k-1)/2)*8,1,3),(3,3.4,.8),'pp') or m.box(((j-(k-1)/2)*8,-6,3),(3.6,4.6,.7),('kr1','kr2','kr3','kr4')[(i+j)%4],r=1) for j in range(k)]; m.pop()
        yaw=.08
    if n=='esstisch': # zehn Teller
        m.box((0,40,0),(60,3,18),'hz',r=1.4); m.box((0,43,2),(56,1,17),'ww',r=.6); [m.box((x,20,z),(3.4,20,3.4),'hz2',r=1.2) for x in(-52,52) for z in(-12,12)]; [m.ell((-46+i*10.2,46,3+(i%2)*7),(5.6,1.4,5),'pp') or m.ell((-46+i*10.2,46.8,3+(i%2)*7),(3.8,1.2,3.4),'wx' if i==9 else 'nl') for i in range(10)]; m.box((0,37,19),(56,6,1),'ww',r=.6,pat=lambda q:np.mod(q[...,0],10)<5,mat2='sf'); m.cap((0,46,-8),(0,52,-8),9,11,'gd2'); m.ell((0,57,-8),(10,4,9),'gd')
    if n=='fensterh': m.box((0,86,-2),(34,48,3),'hz2',r=1.6); m.box((0,86,1),(29,43,1),'nl',r=.4); m.ell((9,102,1.4),(10,10,1.4),'lk'); m.ell((9,102,2.4),(3,4.4,1),'ti'); m.box((0,86,3),(1.6,43,1.4),'hz',r=.4); m.box((0,86,3),(29,1.6,1.4),'hz',r=.4); [m.poly([(s*22,136),(s*42,136),(s*44,34),(s*30,34),(s*34,86)],5,3,'sf',bev=2.6,pat=lambda q:np.mod(q[...,0],6)<1.4,mat2='sf2') for s in(1,-1)]; m.cap((-47,137,5),(47,137,5),2,2,'gd'); yaw=.1
    if n=='herd': m.box((0,26,0),(30,26,16),'bl3',r=3); m.box((0,22,16),(18,13,1.6),'ti',r=1.4); m.box((0,20,17.4),(12,6,.8),'gelb',r=2); [m.ell((x,44,16.4),(2.4,2.4,1.6),'gd') for x in(-20,-10,10,20)]; m.box((0,53,0),(33,2,18),'bl',r=1); m.cap((-10,55,0),(-10,71,0),12,12.6,'gd2'); m.ell((-10,72,0),(13.4,3,12),'gd'); m.ell((-10,76,0),(2.6,2.6,2.6),'ti'); m.cap((22,54,-8),(22,150,-8),5,5,'bl3',pat=lambda q:np.mod(q[...,1],26)<3,mat2='gd2'); [m.ell((-10+3*np.sin(i),84+i*8,2),(5-i*.6,4,4),'ww2') for i in range(4)]
    if n=='garderobe': m.box((0,66,0),(44,4,3),'hz2',r=1.4); m.box((0,92,-1),(44,3,3),'hz',r=1.4); [m.cap((x,66,3),(x,72,9),1.6,1.6,'gd') for x in(-34,-17,0,17,34)]; [m.poly([(x-7,64),(x+7,64),(x+10,22+R.uniform(0,10)),(x-10,20+R.uniform(0,10))],8,5,c,bev=4,pat=lambda q,x=x:np.abs(q[...,0]-x)<.8,mat2='ti') for x,c in((-34,'kr1'),(-17,'kr2'),(0,'kr3'),(17,'kr4'),(34,'kr5'))]; [m.ell((x,97,0),(8,2,7),'ti') or m.box((x,102,0),(5,5,5),'ti',r=1.6) for x in(-26,18)]; [m.box((x,3,6),(4,3,8),'hz3',r=1.6) for x in(-36,-27,-10,-1,16,25)] # fünf Kindermäntel
    if n=='treppe': [m.box((-34+i*14,8+i*11,0),(8,3,17),'hz',r=.8) or m.box((-34+i*14,4+i*5.5,-1),(7,4+i*5.5,15),'tp2',r=.6) for i in range(7)]; [m.cap((-34+i*14,10+i*11,15),(-34+i*14,38+i*11,15),1.3,1.3,'ww') for i in range(7)]; m.cap((-40,34,15),(58,112,15),2.6,2.6,'hz2'); m.ell((-41,35,15),(4,4,4),'gd'); yaw=.15
    if n=='puppenhaus': m.box((0,20,0),(34,3,14),'hz2',r=1); [m.box((x,10,z),(2,10,2),'hz2',r=.6) for x in(-28,28) for z in(-9,9)]; m.box((0,46,0),(30,24,12),'tp',r=1); [m.box((x,y,12),(12,9.4,1),'lk' if (x>0)==(y>45) else 'ti',r=.5) for x in(-14,14) for y in(34,57)]; [m.box((x,30,13.4),(1.6,4,.6),c,r=.6) for x,c in((-20,'kr1'),(-15,'kr2'),(-10,'kr3'),(9,'kr4'),(14,'kr5'))]; m.poly([(-36,68),(36,68),(0,94)],0,14,'sf',bev=4,pat=lines(1,6,1.2),mat2='sf2'); m.box((16,84,0),(4,10,4),'hz2',r=1) # das Haus im Haus
    if n=='pendelbrett': m.box((0,-4,0),(34,4,15),'hz',r=2); m.box((0,-9,0),(28,2,12),'gd2',r=1); m.ell((0,-13,0),(9,6,8),'gd'); [m.cap((x,0,0),(0,56,0),1.4,1.2,'gd') for x in(-26,26)]; m.ell((0,57,0),(4.6,4.6,4),'gd'); yaw=.12
    if n[:5]=='brett': w=48 if n=='brett' else 34; m.box((0,-3,0),(w,3,14),'hz',r=1.4); m.box((0,-8,0),(w-3,2.2,11),'hz2',r=1); [m.push((x,-10,6),ry(0)) and (m.poly([(-3,0),(3,0),(2,-14),(-2,-9)],0,2,'gd',bev=1.4),m.pop()) for x in(8-w,w-8)]; yaw=.12
    if n=='gewicht': m.ell((0,16,0),(12,17,12),'hz3',pat=lambda q:np.mod(q[...,1]+np.abs(q[...,0])*.8,7)<1.8,mat2='gd2'); m.ell((0,33,0),(7,4,7),'gd'); m.cap((0,34,0),(0,42,0),2,2,'gd'); yaw=.2
    if n=='kuckuckstuer': m.box((0,20,0),(17,20,8),'hz',r=2); m.box((0,20,8),(12,15,1),'ti',r=.6); [m.push((s*12,20,9),ry(s*.95)) and (m.box((-s*6,0,0),(6,14.6,1.2),'sf',r=.6),m.pop()) for s in(1,-1)]; m.poly([(-22,38),(22,38),(0,56)],0,10,'hz2',bev=3); m.ell((0,46,10),(3,3,2),'gd'); yaw=.1
    if n=='vogel': m.ell((0,12,0),(11,8.4,8),'sf'); m.ell((9,18,0),(7,6.6,6.4),'sf'); m.poly([(13,20),(26,16),(13,14)],0,3,'gd',bev=2); [m.ell((11,20,s*4.6),(2.2,2.4,1.8),'lk') for s in(1,-1)]; m.poly([(-6,14),(-24,20),(-22,10),(-8,8)],0,3,'sf2',bev=2); [m.poly([(3,14),(-14,24),(-10,10)],s*7,1.6,'gelb',bev=1.4) for s in(1,-1)]; m.cap((-8,8,0),(-30,8,0),1.6,1.6,'gd2',pat=lines(0,4,1.4),mat2='gd'); yaw=.2
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten21(OUT):
    """21 Schublade 21: ein Wohnzimmer bei Nacht, viel zu groß; an der Wand hängen Uhren, die sich nicht einig sind"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#1a1230','#2c1c44','#43294e','#5e3850','#7a4a4c']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]; R=np.random.default_rng(21); U=lambda a,b:float(R.uniform(a,b))
    c[(np.mod(x,24)<11)]*=.9 # Streifentapete mit Augenpaaren statt Blumen
    for j in range(9):
        for i in range(11): X=i*48+17+(j%2)*24; Y=14+j*25; zu=R.uniform()<.6; q=(np.hypot((x-X)/7,(y-Y)/4)<1); c[q]=c[q]*.72+np.array([210,140,120],F)*.28; k=(np.hypot(x-X-1,y-Y)<1.9); not zu and c.__setitem__(k,np.array([255,214,130],F))
    for sx,sy,r,k in((110,96,150,1.),(400,60,130,.8)): g=np.floor(np.clip(1-np.hypot(x-sx,(y-sy)*1.1)/r,0,1)*5+by)/5; c+=g[...,None]*np.array([84,56,24],F)*k
    # das große Fenster, davor sitzt jemand und liest
    q=(np.abs(x-262)<58)&(y>14)&(y<150); c[q]=np.array([48,64,124],F)+((y-14)/136)[...,None][q]*np.array([50,40,40],F); s=R.uniform(size=c.shape[:2])>.996; c[q&s]=np.array([230,236,255],F); d=np.hypot(x-286,y-52); c[q&(d<21)]=np.array([255,246,214],F); c[q&(d<8)]=np.array([190,150,120],F); c[q&(np.hypot(x-286,y-52)<4)]=np.array([40,26,48],F); r=q&((np.abs(x-262)<2.4)|(np.abs(y-82)<2.4)); c[r]=np.array([44,24,40],F); r=(np.abs(x-262)<63)&(y>9)&(y<155)&~q; c[r]=np.array([44,24,40],F)
    for s_ in(-1,1): q=(np.abs(x-262-s_*70)<17+5*np.sin(y*.03))&(y>4)&(y<196); c[q]=(np.array([118,40,62],F)*(.78+.3*np.sin(x*.8+y*.02))[...,None])[q]
    c[y>206]=c[y>206]*.5
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel21.png')
    def ding(e,i):
        a=rgb(('#6a4258','#33203c')[e]); t=(.56,.42)[e]; m=Model({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c)*(1-t)+a*t),g) for k,(c,g) in AM.items()}); B=1.1 if e else .8
        def uhr(X,Y,r,w): m.ell((X,Y,0),(r,r,5),'gd2'); m.ell((X,Y,3),(r*.82,r*.82,4),'pp2'); m.push((X,Y,8),rz(w)); m.box((0,r*.3,0),(1.2,r*.4,.8),'ti',r=.3); m.pop(); m.push((X,Y,8),rz(w*2.3)); m.box((0,r*.2,0),(1.6,r*.3,.8),'wx',r=.3); m.pop()
        if i%4==0: m.box((0,70*B,0),(46*B,70*B,14),'hz2',r=2); [m.box((0,(8+j*32)*B,4),(43*B,2*B,13),'hz',r=1) for j in range(5)]; [m.box((X*B,((10+j*32)+h_)*B,6),(3.2*B,h_*B,8),('sf','gd2','tp','bl','pp2','gr')[int(R.integers(6))],r=.6) for j in range(4) for X in np.arange(-38,40,7.6) for h_ in [U(8,12)] if R.uniform()>.14]
        elif i%4==1: uhr(-22*B,96*B,19*B,U(0,6)); uhr(20*B,122*B,14*B,U(0,6)); uhr(26*B,72*B,17*B,U(0,6)); m.box((0,20*B,0),(44*B,20*B,14),'hz2',r=3); [m.box((s*21*B,20*B,14),(18*B,15*B,1.4),'hz',r=1.4) for s in(1,-1)]
        elif i%4==2: m.box((0,24*B,0),(42*B,18*B,18),'sf',r=8); m.box((0,58*B,-10),(43*B,32*B,8),'sf',r=9); [m.box((s*46*B,34*B,3),(9*B,22*B,19),'sf2',r=8) for s in(1,-1)]; m.ell((-14*B,64*B,4),(9*B,11*B,8),'ti'); m.box((-14*B,42*B,4),(13*B,14*B,8),'ti',r=6) # jemand sitzt schon da
        else: [m.box((X*B,56*B,0),(3*B,56*B,5),'hz2',r=1) for X in(-34,34)]; m.box((0,110*B,0),(37*B,4*B,6),'hz2',r=1); m.box((0,54*B,-3),(31*B,54*B,1.4),'tp2',r=.6); m.box((9*B,53*B,1),(22*B,52*B,1.6),'hz',r=1); m.box((-26*B,53*B,-1),(5*B,52*B,1.4),'lk',r=.6); m.ell((25*B,52*B,4),(2.6*B,2.6*B,2),'gd')
        return m
    for e,(name,h,zahl) in enumerate((('fern',190,9),('mitte',205,7))):
        L=Image.new('RGBA',(1220*HD,h*HD))
        for i in range(zahl): im=ding(e,i).render(yaw=.22,pitch=.06); ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/zahl+U(0,24)+100)*HD-ox),(h-6)*HD-oy)); L.alpha_composite(q)
        save(kulisse.band(L,960*HD),f'{name}21')
    m=_m(); [m.box((i*48+24+(j%2)*22,-3,-9+j*9),(23.6,3,4.2),('hz','hz2','hz')[(i+j)%3],r=.8,pat=lambda q,i=i,j=j:np.abs(np.sin(q[...,2]*1.3+np.sin(q[...,0]*.11+i*2+j)*1.6))<.16,mat2='hz3') for i in range(-1,11) for j in range(3)]; m.box((240,-9,13),(260,3.4,2),'gd2',r=1)
    for i in range(8): X=i*60+30; m.box((X,-28,10),(28,14,4),'hz2',r=1.6); m.box((X,-28,14),(24,10,1.4),'hz' if i%2 else 'hz3',r=1.2); m.box((X,-24,16),(8,3,.8),'pp',r=.4); m.box((X,-32,16.4),(5,1.2,1.4),'gd',r=.6) # unter dem Boden wieder Schubladen
    m.box((240,-48,8),(260,5,6),'ti',r=1); im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden21')
