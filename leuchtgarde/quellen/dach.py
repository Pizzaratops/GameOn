"""Region 5, der Dachboden: Kaballor, das Schaukelpferd, altes Spielzeug, Umzugskartons und das Gebälk."""
from bett import *
from bett import stern5,wuerfel
from amt import _m
import amt,bett
AM.update({'kt':('#c89a62',.1),'kt2':('#94683e',.1),'kb':('#e8d8b0',.2),'rj':('#c8303a',.6),'bj':('#2a4a9a',.5),'ha':('#f4d0a8',.3),'mg':('#d8a848',1.3),'mg2':('#7c5426',1.),'sp':('#b8dce8',1.8),'bg':('#7a4a30',.3),'bg2':('#54301f',.25),'zn':('#aab4c4',1.2),'lt':('#ffd88a',-1)})
def pferd(lauf=0,hieb=0,neig=0,kipp=0,befallen=False):
    """Kaballor: Schaukelpferd auf Kufen. hieb: -1 steigt vorn hoch, 1 stampft; kipp: Schaukeln in Bogenmaß"""
    m=K(); g=befallen; m.mats={**MATS,'h1':('#6a5058' if g else '#f0b04a',.4),'h2':('#46323e' if g else '#b8682a',.35),'h3':('#a89a9a' if g else '#fff4dc',.3),'mo':('#2c1c30' if g else '#8a3a22',.3),'ro':('#8a2440' if g else '#d8303a',.7),'gd':('#a08a5a' if g else '#ffd06a',1.5),'ku':('#7a6470' if g else '#4a9a6a',.6),'ku2':('#4a3a46' if g else '#2a6a4a',.5),'au':('#ff5a3a' if g else '#fff6a8',-1),'na':('#14121e',1.),'wx':('#c0242e',1.2),'pp':('#efe4c8',.1)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); r=kipp+a*.34-b*.16+neig; m.push((0,-44,0),rz(r)); m.push((0,44-3*abs(r)*8,0))
    for s in(1,-1): # Kufen
        A=[(-46+i*11.5,-40+((i-4)/4)**2*13) for i in range(9)]; [m.cap((*A[i],s*13),(*A[i+1],s*13),3.6,3.6,'ku' if i%2 else 'ku2') for i in range(8)]; [m.ell((x,-26,s*13),(4.4,4.4,4.4),'gd') for x in(-46,46)]
    [m.cap((x,-36,-13),(x,-36,13),2.2,2.2,'h2') for x in(-18,18)]
    m.ell((-2,2,0),(26,15,14),'h1'); m.ell((-18,4,0),(14,15,14),'h1'); m.ell((17,5,0),(13,15,13),'h1'); m.ell((0,-6,0),(20,8,11),'h3')
    for s in(1,-1): [m.push((x,y,s*13.4),np.eye(3) if s>0 else ry(pi)) and (m.poly(stern5(q),0,1.4,'gd',bev=.6),m.pop()) for x,y,q in((-20,6,6),(18,4,5))]
    for s in(1,-1): # Beine stehen fest auf den Kufen, die vorderen schlagen beim Steigen aus
        m.cap((-20,-4,s*9),(-25,-20,s*12),7,5,'h1'); m.cap((-25,-20,s*12),(-21,-34,s*13),4.8,4,'h2'); m.box((-20,-36,s*13),(5.4,3,4.6),'na',r=1.6)
        u=a*(1 if s>0 else .7)+0; k=v(24,-19,s*12)*(1-u)+v(40,2,s*12)*u; f=v(20,-34,s*13)*(1-u)+v(49,-14,s*12)*u; m.cap((18,-3,s*9),tuple(k),6.8,5,'h1'); m.cap(tuple(k),tuple(f),4.8,4,'h2'); m.box(tuple(f+v(1,-2,0)),(5.4,3.2,4.6),'na',r=1.6)
    m.ell((-1,14,0),(14,5,13),'ro'); m.cap((-12,18,-6),(-12,18,6),4,4,'ro'); m.cap((10,19,-5),(10,19,5),3,3,'ro'); [m.cap((-1,14,s*12.4),(-1,-9,s*14.4),2.6,1.6,'ro') or m.ell((-1,-11,s*14.4),(3.6,3.6,1.8),'gd') for s in(1,-1)] # Sattel
    n=-.1*a+.16*b; m.push((22,12,0),rz(n)); m.cap((-2,-2,0),(13,22,0),11,8,'h1'); m.push((16,26,0),rz(-.5-b*.2)); m.ell((0,0,0),(10,9,8.6),'h1'); m.cap((4,-1,0),(20,-3,0),7,5.4,'h1'); m.ell((21,-3.4,0),(6.4,6,6),'h3'); [m.ell((25.6,-1.4,s*3),(1.3,1.5,1.2),'na') for s in(1,-1)]; op=max(a,b); m.push((14,-8-op*2,0),rz(-.28*op)); m.cap((0,0,0),(9,0,0),3.6,3.2,'h3'); m.pop()
    m.box((9,-1,0),(1.5,8.4,7.6),'ro',r=1.4); m.cap((-3,-7,0),(9,-5,0),7.8,6.6,'h1'); [m.ell((9,-.4,s*7),(2.4,2.4,1.6),'gd') or m.ell((3,3.4,s*7),(3.6,3.4,2),'na') or m.ell((3.8,3.8,s*8),(2.3,2.2,1.6),'au') for s in(1,-1)]
    for s in(1,-1): m.push((-4,8,s*4.4),rx(s*.24)@rz(.2)); m.poly([(-3.4,-1),(3.4,-1),(1.2,8),(-1,13)],0,2.2,'h1',bev=1.6); m.pop()
    m.pop(); [m.cap((14-i*4,34-i*5.4,0),(3-i*4.4-3*np.sin(lauf+i*.5),35-i*6.4,0),4.6,2.4,'mo') for i in range(6)]; m.ell((18,37,0),(6,5,4.6),'mo'); m.pop()
    P=v(-30,8,0); w=2.3+.2*np.sin(lauf)
    for i in range(8): e=P+v(np.cos(w),np.sin(w),0)*6; k=3.4+3.4*np.sin(min(1,(i+1)/6)*pi*.7); m.cap(tuple(P),tuple(e),k,k*.96,'mo' if i%3 else 'h2'); P=e; w+=.36
    if g: m.push((-14,18,7),rx(-.6)); m.ell((0,0,0),(6.4,6.4,2.2),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.6)<.7,mat2='na'); m.box((1,-9,-.4),(3.2,6.4,.8),'pp',r=.4); m.pop()
    m.pop(); m.pop(); return m
