"""Region 5, die Küche: Olifaron, der Teekannenelefant, Küchengerät, das lebt, Geschirr und die Kacheln am Morgen."""
from dach import *
from dach import stern5
from amt import _m
import amt,dach
AM.update({'po':('#f4f8fa',.9),'po2':('#b8ccd8',.6),'pb':('#2f6ad0',.7),'pb2':('#1c3a8a',.6),'mi':('#4ad0a0',.6),'mi2':('#1f7a68',.5),'cr':('#d8e2ec',1.8),'cr2':('#76869a',1.4),'gu':('#ff7a2a',-1),'su':('#e0402a',.8),'te':('#c87a2a',.9),'br':('#d8984a',.15),'br2':('#8a5424',.12),'bu':('#ffe08a',.4),'gs':('#a8e0d8',1.6),'wi':('#f0e8d0',.2),'ap':('#e84a4a',.9)})
def zyl(m,a,b,r1,r2,mat,**k): # Zylinder mit flachen Enden, steht senkrecht
    a0=v(*a); L=max(.6,b[1]-a[1]); R=max(r1,r2)
    def f(p): q=p-a0; t=np.clip(q[...,1]/L,0,1); d=np.hypot(q[...,0],q[...,2])-(r1+(r2-r1)*t)+1.; e=np.abs(q[...,1]-L/2)-L/2-.2+1.; return (np.sqrt(np.maximum(d,0)**2+np.maximum(e,0)**2)+np.minimum(np.maximum(d,e),0)-1.)*.9
    m.add(f,(a[0],a[1]+L/2,a[2]),float(np.hypot(R,L/2))+2,mat,**k)
