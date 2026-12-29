from px3 import *
from heroes import d
pi=np.pi
MATS={'r':('#dc2238',.8),'r2':('#76122e',.6),'t':('#12a3a4',.8),'t2':('#0c4a68',.6),'p':('#7a40e2',.8),'p2':('#3a1c84',.6),'o':('#f0a41c',.8),'o2':('#96480f',.6),'i':('#dfe8f4',.9),'i2':('#52708f',.7),
 'gr':('#ffb03a',-1),'gt':('#b8ff5a',-1),'gp':('#ff7ae0',-1),'go':('#5ae8ff',-1),'gi':('#52ff9e',-1),'m':('#a9b6cc',1.1),'dm':('#4f5a78',.9),'k':('#262b44',.8),'w':('#e2ebf7',1.3)}
class K(Model):
    def __init__(s): super().__init__(MATS)
    def nozzle(s,c,r,g,back=(-1,0,0)):
        c=np.asarray(c,F); b=np.asarray(back,F); s.cap(tuple(c),tuple(c+b*r*1.4),r*.8,r,'dm'); s.ell(tuple(c+b*r*1.9),(r*.75,)*3,g)
    def bolts(s,pts,r,mat): [s.ell(p,(r,r,r),mat) for p in pts]
def lines(ax,per,wd): return lambda q:np.mod(q[...,ax],per)<wd
def hai(sw=0,jaw=0,tilt=.08,boese=False):
    """sw: Schwanzschlag, jaw: Maul 0 bis 1, boese: von der Fahlen Flut befallen"""
    m=K(); m.push((0,0,0),rz(tilt))
    if boese:
        m.mats={**MATS,'r':('#8e2440',.7),'r2':('#3a1430',.6),'gr':('#ff3a7a',-1),'i2':('#3c3a5a',.7)}
        for x,y,z,a in((-20,12,5,.5),(6,13,-6,-.2),(20,10,7,-.5),(-38,8,-3,.7)): m.cap((x,y,z),(x-9*a-3,y+13,z*1.9),2.6,1.2,'w'); m.cap((x-5*a-2,y+8,z*1.5),(x+5,y+17,z*2.4),1.6,.4,'w')
    m.ell((0,0,0),(40,13.5,14),'r',pat=lambda q:(np.mod(q[...,0]+np.abs(q[...,1])*.5,5)<1.5)&(q[...,0]>8)&(q[...,0]<22)&(np.abs(q[...,1])<7),mat2='gr'); m.ell((4,-4,0),(34,10.5,12.6),'i2'); m.push((-28,1,0),ry(sw*.6)); m.cap((0,0,0),(-30,6,0),9.5,3.4,'r',pat=lines(0,10,1),mat2='r2'); m.push((-28,6,0),ry(sw*.9)@rz(0)); m.poly([(2,-2),(-6,5),(-16,21),(-30,33),(-24,11),(-20,1),(-28,-15),(-16,-11),(-4,-5)],0,2.4,'r',bev=4); m.poly([(-8,2),(-18,17),(-26,27),(-20,10),(-16,1)],0,2.9,'gr',bev=.8); m.pop(); m.pop()
    for n in range(4): m.push((-4-n*12,11.5-n*1.6,0),rz(.18)); m.box((0,0,0),(5.4,2.4,7.4-n*1.2),'r2',r=1.4); m.pop()
    m.poly([(-6,10),(8,12),(-2,22),(-16,36),(-24,38),(-20,24),(-22,12)],0,2.6,'r',bev=4,pat=lambda q:np.abs(q[...,0]+8+(q[...,1]-12)*.55)<.8,mat2='gr')
    for s in(1,-1):
        m.push((8,-4,s*10),rx(s*(pi/2+.35))); m.poly([(10,0),(-10,0),(-24,30),(-34,36),(-20,34),(-6,24)] if s>0 else [(10,0),(-10,0),(-24,30),(-34,36),(-20,34),(-6,24)],0,2.4,'r',bev=4); m.poly([(4,4),(-4,4),(-20,28),(-10,22)],0,2.8,'r2',bev=1.4); m.pop()
        m.box((-14,2,s*14),(12,4.6,4),'dm',r=2); m.nozzle((-26,2,s*14),4.6,'gr'); m.box((-10,2,s*17),(7,1.2,1.6),'gr',r=.5)
    m.cap((30,0,0),(44,0,0),11,8.6,'r2'); m.push((50,2,0),rx(pi/2)); m.poly([(-10,-12),(-8,-30),(-3,-38),(7,-38),(10,-30),(9,-14),(13,0),(9,14),(10,30),(7,38),(-3,38),(-8,30),(-10,12)],0,6,'r',bev=6,pat=lambda q:(np.abs(q[...,0]-3-np.abs(q[...,1])*.03)<.8)&(np.abs(q[...,1])<27),mat2='gr'); m.pop()
    for s in(1,-1): m.ell((54,2,s*33.5),(4.6,4,4.2),'k'); m.ell((57,2.4,s*34),(2.4,2.2,2.6),'gr'); m.box((48,7,s*24),(5,1.6,7),'m',r=1.2)
    m.push((36,-8,0),rz(-jaw*.55)); m.box((8,-1-jaw*3,0),(10,3.6,9),'k',r=2)
    for n in range(-3,4): m.cap((16,0-jaw*3,n*2.6),(17,4-jaw*2,n*2.6),1.3,.2,'w')
    m.pop()
    for n in range(-3,4): m.push((53.4,-5.5,n*2.7),rz(0)); m.cap((0,0,0),(1,-4,0),1.3,.2,'w'); m.pop()
    m.pop(); return m