def soldat(t,auf=0):
    """Zinnsoldat mit einem Bein; auf: -1 legt an, 1 schießt"""
    m=_m(); a=max(0,-auf); b=max(0,auf); h=abs(np.sin(t))*6*(t!=0); m.push((0,h,0),rz(.04*np.sin(t)-b*.12)); m.ell((0,2,0),(11,2.6,10),'zn'); m.cap((0,4,0),(0,20,0),4.6,5,'bj'); m.box((1,5,0),(5.6,3,4.6),'ti',r=1.4); m.cap((-3,20,6),(-3,13,6),4.6,3,'bj')
    m.poly([(-9,19),(9,19),(11,36),(7,42),(-7,42),(-10,36)],0,8.6,'rj',bev=4); [m.box((9.4,y,0),(1.4,1,6),'mg',r=.5) for y in(26,31,36)]; m.cap((-8,40,8),(9,22,8),1.4,1.4,'kb'); [m.ell((0,40,s*9.4),(5,2.6,4.4),'mg') for s in(1,-1)]
    m.ell((1,49,0),(7.4,7.4,7),'ha'); m.ell((8,48,0),(1.8,1.8,1.8),'ha'); m.poly([(5,46.4),(9,46.6),(12,48.6),(7,44.8)],0,4,'ti',bev=.6); [m.ell((6.8,51,s*3.2),(1.3,2,1.1),'rt') for s in(1,-1)]; m.cap((0,54,0),(-1,70,0),7.8,8.6,'ti'); m.box((7,60,0),(1,3.4,3),'mg',r=.6); m.ell((1,76,0),(4,6,4),'rj'); m.box((6,54.6,0),(4.4,.9,6.6),'ti',r=.6)
    w=-.9+.95*max(a,b); m.push((6,31,6),rz(w)); m.box((2,0,0),(9,2,1.6),'bg',r=.8); m.cap((6,1,0),(33+0*b,1,0),1.4,1.4,'zn'); m.ell((35,1,0),(2.6,2.4,2.4),'pl2' if a else 'ti'); m.pop(); m.cap((-2,36,9),(5,29,9),3.4,3,'rj'); m.cap((-1,36,-8),(9,30,-1),3.4,3,'rj'); m.ell((7,29,8),(3,3,3),'kb'); m.pop(); return m
