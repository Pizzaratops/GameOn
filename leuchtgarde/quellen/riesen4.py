"""Region 4: Paragon, der Riese aus den fünf Kolox des Amtes, und DAS AMT, das vom Strand aufsteht."""
from mechs4 import *
from kolox import limb,RIESE,wirbel
front=ry(pi/2)
def paragon(**p):
    """Testugor Beine, Falenor Rumpf und Schwingen, Tintaron rechts mit der Federlanze, Skolendor links, Volparon Kopf und Schweife"""
    p={**RIESE,**p}; m=K(); m.mats={**MATS,'x':('#2c2440',1.3),'q':('#cfe4ff',1.3)}; m.names=list(m.mats); m.push(*wirbel(p,.03))
    for s,(a,o,kn) in zip((1,-1),p['lg']): # Beine: Schildkröte aus Aktenschränken
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o*1.1,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.cap((0,0,0),(0,-38,0),10,9,'k'); m.box((1,-15,0),(13,15,13),'o',r=5); [m.box((13.4,-8-n*11,0),(1.6,4.4,8),'o2',r=1) or m.box((15,-8-n*11,0),(1,1,3),'go',r=.5) for n in(0,1)]; m.pop()
        m.push(B,R2); m.ell((3,0,0),(11.4,11.4,11.4),'o2'); m.push((12,0,0),front); m.poly([(-7,6),(0,10),(7,6),(7,-5),(0,-10),(-7,-5)],0,3,'o',bev=2.6); m.poly([(-3,3),(0,5),(3,3),(3,-2),(0,-5),(-3,-2)],2.6,1.6,'go',bev=1); m.pop()
        m.cap((0,-9,0),(0,-36,0),12,14,'o2'); m.box((2,-23,0),(13.4,14,14),'o',r=5,pat=lines(1,9,1.4),mat2='o2'); m.box((15.6,-22,0),(1.6,8,3),'go',r=.8); m.pop()
        m.push(E); m.poly([(-19,3),(4,8),(24,-3),(28,-13),(-21,-13)],0,15,'o',bev=7); m.box((-2,3,0),(10,4,12),'o2',r=3); [m.box((25,-10,z),(6,3.4,4),'ms',r=1.6) for z in(-10,0,10)]; m.pop()
    # Hüfte
    m.box((0,0,0),(14,11,19),'dm',r=4); m.push((13,-3,0),front); m.poly([(-14,10),(14,10),(10,-9),(0,-24),(-10,-9)],0,5,'r2',bev=5); m.poly([(-7,7),(7,7),(0,-14)],4,3.4,'ms',bev=3); m.pop()
    [m.push((-1,0,s*21),rx(-s*.35)) and (m.poly([(-13,10),(12,10),(13,-10),(0,-24),(-12,-14)],0,4,'r',bev=5),m.pop()) for s in(1,-1)]; m.cap((0,8,0),(0,24,0),13,15,'k')
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.02-p['lean']))
    # Rumpf: Nachtfalter mit dem Schlüsselloch in der Brust
    m.ell((0,36,0),(22,21,32),'r'); m.push((14,37,0),front); m.poly([(-31,14),(-14,20),(0,13),(14,20),(31,14),(22,-9),(9,-22),(0,-27),(-9,-22),(-22,-9)],0,10,'r',bev=9)
    m.poly([(0,17),(15,10),(13,-9),(0,-21),(-13,-9),(-15,10)],8,3.6,'ms',bev=3); m.poly([(0,13),(11,7),(9.6,-6.4),(0,-16),(-9.6,-6.4),(-11,7)],10.6,3.4,'q',bev=2.4,pat=loch(0,-1,1.),mat2='k')
    for f in(1,-1): m.poly([(f*18,12),(f*29,12),(f*21,-6),(f*16,-9)],8,3,'r2',bev=2.4); m.poly([(f*20,8),(f*26,8),(f*20,-3)],10,2.2,'gr',bev=1.6)
    m.pop()
    for n in range(9): a=(n-4)*.36; m.ell((4+np.cos(a)*10,56-abs(n-4)*.8,np.sin(a)*23),(8,7,7),'pz' if n%2 else 'pz2') # Pelzkragen
    # Schwingen, dahinter der Fächer der neun Schweife
    m.push((-16,44,0),ry(.62))
    for n in range(9):
        t=(n-4)*.3; c,sn=np.cos(t),np.sin(t); L=84-abs(n-4)*4; T=lambda x,y,c=c,sn=sn:(x*c+y*sn,-x*sn+y*c); z=-20-abs(n-4)*1.2
        m.poly([T(-3,6),T(3,6),T(7.4,L*.55),T(6,L*.78),T(0,L),T(-6,L*.78),T(-7.4,L*.55)],z,3,'i' if n%2==0 else 'i2',bev=4); m.poly([T(-5.6,L*.76),T(5.6,L*.76),T(0,L+3)],z+.6,3.2,'gi',bev=2.6)
    for f in(1,-1):
        m.poly([(f*8,0),(f*30,20),(f*62,34),(f*86,34),(f*90,18),(f*76,4),(f*60,-2),(f*30,-6)],-8,2.4,'r',bev=4,pat=lambda q,f=f:np.abs(np.mod(np.hypot(q[...,0]-f*8,q[...,1]),22)-11)<2.2,mat2='r2'); m.poly([(f*60,33),(f*86,34),(f*90,18),(f*76,4),(f*73,10),(f*80,20),(f*77,27)],-7.4,3,'ms',bev=2)
        m.push((f*58,17,-6)); m.ell((0,0,0),(10.4,11.4,4),'r2'); m.ell((0,0,1),(8,9,4),'pz',pat=loch(0,0,.7),mat2='gr'); m.pop()
        m.poly([(f*8,-4),(f*34,-10),(f*60,-14),(f*66,-28),(f*52,-40),(f*34,-34),(f*14,-20)],-11,2.2,'r2',bev=4,pat=lambda q,f=f:np.abs(np.mod(np.hypot(q[...,0]-f*8,q[...,1]),17)-8)<1.6,mat2='gr')
    m.pop()
    for s in(1,-1): # Schultern
        m.ell((0,51,s*37),(15,13,13),'r2'); m.push((0,58,s*39),rx(s*.28)); m.poly([(-16,-6),(-13,7),(0,12),(12,7),(16,-6)],0,12,'r',bev=7); m.poly([(-9,-2),(-7,5),(0,8),(7,5),(9,-2)],0,13.4,'ms',bev=2.6); m.pop(); m.ell((0,46,s*40),(14,5,12),'pz')
    # Kopf: Fuchshelm
    m.cap((0,52,0),(1,62,0),8,7,'k'); m.push((3,72,0),ry(-.2)); m.ell((0,0,0),(12.4,12.6,12),'i'); m.push((9,0,0),front); m.poly([(-12,5),(-5,10),(0,5),(5,10),(12,5),(9,-7),(0,-13),(-9,-7)],0,5,'m',bev=5); m.pop(); m.poly([(10,3),(24,-4),(20,-10),(8,-8)],0,4,'i',bev=3); m.ell((23,-4,0),(2.4,2.2,2.4),'k')
    for s in(1,-1): m.push((13,2.4,s*5),rz(.3)); m.ell((0,0,0),(3.2,2.4,3.8),'gi'); m.pop(); m.push((-2,9,s*8),rx(s*.24)@rz(.12)); m.poly([(-6,-3),(7,-3),(3,17),(-3,27),(-7,12)],0,3.4,'i',bev=2.6); m.poly([(-1,0),(5,0),(1.4,14),(-2,19)],0,4,'gi',bev=2); m.pop(); m.cap((2,-6,s*10),(-10,-13,s*15),3.4,.6,'i2')
    m.poly([(8,10),(12,7),(8,17),(-4,25),(-2,13)],0,2.6,'ms',bev=2); m.pop()
    # rechter Arm: Krake, Hand als Füllfederlanze
    A=v(0,45,43); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'p2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9.4,9.4,9.4),'dm'); m.cap((0,-2,0),(0,-30,0),12,14,'p',pat=lines(1,9,1.4),mat2='p2'); m.ell((1,-37,0),(14,12,13),'p'); [m.ell((9,-35,s*9),(4.6,4.6,4),'gp') for s in(1,-1)]
    for i in range(5): a=i*2*pi/5+.4; q=v(np.cos(a)*11,-44,np.sin(a)*11); w=v(np.cos(a)*17,-56,np.sin(a)*17); m.cap(tuple(q),tuple(w),4,3,'p2'); m.cap(tuple(w),(np.cos(a)*9,-68,np.sin(a)*9),3,1.2,'p')
    m.cap((0,-44,0),(0,-70,0),6,5.4,'x'); m.box((0,-70,0),(7,2.6,7),'ms',r=1.4); m.poly([(-8,-72),(8,-72),(9.4,-86),(1,-114),(-1,-114),(-9.4,-86)],0,4.4,'ms',bev=4,pat=lambda q:(np.hypot(q[...,0],q[...,1]+86)<2.6)|((np.abs(q[...,0])<.8)&(q[...,1]<-86)),mat2='gp'); m.pop()
    # linker Arm: Tausendfüßer, Glieder und Giftklauen
    A=v(0,45,-43); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'t2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9.4,9.4,9.4),'dm'); [(m.push((0,-5-n*8.4,0),rz(.14)),m.box((0,0,0),(11+n*.7,5,11+n*.7),'t' if n%2==0 else 't2',r=3.4),m.cap((-9,0,0),(-23,8,0),2.6,.4,'gt' if n%2 else 'ms'),m.pop()) for n in range(4)]; m.box((0,-42,0),(13,9,13),'t',r=5); m.box((13,-41,0),(1.6,3,7),'gt',r=.8)
    for x,z in((8,-8),(8,8),(-7,0)): m.cap((x,-48,z),(x*1.7,-62,z*1.4),4.6,3.6,'t2'); m.cap((x*1.7,-62,z*1.4),(x*.9,-78,z*.5),3.6,.4,'w')
    m.pop(); m.pop(); m.pop(); return m