def krabbe(lauf=0,hieb=0,neig=0,boese=False,schlaff=0):
    """hieb: -1 Scheren erhoben, 1 vorgestoßen; schlaff: hängend"""
    m=K(); m.push((0,0,0),rz(neig))
    if boese: befall(m,{'o':('#8a6a3a',.6),'o2':('#4a3038',.5),'go':('#ff3a7a',-1)},((-18,18,10,.4),(4,20,-12,-.3),(-8,20,24,.5),(-20,16,-20,.2)))
    hx=stufe(hieb,-6,0,18,0,schlaff); hy=stufe(hieb,16,0,2,-10,schlaff); hr=stufe(hieb,.95,.25,-.12,-.45,schlaff)
    m.ell((0,0,0),(1,1,1),'o'); m.ell((0,2,0),(27,13,33),'o'); m.ell((0,-3,0),(25,9,30),'dm')
    m.push((-3,12,0),rx(pi/2)); m.poly([(26,-12),(28,0),(26,12),(16,30),(0,40),(-18,34),(-26,16),(-28,0),(-26,-16),(-18,-34),(0,-40),(16,-30)],0,6,'o',bev=11,pat=lambda q:(np.abs(np.hypot(q[...,0],q[...,1]*.72)-17)<.9),mat2='go'); m.pop()
    m.push((-3,17,0),rx(pi/2)); m.poly([(9,-7),(12,0),(9,7),(-6,12),(-14,0),(-6,-12)],0,4,'o2',bev=4); m.pop(); m.ell((0,20.5,0),(4.6,2.6,4.6),'go')
    for s in(1,-1):
        for n in range(3): m.push((8-n*13,12,s*(33-n*3))); m.cap((0,0,0),(-1,7,s*9),3.4,.4,'m'); m.pop()
        m.cap((22,8,s*8),(29,17,s*10),2.2,2,'dm'); m.ell((30,18.6,s*10.4),(3.8,3.8,3.8),'go')
        for n in range(3):
            x=2-n*13; m.cap((x,-3,s*26),(x-3,9,s*47),4.4,3.8,'o2'); m.ell((x-3,9,s*47),(4.6,4.6,4.6),'dm'); g=lauf+n*2.1+(s>0)*pi; m.cap((x-3,9,s*47),(x-5+np.cos(g)*6*(lauf!=0),-24+max(0,np.sin(g))*7*(lauf!=0),s*55),4,1,'o',pat=lambda q:np.mod(q[...,1],9)<1.2,mat2='o2')
        m.cap((16,0,s*26),(33+hx,4+hy,s*38),6,5.4,'dm'); m.ell((34+hx,4+hy,s*38),(7,7,7),'o2')
        m.push((36+hx,5+hy,s*37),ry(s*.35)@rz(hr)); m.box((8,0,0),(9,7.6,7),'o',r=4); m.box((8,8,0),(6,1.4,3),'go',r=.6)
        m.poly([(12,2),(16,13),(28,19),(44,15),(54,4),(42,7),(31,6.4),(24,1)],0,6.4,'o',bev=5); m.poly([(12,-1),(16,-9),(30,-13),(50,-3),(40,-4),(28,-4),(22,-1)],0,5,'o2',bev=4)
        for x,y in((30,6),(36,6.6),(42,6.2)): m.cap((x,y,0),(x+.6,y-3.4,0),1.6,.4,'w')
        m.pop()
    m.box((25,1,0),(4,4.4,10),'k',r=2); [m.box((28,1,z),(1.6,3.4,.9),'go',r=.4) for z in(-6,-3,0,3,6)]; m.pop(); return m
def befall(m,um,dorn):
    """von der Fahlen Flut befallen: fahle Farben und Korallendornen"""
    m.mats={**MATS,**um}
    for x,y,z,a in dorn: m.cap((x,y,z),(x-9*a-3,y+14,z*1.9),2.7,1.2,'w'); m.cap((x-5*a-2,y+8,z*1.5),(x+5,y+18,z*2.4),1.6,.4,'w')
def narwal(sw=0,tilt=.1,boese=False):
    m=K(); m.push((0,0,0),rz(tilt))
    if boese: befall(m,{'p':('#5a3a8a',.7),'p2':('#241848',.6),'gp':('#ff3a7a',-1),'i':('#8a90b0',.7)},((-22,13,6,.5),(4,14,-6,-.3),(22,14,6,.3),(-40,10,-3,.6)))
    m.ell((0,0,0),(1,1,1),'p'); m.ell((0,0,0),(42,15,15),'p',pat=lambda q:(np.abs(q[...,1]-3-3*np.sin(q[...,0]*.12))<.9)&(q[...,0]<28)&(q[...,0]>-34),mat2='gp'); m.ell((4,-5,0),(36,11.4,13.6),'i'); m.push((-28,1,0),ry(sw*.5)); m.cap((0,0,0),(-30,9,0),10.5,3.6,'p',pat=lines(0,10,1),mat2='p2'); m.pop()
    m.ell((32,4,0),(17,13,13),'p'); m.ell((35,-3,0),(14,8.4,11),'p2')
    for n in range(4): m.push((22-n*15,14-n*.9,0),rz(.1-n*.07)); m.poly([(8,-3),(5,3),(-6,7),(-11,6),(-8,-3)],0,8-n*1.2,'p2',bev=5); m.pop()
    m.cap((44,8,0),(106,24,0),4.8,.4,'w',pat=lambda q:np.mod(q[...,0]*.9+np.arctan2(q[...,2],q[...,1]-8-(q[...,0]-44)*.26)*1.4,8)<2.2,mat2='gp'); m.cap((41,7.4,0),(50,9.6,0),7,5.6,'m')
    for s in(1,-1):
        m.ell((40,5,s*10.2),(3.4,2.6,2.6),'gp'); m.push((10,-7,s*12),rx(s*(pi/2+.5))); m.poly([(9,0),(-9,0),(-24,20),(-28,30),(-14,28),(2,16)],0,2.8,'p',bev=4); m.poly([(4,3),(-5,3),(-19,20),(-10,20)],0,3.2,'p2',bev=1.4); m.pop()
        m.push((-28-30*np.cos(sw*.5),10,30*np.sin(sw*.5)),ry(sw*.8)@rx(s*pi/2-.1+sw*.3)); m.poly([(6,0),(-4,0),(-12,10),(-26,26),(-32,27),(-24,10),(-16,0)][::1],0,2.6,'p',bev=4,pat=lambda q:np.abs(q[...,0]+q[...,1]*.9+6)<.9,mat2='gp'); m.pop()
        m.box((-12,-2,s*15.5),(14,5,4.4),'dm',r=2.4); m.nozzle((-26,-2,s*15.5),5.2,'gp'); m.box((-8,-2,s*19),(8,1.4,1.6),'m',r=.6)
    m.pop(); return m