def zwiebel(q): return (np.abs(np.sin(q[...,0]*.32+np.sin(q[...,1]*.25)*1.6)+np.sin(q[...,1]*.36+np.sin(q[...,0]*.2)*1.4))<.26) # blaue Ranken auf Porzellan
def elefant(lauf=0,hieb=0,neig=0,maul=0,befallen=False):
    """Olifaron: ein Elefant aus Porzellan, der Rüssel ist die Tülle. hieb: -1 Rüssel hoch und vorn aufgestiegen, 1 Rüssel schlägt vorn auf; maul: Dampf und Tee"""
    m=K(); g=befallen; m.mats={**MATS,'p1':('#6e6a80' if g else '#f4f8fa',.9),'p2':('#464058' if g else '#b8d4dc',.6),'b1':('#a03a5a' if g else '#2f8ad0',.7),'b2':('#5a1c3c' if g else '#1c4a9a',.6),'gd':('#a08a5a' if g else '#ffd06a',1.5),'au':('#ff5a3a' if g else '#6affc0',-1),'na':('#14121e',1.),'wx':('#c0242e',1.2),'pp':('#efe4c8',.1),'zh':('#e8dcc8',.8),'te':('#7a2a5a' if g else '#e09a3a',.9)}; m.names=list(m.mats)
    a=max(0,-hieb); b=max(0,hieb); m.push((-14*a,0,0),rz(neig+a*.3-b*.1)); m.push((14*a,-abs(np.sin(lauf))*1.4,0))
    m.ell((-6,4,0),(29,23,21),'p1',pat=zwiebel,mat2='b1'); m.cap((-6,-9,0),(-6,-10,0),21,19,'p2'); [m.cap((-6+np.cos(t)*24,-8,np.sin(t)*20),(-6+np.cos(t+.42)*24,-8,np.sin(t+.42)*20),1.5,1.5,'gd') for t in np.arange(0,6.3,.42)]
    m.ell((-7,25,0),(17,5,14),'p2'); m.ell((-7,28,0),(13,5.4,11),'p1',pat=zwiebel,mat2='b1'); m.ell((-7,36+maul*2,0),(4,4.4,4),'gd') # Deckel mit Knauf
    [m.cap((-33+np.cos(t)*11,7+np.sin(t)*13,0),(-33+np.cos(t+.35)*11,7+np.sin(t+.35)*13,0),3.1,3.1,'b2' if i%2 else 'gd') for i,t in enumerate(np.arange(1.2,5.,.35))] # Henkel
    for i,(x,s) in enumerate(((15,1),(15,-1),(-21,1),(-21,-1))): # Beine wie umgedrehte Tassen
        sw=np.sin(lauf+(0 if (x>0)==(s>0) else pi))*(.34 if lauf else 0); up=a*(1. if x>0 else 0); m.push((x,-9,s*11),rz(sw+up*(.9 if s>0 else .6))); m.cap((0,0,0),(0,-18,0),9,8,'p1'); m.cap((0,-20,0),(0,-29,0),8.4,10.4,'p1',pat=zwiebel,mat2='b1'); m.ell((0,-31,0),(11.4,3,11),'gd'); [m.ell((9.4-abs(z)*.2,-29.6,z),(2.6,2.4,2.2),'zh') for z in(-5,0,5)]; m.pop()
    kx,ky=24+b*3-a*3,13+a*7-b*4; m.push((kx,ky,0),rz(a*.3-b*.28)); m.ell((0,0,0),(15,15.4,14),'p1'); m.ell((4,8,0),(9,6,9),'p2'); [m.ell((9.6,3,s*7.4),(4,4.2,3),'na') or m.ell((11,3.4,s*8.4),(2.6,2.8,2.1),'au') for s in(1,-1)]; [m.push((9,8.4,s*7),rz(-.35 if g else .15)) or m.box((0,0,0),(4.6,1.3,3),'b2',r=1) or m.pop() for s in(1,-1)]
    for s in(1,-1): # Ohren: Untertassen
        m.push((-5,3,s*13),ry(s*(-.5+.16*np.sin(lauf)))@rx(-s*.12)); m.ell((-6,-1,0),(17,19,2.6),'p1',pat=lambda q:(np.abs(np.hypot(q[...,0]+6,q[...,1]+1)-13)<1.4),mat2='b1'); m.ell((-6,-1,s*1.4),(9,10,2),'p2',pat=zwiebel,mat2='b1'); m.pop(); m.cap((10,-8,s*6),(20,-14,s*8),2.8,1.7,'zh'); m.cap((20,-14,s*8),(28,-11,s*8.4),1.7,.4,'zh')
    P=v(12,-3,0); w=-.75+a*1.1-b*.3; k=.23+a*.02 # Rüssel: Tülle in S-Form
    if b: w=-.2; k=-.1
    for i in range(9): L=5.2+b*1.6; e=P+v(np.cos(w),np.sin(w),0)*L; r=6.2-i*.38; m.cap(tuple(P),tuple(e),r,r-.3,'p1' if i%3 else 'p2'); P=e; w+=(k if i>1 or a or b else -.12)*(1 if not b else (1.6 if i<4 else -.4))
    q=P+v(np.cos(w),np.sin(w),0)*2; m.cap(tuple(P),tuple(q),4.6,4.8,'gd'); m.ell(tuple(q+v(np.cos(w),np.sin(w),0)*1.6),(3.2,3.2,3.2),'te'); maul and m.ell(tuple(q+v(np.cos(w),np.sin(w),0)*(4+maul*4)),(4*maul+1,4*maul+1,4*maul+1),'p2')
    m.pop()
    if g: m.push((-14,6,20.4),rx(-.1)); m.ell((0,0,0),(7,7,2.2),'wx',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-4)<.7,mat2='na'); m.box((1,-9.4,-.4),(3.4,6.6,.8),'pp',r=.4); m.pop()
    m.pop(); m.pop(); return m