def marionette(t,auf=0):
    """Marionette ohne Spieler: hängt an Fäden in der Luft; auf: 1 klappt im Sturz zusammen"""
    m=_m(); b=max(0,auf); s0=np.sin(t); m.push((0,26,0),rz(.1*s0*(1-b)-b*.5))
    m.push((0,42,0),rz(.12*np.cos(t))); m.box((0,0,0),(15,1.4,1.8),'bg',r=.6); m.box((0,0,0),(1.8,1.4,11),'bg',r=.6); m.pop()
    m.poly([(-6,-6),(6,-6),(8,10),(-8,10)],0,5.4,'by4',bev=3,pat=lambda q:np.mod(q[...,0]+q[...,1],7)<2.4,mat2='by3'); m.cap((0,9,0),(0,12,0),6,4,'kb'); m.ell((1,19,0),(8,8.4,7.6),'ha'); m.cap((7,18,0),(14,17,0),1.8,1.2,'by'); [m.ell((6.6,21,s*3.2),(2.3,2.7,1.8),'ww') or m.ell((8,21,s*3.6),(1.1,1.5,1),'rt') for s in(1,-1)]; m.box((5.4,12.6,0),(3,2,3.4),'bg',r=.8); m.push((-1,25,0),rz(.3)); m.poly([(-8,0),(8,0),(-3,15)],0,7,'by',bev=2.4); m.ell((-3,16,0),(2.6,2.6,2.6),'by3'); m.pop()
    for s in(1,-1):
        e=v(9+4*s0*s,2+7*np.cos(t+s),s*9)*(1-b)+v(15,16,s*7)*b; h=v(14+4*s0*s,9+9*np.cos(t+s),s*10)*(1-b)+v(25,24,s*5)*b; m.cap((0,8,s*7),tuple(e),2.8,2.4,'by4'); m.cap(tuple(e),tuple(h),2.4,2,'ha'); m.ell(tuple(h),(3.6,3.6,3.2),'ww'); m.cap(tuple(h),(s*3,41,s*8),.35,.35,'ww')
        k=v(3-3*s0*s,-14,s*5)*(1-b)+v(11,-8,s*5)*b; f=v(1-7*s0*s,-23+abs(s0)*2,s*5)*(1-b)+v(22,-10,s*5)*b; m.cap((0,-5,s*4),tuple(k),3,2.6,'bj'); m.cap(tuple(k),tuple(f),2.6,2.2,'bj'); m.box(tuple(f+v(3,0,0)),(5,2.4,3),'by',r=1.4)
    m.cap((0,26,0),(0,41,0),.35,.35,'ww'); m.pop(); return m