AMTMAT={'hz':('#5c4048',.3),'hz2':('#352430',.25),'hz3':('#1c131f',.2),'sch':('#7e5a58',.35),'gm':('#d8a44c',1.2),'li':('#ffd878',-1),'rt':('#ff4a3a',-1),'pa':('#efe4c8',.1),'st':('#8a8094',.7),'st2':('#4c465a',.5),'dz':('#7a2c38',.5),'dz2':('#451a2a',.4),'ti':('#3a4ad0',-1),'wx':('#c0242e',1.2)}
def schrank(m,c,h,nz,ny,offen=(),seite=0):
    """Schrank mit Schubladen nach vorn (+x); offen: Nummern der leuchtenden, herausgezogenen Laden"""
    cx,cy,cz=c; hx,hy,hz=h; m.box(c,h,'hz2',r=1.6,pat=(lambda q:(np.mod(q[...,1]-cy+hy,2*hy/ny)<1.1)|(np.abs(np.mod(q[...,0]-cx+hx,hx)-hx/2)<.4)),mat2='hz3')
    a=hz/nz; b=hy/ny
    for j in range(ny):
        for i in range(nz):
            n=j*nz+i; o=n in offen; x=cx+hx+(5 if o else .6); y=cy-hy+b*(2*j+1); z=cz-hz+a*(2*i+1); m.box((x-(3 if o else 0),y,z),(4.4 if o else 1.2,b*.74,a*.8),'li' if o else ('sch' if (n*7+ny)%3 else 'hz'),r=.8); m.box((x+1.8,y,z),(1,1.1,a*.3),'gm',r=.6)
            if o: m.poly([(x-3,y),(x+2,y+1),(x+3,y+b*.7+5),(x-2,y+b*.7+6)],z,a*.4,'pa',bev=1)