def toaster(t,auf=0):
    """Toaster auf vier Beinchen; auf: -1 Hebel unten und glühend, 1 Scheiben fliegen heraus"""
    m=_m(); a=max(0,-auf); b=max(0,auf); h=abs(np.sin(t))*4*(t!=0); [m.cap((x+3*np.sin(t+(x>0)*pi+(z>0)*pi)*(t!=0),0,z),(x,8,z),2.6,2,'cr2') or m.ell((x+3*np.sin(t+(x>0)*pi+(z>0)*pi)*(t!=0)+1.4,1.2,z),(4,2.4,3),'ti') for x in(-10,10) for z in(-6,6)]
    m.push((0,8+h,0),rz(-b*.12+a*.05)); m.box((0,14,0),(18,13-a*1.4,11),'cr',r=7); m.box((0,3,0),(18.6,2.6,11.6),'by',r=1.6); m.box((0,27-a*1.4,0),(12,1,3),'gu' if a else 'ti',r=.6); m.box((0,27-a*1.4,-5.6),(12,1,1.8),'gu' if a else 'ti',r=.6); m.box((0,27-a*1.4,5.6),(12,1,1.8),'gu' if a else 'ti',r=.6)
    m.box((18.4,16-a*8,0),(2.6,1.8,4),'ti',r=1); [m.ell((14.6,18,s*7),(3.8,4,3.4),'ww') or m.ell((17.4,18,s*7.6),(1.6,2.2,1.7),'rt') or (m.push((15,23,s*7),rx(-s*.4)),m.box((0,0,0),(3,1.1,3.6),'ti',r=.5),m.pop()) for s in(1,-1)]; m.box((18,8,0),(1,2+a*1.4,6),'ti',r=.8); [m.box((18.8,8.8+a,z),(.6,1,1),'ww',r=.3) for z in(-4,-1.4,1.4,4)]
    if b<.6: [m.box((0,28+6*(1-a)+z*.1,z*3.6),(10.6,7,1.8),'br',r=2.4) for z in(1,-1)]
    m.ell((-8,14,11),(4,4,1.2),'by3'); m.pop(); return m
def teebeutel(t,auf=0):
    """Teebeutel, schwebt am eigenen Faden; auf: 1 wringt sich aus"""
    m=_m(); b=max(0,auf); s=np.sin(t); m.push((0,24,0),rz(.14*s)); q=1-b*.4; m.poly([(-13*q,-16),(13*q,-16),(14*q,8),(6,17),(-6,17),(-14*q,8)],0,5.4-b*1.4,'wi',bev=4,pat=lambda p:p[...,1]<-3+np.sin(p[...,0]*.5+t)*1.6,mat2='te'); m.box((0,16,0),(6,2,3.4),'zn',r=.6)
    [m.ell((s_*4.6*q,3,5),(2.7,3.2,1.6),'ti') or m.ell((s_*4.6*q+.6,3.6,6.2),(1.2,1.4,.8),'gu') for s_ in(1,-1)]; m.ell((0,-4,5.2),(2.4,1.4+2.4*b,1.2),'ti'); P=v(0,18,0); w=1.4+.2*s
    for i in range(6): e=P+v(np.cos(w),np.sin(w),0)*4.4; m.cap(tuple(P),tuple(e),.7,.7,'ww'); P=e; w-=.34*np.cos(t*.5+i*.7)
    m.push(tuple(P+v(3,1,0)),rz(.3*s)); m.box((2,0,0),(6,5,.9),'mi',r=.7); m.box((2,0,1),(3.6,2.6,.4),'ww',r=.3); m.pop(); [m.ell((np.cos(i*2.1+t)*7*q,-18-b*5-i*1.5,3),(1.8,2.4,1.6),'te') for i in range(3)]; m.pop(); return m
def topf(t,auf=0):
    """Kochtopf, der überkocht: Deckel als Hut; auf: -1 Deckel zu und bebend, 1 Deckel weit auf"""
    m=_m(); a=max(0,-auf); b=max(0,auf); h=abs(np.sin(t))*4*(t!=0); [m.cap((s*2+5*np.sin(t+(s>0)*pi)*(t!=0),0,s*7),(0,9,s*7),3.4,2.6,'ap') or m.ell((s*2+5*np.sin(t+(s>0)*pi)*(t!=0)+2.6,1.4,s*7),(6,2.8,4),'ti') for s in(1,-1)]; m.push((0,8+h,0),rz(.05*np.sin(t)-b*.14))
    zyl(m,(0,3,0),(0,5,0),17,18.4,'ap'); zyl(m,(0,5,0),(0,22,0),18.4,18.6,'ap'); zyl(m,(0,23,0),(0,24,0),19.6,19.6,'cr'); [m.cap((-4,17,s*18),(6,17,s*22),2.4,2.4,'ti') for s in(1,-1)]; m.ell((0,24.6,0),(17,3,17),'su'); [m.ell((np.cos(i*2)*9,26+np.sin(t*2+i)*1.6,np.sin(i*2)*9),(3.4,2.6,3.4),'su') for i in range(4)]
    [m.ell((16.4,15,s*7),(3.4,4.2,3.6),'ww') or m.ell((19,15,s*7.4),(1.4,2.2,1.8),'ti') for s in(1,-1)]; m.box((18,7,0),(1.6,1.6+b*1.6,6.4),'ti',r=1)
    m.push((-17,26,0),rz(b*1.15+.04*np.sin(t*2)+a*.03)); m.ell((17,3,0),(19,6,19),'cr',pat=lambda q:np.abs(np.hypot(q[...,0]-17,q[...,2])-13)<.9,mat2='cr2'); m.ell((17,10.6,0),(4,3.6,4),'ti'); m.pop(); m.pop(); return m
