"""Region 5, unter dem Bett: Lynxor, die Katze, Spielzeug, das sich im Licht tot stellt, Bauteile und die Welt unter der Matratze."""
from keller import *
from amt import _m
import amt,keller
AM.update({'pl':('#c08a58',.12),'pl2':('#8a5a3c',.1),'pl3':('#f0d8b0',.1),'by':('#ff6a5a',.5),'by2':('#4aa8ff',.5),'by3':('#ffd04a',.5),'by4':('#5ad08a',.5),'stb':('#8a88a8',.05),'stb2':('#5c5a7c',.05),'fl':('#5a4a8a',.1),'fl2':('#3c3264',.1),'lz':('#d8ff8a',-1),'lz2':('#8ad0a0',-1),'dk':('#4a3a5c',.3),'dk2':('#2e2440',.25),'mu':('#8a5cff',2.)})
def katze(lauf=0,hieb=0,neig=0,satz=0,befallen=False):
    """Lynxor: Nachtkatze mit Mondsicheln im Fell. hieb: -1 geduckt mit erhobener Pfote, 1 Pfote schlägt; satz: gestreckt im Sprung (1) oder zum Sprung gekauert (-1)"""
    m=K(); g=befallen; m.mats={**MATS,'n1':('#3a2c52' if g else '#3458b8',.5),'n2':('#241a38' if g else '#1f3480',.45),'n3':('#6a5478' if g else '#dce8ff',.3),'mo':('#a08a6a' if g else '#ffe08a',-1 if not g else .8),'au':('#ff4a5a' if g else '#c8ff7a',-1),'na':('#14121e',1.),'kr':('#f4ecff',1.2),'bd':('#8a2440' if g else '#d04a8a',.6),'gd':('#ffd06a',1.6),'wx':('#c0242e',1.2),'pp':('#efe4c8',.1)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); j=max(0,satz); d=max(0,-satz); m.push((0,-9*d,0),rz(neig+a*.1+j*.12-d*.08))
    m.ell((-2,2,0),(25+5*j,13-1.5*j,12.5),'n1'); m.ell((-19-3*j,3+2*d,0),(13,13.6,12.4),'n1'); m.ell((16+3*j,3,0),(13,13.4,12),'n1'); m.ell((2,-5,0),(20+4*j,8,9),'n3')
    for s in(1,-1): # Mondsicheln an Flanke und Schulter
        for x,y,r in((-19-3*j,5,7.6),(0,5,5.2),(16+3*j,6,6.4)): m.push((x,y,s*9.6),np.eye(3) if s>0 else ry(pi)); m.ell((0,0,0),(r,r,4.4),'mo',pat=lambda q,r=r:np.hypot(q[...,0]-r*.42,q[...,1]-r*.24)<r*.82,mat2='n1'); m.pop()
    kx,ky=33+5*j+b*3-a*5,15-9*d-a*3-b*3-4*j; m.cap((20+3*j,7,0),(kx-4,ky-3,0),9.4,8.6,'n1'); m.push((20+4*j,8,0),rz(-.6)); m.cap((0,-1.4,0),(0,1.4,0),10.8,10.8,'bd'); m.pop(); m.ell((29+4*j,-4+ky*.2,0),(4,4.4,4),'gd') # Halsband mit Glöckchen
    m.push((kx,ky,0),rz(.05-b*.3+j*.1)); m.ell((0,0,0),(12.6,11.4,12.8),'n1'); m.ell((8,-3.6,0),(6.4,5.4,7.4),'n3'); m.ell((14,-1.6,0),(1.9,1.6,2.2),'bd'); m.push((0,5.4,0)); m.ell((3.6,4,0),(4,4.4,4),'mo',pat=lambda q:q[...,1]>5.4,mat2='n1'); m.pop()
    for s in(1,-1):
        m.push((8.6,2.4,s*6.4),ry(-s*.62)@rz(-.2 if g else 0)); m.ell((0,0,0),(3.2,4,2.4),'au'); m.ell((.4,0,s*.6),(1,3.4,2.4),'na'); m.pop(); m.push((-3,8,s*7),rx(s*.28)@rz(.12+.5*b)); m.poly([(-6,-2),(6,-2),(3,9),(-1,17)],0,3,'n1',bev=2); m.poly([(-3,0),(4,0),(1.8,7),(-.6,12)],s*1.6,1.8,'bd',bev=1.4); m.cap((-1,15,0),(-3,23,0),1.2,.3,'n2'); m.pop()
        [m.cap((11,-4,s*4),(17-k*2,-3-k*2.4,s*(16+k)),.45,.18,'kr') for k in range(3)]; m.poly([(-3,-3),(3,-6),(-1,-14),(-7,-9)],s*9,2.2,'n3',bev=1.4)
    op=max(a,b,j); m.push((9,-7-2.6*op,0),rz(-.35*op)); m.box((1,0,0),(5,1.4,3.8),'n2',r=1); m.pop(); [m.cap((11.4,-6,z),(12,-10.4,z),1.1,.2,'kr') for z in(-3,3)]; m.pop()
    P=v(-31-3*j,8,0); w=2.7-.9*(1-j)*(1-d)+.2*np.sin(lauf)*(1-j)+.3*a # langer Schwanz mit leuchtender Spitze
    for i in range(11): e=P+v(np.cos(w),np.sin(w),0)*5.8; m.cap(tuple(P),tuple(e),4.6-i*.16,4.6-i*.16,'n2' if i%3==2 else 'n1'); P=e; w+=(-.13 if i<6 else .34)*(1-.6*j)
    m.ell(tuple(P),(6,6,5),'mo')
    for s in(1,-1):
        t=lauf+(s>0)*pi; o=(lauf!=0)*(1-j)*(1-d)
        h=v(-21+np.cos(t)*13*o-24*j+6*d,-33+max(0,np.sin(t))*8*o+14*j+9*d,s*10); k=v(-14+np.cos(t)*4*o-16*j,-17+8*j+5*d,s*12); m.ell((-19-4*j,-5,s*8),(9,11,6),'n1'); m.cap((-18-4*j,-6,s*9),tuple(k),7,5.4,'n1'); m.cap(tuple(k),tuple(h),5,3.8,'n2'); m.box(tuple(h+v(4,-1,0)),(6.6,3.4,4.6),'n3',r=2.6)
        B=v(17-np.cos(t)*13*o+26*j+6*d,-33+max(0,-np.sin(t))*9*o+20*j+9*d,s*10); hebt=s>0 and (a or b); f=(B*(1-max(a,b))+v(34,34,s*13)*a+v(58,-12,s*10)*b) if hebt else B; A=v(16+3*j,-2,s*9); k=(A+f)/2+v(-3,-1 if hebt else 2,s*2); m.cap(tuple(A),tuple(k),6.4,5,'n1'); m.cap(tuple(k),tuple(f),4.8,4,'n1'); m.box(tuple(f+v(3,-1,0)),(6.4,3.6,5),'n3',r=2.8); [m.cap(tuple(f+v(7,-1,z)),tuple(f+v(13+4*b,-3+a*4,z*1.6)),1.3,.2,'kr') for z in(-3.2,0,3.2)]
    if g: m.push((-8,15,5),rx(-.8)); m.ell((0,0,0),(6,6,2.2),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-3.4)<.7,mat2='na'); m.box((1,-8,-.4),(3,6,.8),'pp',r=.4); m.pop()
    m.pop(); return m