def fang(lauf=0,hieb=0,boese=False,neig=0,auf=0):
    """lauf: Phase der Laufbeine, hieb: -1 Arme angelegt, 1 gestreckt, neig: Kippen, auf: Oberkörper aufgerichtet"""
    m=K(); m.push((0,0,0),rz(neig))
    if boese:
        m.mats={**MATS,'t':('#1f5c70',.7),'t2':('#1a2450',.6),'gt':('#ff3a7a',-1)}
        for x,y,z,a in((16,30,6,.4),(-4,20,-6,-.3),(-24,14,6,.6),(-42,12,-3,.2)): m.cap((x,y,z),(x-9*a-3,y+15,z*2),2.8,1.3,'w'); m.cap((x-5*a-2,y+9,z*1.6),(x+6,y+19,z*2.4),1.7,.4,'w')
    pts=[(30,20),(17,15),(4,9),(-9,4),(-22,0),(-35,-2),(-48,-2)]
    for n,(x,y) in enumerate(pts):
        R=14.5-n*.9; m.push((x,y,0),rz(.42-n*.08)); m.ell((0,0,0),(9.4,R,R),'t' if n%2==0 else 't2',pat=lambda q,R=R:(np.abs(q[...,1]-R*.35)<.8)&(q[...,0]>-3)&(q[...,0]<3),mat2='gt'); m.push((-2,R-2,0),rz(.3)); m.poly([(6,-2),(3,3),(-8,6),(-10,1),(-7,-3)],0,R*.7,'t',bev=5); m.pop()
        for s in(1,-1): m.cap((0,-R*.6,s*R*.6),(3,-R-6,s*(R+4)),2.4,2,'dm'); g=lauf+n*1.7+(s>0)*pi; m.cap((3,-R-6,s*(R+4)),(np.cos(g)*5,-14-y-6+max(0,np.sin(g))*5,s*(R+7)),2.2,.5,'t')
        m.pop()
    for a in(-.75,-.35,.35,.75): m.push((-52,-2,0),ry(a)@rz(.25)@rx(pi/2*.8)); m.poly([(0,-4),(-12,-8),(-30,-7),(-36,0),(-30,7),(-12,8),(0,4)],0,2,'t' if abs(a)>.5 else 't2',bev=4,pat=lambda q:(np.abs(q[...,1])<.8)&(q[...,0]>-30),mat2='gt'); m.pop()
    m.ell((42,28,0),(12,10,11),'t'); m.push((46,34,0),rz(-.2)); m.poly([(10,-4),(2,5),(-14,9),(-18,3),(-10,-4)],0,8,'t2',bev=5); m.pop(); m.box((50,23,0),(5,4,7),'k',r=2)
    for s in(1,-1):
        m.cap((48,34,s*6),(54,40,s*9),2,1.8,'dm'); m.ell((55,41,s*9.6),(3.4,3.4,3.8),'gt'); m.cap((50,30,s*5),(66,48,s*12),1.3,.9,'m'); m.cap((66,48,s*12),(38,66,s*19),.9,.3,'gt')
        # Schlagarm: Ellbogen und Faust wandern mit hieb
        e=max(0,hieb); z0=max(0,-hieb); L_=v(46+e*18-z0*6,-2+e*14+z0*4,s*20); H_=v(62+e*34-z0*14,16+e*2+z0*12,s*22)
        m.cap((34,14,s*13),tuple(L_),5.6,5,'dm'); m.ell(tuple(L_),(6,6,6),'t2'); m.cap(tuple(L_),tuple(H_),5.4,4.4,'t'); m.ell(tuple(H_),(5,5,5),'gt')
        m.push(tuple(H_),rz((-.55 if s>0 else -.15)*(1-e)+z0*.9)); m.poly([(-3,4),(3,7),(24,8),(46,1),(58,-10),(42,-6),(20,-3),(2,-5)],0,2.8,'w',bev=4); m.poly([(6,-3.6),(20,-1.4),(42,-4.4),(54,-9),(42,-6.6),(20,-3.4)],0,3.2,'gt',bev=.6); m.poly([(0,3),(4,8),(18,10),(12,4)],0,3.4,'t',bev=2.4); m.pop()
    m.pop(); return m
def rochen(schlag=0,tilt=.1,boese=False):
    m=K(); m.push((0,0,0),rz(tilt))
    if boese: befall(m,{'i':('#7a86a0',.7),'i2':('#2e3a58',.6),'gi':('#ff3a7a',-1)},((-14,8,6,.5),(8,10,-8,-.3),(-26,6,-6,.3)))
    for s in(1,-1):
        m.push((0,0,s*6),rx(s*pi/2-.0)@rx(0)); m.push((0,0,0),rx(-.28+schlag*s*0-schlag*.55)); m.poly([(40,0),(30,16),(16,38),(-6,66),(-20,76),(-18,56),(-24,36),(-34,18),(-38,0)],0,4,'i',bev=14,pat=lambda q:(np.abs(np.mod(q[...,0]+q[...,1]*.62+3,17)-8)<.9)&(q[...,1]>10)&(q[...,1]<60),mat2='gi'); m.poly([(24,2),(20,14),(2,34),(-8,34),(-16,14),(-20,2)],0,5.4,'i2',bev=5); m.pop(); m.pop()
        m.push((38,0,s*9),ry(-s*.18)); m.poly([(-6,-4),(4,-3),(20,-1),(27,4),(14,4),(2,5),(-6,4)],0,3,'i2',bev=2.6); m.pop(); m.ell((33,5,s*11),(4,2.8,2.8),'gi'); m.nozzle((-32,3,s*10),5.4,'gi'); m.box((-22,5,s*10),(9,4.4,5),'dm',r=2.4)
    m.ell((4,3,0),(37,10,15),'i'); m.ell((14,9,0),(15,5.4,8),'k'); m.ell((15,10,0),(9,5.2,1.2),'gi'); m.box((-10,11,0),(9,3,5),'i2',r=2)
    q=v(-34,3,0)
    for n in range(12): e=q+v(-6.4,np.sin(n*.6-schlag*2)*2.4+.6,0); m.cap(tuple(q),tuple(e),3-n*.17,2.8-n*.17,'i2' if n%2 else 'dm'); q=e
    m.push(tuple(q),rz(-.1)); m.poly([(4,2),(-4,5),(-22,1),(-4,-4),(4,-2)],0,1.6,'gi',bev=2); m.pop(); m.pop(); return m
def limb(m,A,ang): # (Winkel, Spreizung, Länge)
    B=np.asarray(A,F)+d(ang[0],ang[1],ang[3])*ang[2]; return B,frame(A,B,(np.cos(ang[0]),np.sin(ang[0]),.01))
RIESE=dict(lg=[(-.38,.22,.16),(.5,.24,.62)],R=(-.75,.3,.75,.12),L=(.7,.4,1.75,.05),lean=.04,tw=0,roll=0,kopf=0,maul=0,salto=0,dreh=0)
def wirbel(p,schief=0):
    """Lage des ganzen Körpers: roll kippt um die Hüfte, salto und dreh wirbeln um die Körpermitte"""
    S=rz(p['salto'])@ry(p['dreh']); c=v(0,24,0); return c-S@c,S@rz(p['roll']-schief)