PROPS=['topfturm','kessel_','geschirr','gewuerze','kellen','kuehlschrank','spuele','nudelholz','muehle','tasse_','kuchen','fensterk','eieruhr','brotkasten','tafel_','deckel','tablett','tablett2']
ALLE=dach.ALLE+PROPS
def prop(n):
    if n not in PROPS: return dach.prop(n)
    m=_m(); yaw=.26; R=np.random.default_rng(sum(map(ord,n)))
    if n=='topfturm':
        for y,r,h,c in((0,30,24,'mi'),(30,24,20,'ap'),(56,18,15,'cr')): zyl(m,(0,y+4,0),(0,y+h,0),r,r,c); zyl(m,(0,y+h+1,0),(0,y+h+2,0),r+1.4,r+1.4,'cr2'); [m.cap((s*r,y+h*.7,-5),(s*(r+7),y+h*.7,5),2.4,2.4,'ti') for s in(1,-1)]
        m.ell((0,75,0),(19,5,19),'cr'); m.ell((0,81,0),(4,3.6,4),'ti')
    if n=='kessel_': # Pfeifkessel
        m.ell((0,24,0),(30,25,27),'by',pat=lambda q:q[...,1]<9,mat2='rj'); m.ell((0,47,0),(13,4,12),'cr'); m.ell((0,53,0),(4.4,4.4,4.4),'ti'); m.cap((24,30,0),(43,50,0),7,4,'by'); m.ell((44,52,0),(5,4.4,5),'cr'); [m.cap((np.cos(w)*25,40+np.sin(w)*30,0),(np.cos(w+.3)*25,40+np.sin(w+.3)*30,0),2.8,2.8,'ti') for w in np.arange(.4,2.6,.3)]; m.ell((-8,34,24),(7,6,4),'ww')
    if n=='geschirr': [m.ell((R.uniform(-1.6,1.6),3+i*4.6,0),(30-(i%4==3)*3,3.2,28),'po' if i%2==0 else 'po2',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,2])-24)<1.6,mat2='pb') for i in range(12)]; zyl(m,(0,60,0),(0,72,0),11,14,'po',pat=zwiebel,mat2='pb'); [m.cap((14+np.cos(w)*7,67+np.sin(w)*7,0),(14+np.cos(w+.5)*7,67+np.sin(w+.5)*7,0),1.8,1.8,'pb') for w in np.arange(-1.6,1.5,.5)]
    if n=='gewuerze':
        m.box((0,3,0),(50,3,12),'bg',r=1)
        for i,c in enumerate(('su','gu','by3','gr','bg2')): x=-38+i*19; zyl(m,(x,9,0),(x,30,0),8,8,'gs',pat=lambda q,h=16+i%3*4:q[...,1]<h,mat2=c); zyl(m,(x,35,0),(x,38,0),7.4,7.4,'kn'); m.box((x,20,8),(5,4,.8),'ww',r=.4)
    if n=='kellen': # hängt an der Wand
        m.cap((-46,150,-6),(46,150,-6),2,2,'mg')
        for i,x in enumerate((-36,-14,10,34)):
            m.cap((x,149,-4),(x,98,-4),1.8,1.6,'cr2' if i%2 else 'bg')
            if i==0: m.ell((x,90,-3),(10,11,7),'cr')
            elif i==1: m.box((x,86,-4),(9,14,1.6),'cr',r=3,pat=lambda q:np.mod(q[...,0]+14,5)<1.4,mat2='ti')
            elif i==2: [m.ell((x,84,-4),(4+k*3,15,1+k*2.4),'cr2',pat=lambda q:np.mod(np.arctan2(q[...,2]+4,q[...,0]-10)*4/pi,1)<.5,mat2='ti') for k in range(2)]
            else: m.poly([(x-10,100),(x+10,100),(x+8,74),(x-8,74)],-4,2,'kn',bev=1.4)
        yaw=.1
    if n=='kuehlschrank': m.box((0,64,0),(34,64,24),'mi',r=7); m.box((0,92,24),(31,33,1.4),'gs',r=5); m.box((0,30,24),(31,26,1.4),'gs',r=5); [m.cap((-24,y,27),(-24,y+20,27),2.2,2.2,'cr') for y in(76,30)]; m.box((8,100,26),(10,12,.7),'ww',r=.4); [m.box((8,104-i*4,26.8),(7,.8,.3),'bt',r=.2) for i in range(4)]; m.ell((8,111,27),(2,2,1),'by'); m.box((14,84,26),(6,5,.7),'by3',r=.4)
    if n=='spuele': m.box((0,26,0),(48,26,20),'wi',r=2); [m.box((x,24,20),(21,20,1),'ww',r=1.4) or m.ell((x+15*(-1 if x>0 else 1),30,22),(2,2,1.4),'mg') for x in(-24,24)]; m.box((0,54,0),(50,3,22),'zn',r=1); m.cap((0,56,-10),(0,84,-10),2.8,2.4,'cr'); [m.cap((0,84+np.sin(w)*8,-2-np.cos(w)*8),(0,84+np.sin(w+.5)*8,-2-np.cos(w+.5)*8),2.4,2.4,'cr') for w in np.arange(0,3,.5)]; m.ell((0,76,6),(1.6,3,1.6),'wa'); [m.ell((-30+i*9,60,2),(7,7,7),'sm') for i in range(3)]
    if n=='nudelholz': m.cap((-34,11,0),(34,11,0),11,11,'br',pat=lambda q:np.mod(q[...,1]+np.sin(q[...,0]*.1)*2,6)<.7,mat2='br2'); [m.cap((s*44,11,0),(s*56,11,0),4,5,'ap') for s in(1,-1)]
    if n=='muehle': zyl(m,(0,4,0),(0,12,0),16,12,'bg'); zyl(m,(0,14,0),(0,48,0),9,12,'bg',pat=lambda q:np.mod(q[...,1],9)<1.2,mat2='bg2'); zyl(m,(0,50,0),(0,54,0),13,13,'mg'); m.ell((0,68,0),(13,14,13),'bg'); m.ell((0,84,0),(4.6,4.6,4.6),'mg')
    if n=='tasse_': m.ell((0,3,0),(34,3.4,32),'po',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,2])-27)<1.6,mat2='pb'); zyl(m,(0,8,0),(0,36,0),13,21,'po',pat=zwiebel,mat2='pb'); m.ell((0,43,0),(23,3.4,23),'po2'); m.ell((0,45,0),(20,2.4,20),'te'); [m.cap((26+np.cos(w)*10,28+np.sin(w)*12,0),(26+np.cos(w+.4)*10,28+np.sin(w+.4)*12,0),2.8,2.8,'pb') for w in np.arange(-1.7,1.6,.4)]
    if n=='kuchen': m.ell((0,3,0),(33,3,31),'po'); zyl(m,(0,8,0),(0,17,0),25,25,'br'); zyl(m,(0,19,0),(0,21,0),25.6,25.6,'ww'); zyl(m,(0,24,0),(0,32,0),24,24,'br'); m.ell((0,37,0),(26,7,26),'ro_'); [m.ell((np.cos(i*pi/3)*17,43,np.sin(i*pi/3)*17),(3.6,3.6,3.6),'su') for i in range(6)]; [m.cap((x,42,z),(x,54,z),1.4,1.4,c) or m.ell((x,57,z),(1.6,3,1.6),'lt') for x,z,c in((-9,2,'kr1'),(-4,-6,'kr2'),(0,5,'kr3'),(4,-6,'kr4'),(9,2,'kr5'),(0,-1,'pa2'))]
    if n=='fensterk': # Küchenfenster, draußen wird es hell
        m.box((0,112,-6),(42,32,3),'ww',r=1.4); m.box((0,112,-3),(36,26,1),'ki',r=.6,pat=lambda q:q[...,1]<103,mat2='ro_'); m.ell((12,98,-2),(9,9,1),'lk'); m.box((0,112,-1.4),(1.6,26,1),'ww',r=.4); m.box((0,112,-1.4),(36,1.6,1),'ww',r=.4); m.box((0,78,0),(46,2.4,8),'ww',r=1); [m.poly([(s*44,146),(s*16,146),(s*30,116),(s*40,84),(s*46,84)][::s],2,2.4,'ap',bev=2,pat=lambda q:(np.mod(q[...,0],9)<4)&(np.mod(q[...,1],9)<4),mat2='ww') for s in(1,-1)]; m.cap((-50,147,2),(50,147,2),1.8,1.8,'mg'); m.cap((-20,82,3),(-20,90,3),6,7,'ro'); [m.cap((-20,92,3),(-20+x,104,3),1.6,.8,'gn') for x in(-8,-2,4)]; yaw=.08
    if n=='eieruhr': # steht auf fast sieben
        m.ell((0,24,0),(23,24,20),'by3'); m.box((0,3,0),(16,3,14),'mg',r=1.6); m.push((0,25,17),rx(.0)); m.ell((0,0,0),(18,18,4),'ww',pat=lambda q:(np.hypot(q[...,0],q[...,1])>14)&(np.mod(np.arctan2(q[...,1],q[...,0])*6/pi+.1,1)<.2),mat2='ti'); m.push((0,0,4.4),rz(.1)); m.box((0,6,0),(1.1,7,.7),'ti',r=.4); m.pop(); m.push((0,0,4.8),rz(2.6)); m.box((0,4,0),(1.4,5,.7),'by',r=.4); m.pop(); m.pop(); m.ell((0,50,0),(5,4,5),'mg'); yaw=.18
    if n=='brotkasten': m.box((0,16,0),(36,16,17),'bg',r=3); m.cap((-33,27,-2),(33,27,-2),15,15,'bg',pat=lambda q:np.mod(np.arctan2(q[...,2]+2,q[...,1]-27)*9/pi,1)<.2,mat2='bg2'); m.box((0,22,17),(6,1.6,2),'mg',r=.8); m.ell((-10,49,0),(20,9,10),'br',pat=lambda q:np.mod(q[...,0],9)<1.6,mat2='br2')
    if n=='tafel_': # Einkaufszettel an der Wand
        m.box((0,118,-6),(30,34,2.4),'bg',r=1.4); m.box((0,118,-3.4),(26,30,1),'dk2',r=.6); [m.box((-5+(i%2)*3,136-i*8,-2.2),(14-(i%3)*3,1.2,.4),'ww',r=.3) for i in range(6)]; m.box((-1,96,-2.2),(17,1.4,.5),'by',r=.3); yaw=.08
    if n=='deckel': m.ell((0,-6,0),(35,8,22),'cr',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,2]*1.6)-28)<1.6,mat2='cr2'); m.box((0,-1.6,0),(26,1.6,14),'cr2',r=1.4); m.ell((0,-14,0),(7,4,7),'ti'); yaw=.1
    if n[:7]=='tablett': w=48 if n=='tablett' else 34; m.box((0,-3,0),(w,3,12),'cr' if w==48 else 'br',r=1.6,pat=lambda q:np.mod(q[...,0],16)<1.2,mat2='cr2' if w==48 else 'br2'); [m.cap((s*(w+1),-1,-6),(s*(w+1),-1,6),2.4,2.4,'mg') for s in(1,-1)]; [m.cap((x,-6,0),(x,-14,0),1.6,1.2,'mg') for x in(10-w,w-10)]; yaw=.1
    im=m.render(yaw=yaw,pitch=.14); return im,im.info['o']