def teddy(t,auf=0):
    """Teddy mit einem Knopfauge; auf: -1 breitet die Arme aus, 1 drückt zu"""
    m=_m(); a=max(0,-auf); b=max(0,auf); s0=np.sin(t)*(t!=0); m.push((0,abs(s0)*2,0),rx(s0*.09)@rz(-b*.24+a*.14))
    for s in(1,-1): f=s0*s*7; m.cap((0,11,s*7),(f,3,s*8),6.4,6,'pl'); m.ell((f+3,2,s*8),(7.4,5,6),'pl2'); m.ell((f+9,3,s*8),(1.6,3.4,4),'pl3')
    m.ell((0,24,0),(14,16,14),'pl'); m.ell((7,22,0),(9,11.4,9.6),'pl3',pat=lambda q:(np.abs(q[...,2])<.7)|((np.abs(q[...,2])<2.4)&(np.mod(q[...,1],4)<1)),mat2='pl2')
    m.push((3+b*5,45-b*3,0)); m.ell((0,0,0),(13.4,12.4,14),'pl'); m.ell((9.4,-3.6,0),(7,5.6,7),'pl3'); m.ell((16,-1.4,0),(2.4,2,2.8),'ti'); m.box((12,-8,0),(3.6,.8+1.8*max(a,b),4.4),'ti',r=.8)
    m.ell((10.4,3,6.8),(2.6,3,2.6),'rt'); m.push((10.8,3.4,-6.8),ry(.6)@rz(pi/4)); [m.box((0,0,0),(p,q,1.4),'ti',r=.5) for p,q in((1,4),(4,1))]; m.pop()
    for s in(1,-1): m.ell((-2,11,s*10),(4.4,5.6,5.6),'pl'); m.ell((1,11,s*10),(2.6,3.6,3.8),'pl2')
    m.pop()
    for s in(1,-1): A=v(2,33,s*12); e=v(8-s0*s*8,18,s*15)*(1-a)*(1-b)+v(8,46,s*24)*a+v(27,27,s*7)*b; m.cap(tuple(A),tuple(e),6.2,6,'pl'); m.ell(tuple(e),(6.6,6.6,6.4),'pl2'); [m.cap(tuple(e+v(3,k,0)),tuple(e+v(9,k*1.5,0)),1.2,.2,'ww') for k in(-3,0,3) if a or b]
    m.push((9,34,0)); [m.poly([(0,0),(-3,6),(-2,-6)],0,.1,'by') or m.ell((0,1,s*5),(2.4,4,5),'by') for s in(1,-1)]; m.ell((2,1,0),(2.6,2.6,2.6),'by3'); m.pop(); m.pop(); return m