def kasten(t,auf=0):
    """Schachtelteufel; auf: 0 fast zu, 1 springt mit der Feder nach vorn"""
    m=_m(); b=max(0,auf); a=max(0,-auf); h=abs(np.sin(t))*7*(t!=0); m.push((0,h,0),rz(.08*np.sin(t)+a*.12)); m.box((0,13,0),(14,13,13),'by2',r=1.8); m.box((0,13,13),(10.4,10,.8),'by3',r=.8); m.poly([(x,y+13) for x,y in stern5(7)],14,1,'by',bev=.5); m.box((14,13,0),(.8,10,10),'by3',r=.8); m.ell((15,13,0),(1,5,5),'by'); m.push((-13,26,0),rz(1.9-a*.8)); m.box((13,0,0),(14,1.4,13),'by',r=1); m.pop(); m.cap((0,14,13),(0,14,19),1.4,1.4,'eg'); m.cap((0,14,19),(5,19+3*np.sin(t),19),1.4,1.4,'eg')
    P=v(0,24,0); w=1.45-1.25*b; L=5+36*b+3*a*0
    for i in range(9): u=i/9; q=P+v(np.cos(w),np.sin(w),0)*L*u; o=1 if i%2 else -1; n=v(-np.sin(w),np.cos(w),0); m.cap(tuple(q+n*5*o),tuple(P+v(np.cos(w),np.sin(w),0)*L*(u+.11)-n*5*o),1.2,1.2,'eg')
    H=P+v(np.cos(w),np.sin(w),0)*(L+7); m.push(tuple(H),rz(-.1-.2*b)); m.ell((0,0,0),(10,10,9.4),'ha'); m.ell((9.4,0,0),(3.2,3.2,3.2),'by'); m.box((7,-5.4,0),(4,1.4+2*b,5.4),'ti',r=1); [m.cap((10,-3.4,z),(10.4,-6,z),1,.2,'ww') for z in(-3,0,3)]; [m.ell((6.6,3.6,s*4.4),(2.9,3.6,2.4),'ww') or m.ell((8.2,3.6,s*4.9),(1.4,2,1.3),'rt') for s in(1,-1)]; [m.push((-2,7,s*4),rx(s*.6)@rz(.4)) and (m.poly([(-5,-1),(5,-1),(-4,15)],0,3.4,c,bev=1.6),m.ell((-4,16,0),(2.4,2.4,2.4),'by3'),m.pop()) for s,c in((1,'by'),(-1,'by4'))]; m.pop()
    m.pop(); return m
PROPS=['kartons','truhe','standspiegel','grammofon','puppenhaus','globus','kleiderpuppe','kinderwagen','dachfenster','packungen','lampion','dachleiter','kiste_','schlitten','balken','balken2']
ALLE=bett.ALLE+PROPS
def karton(m,x,y,z,b,h,t,auf=0):
    m.box((x,y+h,z),(b,h,t),'kt',r=1.2); m.box((x,y+h,z+t),(3,h,.7),'kb',r=.4); m.box((x-b*.45,y+h*.8,z+t),(b*.32,h*.22,.8),'pp',r=.3); auf and [m.push((x+s*b,y+2*h,z),rz(s*-.6)) and (m.box((s*b*.42,0,0),(b*.44,.9,t),'kt2',r=.5),m.pop()) for s in(1,-1)]