def welten25(OUT):
    """25 Die Küche: Kacheln, ein großes Fenster mit dem ersten Licht, eine Lampe über dem Tisch"""
    save=lambda im,k:im.quantize(220,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+k+'.png')
    c=kulisse.verlauf(480,270,['#1c4a5a','#2a6a72','#3c8a84','#5aa894','#7ac0a0']); y,x=np.mgrid[0:270,0:480].astype(F); by=np.tile(kulisse.BY,(68,120))[:270,:480]
    i,j=np.floor(x/24),np.floor(y/24); u,w=np.mod(x,24),np.mod(y,24); c*=(.95+.06*np.sin(i*2.1+j*3.7))[...,None]; c[(u<1.2)|(w<1.2)]*=.72; q=((u>=1.2)&(u<2.4))|((w>=1.2)&(w<2.4)); c[q]=np.clip(c[q]*1.14,0,255)
    q=(np.mod(i*3+j*5,11)==0)&(np.hypot(u-12.5,w-12.5)<7)&(np.abs(np.hypot(u-12.5,w-12.5)-4.6)<1.6); c[q]=np.array([244,240,214],F)*.8 # einzelne Kacheln mit Ring
    q=np.abs(y-196)<4; c[q]=np.array([232,176,90],F)*.8
    d=np.hypot((x-240)*.8,y-84); g=np.floor(np.clip(1-d/210,0,1)*7+by)/7; c+=g[...,None]*np.array([110,70,60],F)*.7
    q=(np.abs(x-240)<88)&(y>14)&(y<158); c[q]=np.array([246,238,220],F)*.86; q=(np.abs(x-240)<80)&(y>22)&(y<150); k=np.clip((y-22)/128,0,1)[...,None]; c[q]=((1-k)*np.array([70,92,170],F)+k*np.array([255,168,140],F))[q]; q2=q&(k[...,0]>.78); c[q2]=np.array([255,206,150],F)
    q3=(np.hypot(x-280,y-140)<20)&q; c[q3]=np.array([255,244,206],F); q4=q&(y>138+np.sin(x*.07)*5); c[q4]=np.array([84,70,120],F); q5=q&((np.abs(x-240)<2.4)|(np.abs(y-78)<2.4)); c[q5]=np.array([246,238,220],F)*.86
    for s in(-1,1): q=(np.abs(x-240-s*84)<20-(np.clip(y-50,0,200))*.02+np.sin(y*.05)*3)&(y>8)&(y<176); c[q]=np.where(((np.mod(x+s*3,14)<7)^(np.mod(y,14)<7))[q][...,None],np.array([214,74,74],F),np.array([244,232,214],F))*.82*(1-.2*(np.mod(x[q]+np.sin(y[q]*.06)*4,10)<3))[...,None]
    Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(128,dither=Image.Dither.NONE).save(OUT+'himmel25.png')
    R=np.random.default_rng(25); U=lambda a,b:float(R.uniform(a,b)); F_=(('kellen','topfturm','kuehlschrank','geschirr','spuele','kellen','muehle','kessel_','tafel_'),('kuehlschrank','spuele','herd','topfturm','esstisch','geschirr','kessel_'))
    for e,(name,h) in enumerate((('fern',190),('mitte',205))):
        L=Image.new('RGBA',(1220*HD,h*HD)); al=AM.copy(); a=rgb(('#3a8a88','#123a4a')[e]); t=(.6,.5)[e]
        AM.update({k:('#%02x%02x%02x'%tuple(int(q) for q in rgb(c_)*(1-t)+a*t),g) for k,(c_,g) in al.items()})
        for i,n in enumerate(F_[e]):
            z=1.15+e*.2; im=prop(n)[0]; o=im.info['o']; i2=im.resize((int(im.width*z),int(im.height*z)),Image.NEAREST); ox,oy=o[0]*z,o[1]*z
            q=Image.new('RGBA',L.size); q.paste(i2,(int((i*960/len(F_[e])+U(0,20)+100)*HD-ox),int((h-6)*HD-oy))); L.alpha_composite(q)
        AM.clear(); AM.update(al); save(kulisse.band(L,960*HD),f'{name}25')
    m=_m(); [m.box((X*30+15,-2.6,-15+j*15),(14.2,2.6,7),'po' if (X+j)%2 else 'mi',r=1.2) for X in range(-1,18) for j in range(3)]; m.box((240,-8,14),(260,3,2.4),'cr2',r=1)
    [(m.box((X,-28,12),(56,17,3),'wi',r=2.4),m.box((X,-28,15),(50,12,1),'ww',r=1.6),m.cap((X-12,-19,18),(X+12,-19,18),2,2,'mg')) for X in range(0,481,120)]; m.box((240,-30,2),(262,20,3),'ti',r=1); m.box((240,-48,8),(260,5,6),'hz3',r=1)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; g=Image.new('RGBA',(480*HD,51*HD)); g.alpha_composite(im.crop((int(ox),int(oy)-3*HD,int(ox)+480*HD,int(oy)+48*HD))); save(g,'boden25')
if __name__=='__main__':
    import os; os.makedirs('/tmp/w25',exist_ok=True); welten25('/tmp/w25/')