def dasamt(**p):
    """Das Amt: ein Haus aus Schubladen, das aufgestanden ist. Dach als Hut, Fenster als Augen, Stempel als Fäuste"""
    p={**RIESE,**p}; m=K(); m.mats=dict(AMTMAT); m.names=list(m.mats); m.push(*wirbel(p,.02)); M=p['maul']
    for s,(a,o,kn) in zip((1,-1),p['lg']):
        A=v(0,-6,s*19); B,R=limb(m,A,(a,o,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.cap((0,2,0),(0,-38,0),9,8,'st2'); schrank(m,(1,-18,0),(12,15,12),1,3,(1,) if s>0 else ()); m.pop()
        m.push(B,R2); m.ell((0,0,0),(10,10,10),'st'); m.box((11,0,0),(2,5,5),'gm',r=1); schrank(m,(1,-24,0),(14,17,14),2,3,(3,) if s<0 else ()); m.pop()
        m.push(E); [m.box((1+n*2,-1-n*5,0),(18-3+n*5,3,14+n*2),'st' if n%2==0 else 'st2',r=1) for n in range(3)]; m.pop() # Treppenstufen als Füße
    m.box((0,2,0),(14,10,20),'st2',r=3); m.push((14,0,0),front); m.poly([(-9,10),(9,10),(9,-12),(4,-22),(-4,-22),(-9,-12)],0,4,'gm',bev=2); m.poly([(-6,7),(6,7),(6,-12),(-6,-12)],3,2.6,'hz3',bev=1); m.ell((3.6,-3,5),(1.4,1.4,1.4),'gm'); m.pop() # die Tür
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.01-p['lean']))
    m.box((0,10,0),(12,8,17),'st2',r=3); schrank(m,(0,38,0),(20,24,33),4,4,(2,9) if not M else (1,2,5,6,9,14)); m.box((0,63,0),(23,2.6,36),'st',r=1); m.box((0,14,0),(22,2.6,34),'st',r=1)
    for s in(1,-1): m.cap((19,17,s*32),(19,60,s*32),3.2,3.2,'st'); m.box((19,61,s*32),(4.6,2,4.6),'gm',r=1) # Säulen
    m.push((25.6,40,0)); m.ell((0,0,0),(3,11.6,11.6),'pa'); m.ell((-.8,0,0),(3,14,14),'gm'); m.box((3,3,0),(.8,3.6,.9),'hz3',r=.4); m.box((3,0,-2.6),(.8,.9,3.2),'hz3',r=.4); m.ell((3,0,0),(1.2,1.4,1.4),'rt'); m.pop() # Uhr in der Brust
    for s in(1,-1): # Schultern: Erker mit eigenem Dach
        schrank(m,(0,53,s*45),(14,10,12),1,2,(1,) if s>0 else ()); m.push((0,63,s*45)); [m.poly([(-19+k*5,k*5),(19-k*5,k*5),(16-k*5,k*5+5),(-16+k*5,k*5+5)],0,15-k*4,'dz' if k%2==0 else 'dz2',bev=1.4) for k in range(3)]; m.cap((0,14,0),(0,25,0),1.4,.4,'gm'); m.pop()
    # Kopf: das oberste Stockwerk
    m.box((0,68,0),(10,5,10),'st2',r=2); m.push((3,84,0),ry(-.2)); m.box((0,0,0),(14,13,17),'hz',r=1.6,pat=lines(1,5,.8),mat2='hz2')
    for s in(1,-1): m.box((14,4,s*8),(1.8,5.6,5.6),'hz3',r=.8); m.box((15,3.4,s*8),(1.8,4,4),'rt',r=.6); m.box((16.4,3.4,s*8),(.7,4.4,.5),'hz3',r=.2); m.push((16,10.4,s*8),rx(-s*.36)); m.box((0,0,0),(2.4,1.5,6.6),'st',r=.7); m.pop(); m.box((-1,2,s*17),(5,5,1.4),'rt',r=.6)
    m.box((14,-8-M*2,0),(2,3+M*4,11),'hz3',r=.8); [m.box((15.4,-6+(M*1.),-9+n*3.6),(1.2,1.9,1.4),'pa',r=.4) for n in range(6)]; [m.box((15.4,-10-M*6,-7.4+n*3.6),(1.2,1.7,1.4),'pa',r=.4) for n in range(5)] # Schreibmaschinentasten als Zähne
    for k in range(5): m.box((0,14+k*4,0),(19-k*3.6,2.6,22-k*4.2),'dz' if k%2==0 else 'dz2',r=1)
    m.box((-6,34,8),(3.4,8,3.4),'st',r=.8); m.cap((0,30,0),(0,46,0),1.4,1,'gm'); m.push((0,43,0)); m.poly([(0,3),(-16,1),(-13,-4),(-17,-8),(0,-6)],0,1,'ti' if not M else 'rt',bev=.6); m.pop(); m.pop()
    A=v(0,48,50); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,2,0),(0,-27,0),8,7,'st2'); m.box((0,-13,0),(10,7,10),'hz',r=1.6); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'st'); schrank(m,(0,-19,0),(12,13,12),1,3,(0,)); m.ell((0,-38,0),(9,8,9),'gm'); m.cap((0,-40,0),(0,-56,0),6,5,'hz'); m.cap((0,-54,0),(0,-62,0),8,17,'gm'); m.box((0,-68,0),(18,6,18),'hz2',r=2); m.box((0,-76,0),(17,3,17),'wx',r=1.4,pat=lambda q:(np.hypot(q[...,0],q[...,2])>8)&(np.hypot(q[...,0],q[...,2])<11),mat2='pa'); m.pop() # Stempelfaust
    A=v(0,48,-50); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,2,0),(0,-27,0),8,7,'st2'); m.box((0,-13,0),(10,7,10),'hz',r=1.6); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9,9,9),'st'); schrank(m,(0,-22,0),(13,15,13),2,3,(4,)); m.box((0,-43,0),(13,7,14),'st',r=3); [m.cap((6,-48,z),(16,-60,z*1.1),4,3.4,'st2') or m.cap((16,-60,z*1.1),(12,-74,z*.9),3.4,.6,'gm') for z in(-9,0,9)]; m.cap((-8,-46,8),(-14,-60,6),3.6,.8,'gm'); m.pop()
    m.pop(); m.pop(); return m