def abyssar(**p):
    """lg: Beine (Winkel, Spreizung, Knie), R/L: Oberarm und Unterarm je (Winkel, Spreizung)"""
    p={**RIESE,**p}; m=K(); m.push(*wirbel(p,.04))
    # Beine: Fangkrebs, in zwei Hälften geteilt
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*15); B,R=limb(m,A,(a,o,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.ell((0,-2,0),(11,10,10),'dm'); m.cap((0,-4,0),(0,-38,0),9,8,'k'); 
        for n in range(3): m.push((3,-9-n*10.5,0),rz(-.2)); m.box((0,0,0),(10.6-n*.6,5.4,11.4-n*.6),'t' if n%2==0 else 't2',r=3); m.pop()
        m.box((13,-19,0),(1.6,9,2),'gt',r=.6); m.pop()
        m.push(B,R2); m.ell((2,0,0),(9,9,10),'dm'); m.push((8,1,0),ry(pi/2)); m.poly([(-9,-4),(-7,8),(0,14),(7,8),(9,-4),(0,-11)],2,5,'t',bev=5); m.poly([(-3,-2),(0,6),(3,-2),(0,-6)],6,2,'gt',bev=2); m.pop()
        m.cap((0,-4,0),(0,-38,0),8,8,'k'); m.box((0,-24,0),(12.5,15,12.5),'t',r=4,pat=lambda q:(np.abs(q[...,1]+18-np.abs(q[...,0])*.6)<.9)|(np.abs(q[...,1]+30)<.7),mat2='t2'); m.box((-1,-24,s*12),(6,8,2.4),'t2',r=1.2); m.box((-1,-24,s*14),(1.2,5.4,1.4),'gt',r=.5); m.bolts([(x,y,s*12.6) for x in(-9,8) for y in(-13,-35)],1.3,'m'); m.push((11,-24,0),ry(pi/2)); m.poly([(-8,13),(0,17),(8,13),(6,-13),(0,-19),(-6,-13)],0,5,'m',bev=5,pat=lambda q:np.abs(q[...,0])<1,mat2='gt'); m.pop()
        m.push((-8,-14,s*11),rx(-s*.25)); m.poly([(4,-18),(-4,-14),(-9,0),(-15,12),(-8,10),(2,6)],0,2.6,'m',bev=3.4); m.pop(); m.pop()
        m.push(E); m.box((2,-3,0),(11,8,11),'t2',r=4); m.poly([(-16,0),(2,6),(24,-5),(28,-14),(-18,-14)],0,12,'t',bev=6); m.box((6,-13.6,0),(22,2.6,13),'dm',r=1.4); [m.poly([(20,-6),(34,-11),(36,-15),(20,-15)],z,3.2,'m',bev=2) for z in(-8,0,8)]; m.pop()
    # Hüfte
    m.box((0,0,0),(13,10,17),'dm',r=4); m.push((12,-2,0),ry(pi/2)); m.poly([(-13,9),(13,9),(8,-8),(0,-19),(-8,-8)],0,6,'o',bev=5); m.poly([(-4,4),(4,4),(0,-9)],5,2.6,'go',bev=2); m.pop()
    for s in(1,-1): m.push((1,0,s*20),rx(-s*.3)); m.poly([(-12,9),(12,9),(14,-10),(3,-20),(-12,-13)],0,4,'o2',bev=5); m.pop()
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.01-p['lean']))
    m.cap((0,0,0),(0,16,0),12,14,'k')
    for s in(1,-1):
        for n in range(3): m.cap((-2,3+n*6.5,s*13),(13,1+n*6.5,s*5),3.2,2,'o2')
    # Rumpf: Panzerkrabbe
    m.ell((0,36,0),(21,20,31),'o'); m.push((13,37,0),ry(pi/2)); m.poly([(-31,10),(-20,21),(-7,17),(0,20),(7,17),(20,21),(31,10),(26,-8),(12,-18),(0,-24),(-12,-18),(-26,-8)],0,12,'o',bev=11); m.poly([(-23,9),(-9,8),(-13,-6),(-20,-3)],8.6,3,'o2',bev=2.4); m.poly([(23,9),(9,8),(13,-6),(20,-3)],8.6,3,'o2',bev=2.4); m.poly([(-7,9),(0,12),(7,9),(8,0),(0,-10),(-8,0)],10.5,5,'m',bev=4); m.pop(); m.ell((28.4,38,0),(3.4,5.4,4.6),'go')
    for s in(1,-1): m.box((27,28,s*13),(1.6,1.3,5),'go',r=.5)
    # Rücken: Rochen als Schwingen und Kamm
    m.push((0,44,0),ry(.62))
    for f in(1,-1): m.poly([(0,-30),(f*22,-16),(f*46,-34),(f*70,-20),(f*96,18),(f*104,58),(f*84,34),(f*58,22),(f*30,24),(0,14)],-36,4,'i',bev=12,pat=lambda q,f=f:(np.abs(np.mod(q[...,0]*f*.8+q[...,1]*.5,22)-9)<1.1)&(q[...,0]*f>34)&(q[...,0]*f<92),mat2='gi'); m.poly([(f*20,-12),(f*46,-28),(f*66,-16),(f*84,14),(f*58,10),(f*30,14)],-34,3.4,'i2',bev=5)
    m.pop(); [m.nozzle((-22,38,s*11),7,'gi',(-.9,-.4,0)) for s in(1,-1)]
    # Kopf
    m.cap((0,50,0),(1,58,0),8,7,'k'); m.push((5,69,0),ry(-.2)); m.ell((0,0,0),(12,12.4,11),'i'); m.ell((4.4,-2,0),(9.4,7.6,8.8),'k'); [m.push((12.6,.4,s*3.8),ry(pi/2)@rz(-s*.25)) and (m.box((0,0,0),(3.4,1.4,1.8),'gi',r=.5),m.pop()) for s in(1,-1)]
    m.push((10,-8,0),ry(pi/2)); m.poly([(-6,3),(0,1),(6,3),(4,-4),(0,-7),(-4,-4)],0,3.6,'m',bev=2.6); m.pop()
    m.push((2,7,0),ry(pi/2)); m.poly([(-25,-9),(-17,4),(-7,10),(0,7.5),(7,10),(17,4),(25,-9),(13,-1),(6,1),(0,-2.5),(-6,1),(-13,-1)],6,4.5,'i',bev=4,pat=lambda q:np.abs(q[...,1]-5+np.abs(q[...,0])*.42)<.8,mat2='gi'); m.pop() # Stirnkamm in Rochenform
    m.poly([(-3,8),(3,11),(-6,20),(-17,24),(-12,12)],0,2.4,'i2',bev=2.4); m.pop()
    # Schultern: Krabbenscheren, Arme: Hammerhai und Narwal
    for s in(1,-1):
        m.push((-1,46,s*37),rx(s*.42)); m.ell((0,0,0),(13,12,11),'o2'); m.push((0,4,s*3),rz(.12)); m.poly([(-14,-9),(-17,6),(-15,24),(-6,40),(4,48),(-1,32),(0,18),(6,8),(4,-9)],0,7.5,'o',bev=6); m.poly([(5,-8),(8,8),(5,20),(12,36),(18,20),(17,2),(12,-9)],0,6,'o2',bev=5); m.box((-7,7,s*7),(2,8,1.6),'go',r=.6); [m.cap((-.5,y,0),(3,y+1,0),2,.4,'w') for y in(21,27,33)]; m.pop(); m.pop()
    A=v(-1,43,40); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],34,1))
    m.push(A,R); m.cap((0,0,0),(0,-26,0),8.4,7.6,'dm'); m.box((0,-14,0),(9.6,8,9.6),'r2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-4,0),(0,-32,0),11,13.4,'r',pat=lambda q:(np.mod(q[...,1],5)<1.4)&(q[...,1]<-9)&(q[...,1]>-24)&(np.abs(q[...,0])<7),mat2='gr'); m.push((-10,-14,0),rz(0)); m.poly([(4,10),(4,-14),(-6,-6),(-18,10),(-24,20),(-10,16)],0,3,'r',bev=4); m.pop()
    m.box((0,-34,0),(11,4,11),'k',r=2); m.push((0,-46,0),ry(pi/2)); m.poly([(-14,10),(-32,8),(-39,2),(-39,-9),(-31,-12),(-14,-10),(0,-14),(14,-10),(31,-12),(39,-9),(39,2),(32,8),(14,10)],0,11,'r',bev=8,pat=lambda q:(np.abs(q[...,1]+4)<1)&(np.abs(q[...,0])<28),mat2='gr'); [m.box((x*34,-3,0),(4.4,4.4,9),'gr',r=2) for x in(1,-1)]; [m.box((x*20,0,0),(3,11,12),'r2',r=2) for x in(1,-1)]; m.pop(); m.pop()
    A=v(-1,43,-40); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],34,-1))
    m.push(A,R); m.cap((0,0,0),(0,-26,0),8.4,7.6,'dm'); m.box((0,-14,0),(9.6,8,9.6),'p2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'dm'); m.cap((0,-2,0),(0,-34,0),11.5,13.5,'p',pat=lambda q:np.abs(q[...,0]-3*np.sin(q[...,1]*.2))<1,mat2='gp'); m.push((-9,-10,0)); m.poly([(4,12),(4,-16),(-5,-12),(-14,8),(-20,18),(-8,16)],0,3,'p2',bev=4); m.pop(); m.cap((0,-38,0),(0,-48,0),11,8,'m'); m.cap((0,-46,0),(0,-112,0),6.6,.5,'w',pat=lambda q:np.mod(q[...,1]+np.arctan2(q[...,2],q[...,0])*1.8,11)<3,mat2='gp'); m.pop()
    m.pop(); m.pop(); return m
def solkaron():
    m=K()
    for s,a,o,kn in((1,-.45,.3,.1),(-1,.42,.3,.5)): # Beine: Gürteltier
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o,40,s)); E,R2=limb(m,B,(a-kn,o*.4,42,s)); m.push(A,R); m.cap((0,0,0),(0,-38,0),10,9,'k'); m.ell((2,-15,0),(14,19,14),'i',pat=lines(1,7,1.4),mat2='i2'); m.pop()
        m.push(B,R2); m.ell((4,0,0),(11,11,11),'i2'); m.ell((13,1,0),(3,5,3.6),'gi'); m.cap((0,-10,0),(0,-34,0),13,17,'i',pat=lines(1,7,1.4),mat2='i2'); m.box((15,-24,0),(2.4,9,2),'gi',r=.8); m.pop(); m.push(E); m.poly([(-19,2),(4,7),(26,-4),(30,-13),(-21,-13)],0,16,'i2',bev=7); [m.cap((24,-8,z),(37,-13,z),3.6,.6,'w') for z in(-11,0,11)]; m.pop()
    m.box((0,0,0),(14,11,19),'dm',r=4); m.push((13,-3,0),ry(pi/2)); m.poly([(-12,10),(12,10),(0,-22)],0,6,'r',bev=5); m.pop(); m.cap((0,8,0),(0,24,0),13,15,'k')
    m.push((0,8,0),rz(-.06)) # Rumpf: Skorpion, Schwanz über der Schulter
    m.ell((0,36,0),(22,20,32),'r2'); m.push((14,36,0),ry(pi/2))
    for n in range(4): w=30-n*6; m.poly([(-w,18-n*11),(0,22-n*11),(w,18-n*11),(w-4,7-n*11),(0,4-n*11),(-w+4,7-n*11)],n*.6,9,'r' if n%2==0 else 'r2',bev=6)
    m.poly([(-5,8),(0,14),(5,8),(0,-6)],9,4,'gr',bev=3); m.pop()
    q=v(-18,30,8); a=2.6
    for n in range(10): e=q+v(np.sin(a),-np.cos(a),0)*13*(-1 if False else 1)*v(-1,1,1); m.cap(tuple(q),tuple(e),7.6-n*.3,7-n*.3,'r' if n%2==0 else 'r2'); m.ell(tuple(e),(6,6,6),'dm'); q=e; a+=.3 if n>0 else .15
    m.ell(tuple(q),(10,9,9),'r'); m.cap(tuple(q+v(3,-3,0)),tuple(q+v(22,-22,0)),5,.4,'gr')
    m.push((0,42,0),ry(.62)) # Schwingen und Kopf: Geier
    for f in(1,-1):
        for n in range(6):
            t=.75-n*.27; L=112-n*11; c,sn=np.cos(t),np.sin(t); T=lambda x,y:(f*(x*c-y*sn),x*sn+y*c+4)
            m.poly([T(0,6),T(L*.6,9),T(L,2),T(L*.74,-5),T(0,-6)],-32-n*2,2.4,'p' if n%2==0 else 'p2',bev=3); m.poly([T(L*.35,2.6),T(L*.9,2.4),T(L*.35,-.4)],-31-n*2,2.8,'gp',bev=.8)
    m.pop()
    for s in(1,-1): m.ell((0,50,s*36),(16,13,13),'o'); m.push((0,58,s*38),rz(.2)); m.poly([(-12,-6),(-9,6),(8,8),(14,-6)],0,11,'o2',bev=6); m.pop()
    m.cap((0,52,0),(1,60,0),8,7,'k'); m.push((3,68,0)); m.ell((0,0,0),(10.5,11,9.5),'p'); m.ell((4,-2,0),(8.6,6.4,7.6),'k'); [m.box((11.6,.4,s*3.6),(1.6,1.2,2.8),'gp',r=.5) for s in(1,-1)]; m.poly([(2,8),(12,6),(22,-1),(20,-6),(12,0),(4,2)],0,4.6,'m',bev=3); [m.push((-2,6,s*6),rx(s*.4)) and (m.poly([(6,-2),(2,6),(-10,14),(-24,16),(-12,4),(-8,-4)],0,2,'p2',bev=3),m.pop()) for s in(1,-1)]; m.pop()
    A=v(0,44,42); B,R=limb(m,A,(-.4,.45,28,1)); E,R2=limb(m,B,(1.0,.1,30,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'t',pat=lines(1,6,1.6),mat2='t2'); m.pop() # Kobra
    m.push(B,R2); m.cap((0,0,0),(0,-30,0),9.6,10.6,'t',pat=lines(1,6,1.6),mat2='t2'); m.push((-2,-36,0),ry(pi/2)); m.poly([(-7,20),(-22,8),(-25,-6),(-14,-18),(14,-18),(25,-6),(22,8),(7,20)],0,5,'t',bev=6,pat=lambda q:np.abs(np.abs(q[...,0])-15+q[...,1]*.2)<1,mat2='gt'); m.pop(); m.ell((5,-46,0),(11,13,11),'t2'); [m.ell((13,-44,s*6),(2.6,3.4,2.4),'gt') for s in(1,-1)]; [m.cap((9,-55,s*5),(12,-68,s*4),2,.3,'w') for s in(1,-1)]; m.pop()
    A=v(0,44,-42); B,R=limb(m,A,(.6,.45,28,-1)); E,R2=limb(m,B,(1.9,.1,30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.pop() # Nashornkäfer
    m.push(B,R2); m.cap((0,0,0),(0,-30,0),11,14,'o'); m.box((-12,-16,0),(3,14,3),'go',r=1); m.ell((0,-36,0),(13,10,13),'o2'); m.poly([(-6,-38),(8,-38),(6,-62),(-4,-84),(-22,-100),(-12,-82),(-8,-62)],0,5,'m',bev=5); m.poly([(8,-40),(14,-42),(24,-60),(20,-74),(16,-58),(8,-50)],0,4,'o',bev=4); m.pop()
    m.pop(); return m
def qualle(t):
    """Fliegender Gegner: Qualle mit Kern"""
    m=K(); m.mats={**MATS,'a':('#7a6aa8',.9),'b':('#3a3060',.6),'g':('#ff4a6a',-1)}; m.names=list(m.mats); q=np.sin(t)*1.6
    m.ell((0,0,0),(17+q,14-q,17+q),'a',pat=lambda p:(np.mod(np.arctan2(p[...,2],p[...,0])+.2,pi/4)<.13)&(p[...,1]>-3),mat2='b'); m.ell((0,-5,0),(18+q,4,18+q),'b'); m.ell((0,-8,0),(9,6,9),'g'); m.ell((9,1,8),(4,4,4),'g')
    for n in range(8):
        a=n*pi/4; p=v(np.cos(a)*13,-7,np.sin(a)*13)
        for s in range(6): e=p+v(np.sin(t+n+s*.9)*1.8-.6,-5.2,np.cos(t+n*2+s)*.8); m.cap(tuple(p),tuple(e),2-s*.26,1.8-s*.26,'a' if s%2==0 else 'b'); p=e
        m.ell(tuple(p),(1.3,1.3,1.3),'g')
    return m

FM={**MATS,'a':('#56708a',.7),'b':('#2c3a5c',.5),'c':('#8a5a7a',.5),'g':('#ff4a6a',-1),'s':('#c8b08a',.4),'s2':('#7a5a5a',.3)}
def neu(): m=K(); m.mats=dict(FM); m.names=list(FM); return m
def krebs(t,schere=0):
    """Panzerkrebs, schere: 0 Ruhe, -1 ausgeholt, 1 zugeschlagen"""
    m=neu(); m.ell((0,13,0),(19,11,16),'a',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,2])-10)<.9,mat2='g'); m.ell((0,8,0),(17,6,14),'b')
    for n in range(5): x=-13+n*6; m.cap((x,20,0),(x-3,29-abs(n-2)*2,0),2.6,.3,'w')
    for s in(1,-1):
        m.cap((12,17,s*5),(16,25,s*6),1.3,1,'b'); m.ell((16.6,26,s*6),(2.6,2.6,2.6),'g')
        for n in range(3): g=t+n*2.1+(s>0)*pi; x=8-n*9; m.cap((x,9,s*12),(x+np.cos(g)*3-2,14,s*21),2.4,2,'b'); m.cap((x+np.cos(g)*3-2,14,s*21),(x+np.cos(g)*7-3,max(0,np.sin(g))*4,s*25),2,.6,'a')
        e=schere if s>0 else schere*.3; E=v(20+max(0,e)*13,13-min(0,e)*10,s*16); m.cap((12,12,s*11),tuple(E),3.6,3.4,'b'); m.push(tuple(E),rz(-min(0,e)*1.1+.1)); m.poly([(0,-5),(8,-7),(20,-2),(12,-1),(9,1),(12,3),(22,4),(12,10),(0,7)],0,4.4,'a',bev=3); m.box((5,2,0),(3,1,4.7),'g',r=.5); m.pop()
    return m