def prop(n):
    if n not in PROPS: return bett.prop(n)
    m=_m(); yaw=.28; R=np.random.default_rng(sum(map(ord,n)))
    if n=='kartons': karton(m,-22,0,0,21,16,16); karton(m,22,0,3,19,14,15,1); karton(m,-10,32,-1,19,13,14); karton(m,-6,58,0,14,10,12,1); karton(m,26,28,-3,13,10,11)
    if n=='kiste_': karton(m,0,0,0,24,18,17,1); m.ell((-6,40,0),(9,8,8),'pl'); m.ell((9,38,2),(7,5,6),'by2')
    if n=='truhe': m.box((0,15,0),(34,15,18),'bg',r=2,pat=lambda q:np.mod(q[...,1],10)<1,mat2='bg2'); m.push((0,30,-2),rz(0)); m.cap((-32,0,0),(32,0,0),14,14,'bg'); m.pop(); [m.box((x,18,0),(2.6,19,19),'mg',r=1) for x in(-22,22)]; m.box((0,28,18),(5,6,2),'mg',r=1); m.ell((0,27,20.4),(1.4,2,.8),'ti')
    if n=='standspiegel': # im Spiegel steht jemand, der nicht davor steht
        [m.cap((s*24,0,-8),(s*24,112,0),2.6,2.6,'mg') for s in(1,-1)]; [m.cap((s*24,3,-14),(s*24,3,14),2.6,2.6,'mg') for s in(1,-1)]; m.push((0,64,2),rx(-.06)); m.ell((0,0,0),(24,48,3),'mg'); m.ell((0,0,1.4),(20.4,44,3),'sp',pat=lambda q:np.mod(q[...,0]+q[...,1]*.7,34)<5,mat2='ws'); m.ell((3,10,4),(6,6.4,.9),'dk2'); m.poly([(-6,4),(12,4),(10,-24),(-4,-24)],4,.8,'dk2',bev=.6); [m.ell((3+s*2.6,11,5),(1.2,1.5,.5),'rt') for s in(1,-1)]; m.pop()
    if n=='grammofon': m.box((0,12,0),(20,12,17),'bg',r=2); m.ell((0,25,0),(16,1.6,15),'ti'); m.ell((0,27.4,0),(5,1,5),'by'); m.cap((-14,24,0),(-18,44,0),2.4,3,'mg'); [m.cap(tuple(v(-18,44,0)+v(i*4.4,i*4.2,i*1.2)),tuple(v(-18,44,0)+v((i+1)*4.4,(i+1)*4.2,(i+1)*1.2)),3+i*i*.42,3+(i+1)**2*.42,'mg' if i%2 else 'mg2') for i in range(7)]; m.ell((17,76,10),(17,17,13),'dk2')
    if n=='puppenhaus': # ein Haus im Haus, oben brennt Licht
        m.box((0,36,0),(38,36,18),'by3',r=1.4); [m.box((0,y,0),(w,4.2,17),'by3',r=.8) for y,w in((76,33),(84,23),(92,13),(98,6))]; [(m.push((sx*21,89,0),rz(-sx*.68)),m.box((0,0,0),(29,2.4,21),'by',r=1,pat=lambda q:np.mod(q[...,0],7)<1,mat2='rj'),m.pop()) for sx in(1,-1)]; [m.box((x,y,18.6),(9,10,1),c,r=.6) or m.box((x,y,19.8),(.9,10,.6),'ww',r=.2) or m.box((x,y,19.8),(9,.9,.6),'ww',r=.2) for x,y,c in((-20,52,'li'),(20,52,'ti'),(-20,18,'ti'))]; m.box((18,13,18.6),(8,13,1.4),'bg',r=1); m.ell((23,13,20.6),(1.4,1.4,1),'mg'); m.box((24,96,0),(5,12,6),'rj',r=1); m.ell((0,86,21),(6,6,1.4),'li')
    if n=='globus': m.ell((0,3,0),(15,3.4,13),'bg'); m.cap((0,4,0),(0,18,0),2.6,2.6,'mg'); m.ell((0,38,0),(22,22,22),'by2',pat=lambda q:(np.sin(q[...,0]*.22+1.3)+np.sin(q[...,1]*.27+.4)+np.sin(q[...,2]*.2))>.7,mat2='by4'); m.push((0,38,0),rz(-.4)); [m.cap((np.cos(w)*25,np.sin(w)*25,0),(np.cos(w+.32)*25,np.sin(w+.32)*25,0),1.6,1.6,'mg') for w in np.arange(1.55,4.7,.32)]; m.pop()
    if n=='kleiderpuppe': m.ell((0,3,0),(14,3.4,12),'bg'); m.cap((0,4,0),(0,44,0),2.2,2.2,'mg'); m.poly([(-11,44),(11,44),(9,58),(15,82),(8,92),(-8,92),(-15,82),(-9,58)],0,9,'kb',bev=6); m.cap((0,90,0),(0,97,0),4.4,4,'kb'); m.ell((0,99,0),(5,2.4,5),'bg'); m.poly([(-15,82),(-6,92),(6,92),(-9,52),(-12,56)],6,4,'rj',bev=1.4); m.poly([(-10,46),(11,46),(20,20),(-19,20)],0,11,'fl',bev=4,pat=lambda q:np.mod(q[...,0],8)<2,mat2='fl2')
    if n=='kinderwagen': [m.cap((x+np.cos(w)*11,12+np.sin(w)*11,s*11),(x+np.cos(w+.5)*11,12+np.sin(w+.5)*11,s*11),1.4,1.4,'ti') for x in(-18,18) for s in(1,-1) for w in np.arange(0,6.3,.5)]; m.poly([(-30,46),(26,46),(20,24),(-22,24)],0,13,'dk',bev=6); m.ell((-14,48,0),(18,20,14),'dk2',pat=lambda q:np.mod(np.arctan2(q[...,1],q[...,0]+4)*8/pi,2)<.3,mat2='mg'); m.cap((26,44,0),(42,58,0),1.8,1.8,'mg'); m.cap((42,58,-9),(42,58,9),2.2,2.2,'ww'); m.ell((8,46,0),(16,5,11),'ww')
    if n=='dachfenster': m.push((0,122,-6),rz(0)); m.box((0,0,0),(35,29,3),'bg',r=1.4); m.box((0,0,2.6),(29,23,1),'lt',r=.6); m.box((0,0,4),(1.8,23,1),'bg',r=.4); m.box((0,0,4),(29,1.8,1),'bg',r=.4); m.pop(); yaw=.08
    if n=='packungen': # neue Figuren, ungeöffnet
        for j in range(2):
            for i in range(3): x=-32+i*32+(j%2)*4; y=j*50; c=('kr1','kr2','kr3','kr4','kr5','ti')[j*3+i]; m.box((x,y+24,0),(14,24,8),'by',r=1); m.box((x,y+20,8.2),(10.6,17,.8),'sp',r=1); m.box((x,y+42,8.6),(12,4,.6),'by3',r=.6); m.ell((x,y+30,9.6),(3.6,3.8,1),c); m.box((x,y+20,9.6),(4.6,6.4,1),c,r=1.4); [m.box((x+s*2.6,y+9,9.6),(1.6,4.6,.9),c,r=.7) for s in(1,-1)]
        yaw=.2
    if n=='lampion': [m.cap((x,168,0),(x,150-h,0),.6,.6,'ti') or m.ell((x,134-h,0),(15,14,15),c,pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*7/pi,2)<.3,mat2='lt') or m.box((x,119-h,0),(5,1.4,5),'mg',r=.6) for x,h,c in((-34,0,'by'),(2,16,'by3'),(36,4,'by2'))]; yaw=.1
    if n=='dachleiter': [m.cap((x,0,14),(x*.86,170,-20),2.8,2.8,'bg') for x in(-17,17)]; [m.cap((-17*(1-y*.0008),y,14-y*.2),(17*(1-y*.0008),y,14-y*.2),2.2,2.2,'bg2') for y in range(14,166,17)]; yaw=.15
    if n=='schlitten': [m.cap((-34,-15,z),(28,-15,z),1.8,1.8,'zn') or m.cap((28,-15,z),(37,-7,z),1.8,1.8,'zn') or [m.cap((x,-15,z),(x,-4,z),1.6,1.6,'bg2') for x in(-22,0,20)] for z in(-10,10)]; [m.box((0,-1.8,z),(35,1.8,3.6),'by' if z==0 else 'bg',r=.8) for z in(-9,0,9)]; yaw=.12
    if n[:6]=='balken': w=48 if n=='balken' else 34; m.box((0,-6,0),(w,6,12),'bg',r=1.6,pat=lambda q:np.mod(q[...,1]+np.sin(q[...,0]*.09)*2,5)<.8,mat2='bg2'); [m.cap((x,0,0),(x+3,-15,0),1.4,1.4,'ww2') for x in(6-w,w-9)]; yaw=.1
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten24(OUT):
    """24 Der Dachboden: Sparren, ein rundes Fenster mit Abendsonne, Staub im Licht"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#2a1620','#3e2028','#5a3030','#744038','#8a5040']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]
    c*=(1-.16*(np.mod(y+np.sin(x*2*pi/80)*1.4,17)<1.4))[...,None]; c*=(.93+.07*np.sign(np.sin(np.floor(y/17)*2.3+np.floor((x+np.floor(y/17)%2*60)/120)*4.1)))[...,None] # Bretter
    for X in(0,480): q=np.abs(np.abs(x-X)-y*.62+18)<9; c[q]=c[q]*.42; q=np.abs(np.abs(x-X)-y*.62+27)<1.4; c[q]=np.array([190,120,80],F)*.7 # Sparren
    for X in(120,360): q=np.abs(x-X)<8; c[q]=c[q]*.5; q=np.abs(x-X+7)<1.2; c[q]=np.array([170,104,72],F)*.7
    q=np.abs(y-58)<7; c[q]=c[q]*.52; q=np.abs(y-51)<1.2; c[q]=np.array([190,120,80],F)*.75
    d=np.hypot(x-240,y-104); g=np.floor(np.clip(1-d/190,0,1)*7+by)/7; c+=g[...,None]*np.array([150,86,30],F)*.8
    q=d<45; c[q]=np.array([70,36,34],F); q=d<40; k=np.clip((y-64)/80,0,1)[...,None]; c[q]=((1-k)*np.array([255,190,96],F)+k*np.array([255,122,92],F))[q]; q2=(np.hypot(x-240,y-120)<17)&q; c[q2]=np.array([255,244,196],F); q3=q&(y>126); c[q3]=np.array([120,60,96],F); q4=q&((np.abs(x-240)<2)|(np.abs(y-104)<2)); c[q4]=np.array([70,36,34],F)
    for s,w in((-1,.5),(1,.62)): q=(y>120)&(np.abs(x-240-s*(y-104)*w)<9+(y-104)*.16); c[q]+=(np.array([70,46,20],F)*(1-np.clip((y-110)/150,0,1))[...,None])[q]
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel24.png')
    R=np.random.default_rng(24); U=lambda a,b:float(R.uniform(a,b)); F_=(('kartons','kleiderpuppe','truhe','standspiegel','kartons','grammofon','puppenhaus','kinderwagen','kartons'),('dachleiter','kartons','pferd','puppenhaus','standspiegel','kartons','globus'))
    for e,(name,h) in enumerate((('fern',190),('mitte',205))):
        L=Image.new('RGBA',(1220*HD,h*HD)); al=AM.copy(); a=rgb(('#8a4a3c','#2e1622')[e]); t=(.62,.52)[e]
        AM.update({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c_)*(1-t)+a*t),g) for k,(c_,g) in al.items()})
        for i,n in enumerate(F_[e]):
            z=1.2+e*.2
            if n=='pferd': m=pferd(0); m.mats={k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c_)*(1-t)+a*t),g) for k,(c_,g) in m.mats.items()}; im=m.render(yaw=.5,pitch=.12,zoom=1.5); o=im.info['o']; im.info['o']=(o[0],im.getbbox()[3])
            else: im=prop(n)[0]; o=im.info['o']; i2=im.resize((int(im.width*z),int(im.height*z)),Image.NEAREST); i2.info['o']=(o[0]*z,o[1]*z); im=i2
            ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/len(F_[e])+U(0,20)+100)*HD-ox),int((h-6)*HD-oy))); L.alpha_composite(q)
        AM.clear(); AM.update(al); save(kulisse.band(L,960*HD),f'{name}24')
    m=_m(); [m.box((i*60+30+(j%2)*0,-2.6,-12+j*13),(29.4,2.6,6.2),('bg','bg2','bg')[(i*2+j)%3],r=.8,pat=lambda q,j=j:np.mod(q[...,2]+np.sin(q[...,0]*.1+j)*1.6,4)<.5,mat2='bg2') for i in range(-1,9) for j in range(3)]; [m.ell((i*60+u,-.2,7),(1.1,.6,1.1),'zn') for i in range(0,9) for u in(4,56)]; m.box((240,-8,14),(260,3,2),'hz3',r=1)
    [m.box((X,-22,12),(9,13,6),'bg2',r=1.4,pat=lambda q:np.mod(q[...,1]+np.sin(q[...,0]*.3),5)<.8,mat2='hz3') for X in range(30,480,60)]; m.box((240,-22,4),(262,13,3),'kt2',r=1,pat=lambda q:np.sin(q[...,0]*.21)+np.sin(q[...,1]*.5+q[...,0]*.08)>.6,mat2='kb'); m.box((240,-46,8),(260,9,6),'hz3',r=1) # Dämmwolle zwischen den Balken
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden24')