def kreisel(t,auf=0):
    """Brummkreisel mit Zähnen: t dreht das Muster, auf: Neigung im Angriff"""
    m=_m(); m.push((0,3,0),rz(-.3*auf+.07*np.sin(t*1.)*(1-abs(auf)))@rx(.07*np.cos(t))); st=lambda q:np.mod(np.arctan2(q[...,2],q[...,0])*4/pi+t*4/pi*.5,2.)<1.
    m.cap((0,0,0),(0,5,0),.6,2.4,'eg'); [m.cap((0,5+i*3.4,0),(0,7+i*3.4,0),r,r_,c,pat=st,mat2=c2) for i,(r,r_,c,c2) in enumerate(((3,6,'by2','ww'),(6,12,'by','by3')))]
    m.ell((0,19,0),(21,8,21),'by',pat=st,mat2='by3'); m.ell((0,20,0),(22,2.4,22),'gd'); m.ell((0,24,0),(14,7,14),'by2',pat=st,mat2='ww'); m.cap((0,29,0),(0,40,0),2,2,'eg'); m.ell((0,42,0),(5,4.4,5),'by4')
    [m.ell((14.6,26,s*6.4),(3,3.6,3.2),'ww') or m.ell((16.6,26,s*7),(1.6,2.2,1.8),'rt') for s in(1,-1)]; [m.cap((19.6-abs(z)*.12,19,z),(20.6-abs(z)*.12,14.6,z),1.4,.2,'ww') for z in(-7,-3.5,0,3.5,7)]; m.pop(); return m
def flusen(t,auf=0):
    """Staubmaus: ein Knäuel aus Staub, das fliegt; auf: 1 bläht sich auf"""
    m=_m(); b=max(0,auf); r=12+5*b; R=np.random.default_rng(7); m.push((0,20,0))
    m.ell((0,0,0),(r,r*.92,r),'stb'); [m.ell(tuple(unit(v(*R.normal(size=3)))*r*.72+v(0,np.sin(t+i)*1.2,0)),(r*.42,)*3,'stb' if i%3 else 'stb2') for i in range(16)]
    for i in range(12): w=i*pi/6+.2*np.sin(t+i); m.cap((np.cos(w)*r*.9,np.sin(w)*r*.9,0),(np.cos(w+.25)*r*1.5,np.sin(w+.25)*r*1.45,(i%3-1)*5),.8,.25,'stb2')
    [m.ell((r*.8,3,s*5),(3.6,4.6+b,3.6),'ww') or m.ell((r*.8+2.6,3,s*5.2),(1.7,2.6,1.9),'rt') for s in(1,-1)]; m.box((r*.92,-5,0),(2,1+3*b,4),'ti',r=.8)
    for s in(1,-1): m.ell((-2,r*.95,s*6),(3,5.4,4.4),'stb2')
    P=v(-r,-2,0); w=pi
    for i in range(6): e=P+v(np.cos(w),np.sin(w),0)*4.4; m.cap(tuple(P),tuple(e),1.5-.15*i,1.4-.15*i,'by' if i%2 else 'stb2'); P=e; w+=.4*np.sin(t+i*.9)
    m.pop(); return m