def igel(auf,t=0):
    """Igelfisch, auf: 0 klein bis 1 aufgeblasen"""
    m=neu(); R=9+auf*11; m.ell((0,0,0),(R*1.08,R,R),'s',pat=lambda q:q[...,1]>R*.35,mat2='s2'); R2=R*1.0
    for i in range(26):
        y=1-(i+.5)/13; a=i*2.4; w=np.sqrt(max(0,1-y*y)); u=v(np.cos(a)*w,y,np.sin(a)*w)
        if u[0]>.75: continue
        m.cap(tuple(u*R*.95),tuple(u*(R+3+auf*6)),1.4,.2,'w')
    for s in(1,-1): m.ell((R*.75,R*.25,s*R*.5),(3,3,3),'k'); m.ell((R*.75+1.8,R*.25,s*R*.5+s),(1.9,1.9,1.9),'g'); m.push((-1,-1,s*R),rx(s*1.1)@ry(np.sin(t)*.5)); m.poly([(3,0),(-3,0),(-9,7),(-2,8)],0,1,'s2',bev=1); m.pop()
    m.ell((R,-R*.2,0),(2.4,1.8,3.4),'k'); m.push((-R,0,0),ry(np.sin(t)*.7)); m.poly([(1,3),(-10,8),(-8,0),(-10,-8),(1,-3)],0,1.2,'s2',bev=1.4); m.pop(); return m
