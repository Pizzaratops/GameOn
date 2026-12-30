"""Region 5: Heimaron, der Riese aus den fünf Kolox des Hauses, und DAS VERGESSEN, ein Riese aus zugedeckten Möbeln."""
from mechs5 import *
from kolox import limb,RIESE,wirbel
front=ry(pi/2)
def seite(s): return np.eye(3) if s>0 else ry(pi)
def heimaron(**p):
    """Kaballor Beine, Kukkorax Rumpf und Schindelflügel, Prokyrax rechts als Trommelfaust, Olifaron links mit Tülle, Lynxor Kopf und Mond"""
    p={**RIESE,**p}; m=K(); m.mats={**MATS,'x':('#2c2440',1.3)}; m.names=list(m.mats); m.push(*wirbel(p,.03))
    for s,(a,o,kn) in zip((1,-1),p['lg']): # Beine: Schaukelpferd
        A=v(0,-6,s*17); B,R=limb(m,A,(a,o*1.1,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.cap((0,0,0),(0,-38,0),10,9,'k'); m.box((1,-15,0),(13,15,13),'pf',r=6); m.push((0,-14,s*13),seite(s)); m.poly(stern_(8.4),0,2.6,'pg',bev=1.4); m.pop(); m.push((13.6,-14,0),front); m.poly([(-6,9),(6,9),(5,-9),(0,-14),(-5,-9)],0,2.6,'pr',bev=2); m.pop(); m.pop()
        m.push(B,R2); m.ell((3,0,0),(11.4,11.4,11.4),'pf2'); m.push((12,0,0),front); m.poly(stern_(9),0,3.2,'pg',bev=1.6); m.ell((0,0,3),(3,3,1.6),'pl'); m.pop()
        m.cap((0,-9,0),(0,-36,0),11,12.6,'pf2'); m.poly([(-10,-7),(12,-9),(14,-24),(9,-38),(-9,-38),(-13,-22)],0,11.4,'pf',bev=6); m.box((0,-33,0),(13,3,13),'pr',r=2); [m.cap((-8+i*6,-36,z),(-11+i*9,-44,z*1.3),4,1,'pm') for i in range(3) for z in(-8,8)]; m.pop()
        m.push(E); m.poly([(-17,3),(2,7),(17,-3),(22,-13),(-19,-13)],0,13,'dm',bev=6); m.box((-1,3,0),(9,4,11),'pf2',r=3); [bogen_(m,64,-pi*.5-.42,-pi*.5+.42,8,3.6,z,('pk','pk2'),y=52) for z in(-11,11)]; m.pop() # Kufen als Sohlen
    m.box((0,0,0),(14,11,19),'dm',r=4); m.push((13,-3,0),front); m.poly([(-14,10),(14,10),(10,-9),(0,-24),(-10,-9)],0,5,'ku',bev=5); m.poly([(-7,7),(7,7),(0,-14)],4,3.4,'kg',bev=3); m.pop()
    for s in(1,-1): m.push((-1,4,s*21),rx(-s*.35)); schindeln(m,4,13,10,3); m.pop()
    m.cap((0,8,0),(0,24,0),13,15,'k'); m.push((0,8,0),ry(-.18+p['tw'])@rz(-.02-p['lean']))
    # Rumpf: Kuckucksuhr
    m.ell((0,36,0),(22,21,32),'ku2'); m.push((13,37,0),front); m.poly([(-32,13),(-14,20),(14,20),(32,13),(23,-10),(9,-23),(-9,-23),(-23,-10)],0,10,'ku',bev=9); [m.poly([(f*20,10),(f*29,8),(f*20,-6)],8,2.6,'kf',bev=2) for f in(1,-1)]; m.push((0,-1,9)); blattuhr(m,19,6,.0); m.pop(); m.poly([(-25,14),(0,30),(25,14),(20,12),(0,23),(-20,12)],6,5,'hk',bev=2.4); m.pop()
    for z in(-7,7): m.cap((17,16,z),(17,2,z),1,1,'kg'); m.ell((17,-5,z),(4,7.6,4),'hk2',pat=lambda q:np.mod(q[...,1]+np.abs(q[...,0])*.8,3.6)<1,mat2='kg')
    for f in(1,-1): # Schindelflügel
        m.push((-16,46,f*10),ry(.62)); 
        for n in range(7): t=-f*(.72+n*.19); L=100-abs(n-1.4)*7; m.push((0,0,-n*1.4),rz(t)); m.poly([(-7,0),(-9.4,L*.6),(-7,L*.86),(0,L),(7,L*.86),(8.4,L*.6),(6.6,0)],0,2.4,'ku' if n%2==0 else 'ku2',bev=2.6,pat=lambda q:np.mod(q[...,1],14)<1.8,mat2='hk2'); m.poly([(-7.4,L*.88),(7.4,L*.88),(5,L*.93),(0,L+2),(-5,L*.93)],0,3.2,'hk',bev=2); m.pop()
        m.pop()
    m.push((-26,58,0),front); m.ell((0,18,0),(40,40,3),'mg'); m.ell((0,18,1.4),(36,36,3),'kn2'); m.push((0,18,2.6)); mond(m,33,3); m.pop(); m.pop() # Vollmond hinter dem Kopf
    for s in(1,-1): # Schultern: rechts Trommel, links Untertasse
        m.ell((0,51,s*37),(15,13,13),'dm'); m.push((0,58,s*40),rx(s*(pi/2-.6)))
        if s>0: m.ell((0,0,0),(19,19,9),'wp',pat=lambda q:np.mod(q[...,2],4)<1.4,mat2='wc'); m.push((0,0,6)); trommel(m,15,5,.6); m.pop()
        else: m.push((0,0,0),ry(pi)); scheibe_(m,24,5); m.ell((0,0,6),(5.4,5.4,5),'eg_'); m.pop()
        m.pop()
    # Kopf: Katzenhelm
    m.cap((0,52,0),(1,62,0),8,7,'k'); m.ell((14,57,0),(5,5.4,5),'mg'); m.box((18,56,0),(1.4,.9,3),'dm',r=.4); m.push((3,73,0),ry(-.2)); m.ell((0,0,0),(13,12.6,13),'kn'); m.push((9,-1,0),front); m.poly([(-12,5),(-5,9),(0,5),(5,9),(12,5),(9,-7),(0,-12),(-9,-7)],0,5,'kn3',bev=5); m.pop(); m.ell((14.6,-4,0),(2,1.7,2.4),'hb')
    for s in(1,-1):
        m.push((13,2.8,s*5.6),rz(.25)); m.ell((0,0,0),(3.2,3,4.2),'gk'); m.box((2.8,0,0),(.8,2.6,.8),'x',r=.4); m.pop(); [m.cap((13,-5,s*5),(16,-4-k*3,s*(19+k)),.7,.2,'kc') for k in range(3)]
        m.push((-1,9,s*8.4),rx(s*.28)@rz(.14)); m.poly([(-8,-3),(8,-3),(4,15),(-1,28)],0,3.6,'kn',bev=2.8); m.poly([(-3.6,0),(5,0),(2.4,12),(-.6,20)],s*2,2.2,'hb',bev=1.8); m.cap((-1,26,0),(-4,36,0),1.6,.3,'mg'); m.pop()
    m.push((9,10,0),front); mond(m,7.4,3.4,'mo','kn'); m.pop(); m.pop()
    # rechter Arm: Waschtrommel als Hammerfaust
    A=v(0,45,43); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'wp2',r=3); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9.4,9.4,9.4),'dm'); [m.box((0,-6-n*6,0),(11+n*.7,3.1,11+n*.7),'wc' if n%2 else 'wp',r=2.4) for n in range(5)]; m.box((0,-38,0),(13,3,13),'kg',r=2); m.box((0,-59,0),(18,19,18),'we',r=6); [m.box((0,-59+y*13,0),(19.4,2.4,19.4),'wp2',r=1.6) for y in(1,-1)]
    for s in(1,-1): m.push((0,-59,s*18),seite(s)); trommel(m,14.6,4.6,.8); m.pop()
    m.push((18,-59,0),front); trommel(m,13,4.2,2.); m.pop(); m.cap((0,-77,0),(0,-84,0),15,12,'kg'); [m.cap((np.cos(a)*10,-82,np.sin(a)*10),(np.cos(a)*12,-92,np.sin(a)*12),3.4,.6,'we') for a in np.arange(5)*2*pi/5]; m.pop()
    # linker Arm: Elefantenkopf mit Rüssel und Stoßzähnen
    A=v(0,45,-43); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,0,0),(0,-26,0),9,8.4,'dm'); m.box((0,-13,0),(10,8,10),'eb',r=4); m.pop()
    m.push(B,R2); m.ell((0,0,0),(9.4,9.4,9.4),'dm'); m.cap((0,-4,0),(0,-28,0),11,14,'eo',pat=ranken,mat2='eb'); m.box((0,-31,0),(15,2.4,15),'eg_',r=2); m.ell((0,-43,0),(15,15,15),'eo',pat=ranken,mat2='eb'); [m.ell((9,-40,z),(3,3,2.4),'em_') for z in(-11,11)]
    for z in(-1,1): m.push((-5,-40,z*15),rx(-z*.4)@rz(.2)); m.ell((0,0,0),(13,15,2.8),'eo',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-11)<1.4,mat2='eb'); m.pop(); m.cap((8,-50,z*8),(16,-62,z*11),3.2,2.2,'ez'); m.cap((16,-62,z*11),(24,-68,z*11),2.2,.4,'ez')
    P=v(4,-54,0); a=-1.45
    for i in range(8): e=P+v(np.cos(a),np.sin(a),0)*6; r=6.8-i*.42; m.cap(tuple(P),tuple(e),r,r-.3,'eb' if i%3==2 else 'eo'); P=e; a+=.13
    m.ell(tuple(P),(5,5,5),'eg_'); m.pop(); m.pop(); m.pop(); return m