PROPS=['klotzturm','pantoffel','zug','stifte','puzzle','bettpfosten','murmeln','nachtlicht','socken2','buchstapel2','decke_','karton','klotz','sternbrett','lineal','buntstift']
ALLE=keller.ALLE+PROPS
def stern5(r,k=.45): return [(np.sin(i*pi/5)*(r if i%2==0 else r*k),np.cos(i*pi/5)*(r if i%2==0 else r*k)) for i in range(10)][::-1]
def wuerfel(m,x,y,z,c,k=13,t=None):
    m.box((x,y+k,z),(k,k,k),c,r=2); m.box((x,y+k,z+k),(k*.76,k*.76,.8),'pl3',r=1)
    if t=='stern': m.poly([(x+a,y+k+b) for a,b in stern5(k*.56)],z+k+1,.8,c,bev=.5)
    elif t: m.ell((x,y+k,z+k+1),(k*.45,k*.45,1),c)
def prop(n):
    if n not in PROPS: return keller.prop(n)
    m=_m(); yaw=.28; R=np.random.default_rng(sum(map(ord,n)))
    if n=='klotzturm': wuerfel(m,-15,0,0,'by',14,'stern'); wuerfel(m,16,0,2,'by2',14,'r'); wuerfel(m,-2,28,0,'by3',14,'stern'); m.push((0,56,0),ry(.4)); wuerfel(m,0,0,0,'by4',13,'r'); m.pop(); m.poly([(-14,82),(14,82),(0,104)],0,12,'by',bev=2)
    if n=='pantoffel': # so groß wie ein Boot
        m.push((0,0,0)); m.poly([(-62,0),(60,0),(66,6),(60,11),(-62,11)],0,24,'fl2',bev=5); m.ell((-8,12,0),(50,5,20),'pl3'); m.ell((28,18,0),(36,24,25),'fl',pat=lambda q:np.mod(q[...,0]*.8+q[...,1],11)<2.4,mat2='fl2'); m.ell((-6,20,0),(14,17,20),'ti'); m.ell((40,42,0),(11,11,11),'pl3'); m.pop()
    if n=='zug': # Holzeisenbahn
        for x,c in((-44,'by2'),(0,'by3')): m.box((x,13,0),(18,7,12),c,r=2); [m.ell((x+d,6,s*12),(6.4,6.4,2.6),'dk') for d in(-11,11) for s in(1,-1)]; m.cap((x+18,9,0),(x+26,9,0),1.8,1.8,'eg'); wuerfel(m,x-5,20,0,'by',7,'r'); wuerfel(m,x+9,20,0,'by4',7,'stern')
        m.box((46,14,0),(20,8,12),'by',r=2); m.cap((40,30,0),(62,30,0),10,10,'by'); m.box((32,34,0),(8,16,12),'by2',r=2); m.box((32,52,0),(12,2.4,15),'by3',r=1.4); m.cap((58,38,0),(58,54,0),3.6,5.4,'by3'); [m.ell((x,7,s*12),(7.4,7.4,2.8),'dk') for x in(32,48,62) for s in(1,-1)]; m.ell((73,30,0),(2,5,5),'lz')
    if n=='stifte': m.cap((0,4,0),(0,44,0),20,21,'by2',pat=lambda q:np.mod(q[...,1],15)<4,mat2='ww'); [(m.push((x,40,z),rz(a)),m.cap((0,0,0),(0,42+h,0),4,4,c),m.cap((0,42+h,0),(0,52+h,0),4,1.4,'pl3'),m.cap((0,51+h,0),(0,55+h,0),1.4,.3,c),m.pop()) for x,z,a,h,c in((-10,0,.24,4,'by'),(0,-5,.02,14,'by3'),(10,0,-.22,0,'by4'),(3,8,-.08,7,'mu'))]
    if n=='puzzle': [(m.push((x,y,z),rz(a)@rx(-.2)),m.box((0,0,0),(15,15,2.4),c,r=1.6),m.ell((0,17,0),(5.4,5.4,2.4),c),m.ell((17,0,0),(5.4,5.4,2.4),c),m.ell((0,-13,2),(4.6,4.6,1),'ti'),m.pop()) for x,y,z,a,c in((-22,18,0,.2,'by2'),(16,20,4,-.35,'by'),(-2,48,-4,.7,'by3'))]
    if n=='bettpfosten': m.box((0,88,0),(17,92,15),'hz',r=5,pat=lambda q:np.mod(q[...,0]+np.sin(q[...,1]*.05)*4,9)<1.4,mat2='hz2'); [m.box((0,y,0),(20,5,18),'hz2',r=3) for y in(10,60,150)]; m.ell((0,36,14),(9,9,5),'gd'); yaw=.2
    if n=='murmeln': [m.ell((x,r,z),(r,r,r),c,pat=lambda q,r=r:np.abs(q[...,1]+np.sin(q[...,0]*.4)*3)<r*.22,mat2='ww') or m.ell((x+r*.35,r*1.5,z+r*.7),(r*.18,r*.18,r*.2),'ws') for x,r,z,c in((-26,15,0,'by2'),(4,20,-4,'mu'),(32,12,6,'by4'),(16,8,16,'by3'))]
    if n=='nachtlicht': m.cap((0,2,0),(0,8,0),17,15,'fl'); m.ell((0,28,0),(17,17,17),'lz',pat=lambda q:np.hypot(q[...,0]-6,q[...,1]-5)<14,mat2='lz2'); [m.poly([(x+a,y+b) for a,b in stern5(6)],14,1.4,'lz',bev=.6) for x,y in((-22,52),(21,56),(3,66))]; m.cap((-10,8,0),(-22,49,10),.7,.7,'eg'); m.cap((10,8,0),(21,52,10),.7,.7,'eg'); m.cap((0,40,0),(3,62,10),.7,.7,'eg')
    if n=='socken2': [m.cap((x,8+abs(i-2)*2,z),(x+13,10,z+3),8,8.6,'so' if i%2 else 'ww') for i,(x,z) in enumerate(((-32,0),(-18,2),(-4,0),(10,-2),(22,0)))]; m.cap((34,12,0),(42,32,0),9,9.4,'so2')
    if n=='buchstapel2': [m.push((R.uniform(-5,5),y,0),ry(R.uniform(-.2,.2))) and (m.box((0,0,0),(40,6.4,20),c,r=1.4),m.box((2,0,2),(38,4.8,20),'pp',r=.6),m.pop()) for y,c in((7,'by2'),(20,'by'),(33,'by4'),(46,'fl'))]; m.push((4,54,0),rz(.18)); m.box((0,8,0),(26,1.6,17),'by3',r=.8); m.pop()
    if n=='decke_': [m.poly([(x-17,176),(x+17,176),(x+15,74+h),(x+4,62+h),(x-8,66+h),(x-16,78+h)],np.sin(i*1.9)*6,7,'fl' if i%2 else 'fl2',bev=5) for i,(x,h) in enumerate(((-52,0),(-24,-14),(6,-6),(36,-20),(60,2)))]; yaw=.1
    if n=='karton': # ein leerer Karton mit sechs Mulden
        m.box((0,36,0),(56,36,12),'pl',r=1.2); m.box((0,36,10),(51,31,5),'dk2',r=1); [(m.ell((x,54,15),(5,5,1.4),'ti'),m.cap((x,46,15),(x,28,15),6,5,'ti'),m.cap((x-3,26,15),(x-4,14,15),2.6,2.4,'ti'),m.cap((x+3,26,15),(x+4,14,15),2.6,2.4,'ti')) for x in(-40,-24,-8,8,24,40)]; m.box((0,75,-6),(56,2.4,14),'pl2',r=1); yaw=.12
    if n=='klotz': m.box((0,-9,0),(33,9,14),'by',r=2.4); m.box((0,-9,14),(28,6,.8),'pl3',r=1); [m.poly([(x+a,-9+b) for a,b in stern5(5)],15,.8,c,bev=.4) for x,c in((-17,'by2'),(0,'by'),(17,'by4'))]; yaw=.1
    if n=='sternbrett': [m.poly([(x+a,y+b) for a,b in stern5(r)],z,2.4,'lz',bev=1.4) for x,y,r,z in((-22,-9,11,3),(0,-8,13,5),(22,-9,11,3),(-11,-13,7,0),(11,-13,7,0))]; m.box((0,-1.6,0),(33,1.6,10),'lz2',r=1); yaw=.06
    if n=='lineal': m.box((0,-3,0),(50,3,12),'by3',r=1,pat=lambda q:(np.mod(q[...,0],8)<1)&(q[...,1]>-1),mat2='ti'); yaw=.1
    if n=='buntstift': m.cap((-34,-5,0),(24,-5,0),6,6,'mu',pat=lambda q:np.mod(q[...,2]+3,6)<.8,mat2='fl2'); m.cap((24,-5,0),(35,-5,0),6,2.2,'pl3'); m.cap((35,-5,0),(39,-5,0),2.2,.5,'mu'); m.cap((-40,-5,0),(-35,-5,0),6,6,'by'); m.box((-4,-.6,0),(34,1,9),'fl',r=.8); yaw=.1
    im=m.render(yaw=yaw,pitch=.12); return im,im.info['o']