def manta(t):
    """Kapselträger: Rochendrohne mit Kapsel unter dem Bauch"""
    m=neu(); w=np.sin(t)*.45
    for s in(1,-1): m.push((0,2,s*5),rx(s*pi/2-s*w*1.)); m.poly([(20,0),(12,14),(-4,34),(-14,38),(-14,18),(-20,0)] if s>0 else [(20,0),(12,14),(-4,34),(-14,38),(-14,18),(-20,0)],0,2.4,'a',bev=5,pat=lambda q:np.abs(np.mod(q[...,0]+q[...,1]*.5,10)-5)<.7,mat2='b'); m.pop(); m.cap((18,2,s*5),(27,0,s*7),2,.8,'b'); m.ell((16,5,s*6),(2,1.7,1.7),'g')
    m.ell((0,3,0),(22,6,9),'a'); m.cap((-20,3,0),(-46,6+np.cos(t)*3,0),2,.4,'b'); m.cap((-6,-3,0),(-6,-9,0),1.4,1.4,'dm'); m.cap((6,-3,0),(6,-9,0),1.4,1.4,'dm'); m.ell((0,-15,0),(12,8.4,8.4),'dm',pat=lambda q:np.abs(q[...,0])<4,mat2='w'); m.ell((0,-15,6),(3.4,3.4,4),'go'); return m