NICHTS={'la':('#dcdff2',.12),'la2':('#aeb0d0',.1),'bl':('#93a4d8',.1),'la3':('#8a85a6',.08),'lo':('#17121f',.1),'au':('#ffffff',-1),'hz':('#6a5058',.4),'hz2':('#3c2c38',.3),'go':('#b8a488',1.),'go2':('#7a6a62',.8),'rg':('#e88a9c',.3),'rb':('#6a84c4',.3),'pp':('#dcd8e6',.1)}
def falten(k=9.,b=1.5,ph=0.): return lambda q:np.mod(q[...,2]*1.+q[...,0]*.6+np.sin(q[...,1]*.13+ph)*3.4+ph,k)<b
def tuch(m,y0,y1,r0,r1,n=11,ph=0.,mat='la',tz=1.): # Rock aus Tuchbahnen, unten ausgefranst
    for i in range(n):
        a=i*2*pi/n+ph; c,s=np.cos(a),np.sin(a); L=(y0-y1)*(1+.1*np.sin(i*2.4+ph)); m.cap((c*r0,y0,s*r0*tz),(c*r1,y0-L,s*r1*tz),r0*.34,r1*.3,mat if i%3 else 'la2')
def vergessen(**p):
    """Das Vergessen: Bettlaken über Möbeln, die keiner mehr benutzt. Leere Bilderrahmen als Kragen, ein Radiergummi als Faust"""
    p={**RIESE,**p}; m=K(); m.mats=dict(NICHTS); m.names=list(m.mats); m.push(*wirbel(p,.02)); M=p['maul']
    for s,(a,o,kn) in zip((1,-1),p['lg']): # Beine: gedrechselte Tischbeine unter Tuch
        A=v(0,-6,s*19); B,R=limb(m,A,(a,o,42,s)); E,R2=limb(m,B,(a-kn,o*.5,44,s))
        m.push(A,R); m.cap((0,2,0),(0,-40,0),10,8,'hz2'); m.cap((0,0,0),(0,-26,0),15,14,'la',pat=falten(8,1.6,s),mat2='la2'); tuch(m,-14,-38,12,15,9,s*.4); m.pop()
        m.push(B,R2); m.ell((0,0,0),(9,9,9),'hz2'); [m.ell((0,-8-n*8,0),(8.6 if n%2 else 6,5.6,8.6 if n%2 else 6),'hz') for n in range(5)]; m.ell((0,-3,0),(12,8,12),'la'); m.pop()
        m.push(E); m.ell((2,-5,0),(12,9,12),'hz'); m.ell((2,-8,0),(8,6,8),'go'); m.pop()
    m.box((0,0,0),(15,12,22),'la2',r=8); tuch(m,10,-32,19,27,13,.2,tz=1.15)
    m.push((0,8,0),ry(-.18+p['tw'])@rz(-.03-p['lean']))
    m.box((0,34,0),(20,28,34),'la',r=11,pat=lambda q:np.hypot(np.mod(q[...,2]+5*np.floor(q[...,1]/10),10)-5,np.mod(q[...,1],10)-5)<2,mat2='bl'); m.push((20,34,0),front); m.poly([(-20,20),(20,20),(23,-12),(9,-22),(-7,-19),(-23,-14)],0,4,'la',bev=4,pat=lambda q:np.mod(q[...,0]+np.sin(q[...,1]*.16)*4,9)<1.5,mat2='la2')
    m.poly([(-10,11),(-2,15),(8,12),(11,1),(6,-9),(-3,-12),(-11,-4)],3.4,2.4,'lo',bev=1.4); [m.cap((x0,y0,4.6),(x1,y1,5.8),1.1,1.1,'la2') for x0,y0,x1,y1 in((-10,5,9,8),(-10,-2,10,-3),(-3,13,2,-10))]; m.ell((1,1,5),(3.2,3.2,1.6),'au'); m.pop() # Riss im Tuch, dahinter nichts
    for i in range(7): # Kragen aus leeren Rahmen
        t=(i-3)*.42; m.push((-12,56,0),front); m.push((0,0,0),rz(-t)); h=34-abs(i-3)*2; m.box((0,h,-abs(i-3)*1.6),(10,13,2.2),'go' if i%2 else 'go2',r=1.4); m.box((0,h,1.4-abs(i-3)*1.6),(7,10,2),'pp',r=.8,pat=lambda q,h=h:np.abs(np.mod(q[...,0]+q[...,1],9)-4)<.7,mat2='la2'); m.pop(); m.pop()
    for s in(1,-1): m.ell((0,52,s*40),(17,14,17),'la',pat=falten(8,1.5,2),mat2='la2'); m.push((0,46,s*42)); tuch(m,4,-22,13,17,9,s); m.pop()
    # Kopf: ein Laken mit zwei Löchern
    m.push((4,80,0),ry(-.2)); m.ell((0,2,0),(17,19,17),'la',pat=lambda q:np.hypot(np.mod(q[...,2]+4*np.floor(q[...,1]/8),8)-4,np.mod(q[...,1],8)-4)<1.7,mat2='bl'); tuch(m,-4,-24,14,19,11,.3); m.push((14.6,4,0),front)
    for s in(1,-1): m.push((s*6.6,1,0),rz(-s*.2)); m.ell((0,0,0),(4.4,6.4,3),'lo'); m.ell((0,-1,2.4),(1.7,1.9,1.2),'au'); m.pop(); m.cap((s*6.6,-5,1),(s*7.4,-13,0),1.3,.5,'la3')
    if M>.05: m.ell((0,-10-M*2,0),(4+M*5,2+M*7,3.4),'lo'); m.ell((0,-10-M*2,2),(2+M*3,1+M*4,2),'au')
    m.pop(); m.pop()
    A=v(0,48,50); B,R=limb(m,A,(p['R'][0],p['R'][1],28,1)); E,R2=limb(m,B,(p['R'][2],p['R'][3],30,1)); m.push(A,R); m.cap((0,2,0),(0,-28,0),10,9,'la2'); m.pop()
    m.push(B,R2); m.ell((0,0,0),(10,10,10),'la'); tuch(m,0,-34,9,15,9,.1); m.cap((0,-10,0),(0,-40,0),9,9,'la2'); m.push((0,-58,0),rz(.12)); m.box((0,6,0),(17,14,13),'rb',r=3); m.box((0,-15,0),(17,9,13),'rg',r=4); m.box((0,-7,0),(17.6,1.6,13.6),'pp',r=.8); m.pop(); m.pop() # Radiergummi
    A=v(0,48,-50); B,R=limb(m,A,(p['L'][0],p['L'][1],28,-1)); E,R2=limb(m,B,(p['L'][2],p['L'][3],30,-1)); m.push(A,R); m.cap((0,2,0),(0,-28,0),10,9,'la2'); m.pop()
    m.push(B,R2); m.ell((0,0,0),(10,10,10),'la'); tuch(m,0,-34,9,15,9,.5); m.cap((0,-10,0),(0,-42,0),8,9,'la2')
    for x,z in((8,-9),(10,0),(8,9),(-8,5)): m.cap((x*.6,-42,z),(x*1.5,-58,z*1.5),4.2,3.2,'la'); m.cap((x*1.5,-58,z*1.5),(x*.9,-78,z*1.1),3.2,.5,'la2')
    m.pop(); m.pop(); m.pop(); return m