def welten23(OUT):
    """23 Unter dem Bett: Lattenrost als Himmel, die herabhängende Decke, dahinter ein Streifen Mondlicht"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#0c0a20','#141236','#1e1c4c','#2a2c66','#3c4684']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]
    g=np.floor(np.clip(1-np.abs(y-196)/90,0,1)*6+by)/6; c+=g[...,None]*np.array([40,62,110],F)*.8; q=y>184; c[q]=c[q]*.4+np.array([110,150,220],F)*.34 # Mondlicht auf den Dielen
    for X in np.arange(-10,500,60): # Falten der Decke, die vorn herunterhängt
        k=150+16*np.sin(X*2*pi/160)+6*np.sin(x*2*pi/60); d=np.abs(x-X)/30; q=(y<k)&(d<=1); c[q]=(np.array([58,46,108],F)*(1.15-.55*d)[...,None])[q]*(.55+.45*y/170)[...,None][q]; q2=q&(y>k-5); c[q2]=np.array([150,130,210],F)
        for j in range(3): sx,sy=X,40+j*42+(int(X+10)//60%2)*20; q=(np.abs(x-sx)+np.abs(y-sy)<6)&(y<k-8); c[q]=np.array([120,104,176],F)
    q=y<34; c[q]*=.4
    for X in np.arange(0,480,48): q=(np.abs(x-X-24)<17)&(y<26); c[q]=np.array([92,62,54],F)*.8; q=(np.abs(x-X-24)<17)&(y>=26)&(y<29); c[q]=np.array([36,24,34],F)
    for X in np.arange(24,480,48):
        for i in range(8): yy=2+i*3.; q=(np.abs(x-X-24)<6)&(np.abs(y-yy-np.sin((x-X)*.4)*1.2)<.8); c[q]=np.array([120,124,150],F)
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel23.png')
    R=np.random.default_rng(23); U=lambda a,b:float(R.uniform(a,b)); F_=(('klotzturm','stifte','zug','bettpfosten','murmeln','buchstapel2','puzzle','nachtlicht','teddy'),('bettpfosten','klotzturm','teddy','buchstapel2','stifte','bettpfosten','pantoffel'))
    for e,(name,h) in enumerate((('fern',190),('mitte',205))):
        L=Image.new('RGBA',(1220*HD,h*HD)); al=AM.copy(); a=rgb(('#343a7c','#141030')[e]); t=(.66,.5)[e]
        AM.update({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c_)*(1-t)+a*t),g) for k,(c_,g) in al.items()})
        for i,n in enumerate(F_[e]):
            if n=='teddy': im=teddy(0).render(yaw=.5,pitch=.1,zoom=2.2+e*.4)
            else: im=prop(n)[0]; o=im.info['o']; z=1.25+e*.2; im2=im.resize((int(im.width*z),int(im.height*z)),Image.NEAREST); im2.info['o']=(o[0]*z,o[1]*z); im=im2
            ox,oy=im.info['o']; q=Image.new('RGBA',L.size); q.paste(im,(int((i*960/len(F_[e])+U(0,20)+100)*HD-ox),int((h-6)*HD-oy))); L.alpha_composite(q)
        AM.clear(); AM.update(al); save(kulisse.band(L,960*HD),f'{name}23')
    m=_m(); [m.box((i*120+(j%2)*60,-2.6,-12+j*13),(59.4,2.6,6.2),('dk','dk2','dk')[(i+j)%3],r=.8,pat=lambda q,j=j:np.mod(q[...,2]*.9+np.sin(q[...,0]*.06+j)*1.6,3.6)<.5,mat2='dk2') for i in range(-1,6) for j in range(3)]; m.box((240,-8,14),(260,3,2),'hz3',r=1)
    for j in range(3): m.box((240,-17-j*11,10),(262,5.2,4),('hz3','ti')[j%2],r=1,pat=lambda q,j=j:np.mod(q[...,0]+j*37,96)<1.6,mat2='ti')
    [m.cap((X,-6,15),(X+U(8,18),-9-U(0,4),17),2.2,.6,'stb2') for X in(70,190,330,430)]; m.box((240,-46,8),(260,5,6),'ti',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden23')