def muraene(auf):
    """Muräne, senkrecht aus dem Loch, auf: Maulöffnung"""
    m=neu(); q=v(-6,-10,0)
    for n in range(12): e=v(-6+np.sin(n*.5)*7,-10+(n+1)*7,0); m.cap(tuple(q),tuple(e),9,8.6,'c',pat=lambda p:np.mod(p[...,1]+p[...,0]*.4,9)<2,mat2='b'); q=e
    for n in range(9): x=-6+np.sin(n*.5+.4)*7; m.poly([(x-7,-6+n*8),(x-15,2+n*8),(x-6,6+n*8)],0,1.2,'b',bev=1.4)
    m.push(tuple(q),rz(-.1)); m.ell((4,2,0),(11,8.4,8),'c'); m.push((6,2,0),rz(auf*.35)); m.poly([(-6,7),(10,6),(24,1),(23,-1.4),(-4,-1)],0,6.4,'c',bev=4); [m.cap((x,-.6,s*3.4),(x+.6,-6,s*3.4),1.2,.15,'w') for x in(10,15,20) for s in(1,-1)]; m.pop()
    m.push((4,-3,0),rz(-auf*.6)); m.poly([(-6,2),(18,1.6),(17,-2),(0,-5)],0,5.4,'b',bev=3); [m.cap((x,1,s*3),(x+.4,5.4,s*3),1,.15,'w') for x in(9,14) for s in(1,-1)]; m.pop()
    for s in(1,-1): m.ell((8,8,s*5),(2.6,2.4,2.2),'g')
    m.pop(); return m
def schnecke(lad):
    """Kegelschnecke, lad: Rohr ausgefahren"""
    m=neu(); m.poly([(-20,0),(22,0),(26,5),(18,9),(-16,9)],0,9,'c',bev=4); m.push((-3,17,0),rz(.32)); m.cap((14,0,0),(-24,3,0),13,1.6,'s',pat=lambda q:np.mod(q[...,0]+np.arctan2(q[...,2],q[...,1])*1.6,9)<3.4,mat2='s2'); m.ell((15,0,0),(4,9,9),'k'); m.ell((17,0,0),(2.6,5,5),'g'); m.pop()
    m.cap((14,13,0),(24+lad*13,15+lad*2,0),3.6,2.6,'c'); m.ell((25+lad*13,15+lad*2,0),(2.4,3.4,3.4),'g' if lad else 'k')
    for s in(1,-1): m.cap((18,9,s*4),(24,20,s*6),1.2,.8,'c'); m.ell((24,21,s*6),(2,2,2),'g')
    return m
WAF={'rot':('#ff5a3a','#ffc08a'),'blau':('#3aa0ff','#c0ecff'),'gelb':('#ffc828','#fff4b0'),'gruen':('#4ae070','#d0ffd0')}
def perle(f,t):
    """Begleiter: Lichtkern in einer drehenden Muschelfassung"""
    m=neu(); m.mats['x']=(WAF[f][0],-1); m.names=list(m.mats); m.ell((0,0,0),(7,7,7),'x')
    for n in range(3): m.push((0,0,0),rx(t+n*2*pi/3)); m.poly([(-9,6),(3,8.4),(12,5),(6,10.5),(-4,12.4),(-13,9)],0,3,'m',bev=2); m.pop()
    m.cap((-8,0,0),(-14,0,0),4,2,'dm'); m.ell((9,0,0),(2.4,3.4,3.4),'w'); return m

def seestern(t):
    """Rollstern: rollt als Rad"""
    m=neu(); m.mats.update({'e':('#8ad0ff',.9),'e2':('#3a6aa8',.6)}); m.names=list(m.mats); m.push((0,0,0),rz(-t))
    for n in range(5):
        a=n*2*pi/5; m.cap((0,0,0),(np.cos(a)*24,np.sin(a)*24,0),9,2.4,'e',pat=lambda q:np.mod(np.hypot(q[...,0],q[...,1]),7)<1.6,mat2='e2')
        for r_ in(12,19): m.cap((np.cos(a)*r_,np.sin(a)*r_,3),(np.cos(a)*r_,np.sin(a)*r_,11),1.6,.3,'w')
        m.cap((np.cos(a)*22,np.sin(a)*22,0),(np.cos(a)*31,np.sin(a)*31,0),1.8,.2,'w')
    m.ell((0,0,4),(8,8,6),'e2'); m.ell((0,0,8.6),(4.4,4.4,3.4),'g'); m.pop(); return m
def einsiedler(auf,t=0):
    """Fassläufer: Krebs im Fass, auf: Kanone ausgefahren"""
    m=neu(); m.mats.update({'h':('#9a6238',.3),'h2':('#5a3420',.2)}); m.names=list(m.mats)
    m.push((-4,24,0),rz(.22)); m.cap((-14,0,0),(14,0,0),17,17,'h',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,1]),pi/6)<.07,mat2='h2'); [m.box((x,0,0),(1.6,17.6,17.6),'dm',r=1.6) for x in()]
    for x in(-15,0,15): m.push((x,0,0),ry(pi/2)); [m.cap((np.cos(a)*17.4,np.sin(a)*17.4,0),(np.cos(a+.42)*17.4,np.sin(a+.42)*17.4,0),1.7,1.7,'dm') for a in np.arange(16)*pi/8]; m.pop()
    m.ell((27,0,0),(5,13,13),'k')
    if auf: m.cap((20,2,0),(20+auf*22,4,0),7.6,6.4,'dm'); m.ell((21+auf*22,4,0),(2.4,5.6,5.6),'g'); [m.ell((30,-6,s*8),(3,3,3),'g') for s in(1,-1)]
    else: [m.ell((30,1,s*5),(2.4,2.4,2.4),'g') for s in(1,-1)]
    m.pop()
    for s in(1,-1):
        for n in range(3): q=t+n*2.1+(s>0)*pi; x=16-n*11; m.cap((x-4,14,s*10),(x+np.cos(q)*3,12,s*20),2.6,2.2,'b'); m.cap((x+np.cos(q)*3,12,s*20),(x+np.cos(q)*6,max(0,np.sin(q))*4,s*23),2.2,.7,'a')
    return m
def mine(t):
    """Treibmine an der Kette"""
    m=neu(); m.mats['r']=('#8a4a34',.4); m.names=list(m.mats); m.push((0,0,0),rz(np.sin(t)*.12)@ry(t*.2)); m.ell((0,0,0),(17,17,17),'dm',pat=lambda q:np.sin(q[...,0]*.7+3)*np.sin(q[...,1]*.6)*np.sin(q[...,2]*.7)>.25,mat2='r'); m.box((0,0,0),(17.4,1.4,17.4),'k',r=1)
    for i in range(12):
        y=1-(i+.5)/6; a=i*2.4; w=np.sqrt(max(0,1-y*y)); u=v(np.cos(a)*w,y,np.sin(a)*w); m.cap(tuple(u*15),tuple(u*22),2.4,1.8,'m'); m.ell(tuple(u*23),(2,2,2),'g')
    m.pop(); [m.ell((0,-20-n*6,0),(2.4,3.4,1.2) if n%2 else (1.2,3.4,2.4),'m') for n in range(5)]; return m
def seepferd(t,auf=0):
    """Glutpferd: schwebt und speit Feuer"""
    m=neu(); m.mats.update({'l':('#5a3038',.5),'l2':('#2c1824',.3),'g':('#ff7a2a',-1)}); m.names=list(m.mats); q=v(2,14,0); a=-1.5
    for n in range(17):
        L=6.2-n*.2; a+=.02 if n<5 else -.12-(n-5)*.055; e=q+v(np.cos(a)*L*(1 if n>4 else .5),np.sin(a)*L,0); w=[7,9,10.5,10.5,9.4,8,7,6,5.2,4.6,4,3.6,3.2,2.8,2.4,2,1.6][n]; m.cap(tuple(q),tuple(e),w,w*.94,'l' if n%2 else 'l2'); 
        if n%2==0 and n<10: m.ell(tuple(q+v(w*.8,0,0)),(1.8,2,w*.6),'g')
        q=e
    m.cap((2,14,0),(4,24,0),6.4,6,'l'); m.ell((7,29,0),(9,7.6,6.6),'l'); m.push((13,27,0),rz(-.1)); m.cap((0,0,0),(13,-1.6,0),3.8,3+auf*1.6,'l'); m.ell((14.5,-1.8,0),(1.6,2.4+auf*2,2.4+auf*2),'g'); m.pop()
    for n in range(4): m.cap((3-n*3,34-n*3.4,0),(-1-n*5,43-n*5,0),2.2,.4,'w')
    m.push((-7,4,0),ry(np.sin(t)*.6)); m.poly([(0,7),(-12,11),(-16,2),(-12,-8),(0,-6)],0,1.2,'g',bev=2); m.pop(); [m.ell((10,31.6,s*5),(2.4,2.4,2.2),'g') for s in(1,-1)]; return m
GM={**MATS,'b':('#b4aca4',.5),'v':('#43306a',.6),'v2':('#221838',.4),'f':('#8a3a5a',.4),'g':('#ff3a5a',-1),'z':('#f0e8d8',1.)}
def grimm(**p):
    """Grimmschlund, der Riese der Fahlen Flut: Maul in der Brust, Schere rechts, Fangarmkeule links"""
    p={**RIESE,**p}; m=K(); m.mats=dict(GM); m.names=list(GM); m.push(*wirbel(p,.02))
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o,40,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.cap((0,2,0),(0,-36,0),15,11,'v'); [m.push((8,-6-n*10,s*3),rz(-.3)) and (m.ell((0,0,0),(8,6,10),'b'),m.pop()) for n in range(3)]; m.pop()
        m.push(B,R2); m.ell((4,1,0),(12,11,12),'b'); m.cap((13,2,0),(22,8,0),4,.5,'z'); m.cap((0,-4,0),(0,-38,0),11,14,'v2'); [m.ell((9*np.cos(n*1.3),-12-n*5,10*np.sin(n*1.3)+s*2),(5,4,5),'b') for n in range(6)]; m.box((12,-22,0),(2,9,1.6),'g',r=.8); m.pop()
        m.push(E); m.poly([(-18,2),(4,6),(24,-4),(28,-14),(-20,-14)],0,15,'v',bev=6); [m.cap((22,-9,z),(37,-14,z),4,.5,'z') for z in(-11,0,11)]; m.pop()
    m.ell((0,2,0),(17,13,22),'v2')
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.01-p['lean'])); M=p['maul']
    m.ell((-4,34,0),(27,31,36),'v',pat=lambda q:(np.mod(q[...,1]+np.sin(q[...,2]*.3)*3,13)<1.4)&(q[...,0]<-2),mat2='v2')
    m.ell((13,30,0),(16,17+M*4,25),'k'); m.ell((16,30,0),(11,10+M*3,16),'f'); m.ell((22,30,0),(6,5+M*3,8),'g')
    for n in range(9): # Zähne
        z=-24+n*6; h=9-abs(n-4)*.9; y=15+M*4-abs(n-4)*1.4; x=26-abs(n-4)*1.6; m.cap((x,30+y,z),(x+3,30+y-h,z),2.8,.3,'z'); m.cap((x,30-y,z+2),(x+3,30-y+h,z+2),2.6,.3,'z')
    m.push((16,48+M*4,0),rx(pi/2)@rz(0)); m.poly([(-14,-34),(8,-26),(16,0),(8,26),(-14,34)],0,5,'b',bev=5); m.pop(); m.push((16,12-M*5,0),rx(pi/2)); m.poly([(-14,-30),(8,-23),(15,0),(8,23),(-14,30)],0,5,'b',bev=5); m.pop()
    m.push((4,68,0),ry(-.2)); m.ell((0,2,0),(12,11,11),'v2'); m.ell((5,1,0),(9,8,9),'b'); [m.ell((12,2,s*4.4),(2.8,2.2,2.8),'g') for s in(1,-1)]; m.box((11,-6,0),(3,2,6),'v2',r=1)
    m.cap((0,12,0),(10,32,0),1.8,1.4,'v'); m.cap((10,32,0),(27,31,0),1.4,1,'v'); m.ell((29,27,0),(4.6,5,4.6),'g')
    for s in(1,-1): m.cap((-2,9,s*7),(-10,26,s*18),3.6,2.4,'b'); m.cap((-10,26,s*18),(-6,42,s*22),2.4,.5,'b'); m.cap((-7,19,s*13),(4,30,s*20),2,.4,'b'); m.cap((-10,26,s*18),(-22,34,s*26),2,.4,'b')
    m.pop()
    for s in(1,-1): m.ell((-2,52,s*38),(16,14,14),'b'); [m.cap((-2+x,60,s*(38+z)),(-4+x*1.6,76-abs(x)*.6,s*(42+z*2)),3.4,.5,'z') for x,z in((-9,0),(0,4),(9,0))]
    A=v(-1,46,42); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],32,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),10,9,'v2'); m.pop()
    m.push(B,R2); m.ell((0,0,0),(10,10,10),'b'); m.cap((0,-4,0),(0,-30,0),12,14,'v'); m.box((11,-18,0),(2,8,2),'g',r=.8); m.push((0,-34,0),rz(-pi/2)); m.poly([(-4,-13),(10,-19),(34,-20),(52,-6),(34,-8),(20,-4),(10,0)],0,9,'b',bev=6); m.poly([(-4,13),(10,18),(32,18),(50,4),(34,7),(20,4),(10,0)],0,8,'b',bev=6); [m.cap((x,-7,0),(x+1,-1,0),2.2,.3,'z') for x in(20,29,38)]; m.pop(); m.pop()
    A=v(-1,46,-42); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),10,9,'v2'); m.pop()
    m.push(B,R2); m.ell((0,0,0),(10,10,10),'b')
    for n in range(3):
        q=v(0,-2,0); ph=n*2.1
        for i in range(9): w=i/8; e=v(np.cos(ph+i*.55)*(6+w*4),-2-(i+1)*6.4,np.sin(ph+i*.55)*(6+w*4)); m.cap(tuple(q),tuple(e),7-w*2.6,6.6-w*2.6,'f' if i%2 else 'v'); q=e
        m.cap(tuple(q),tuple(q+v(0,-9,0)),4,.5,'z')
    m.pop(); m.pop(); m.pop(); return m
