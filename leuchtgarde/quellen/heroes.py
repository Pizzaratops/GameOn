from px3 import *
import sys
pi=np.pi
def d(a,o=0,s=1): return v(np.sin(a)*np.cos(o),-np.cos(a)*np.cos(o),s*np.sin(o))
UNDER='#343a55'; STEEL='#aebbd0'
H={
 'kaya':dict(c='#e02438',c2='#7d1030',g='#ffb03a',wep='morgen',helm='hammer'),
 'ren':dict(c='#12a9a6',c2='#0b4f6c',g='#b8ff5a',wep='klingen',helm='schrecke'),
 'mika':dict(c='#7a3fe0',c2='#3c1c86',g='#ff7ae0',wep='speer',helm='narwal'),
 'bero':dict(c='#f0a51e',c2='#9a4a12',g='#5ae8ff',wep='axt',helm='krabbe'),
 'suri':dict(c='#e8eef4',c2='#4c6a88',g='#52ff9e',wep='gleve',helm='rochen'),
}
H['fahl']=dict(c='#54607a',c2='#2c2740',g='#ff4a6a',wep='klingen',helm='maske')
H['stecher']=dict(c='#6a5478',c2='#2a2040',g='#ff4a6a',wep='speer',helm='maske')
H['brecher']=dict(c='#3e4a58',c2='#4a2030',g='#ff7a3a',wep='axt',helm='maske')
H['schleuder']=dict(c='#3f5a58',c2='#1c3340',g='#ffb84a',wep='morgen',helm='angler')
H['wirbler']=dict(c='#5a4680',c2='#2a1c4a',g='#d07aff',wep='gleve',helm='haube')
# Böse Light Ranger: eigene Kristallfarbe, eigenes Metall, gebrochene Formen
H['rost']=dict(c='#a4542a',c2='#4a3230',g='#7af0d0',wep='saege',helm='kessel',m='#8f7a68',böse=1)
H['gift']=dict(c='#5cc42e',c2='#3a1c58',g='#e8ff3a',wep='sicheln',helm='viper',m='#4d4468',böse=1)
H['blut']=dict(c='#8e1026',c2='#1c1420',g='#ff5a2a',wep='morgen',helm='bruch',m='#4a3e4c',böse=1)
H['obsidian']=dict(c='#2a2440',c2='#0f0c1c',g='#c88aff',wep='splitter',helm='krone',m='#5a5080',böse=1)
H['grau']=dict(c='#8f9490',c2='#4a4e50',g='#fff2cc',wep='stempel',helm='formular',m='#c2b48e',böse=1) # die Prüfstelle: keine Farbe, nur Siegel
H['neun']=dict(c='#8a9ae6',c2='#3a3f9a',g='#e8f0ff',wep='gleve',helm='rochen',m='#b8c4f4') # Nummer Neun: blau wie ein Durchschlag
H['sach']=dict(c='#ece2c6',c2='#1c2440',g='#5a8aff',wep='speer',helm='krone',m='#c89a4a') # der Sachbearbeiter: Obsidian, bevor er schwarz wurde
H['anwalt']=dict(c='#2a2c38',c2='#ece6da',g='#ffd24a',wep='gleve',helm='haube',m='#d8dce8') # der Verteidiger: schwarze Robe, weißer Kragen, niemand darin
H['morgen']=dict(c='#3a4ad0',c2='#dfe6f6',g='#aab8ff',wep='gleve',helm='rochen',m='#8a96d8') # Suri von morgen: ganz aus Tinte
H['ersatz']=dict(c='#ffc23a',c2='#e8541e',g='#ffffff',wep='axt',helm='krabbe',m='#f4f0e4') # Der Ersatzmann: Bero, neu, ohne einen Kratzer
H['kasse']=dict(c='#2f8a5a',c2='#f4ecd8',g='#ff4a3a',wep='preis',helm='formular',m='#e0b04a') # Der Kassierer: kommt um sieben und nimmt gebrauchte Helden zurück
H['monster']=dict(c='#3c2a78',c2='#1c1440',g='#ffe45a',wep='taschenlampe',helm='viper',m='#7a6ac0') # Das Monster unterm Bett: hat Angst vor denen oben
H['mieter']=dict(c='#6a4a36',c2='#3a2a3a',g='#ffcf7a',wep='schluessel',helm='kessel',m='#c89a4a') # Der Untermieter: Hausmantel und Schlüsselbund
H['fleck']=dict(c='#3e3452',c2='#241c34',g='#9affc8',wep='mopp',helm='maske',m='#7a6a8a',böse=1) # Der Fleck: was beim Waschen übrig bleibt
GROSS={'kasse':1.1,'ersatz':1.13,'monster':1.12,'fleck':1.08,'mieter':1.08,'morgen':1.,'anwalt':1.14,'sach':1.06,'neun':.96,'grau':1.12,'brecher':1.32,'bero':1.13,'kaya':.96,'suri':.96,'rost':1.3,'gift':.95,'blut':1.08,'obsidian':1.1}
def dunkel(c): return '#%02x%02x%02x'%tuple(int(x*.62) for x in rgb(c))
def falte(q,L,R):
    """zwei Falten längs durch die Tuchbahn, dazu ein Saum am Ende"""
    t=np.zeros(q.shape[:-1],bool); p=q[...,:2]
    for f in(.36,.68):
        K=L+(R-L)*f
        for a,b in zip(K[:-2],K[1:-1]): e=b-a; w=p-a; h=np.clip((w@e)/(e@e+1e-9),0,1); t|=((w-h[...,None]*e)**2).sum(-1)<.09
    return t
def hero(k,p):
    pz=('_r','_w','_q','_f','_h').index(k[-2:])+1 if k[-2:] in('_r','_w','_q','_f','_h') else 0; k=k[:-2] if pz else k # _r, _w, _q, _f: mit angelegter Kolox-Rüstung aus Region 1, 2, 3 und 4
    h=H[k]; big=GROSS.get(k,1.)*(1.1 if pz else 1)
    m=Model({'c':(h['c'],.55),'c2':(h['c2'],.4),'u':(UNDER,.35),'m':(h.get('m',STEEL),1),'dm':('#5c6784',.8),'g':(h['g'],-1),'vis':('#1a2038',1.2),'w':('#d6e2f2',1.2),'grip':('#5a3440',.2),'cloth':(h['c2'],0),'falte':(dunkel(h['c2']),0)})
    m.feet=[]
    m.push((0,0,0),ry(p.get('turn',0))@rz(p.get('roll',0)))
    sg=(1,-1) # 1: Seite zum Betrachter
    lean,tw=p.get('lean',0),p.get('tw',0); P=ry(tw*.3)@rz(-lean*.4); C=ry(tw)@rz(-lean)
    # Becken und Gürtel
    m.push((0,0,0),P); m.ell((0,0,0),(5,4.6,6.2*big),'u'); m.box((0,3,0),(4.9,1.3,6*big),'dm',r=1.2)
    m.push((4.6,2.6,0),ry(pi/2)); m.poly([(-2.6,1.6),(2.6,1.6),(1.8,-2.4),(0,-4),(-1.8,-2.4)],0,1.4,'g',bev=1.6); m.pop()
    for s in sg: # Hüftschürzen
        m.push((0,1.5,s*5.8*big),rx(-s*.28)@rz(.05)); m.poly([(-4,1),(4,1),(4.6,-6),(1,-10.5),(-4.4,-7)],0,1.2,'c',bev=1.4); m.pop()
    m.pop()
    # Beine
    for i,s in enumerate(sg):
        a,o,kn=p['legs'][i]; A=P@v(0,-1.5,s*3.8*big); B=A+d(a,o,s)*19; E=B+d(a-kn,o*.7,s)*19
        fA,fB=v(np.cos(a),np.sin(a),0),v(np.cos(a-kn),np.sin(a-kn),0)
        m.push(A,frame(A,B,fA)); m.cap((0,0,0),(0,-18,0),4.9*big,3.4*big,'c'); m.ell((.6,-6,0),(4.9*big,7.5,4.5*big),'c',pat=lambda q,s=s:(np.abs(q[...,1]+4+q[...,0]*.7)<.55)&(q[...,2]*s>0),mat2='g'); m.pop()
        m.push(B,frame(B,E,fB)); m.cap((0,0,0),(0,-17,0),3.2*big,2.6*big,'u'); m.ell((-1.2,-6,0),(3.6*big,6.4,3.3*big),'c2')
        m.push((1.6,-8,0),ry(pi/2)); m.poly([(-3.6,5),(0,8),(3.6,5),(3,-8),(0,-10),(-3,-8)],1.6,2.6,'m',bev=2.6,pat=lambda q:(np.abs(q[...,0])<.5)&(q[...,1]<3)&(q[...,1]>-7),mat2='g'); m.pop()
        m.push((2.8,.4,0),ry(pi/2)); m.poly([(-3,-1),(-2,3),(0,4.6),(2,3),(3,-1),(0,-4)],.8,2,'c',bev=2); m.pop()
        m.box((0,-16.5,0),(3.6*big,2.2,3.4*big),'c',r=1.4);
        if pz: m.box((0,-9,0),(4.6*big,6.4,4.4*big),'c',r=2); m.push((3.6,-9,0),ry(pi/2)); m.poly([(-3.4,6),(0,9),(3.4,6),(2.6,-6),(0,-9),(-2.6,-6)],1,2.4,'m',bev=2.4); m.poly([(-.8,4),(.8,4),(0,-5)],2.8,1.2,'g',bev=.8); m.pop(); m.poly([(-3.6,3),(-3.4,-8),(-8,-2),(-12,7),(-7,5)],0,1.2,'m' if k in('mika','bero') else 'c',bev=1.8)
        m.pop()
        ft=p.get('feet',(0,0))[i]; m.push(E,rz(ft)); m.feet+=[m.world((8,-4.8,0)),m.world((-3,-4.8,0))]; m.ell((0,-1,0),(3.2,3,3),'c2'); m.poly([(-3.4,1.4),(1.5,2),(8.6,-1.4),(9.4,-4),(-3.8,-4)],0,3.1*big,'c',bev=1.6); m.box((2.8,-3.9,0),(6.4,.9,3.1*big),'dm',r=.6); m.pop()
    # Rumpf
    m.push((0,3,0),C); m.cap((0,0,0),(.2,8,0),4.2*big,5.2*big,'u'); 
    for y in (2.2,5): m.box((3.2,y,0),(1.6,1.1,3*big),'dm',r=.8)
    m.ell((0,12.6,0),(6*big,6.6,8.6*big),'c'); beiwerk(m,k,big); pz and (panzer,panzer2,panzer3,panzer4,panzer5)[pz-1](m,k,big); m.cap((0,17.2,-5),(0,17.2,5),2.6,2.6,'c2')
    m.push((3.4*big,12.5,0),ry(pi/2)) # Brustpanzer, schräg und einseitig
    m.poly([(-8*big,5),(-3,6.6),(0,4.6),(3,6.6),(8*big,5),(7,-1),(3.4,-5),(0,-8),(-3.4,-5),(-7,-1)],0,4.6,'c',bev=3.4)
    m.poly([(-7.4*big,4.4),(-2.2,5.6),(1.6,-1),(-.6,-6.4),(-3.4,-4.2),(-6.4,-.8)],2.4,3.1,'m',bev=2); m.poly([(1.4,2.6),(3.4,.6),(1.8,-2.6),(-.4,-.4)],4.2,2.4,'g',bev=1.6); m.pop()
    sh=[C@v(0,15.6,s*9.6*big)+v(0,3,0) for s in sg]
    # Rückentuch aus zwei Bahnen
    for j,(s,ln) in enumerate(((1,1.),(-1,.82))):
        cw=p.get('cloth',(.9,.25)); q=np.array((-4.2,17.5),F); L,Rr=[],[]; N=11
        for n in range(N):
            a=cw[0]+cw[1]*2.2*np.sin(n*.85+j*1.2); e=v(-np.sin(a),-np.cos(a))[:2]; w_=(2.6+1.2*np.sin(n*.5))*LANG.get(k,(1,1))[1]*(1 if n<N-1 else .1); nr=v(-e[1],e[0])[:2]
            L.append(q+nr*w_); Rr.append(q-nr*w_); q=q+e*3.3*ln*LANG.get(k,(1,1))[0]
        m.push((0,0,s*2.6)); m.poly(L+Rr[::-1],0,.9,'cloth',bev=1.2,pat=lambda q,L=np.array(L),Rr=np.array(Rr):falte(q,L,Rr),mat2='falte'); m.pop()
    m.cap((0,18,0),(1,21,0),2.6,2.6,'u')
    # Helm
    m.push((1.2,24.4,0),ry(p.get('hy',0))@rz(p.get('hp',0)+lean*.7)); helm(m,h['helm']); pz and (panzerhelm,panzerhelm2,panzerhelm3,panzerhelm4,panzerhelm5)[pz-1](m,k); m.pop()
    m.pop()
    # Arme
    hands=[]
    for i,s in enumerate(sg):
        a,o,el,eo=p['arms'][i]; A=sh[i]; B=A+d(a,o,s)*12; E=B+d(a+el,eo,s)*12
        fA,fB=v(np.cos(a),np.sin(a),.01),v(np.cos(a+el),np.sin(a+el),.01)
        m.push(A,frame(A,B,fA)); m.ell((0,-1,0),(4*big,4.6,4*big),'c'); m.cap((0,-2,0),(0,-11,0),3.2*big,2.7*big,'c'); m.box((0,-8,0),(3.1*big,.7,3.1*big),'g',r=.5)
        if s==-1 or k in('bero','brecher','rost','obsidian'): m.push((0,1.6,s*2),rx(-s*.5)); m.poly([(-6,-4.6),(-6.4,1),(-2,5),(4,4.6),(7,0),(5,-5)],0,3.4*big,'m',bev=3); m.poly([(-3.4,-2),(-2,2.8),(3,2.4),(3.8,-2)],s*2.6,1.6,'c',bev=1.4); m.pop()
        else: m.push((0,1.8,s*1.6),rx(-s*.6)); m.poly([(-5,-3.6),(-5.4,2),(0,4.2),(5.6,2),(5,-3.4),(0,-5.4)],0,2.8,'c',bev=2.4,pat=lambda q:np.abs(q[...,1]-np.abs(q[...,0])*.4+1.2)<.5,mat2='g'); m.pop()
        m.pop()
        m.push(B,frame(B,E,fB)); m.cap((0,0,0),(0,-10,0),2.5*big,2.3*big,'u'); m.cap((0,-3,0),(0,-9.4,0),3.4*big,3*big,'c2'); m.push((-.4,-6,s*2.4)); m.poly([(-2.6,4.6),(2.4,5.4),(3.2,-2),(1.4,-4.6),(-2.4,-4)],0,1.9,'m',bev=1.6,pat=lambda q:np.abs(q[...,0]-.2)<.45,mat2='g'); m.pop(); pz and (panzerarm,panzerarm2,panzerarm3,panzerarm4,panzerarm5)[pz-1](m,k,s,big); m.ell((0,-12.6,0),(2.7*big,2.9*big,2.7*big),'u'); m.pop(); hands.append(E+unit(E-B)*.8)
    weapon(m,h['wep'],p,hands); m.pop(); return m
def panzer(m,k,big):
    """Kolox als Rüstung: Rücken und Schultern, im Rahmen des Rumpfs"""
    m.push((5.6*big,12,0),ry(pi/2)); m.poly([(-6,4),(0,7),(6,4),(4.6,-4),(0,-8),(-4.6,-4)],0,3.4,'m',bev=3); m.poly([(-2.6,2),(0,4),(2.6,2),(0,-4.4)],2.6,2,'g',bev=1.6); m.pop()
    for s in(1,-1): m.cap((-5.6,9,s*3.4),(-8.4,6,s*3.8),2.2,2.6,'dm'); m.ell((-9,5.4,s*3.9),(1.8,1.8,1.8),'g')
    if k=='kaya': # Hammerhai: Rückenflosse und Flossen an den Schultern
        m.poly([(-3,8),(-4,20),(-9,26),(-17,31),(-20,30),(-16,21),(-11,12)],0,1.4,'c',bev=2.4,pat=lambda q:np.abs(q[...,0]*.8+q[...,1]*.5-2)<.6,mat2='g')
        for s in(1,-1): m.push((-.6,18.4,s*10.4*big),rx(s*.45)); m.poly([(6.4,-4),(6,3),(0,6),(-9,12),(-14,12),(-9,3),(-6,-4)],0,3,'c',bev=3); m.poly([(3,-1),(1,2.6),(-6,7),(-4,0)],0,3.5,'m',bev=1.4); m.pop()
        for n in range(-2,3): m.cap((8.4*big-abs(n)*.6,6.4,n*2),(8.8*big-abs(n)*.6,3.4,n*2),1.1,.15,'w')
    elif k=='ren': # Fangschreckenkrebs: geschichtete Schultern, Laufbeine als Dornen
        for s in(1,-1):
            for n in range(3): m.push((0,21-n*3,s*(8.6+n*2.2)*big),rx(s*(.1+n*.26))); m.poly([(6,-2),(4,2.6),(-4,4),(-10,3),(-7,-2.4)],0,2.8,'c' if n%2==0 else 'c2',bev=2.4,pat=lambda q:np.abs(q[...,1]-.4)<.4,mat2='g'); m.pop()
            for n in range(3): m.cap((-5,16-n*4,s*4),(-11,19-n*3.4,s*8),1.2,1,'dm'); m.cap((-11,19-n*3.4,s*8),(-19,30-n*5,s*11),1.1,.2,'c')
    elif k=='mika': # Narwal: helle Schultern, Fluke am Rücken
        for s in(1,-1): m.ell((0,19,s*10*big),(6,5,5),'c'); m.push((-.4,21,s*10.6*big),rx(s*.4)); m.poly([(6,-3),(5,2),(0,4.6),(-9,10),(-13,9),(-8,1),(-5,-4)],0,2.6,'w',bev=2.4); m.pop(); m.push((-7,14,s*2),ry(-s*.5)@rz(.5)); m.poly([(2,-3),(0,6),(-8,15),(-14,16),(-10,5),(-5,-3)],0,1.2,'c',bev=2.2,pat=lambda q:np.abs(q[...,0]+q[...,1]*.8-1)<.6,mat2='g'); m.pop()
    elif k=='bero': # Panzerkrabbe: Rückenschild und Dornen
        m.push((-6,14,0),rz(.08)@ry(-pi/2)); m.poly([(-13,3),(-10,10),(-4,14),(4,14),(10,10),(13,3),(10,-7),(4,-11),(-4,-11),(-10,-7)],2,3.6,'c',bev=5,pat=lambda q:np.abs(np.hypot(q[...,0]*.8,q[...,1])-7)<.6,mat2='g'); m.pop()
        for s in(1,-1): m.ell((0,19.6,s*11*big),(6.6,5.6,5.6),'c'); [m.cap((x,22,s*12.4*big),(x*1.4,28,s*15.6*big),1.6,.2,'w') for x in(-3.4,.4,4.2)]
    elif k=='suri': # Rochen: zwei Schwingen
        for s in(1,-1):
            ax=unit((-.72,.36,s*.62)); x_=unit(v(0,1,0)-ax*float(ax[1])); m.push((-5,17,s*3),np.stack([x_,ax,np.cross(x_,ax)],1).astype(F)); m.poly([(6,0),(7,6),(4,14),(-2,24),(-8,30),(-7,21),(-10,14),(-9,6),(-8,0)],0,1.2,'c',bev=3,pat=lambda q:(np.mod(q[...,0]+q[...,1]*.6,6)<1)&(q[...,1]>4),mat2='g'); m.pop()
            m.push((0,20,s*9.6*big),rx(s*.35)); m.poly([(6,-3),(5,2),(0,4),(-9,8),(-12,8),(-7,0),(-5,-3)],0,2.2,'c',bev=2.2); m.pop()
def panzerhelm(m,k):
    if k=='bero':
        for s in(1,-1): m.cap((1,5,s*3),(2.4,9,s*4.4),1,.9,'dm'); m.ell((2.8,10,s*4.6),(1.8,1.8,1.8),'g')
    else: m.poly([(1,4),(3,6),(-3,10.6),(-10,12.6),(-6,5)],0,1.3,'c' if k!='mika' else 'w',bev=1.4,pat=lambda q:np.abs(q[...,1]-6.4+q[...,0]*.4)<.45,mat2='g')
def panzerarm(m,k,s,big):
    m.cap((0,-2.6,0),(0,-9.6,0),3.9*big,3.9*big,'c',pat=lambda q:np.mod(q[...,1],2.6)<.6,mat2='c2' if k!='kaya' else 'g')
    if k!='bero': m.poly([(-2,2),(-2.6,-8),(-6,-3),(-10.6,4),(-5,3)],0,1.2,'m' if k=='ren' else 'c',bev=1.8)
def panzer2(m,k,big):
    """Rüstung aus den Kolox der Glutwüste"""
    m.push((5.6*big,12,0),ry(pi/2)); m.poly([(-7,5),(-3,7),(0,5),(3,7),(7,5),(5,-4),(0,-8),(-5,-4)],0,3.4,'m',bev=3); m.poly([(-3,3),(3,3),(0,-5)],2.6,2,'g',bev=1.4); m.pop()
    S=lambda s,y=19: (m.push((-.4,y,s*10.2*big),rx(s*.3)))
    if k=='kaya': # Skorpion: Schwanz über der Schulter, Laufbeine als Dornen
        q=v(-6,8,0); w=-1.
        for n in range(9): e=q+v(np.sin(w),np.cos(w),0)*5.2; m.cap(tuple(q),tuple(e),3-n*.14,2.8-n*.14,'c' if n%2==0 else 'c2'); m.ell(tuple(e),(2.2,)*3,'g' if n%2 else 'u'); q=e; w+=.26
        u=v(np.sin(w),np.cos(w),0); m.ell(tuple(q),(3.6,3.4,3.2),'c'); m.cap(tuple(q+u*2),tuple(q+u*10),2,.2,'g')
        for s in(1,-1): S(s); [(m.push((0,2-n*2.4,s*n*1.5),rx(s*n*.25)),m.poly([(6,-2),(4,2.4),(-3,4),(-9,3),(-6,-2.4)],0,2.7,'c' if n%2==0 else 'c2',bev=2.2),m.pop()) for n in range(2)]; m.pop(); [m.cap((-5,14-n*4,s*4),(-14,21-n*6,s*(12-n)),1.3,.2,'c2') for n in range(2)]
    elif k=='ren': # Kobra: Haube als Kragen
        m.push((-6,21,0),ry(pi/2)); m.poly([(-3,12),(-9,9),(-13.5,1),(-11,-7),(-4,-12),(4,-12),(11,-7),(13.5,1),(9,9),(3,12)],0,1.9,'c',bev=3,pat=lambda q:np.abs(np.hypot(np.abs(q[...,0])-7.4,(q[...,1]-1)*.8)-2.8)<.6,mat2='g'); m.pop()
        for s in(1,-1): S(s); m.ell((0,0,0),(5.6,4.8,4.8),'c2'); m.poly([(6,-2),(5,2.4),(0,5),(-6,5),(-9,2),(-6,-3)],s*1.4,2.8,'c',bev=2.4); m.pop()
    elif k=='mika': # Geier: Federfächer und Knochenkragen
        for s in(1,-1):
            for n in range(4): t=.95-n*.42; m.push((-5.6,14,s*3),ry(-s*.65)@rz(t)); m.poly([(-1.6,0),(-2.4,16-n),(0,27-n*2.4),(2,18-n),(1.6,0)],0,.9,'c' if n%2==0 else 'c2',bev=1.2); m.poly([(-.5,10),(0,23-n*2.4),(.5,10)],0,1.3,'g',bev=.4); m.pop()
            S(s); m.poly([(6,-3),(5,2.4),(-2,5),(-12,7),(-7,-3)],0,2.8,'c',bev=2.4); m.pop()
        for i in range(7): a=-1.5+i*.5; m.ell((3.4+np.cos(a)*1.4,18.6,np.sin(a)*6.4),(1.9,1.9,1.9),'w')
    elif k=='bero': # Nashornkäfer: Flügeldecken als Schulterschilde
        for s in(1,-1): m.push((-2.4,20,s*13*big),rx(s*.3)@rz(-.2)); m.ell((0,0,0),(5.6,11,6.4),'c',pat=lambda q,s=s:np.abs(np.mod(q[...,2]*s+q[...,1]*.1,3.6)-1.4)<.4,mat2='c2'); m.box((0,0,s*6.2),(.8,5,.7),'g',r=.3); m.pop()
        m.push((-6.4,13,0),rz(.1)); m.box((0,0,0),(2.6,8,5),'c2',r=1.6); m.box((-2.6,0,0),(.6,5,1),'g',r=.3); m.pop()
    elif k=='suri': # Gürteltier: Panzergürtel
        for n in range(4): m.push((-3.4,18-n*4,0),rz(-.2+n*.1)); m.ell((0,0,0),(6.6-n*.3,2.9,(8.4-n*.7)*big),'c' if n%2==0 else 'c2'); m.pop()
        for s in(1,-1):
            for n in range(3): m.push((0,20.5-n*1.4,s*(8+n*2.4)*big),rx(s*(.1+n*.24))); m.ell((0,0,0),(6.6-n*.4,5.4-n*.4,2.3),'c' if n%2==0 else 'c2'); m.pop()
            m.box((0,26,s*9*big),(2.4,.7,.8),'g',r=.3)
def panzerhelm2(m,k):
    if k=='bero': m.cap((5,5,0),(9,9,0),1.9,1.4,'m'); m.cap((9,9,0),(9.6,15.6,0),1.4,.2,'m'); [m.cap((0,5,s*4),(-2,10,s*6),1.2,.2,'c2') for s in(1,-1)]
    elif k=='kaya': [m.cap((4,-3,s*3),(8.4,-5.6,s*2),1.2,.2,'m') for s in(1,-1)]; m.poly([(2,5),(4,7),(0,12),(-6,9),(-4,5)],0,1.4,'c',bev=1.4)
    elif k=='ren': m.poly([(-3,7),(4,7.4),(10,4),(8.6,2.4),(2,4)],0,2.8,'c',bev=1.6); [m.ell((4,7,s*2.6),(1.4,.9,1),'g') for s in(1,-1)]
    elif k=='mika': m.poly([(3,5),(8,4.4),(13,-.4),(11.6,-2.4),(6,1.6)],0,2,'w',bev=1.4); [m.push((-1,5,a*7),rx(a)) and (m.poly([(2,0),(0,3),(-6,8),(-13,9),(-6,1)],0,.9,'g' if a==0 else 'c',bev=1.2),m.pop()) for a in(-.35,0,.35)]
    else: [m.push((-1,5,s*3.6),rx(s*.4)) and (m.poly([(2.4,-1),(1.6,6),(-1,9),(-4.4,6),(-3.4,-1)],0,1.1,'c',bev=1.2),m.poly([(.4,1),(0,5),(-1.6,6),(-2,1)],0,1.5,'g',bev=.6),m.pop()) for s in(1,-1)]
def panzerarm2(m,k,s,big):
    m.cap((0,-2.4,0),(0,-9.8,0),3.9*big,4.3*big,'c',pat=lambda q:np.mod(q[...,1],3)<.8,mat2='c2')
    if k in('kaya','suri'): [m.cap((2,-8,z),(6,-13.6,z*1.3),1.1,.2,'m') for z in(-2,2)]
    elif k=='mika': [m.push((-1-n,-4,0),rz(-.25-n*.3)) and (m.poly([(-1.4,2),(-1.8,-6),(0,-15+n*3),(1.4,-6),(1.4,2)],0,.9,'c' if n else 'w',bev=1.1),m.pop()) for n in range(2)]
    elif k=='ren': [m.ell((3.6,-4-n*2.6,0),(1.2,1,1.6),'w') for n in range(2)]
def zacke(m,p,h,b,neig,kipp,mat='w',mat2='g'):
    """geschliffener Kristall, wächst bei p nach oben"""
    m.push(p,rx(kipp)@rz(neig)@ry(.4)); m.poly([(-b,-1),(b,-1),(b*1.15,h*.6),(b*.1,h),(-b,h*.68)],0,b*.95,mat,bev=b*.85,pat=lambda q:np.abs(q[...,0]+q[...,1]*.04)<b*.18,mat2=mat2); m.pop()
def stange(m,p,k,s,kipp):
    """kleine Geweihstange"""
    m.push(p,rx(kipp)); P=[v(0,0,0),v(-1.6,5,s*1.4),v(-1,10.6,s*3),v(1.6,16,s*3.6)]; P=[a*k for a in P]
    for i in range(3): m.cap(tuple(P[i]),tuple(P[i+1]),1.4*k-i*.2,1.2*k-i*.2,'w')
    for i,a,L in((1,-1.,6),(2,-.75,8),(3,-.3,7),(2,.5,5)): zacke(m,tuple(P[i]),L*k,1.1*k,a,s*.2)
    m.pop()
def panzer3(m,k,big):
    """Rüstung aus den Kolox des Prismas"""
    m.push((5.6*big,12,0),ry(pi/2)); m.poly([(-7,4),(-3,7),(0,4.6),(3,7),(7,4),(4.6,-4),(0,-8),(-4.6,-4)],0,3.4,'m',bev=3); m.poly([(0,4),(2.8,1),(0,-5),(-2.8,1)],2.6,2.2,'w',bev=1.6,pat=lambda q:np.abs(q[...,0])<.6,mat2='g'); m.pop()
    T=lambda s,mat='c':(m.ell((0,19,s*10*big),(6,5.2,5.4),'c2'),m.push((-.4,20.6,s*10.4*big),rx(s*.35)),m.poly([(6.4,-3),(5.4,2.6),(0,5),(-7,5.4),(-9.4,2),(-6,-3)],0,3,mat,bev=2.4),m.pop())
    if k=='kaya': [(T(s),stange(m,(-1,22.6,s*11*big),1.,s,s*.45)) for s in(1,-1)]
    elif k=='ren': # Libelle: vier Glasschwingen, Facettenaugen
        for s in(1,-1):
            T(s); m.ell((1,20,s*12.6*big),(3.8,3.6,2.8),'g',pat=lambda q:(np.mod(q[...,0],1.7)<.5)|(np.mod(q[...,1],1.7)<.5),mat2='c2')
            for a,L,h in((.75,29,16),(1.35,24,12)): m.push((-5,h,s*3),ry(-s*.6)@rz(a)); m.poly([(1.4,0),(3,L*.4),(2.6,L*.78),(.4,L),(-3,L*.9),(-4.6,L*.6),(-2.6,L*.2),(-1,0)],0,.8,'w',bev=1.2,pat=lambda q:(np.abs(np.mod(q[...,1]+np.abs(q[...,0])*.7,4.6)-2.2)<.45)|(np.abs(q[...,0]+.4)<.4),mat2='g'); m.pop()
    elif k=='mika': # Chamäleon: Drehaugen, eingerollter Schwanz am Rücken
        for s in(1,-1): m.ell((0,19.4,s*10.4*big),(6.4,6,5.6),'c'); m.ell((1.4,20,s*14*big),(2.8,2.8,1.8),'g'); m.ell((1.6,20,s*15.4*big),(1.1,1.2,.8),'u')
        for n in range(20): r0=9.6*(1-n/20)**.8+.8; r1=9.6*(1-(n+1)/20)**.8+.8; a=-.6-n*.42; m.cap((-13+np.cos(a)*r0,11+np.sin(a)*r0,0),(-13+np.cos(a-.42)*r1,11+np.sin(a-.42)*r1,0),2.7-n*.06,2.6-n*.06,'c' if n%4<2 else 'c2')
        [zacke(m,(-5.4,20-n*4,0),6,1.4,1.3,0) for n in range(3)]
    elif k=='bero': # Bär: Kristallrücken und breite Schultern
        for s in(1,-1): m.ell((0,19.6,s*11*big),(7,6,6),'c'); [zacke(m,(x,23,s*11*big),h,1.8,a,s*.45) for x,h,a in((-2.6,10,.35),(2,7,-.2))]
        [zacke(m,(-6,y,z),h,2,a,z*.05) for y,z,h,a in((19,0,13,.7),(15,4.6,10,.95),(15,-4.6,10,.95),(10,0,10,1.15))]
    elif k=='suri': # Eule: Federmantel
        for s in(1,-1):
            T(s); zacke(m,(0,23,s*10*big),7,1.3,.1,s*.4)
            for n in range(5): m.push((-5,18-n*.6,s*4),ry(-s*.75)@rz(1.3+n*.27)); L=25-n*1.6; m.poly([(-1.8,0),(-2.4,L*.6),(-.8,L),(1.6,L*.9),(2,L*.5),(1.8,0)],n*.4,.8,'c' if n%2==0 else 'c2',bev=1.2); m.poly([(-1.2,L*.76),(-.4,L*.96),(1,L*.76)],n*.4,1.2,'g',bev=.4); m.pop()
def panzerhelm3(m,k):
    if k=='kaya': [stange(m,(-.4,4.6,s*2.6),.62,s,s*.4) for s in(1,-1)]
    elif k=='ren': [(m.ell((1.6,2.6,s*4.6),(3.4,3.2,2),'g',pat=lambda q:(np.mod(q[...,0],1.5)<.45)|(np.mod(q[...,1],1.5)<.45),mat2='c2'),m.cap((4,4.6,s*1.4),(9,11,s*4),.7,.2,'g')) for s in(1,-1)]
    elif k=='mika': m.poly([(4,3),(2,8),(-5,13),(-8.6,12.6),(-7,5),(-3,2)],0,2,'c',bev=1.8,pat=lambda q:np.abs(np.mod(q[...,0]*.8+q[...,1],4)-2)<.5,mat2='g')
    elif k=='bero': [(m.ell((-1,5.4,s*4.4),(2.6,2.8,1.8),'c2'),m.ell((0,5.6,s*4.7),(1.4,1.7,1.2),'g')) for s in(1,-1)]; zacke(m,(1.6,5,0),7,1.5,.1,0)
    else: [zacke(m,(-1,4.4,s*3.8),9,1.4,.4,s*.45) for s in(1,-1)]; m.poly([(4.6,1),(8.6,-1),(7.6,-3.6),(4.6,-2)],0,1.4,'m',bev=1)
def panzerarm3(m,k,s,big):
    m.cap((0,-2.4,0),(0,-9.8,0),3.9*big,4.2*big,'c',pat=lambda q:np.mod(q[...,1],3.4)<.8,mat2='g' if k in('ren','mika') else 'c2')
    if k=='bero': [m.cap((2.4,-9,z),(6.4,-14,z*1.3),1.2,.2,'m') for z in(-2.8,0,2.8)]
    else: zacke(m,(-3.4,-5,0),8 if k=='kaya' else 6,1.3,.6,0)
def panzer5(m,k,big): (panzer5ren if k=='ren' else panzer5mika if k=='mika' else panzer5bero if k=='bero' else panzer5suri if k=='suri' else panzer5kaya)(m,k,big)
def panzer5ren(m,k,big):
    """Rüstung aus Prokyrax: Waschtrommel auf der Brust, Ringelschwanz über der Schulter, Trommeln als Schulterstücke"""
    def tr(r,d): m.ell((0,0,0),(r,r,d),'m'); m.ell((0,0,d*.4),(r*.8,r*.8,d*.9),'w'); m.ell((0,0,d*.7),(r*.62,r*.62,d*.8),'c',pat=lambda q:q[...,1]>r*.1+np.sin(q[...,0]*1.4)*r*.07,mat2='w'); [m.ell((np.cos(a)*r*.34,np.sin(a)*r*.34-.3,d*1.4),(r*.17,r*.12,.5),'g' if j%2 else 'c2') for j,a in enumerate((.4,2.5,4.4))]
    m.push((5.4*big,12.8,0),ry(pi/2)); tr(7,3); m.pop()
    for n in range(7): a=(n-3)*.42; m.ell((.6+np.cos(a)*3.4,21.4-abs(n-3)*.3,np.sin(a)*7.6),(2.5,2.3,2.3),'w' if n%2 else 'c')
    P=v(-5,6,-2); w=2.7
    for i in range(10): e=P+v(np.cos(w),np.sin(w),-.2)*3.3; r=2.3+2.*np.sin(min(1,(i+1)/8)*pi*.8); m.cap(tuple(P),tuple(e),r,r,'c2' if i%2 else 'w'); P=e; w-=.2
    for s in(1,-1): m.ell((0,19,s*10*big),(6.4,5.6,5.6),'c'); m.push((.6,19.4,s*13.6*big),np.eye(3) if s>0 else ry(pi)); tr(4.5,2); m.pop(); [m.cap((-3+i*3,23.4,s*10*big),(-4+i*3.6,27,s*11.6*big),1.3,.3,'w') for i in range(3)]
def panzer5mika(m,k,big):
    """Rüstung aus Lynxor: Mond auf der Brust, Halsband mit Glöckchen, Katzenschwanz mit Vollmond"""
    mo=lambda r,d,b='c2':m.ell((0,0,0),(r,r,d),'g',pat=lambda q:np.hypot(q[...,0]-r*.42,q[...,1]-r*.22)<r*.84,mat2=b)
    m.push((5.2*big,13,0),ry(pi/2)); m.ell((0,0,0),(6,6,2.4),'m'); m.push((0,0,1.6)); mo(4.8,2.2); m.pop(); m.pop(); m.cap((.6,20.6,0),(.4,22,0),6.4,6,'w'); m.ell((6.8,19.6,0),(2.2,2.4,2.2),'m')
    P=v(-5,3,0); a=2.8
    for i in range(12): e=P+v(np.cos(a),np.sin(a),-.12)*2.9; m.cap(tuple(P),tuple(e),1.9-.05*i,1.9-.05*i,'c2' if i%3==2 else 'c'); P=e; a+=-.19 if i<7 else .42
    m.ell(tuple(P),(3.2,3.2,2.8),'g')
    for s in(1,-1): m.ell((0,19,s*9.4*big),(5.4,4.8,5),'c'); m.push((.6,19.6,s*12.6*big),np.eye(3) if s>0 else ry(pi)); m.ell((0,0,0),(4,4,1.4),'m'); m.push((0,0,.8)); mo(3.2,1.4); m.pop(); m.pop(); m.push((-4,17,s*5),ry(-s*.5)@rz(.5)); m.poly([(0,-3),(-7,2),(-14,11),(-6,9),(1,4)],0,1.2,'c',bev=1.2); m.pop()
def tasse_(m,r,d): m.ell((0,0,0),(r,r,d),'c',pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-r*.76)<r*.1,mat2='u'); m.ell((0,0,d*.6),(r*.46,r*.46,d*.8),'m')
def panzer5suri(m,k,big):
    """Rüstung aus Olifaron: Untertassen auf den Schultern, eine Tasse Tee auf der Brust, die Kanne auf dem Rücken"""
    m.push((5.2*big,12.8,0),ry(pi/2)); m.ell((0,0,0),(7,7,2.6),'m'); m.ell((0,0,1.4),(5.6,5.6,2.4),'u'); m.ell((0,0,2.4),(4,4,2),'g'); m.pop(); m.cap((.4,20.4,0),(.2,22,0),6.6,6,'u')
    m.push((-9,13,0),rz(.2)); m.ell((0,0,0),(6.4,8,8),'c',pat=lambda q:np.abs(np.sin(q[...,1]*.8+np.sin(q[...,2]*.6)*1.4))<.2,mat2='u'); m.ell((0,8,0),(4.4,1.8,5),'m'); m.ell((0,11,0),(1.8,2,1.8),'m'); m.pop()
    for s in(1,-1): m.ell((0,19,s*9.6*big),(5.8,5,5.4),'c2'); m.push((0,21.4,s*10.4*big),rx(s*(pi/2-.55))); m.push((0,0,0),np.eye(3) if s>0 else ry(pi)); tasse_(m,8.4,2.); m.pop(); m.pop()
def kufe_(m,r,a0,a1,n,d,mats): A=np.linspace(a0,a1,n+1); P=[(np.cos(t)*r,np.sin(t)*r,0) for t in A]; [m.cap(P[i],P[i+1],d,d,mats[i%2]) for i in range(n)]; return P[0],P[-1]
def panzer5bero(m,k,big):
    """Rüstung aus Kaballor: Sattel mit Stern auf der Brust, Kufen als Bögen auf dem Rücken, Sterne auf den Schultern"""
    st=lambda r:[(np.cos(np.pi/2+j*np.pi/5)*r*(1 if j%2==0 else .46),np.sin(np.pi/2+j*np.pi/5)*r*(1 if j%2==0 else .46)) for j in range(10)]
    m.push((5.2*big,12.6,0),ry(pi/2)); m.poly([(-8,6),(8,6),(6.4,-3),(0,-8),(-6.4,-3)],0,3,'c2',bev=2.4); m.push((0,.6,3)); m.poly(st(5.2),0,1.4,'g',bev=.9); m.pop(); m.pop(); m.cap((.4,20.4,0),(.2,22,0),6.8,6.2,'c2')
    for s in(1,-1):
        m.push((-7,14,s*6),ry(-s*.45)); [m.ell(p,(2.6,2.6,2.6),'g') for p in kufe_(m,16,pi*.4,pi*1.36,8,1.9,('m','c2'))]; m.pop()
        m.ell((0,19,s*10*big),(6.8,5.8,6),'c'); m.push((-.2,21,s*10.6*big),rx(s*.36)); m.poly([(-7,-2),(7,-2),(5.4,3),(0,5),(-5.4,3)],0,3.6,'c2',bev=2.4); m.pop(); m.push((.6,18.8,s*14.6*big),np.eye(3) if s>0 else ry(pi)); m.poly(st(4.2),0,1.3,'g',bev=.8); m.pop()
def panzer5kaya(m,k,big):
    """Rüstung aus Kukkorax: Zifferblatt auf der Brust, Schindeldächer auf den Schultern, Flügel aus Schindeln"""
    m.push((5.4*big,12.6,0),ry(pi/2)); m.ell((0,0,0),(7,7,3),'m'); m.ell((0,0,1.2),(5.6,5.6,2.8),'w',pat=lambda q:(np.hypot(q[...,0],q[...,1])>3.6)&(np.hypot(q[...,0],q[...,1])<4.9)&(np.mod(np.arctan2(q[...,0],q[...,1])*13/2/pi+.1,1)<.25),mat2='u'); m.cap((0,0,4),(2.4,2.6,3.8),.7,.5,'g'); m.cap((0,0,4),(-2,.8,3.8),.8,.6,'g'); m.pop()
    m.push((4.4*big,19.4,0),ry(pi/2)); m.poly([(-8,-1),(8,-1),(0,4)],0,2.4,'c2',bev=1.4); m.pop()
    for s in(1,-1):
        m.ell((0,19,s*10*big),(6,5.2,5.4),'c2'); m.push((0,23,s*9.4*big),rx(s*.55)); [m.box((0,-j*1.3,s*(j*2.7-2)),(7.6-j*.5,1.1,2.2),'c' if j%2==0 else 'c2',r=.7) for j in range(4)]; m.pop(); m.cap((-7.4,23.8,s*8.4*big),(7.4,23.8,s*8.4*big),.9,.9,'m')
        for n in range(5): m.push((-5,15,s*(3+n*.3)),ry(-s*.65)@rz(.35+n*.36)); L=27-abs(n-1)*2.6; m.poly([(-2,0),(2,0),(3,L*.7),(0,L),(-3,L*.7)],0,.8,'c' if n%2==0 else 'c2',bev=1.2,pat=lambda q:np.mod(q[...,1],5)<.8,mat2='u'); m.poly([(-2.7,L*.76),(2.7,L*.76),(0,L+1)],0,1.2,'m',bev=.8); m.pop()
def panzerhelm5(m,k):
    if k=='suri':
        for s in(1,-1): m.push((-1.6,2.4,s*5),ry(-s*.5)); m.ell((-1.6,0,0),(5.2,5.8,1.2),'c',pat=lambda q:np.abs(np.hypot(q[...,0]+1.6,q[...,1])-4)<.6,mat2='u'); m.pop(); m.cap((4,-3,s*2.6),(8.6,-3.6,s*3.4),.9,.2,'w')
        m.cap((5,1,0),(8,-2,0),1.8,1.5,'c'); m.cap((8,-2,0),(9,-6,0),1.5,1.2,'c'); m.ell((9.2,-6.6,0),(1.4,1.2,1.4),'m'); return
    if k=='bero': [m.cap((3.4-i*1.6,5.4-i*.9,0),(.4-i*2,11.4-i*2.6,0),2.4,.8,'c2' if i%2 else 'm') for i in range(5)]; m.poly([(4.6,1.6),(8.4,.4),(7.8,-1.4),(4.6,-1)],0,3.6,'m',bev=1); return
    if k=='mika':
        for s in(1,-1): m.push((-1.4,4.4,s*3.6),rx(s*.34)@rz(.2)); m.poly([(-3,-1),(3,-1),(1.2,6),(-1,11)],0,1.4,'c',bev=1.2); m.poly([(-1.4,0),(1.8,0),(.8,4.6),(-.8,8)],s*.8,.9,'w',bev=.8); m.pop(); [m.cap((5,-3,s*2),(9-j,-2.6-j*1.2,s*(6.4+j)),.35,.15,'w') for j in range(2)]
        return
    if k=='ren':
        for s in(1,-1): m.push((-1.6,5,s*4),rx(s*.45)); m.ell((0,2.2,0),(3.2,4.4,1.7),'c2'); m.ell((.9,2.2,s*.3),(2,2.9,1.5),'w'); m.pop(); [m.cap((5,-3,s*2),(9.4+j,-3.2-j,s*(4.6+j)),.4,.15,'w') for j in range(3)]
        m.poly([(4.6,2),(8.8,.6),(8.2,-1.6),(4.6,-1)],0,3.4,'c2',bev=1); return
    m.poly([(4.4,1),(8.6,0),(13,-3.4),(7,-3),(4,-2)],0,2.2,'m',bev=1.4); [m.push((-.6-i*1.2,4.6,0),rz(a)) and (m.poly([(-1.8,0),(1.8,0),(2,l*.6),(0,l),(-2,l*.6)],0,1.3,'m' if i%2 else 'c',bev=1.2),m.pop()) for i,(l,a) in enumerate(((9,.05),(11.4,.4),(9.6,.8),(7,1.2)))]
def panzerarm5(m,k,s,big):
    if k=='suri': m.cap((0,-2.4,0),(0,-9.6,0),3.6*big,4.7*big,'c',pat=lambda q:np.abs(np.sin(q[...,1]*.9+q[...,0]*.6))<.2,mat2='u'); m.box((0,-10.4,0),(5*big,.9,5*big),'m',r=.7); return
    if k=='bero': m.cap((0,-2.4,0),(0,-9.8,0),4*big,4.6*big,'c'); m.box((0,-9,0),(5.2*big,1.2,5.2*big),'c2',r=.8); m.push((.6,-6,s*4.9*big)); kufe_(m,2.8,-.25*pi,1.25*pi,7,.8,('m','m')); m.pop(); return
    if k=='mika': m.cap((0,-2.4,0),(0,-9.8,0),3.7*big,4.2*big,'c'); m.box((0,-9,0),(4.8*big,1,4.8*big),'m',r=.6); [m.poly([(2.6,-9),(4.4,-9.4),(6.4,-17),(4,-14.6)],z,.55,'w',bev=.5) for z in(-2.6,0,2.6)]; return
    if k=='ren': m.cap((0,-2.4,0),(0,-9.8,0),3.9*big,4.5*big,'c'); [m.cap((0,-4-i*2.8,0),(0,-4.9-i*2.8,0),4.5*big+i*.2,4.5*big+i*.2,'w' if i%2==0 else 'c2') for i in range(3)]; return
    m.cap((0,-2.4,0),(0,-9.8,0),3.9*big,4.3*big,'c',pat=lambda q:np.mod(q[...,1],2.6)<.6,mat2='u'); m.push((1,-6,s*4.6)); m.ell((0,0,0),(3.2,3.2,1.4),'m'); m.ell((0,0,s*.8),(2.2,2.2,1.2),'w'); m.pop()
def panzer4(m,k,big):
    """Rüstung aus den Kolox des Amts: Messing, Pelz, Tinte und Panzerplatten"""
    m.push((5.6*big,12,0),ry(pi/2)); m.poly([(-6.4,4),(-3,7),(3,7),(6.4,4),(4.6,-5),(0,-8.6),(-4.6,-5)],0,3.4,'m',bev=3); m.ell((0,1.6,2.6),(2,2,1.6),'g'); m.poly([(-.8,1),(.8,1),(1.5,-4.6),(-1.5,-4.6)],2.6,1.5,'g',bev=1); m.pop() # Schlüsselloch auf der Brust
    T=lambda s,mat='c':(m.ell((0,19,s*10*big),(6,5.2,5.4),'c2'),m.push((-.4,20.6,s*10.4*big),rx(s*.35)),m.poly([(6.4,-3),(5.4,2.6),(0,5),(-7,5.4),(-9.4,2),(-6,-3)],0,3,mat,bev=2.4),m.pop())
    if k=='kaya': # Nachtfalter: zwei Flügel mit Schlüsselloch, Pelzkragen
        [m.ell((np.cos(a)*5.4-.6,18.4,np.sin(a)*8),(3.2,2.8,2.8),'w' if n%2 else 'm') for n,a in enumerate(np.linspace(-2.2,2.2,9))]
        for s in(1,-1):
            T(s); m.push((-5,15,s*3),ry(-s*.6)@rz(.55)); m.poly([(4,0),(9,10),(11,20),(9,27),(2,27),(-4,20),(-6,10),(-3,0)],0,.9,'c',bev=1.4,pat=lambda q:np.abs(np.mod(np.hypot(q[...,0],q[...,1]),8)-4)<.8,mat2='c2'); m.poly([(10.4,18),(9,27),(2,27),(-4,20),(-2,19),(3,23.6),(7.6,23.6)],0,1.2,'m',bev=1); m.ell((3,14,0),(4,4.6,1.5),'c2'); m.ell((3,14,0),(2.4,3,1.9),'g'); m.pop()
            m.push((-5,8,s*4),ry(-s*.7)@rz(2.35)); m.poly([(3,0),(5,9),(2,17),(-5,17),(-6,8),(-3,0)],0,.8,'c2',bev=1.2,pat=lambda q:np.abs(np.hypot(q[...,0],q[...,1])-11)<.7,mat2='g'); m.pop()
    elif k=='ren': # Tausendfüßer: Rückenplatten mit Beinen, Schulterringe
        for s in(1,-1): T(s); [m.cap((-5.4,16-n*3.4,s*3.6),(-10,19-n*3.8,s*(11-n)),1.1,.8,'c2') or m.cap((-10,19-n*3.8,s*(11-n)),(-12,13-n*3.8,s*(14-n)),.8,.2,'g') for n in range(4)]
        [m.push((-6.4,18-n*4,0),rz(-.4)) and (m.poly([(2,-2),(2.6,2),(-3,3.4),(-5,.4),(-2,-2.4)],0,5.6-n*.6,'c' if n%2==0 else 'c2',bev=2.4),m.pop()) for n in range(5)]
    elif k=='mika': # Krake: vier Fangarme wachsen aus dem Rücken
        for s in(1,-1):
            T(s)
            for j,(h,o) in enumerate(((17,.5),(8,2.))):
                q=v(-5,h,s*3); w=-o
                for n in range(9): e=q+v(np.sin(w)*.9,np.cos(w),s*(.55-n*.07))*3.2; m.cap(tuple(q),tuple(e),2.5-n*.24,2.3-n*.24,'c' if n%3 else 'c2'); n%2 and m.ell(tuple(e+v(.8,0,s*.8)),(.9,)*3,'g'); q=e; w+=.34 if j==0 else -.3
    elif k=='bero': # Schildkröte: Rückenpanzer aus Schubladen
        m.push((-7.4,12,0),ry(-pi/2)); m.poly([(-10,6),(-5,12),(5,12),(10,6),(9,-7),(0,-12),(-9,-7)],0,4.6,'c2',bev=5); [m.box((x,y,4),(3.4,2.4,1.6),'c',r=.8) or m.box((x,y,5.8),(1.2,.6,.6),'g',r=.3) for x,y in((-4,5),(4,5),(-4,-1),(4,-1),(0,-7))]; m.pop()
        for s in(1,-1): m.ell((0,19.6,s*11*big),(7.6,6.6,6.4),'c',pat=lambda q:np.mod(np.hypot(q[...,0],q[...,2]),3.6)<.7,mat2='c2'); m.box((1,21,s*15*big),(3,1.4,1),'g',r=.4)
    else: # Fuchs: neun Schweife als Fächer
        for s in(1,-1): T(s); zacke(m,(-1,22,s*10.6),7,1.3,.4,s*.4)
        for n in range(9):
            a=(n-4)*.36; q=v(-5,3,0); w=-1.9; g=v(0,np.cos(a),np.sin(a))
            for i in range(7): e=q+(v(-np.cos(w+1.6),0,0)*.8+g*(.5+.1*i))*3.3; m.cap(tuple(q),tuple(e),[1.3,2,2.5,2.7,2.3,1.6,.9][i],[2,2.5,2.7,2.3,1.6,.9,.2][i],'c' if i<4 else 'g'); q=e; w+=.3
def panzerhelm4(m,k):
    if k=='kaya': [(m.cap((2,4.6,s*1.6),(4,11,s*4.4),.7,.6,'m'),m.cap((4,11,s*4.4),(1,18,s*7),.6,.3,'m'),[m.cap((4-t*3,8+t*9,s*(3+t*4)),(4-t*3+x*3,10+t*9,s*(3.4+t*4)),.45,.15,'w') for t in(0,.25,.5,.75) for x in(1,-1)]) for s in(1,-1)]
    elif k=='ren': [(m.cap((3,4,s*1.8),(8,11,s*5),.8,.6,'c2'),m.cap((8,11,s*5),(2,18,s*8),.6,.2,'g'),m.cap((4,-3.4,s*3),(8.4,-5,s*2.4),1.2,.9,'m'),m.cap((8.4,-5,s*2.4),(9.6,-7,s*.6),.9,.2,'m')) for s in(1,-1)]
    elif k=='mika': m.ell((-2.4,6,0),(5.4,6.4,5),'c',pat=lambda q:np.hypot(np.mod(q[...,0],3)-1.5,np.mod(q[...,1],3)-1.5)<.6,mat2='g'); [m.ell((2.6,3.4,s*3.8),(1.6,1.8,1.3),'g') for s in(1,-1)]
    elif k=='bero': m.poly([(5.6,1),(4,6),(-2,8.4),(-6.6,5),(-6,0)],0,4.8,'c2',bev=3.4); m.poly([(5.4,-1),(9,-3.4),(6,-5)],0,1.8,'m',bev=1.4)
    else: [m.push((0,4.4,s*3.2),rx(s*.25)) and (m.poly([(-2.6,-1),(2.4,-1),(.6,8),(-.6,9)],0,1.4,'c',bev=1.2),m.poly([(-1,.4),(1.2,.4),(0,6)],s*.6,1.2,'g',bev=.8),m.pop()) for s in(1,-1)]; m.cap((4.6,-2,0),(8.6,-3.6,0),2,.9,'c'); m.ell((8.8,-3.4,0),(.9,.8,.9),'u')
def panzerarm4(m,k,s,big):
    m.cap((0,-2.4,0),(0,-9.8,0),3.9*big,4.3*big,'c',pat=lambda q:np.mod(q[...,1],3)<.8,mat2='m' if k in('kaya','bero') else 'c2')
    if k=='kaya': m.ell((0,-2.4,0),(4.7*big,1.8,4.7*big),'w')
    elif k=='ren': [m.cap((-2.6,-3-n*2.6,0),(-7.4,-1.6-n*2.6,s*1.6),.8,.2,'g') for n in range(3)]
    elif k=='mika': [m.ell((1.6,-3.4-n*2.4,s*3.6),(1.1,1.1,.8),'g') for n in range(3)]
    elif k=='bero': m.box((0,-6,s*4.6),(3.2,3.4,1),'c2',r=.6); m.box((0,-5.4,s*5.6),(1.2,.6,.5),'g',r=.2)
    else: m.poly([(-2.6,2),(-3,-8),(-7.6,-2),(-9,5),(-5,4)],0,1.3,'w',bev=1.4)
LANG={'mieter':(1.7,1.6),'grau':(1.6,1.6),'morgen':(1.5,1.3),'anwalt':(1.7,1.9),'blut':(1.35,1.9),'obsidian':(1.5,1.7),'rost':(.6,1.)} # Mantel: Länge, Breite
def beiwerk(m,k,big):
    if k=='rost': # Auspuffrohre am Rücken, Kristalle zum Verkauf am Gurt
        for z,l in((3.4,11),(-3.4,8)): m.cap((-6,12,z),(-9.4,12+l,z),2.1,1.8,'m',pat=lambda q:np.mod(q[...,1],4)<.9,mat2='c2'); m.ell((-9.6,12.6+l,z),(2.3,1,2.3),'g')
        for n,z in enumerate((-4,0,4)): m.push((5.6*big,5-n*.8,z),rz(.3*(n-1))); m.poly([(-1,2.4),(1,2.4),(1.7,0),(0,-3.4),(-1.7,0)],0,1.3,'g' if n%2 else 'w',bev=1); m.pop()
    elif k=='gift': # Stachelkamm über dem Rücken
        for n in range(4): m.push((-5.2,17-n*4.2,0),rz(.9+n*.16)); m.poly([(-1.6,0),(1.8,0),(.8,5.5),(-.6,10-n)],0,.9,'g' if n==0 else 'c2',bev=1); m.pop()
    elif k=='blut': # hoher Kragen und Schulterdornen
        for s in(1,-1):
            m.push((-3.6,18,s*4.4),rx(s*.5)@rz(.25)); m.poly([(-3,-1),(3.4,-1),(2,7),(-4,10)],0,1.1,'c',bev=1.2); m.pop()
            for n in range(2): m.cap((-1+n*3,18,s*8.4*big),(-3+n*3,25-n*2,s*12.5*big),1.6,.2,'m')
    elif k=='grau': # Aktentasche am Rücken, Zettel mit Siegeln am Gurt
        m.push((-6.4,12,0),rz(.12)); m.box((0,0,0),(2.6,6,7.4),'c2',r=1.2); m.box((-2.6,1.6,0),(.8,3,7),'m',r=.5); m.cap((0,7.6,-2.4),(0,7.6,2.4),.8,.8,'m'); [m.box((0,7+q,z),(1.4,2.4,1.5),'w',r=.3) for q,z in((0,-4.6),(.8,4.4))]; m.pop()
        for z in(-5.4,5.4): m.push((5.4*big,1,z)); m.box((0,-4,0),(.5,5,2.6),'w',r=.3); m.ell((.6,-1.6,0),(1,1.9,1.9),'vis'); m.pop()
    elif k=='obsidian': # Glassplitter wachsen aus Rücken und Schultern
        for n,(x,y,z,a,l) in enumerate(((-5,14,4,.9,15),(-5,16,-4,.6,19),(-6,9,0,1.3,13),(-2,18,8,.25,11),(-2,18,-8,.2,12))): m.push((x,y,z),rz(a)); m.poly([(-1.9,0),(1.9,0),(2.5,l*.55),(0,l),(-1.7,l*.6)],0,1.3,'g' if n==2 else 'm',bev=1.6); m.pop()
def helm(m,t):
    # Durchgehendes Visier als leuchtender Schlitz, Kamm je nach Tier
    if t=='kessel': # Rost: Kesselhelm mit Nieten, Schlitz und Schornstein
        m.cap((0,-3,0),(0,4,0),6,5.4,'c',pat=lambda q:np.sin(q[...,0]*1.7+q[...,1]*2.3)*np.sin(q[...,2]*1.9-q[...,1])>.55,mat2='c2'); m.ell((0,6.6,0),(6.2,2,6.2),'m'); m.cap((-2.6,7,2),(-3.6,13,2.4),1.7,1.5,'m'); m.ell((-3.7,13.4,2.4),(2,.9,2),'c2')
        m.push((3.2,-.2,0)); m.box((0,0,0),(1.9,2,4.9),'vis',r=.8,pat=lambda q:np.abs(q[...,1])<.8,mat2='g'); m.pop()
        for z in(-3.2,-1.1,1.1,3.2): m.box((5.6,-4.6,z),(.7,1.8,.5),'m',r=.3)
        return
    if t=='viper': # Giftgrün: gespreizte Haube, zwei Augen, Giftzähne
        m.ell((0,0,0),(5.8,5,4.4),'c'); m.push((-2.4,0,0),ry(pi/2)); m.poly([(-3,9),(3,9),(9.4,3),(9,-5),(4,-9),(-4,-9),(-9,-5),(-9.4,3)],0,1.3,'c2',bev=1.8,pat=lambda q:np.abs(np.abs(q[...,0])-6+q[...,1]*.12)<.7,mat2='g'); m.pop()
        m.poly([(-3,4),(4,4.6),(8,.6),(7.4,-1.6),(0,-1)],0,3.5,'c',bev=2)
        for s in(1,-1): m.push((4.6,.8,s*3.1),rx(s*.3)); m.ell((0,0,0),(2.3,1,1),'g'); m.pop(); m.cap((6.4,-1.8,s*1.7),(6.8,-6.4,s*1.4),.85,.12,'w')
        m.ell((2.2,-3.4,0),(3.6,2,3),'c2'); return
    if t=='bruch': # Blutrot: derselbe Hammerkopf wie Kaya, eine Seite abgebrochen
        m.ell((0,0,0),(5.7,5.9,5.1),'c'); m.push((1.6,2.6,0),rx(pi/2)); m.poly([(-3.4,-4.4),(-1,-5.8),(1.2,-3.9),(3.4,-5),(4.2,-3),(6.4,0),(4.2,3),(4,9),(1.4,12),(-3.6,10.6),(-3.6,3)],0,2.2,'c',bev=2); m.pop()
        m.ell((3.8,2.6,9.4),(1.7,1.6,1.8),'g')
        for a,l in((.5,13),(.95,10),(1.35,8)): m.push((-2.6,3.6,0),rz(a)); m.poly([(-1.7,0),(1.7,0),(.6,l*.7),(-1,l)],0,1.2,'m',bev=1.4); m.pop()
        m.ell((1.4,-.8,0),(5,4,4.3),'vis',pat=lambda q:np.abs(q[...,1]+.6-q[...,2]*.34)<.8,mat2='g')
        m.push((3.8,-3.8,0),ry(pi/2)); m.poly([(-3.8,1.4),(-1.8,.2),(-.6,1.6),(.8,.2),(3.8,1.4),(2.6,-1.8),(0,-3.4),(-2.6,-1.8)],0,2.4,'m',bev=1.4); m.pop(); return
    if t=='formular': # die Prüfstelle: glatte Maske, ein leeres Kästchen statt eines Gesichts
        m.ell((0,0,0),(5.6,6.2,5.2),'c'); m.box((-1,5.6,0),(5.4,1.4,5.6),'c2',r=1); m.box((-1.4,8.6,0),(3.8,2.6,4),'c2',r=1.2); m.push((3.6,-.4,0),ry(pi/2)); m.poly([(-4.6,4.4),(4.6,4.4),(4.6,-4.6),(2.6,-6.4),(-2.6,-6.4),(-4.6,-4.6)],0,2.4,'w',bev=1.2); m.poly([(-3,2.4),(3,2.4),(3,-3),(-3,-3)],1.4,1.6,'vis',bev=.4,pat=lambda q:(np.abs(q[...,0])>2.2)|(np.abs(q[...,1]+.3)>2),mat2='g'); m.pop(); return
    if t=='krone': # Obsidian: glattes schwarzes Glas, Splitterkrone, ein senkrechter Lichtriss
        m.ell((0,0,0),(5.6,6.4,5),'c2')
        for n in range(7): a=n*2*pi/7+.3; m.push((np.cos(a)*3.6,3.6,np.sin(a)*3.6),ry(-a)@rz(-.32)); l=9+4*(n%2)+(5 if n in(2,5) else 0); m.poly([(-1.5,0),(1.5,0),(1.9,l*.5),(0,l),(-1.4,l*.55)],0,1,'m' if n%2 else 'g',bev=1.2); m.pop()
        m.push((3.4,-.8,0),ry(pi/2)); m.poly([(-3.8,3.4),(0,5.4),(3.8,3.4),(3,-3),(0,-6),(-3,-3)],0,2.6,'vis',bev=2,pat=lambda q:np.abs(q[...,0]+.5*np.sin(q[...,1]*1.6))<.75,mat2='g'); m.pop(); return
    if t=='hammer':
        m.ell((0,0,0),(5.6,5.8,5),'c'); m.push((1.6,2.6,0),rx(pi/2)@rz(0)); m.poly([(-3.4,-9.4),(1.4,-10.4),(3.8,-8.4),(4.2,-3),(6.2,0),(4.2,3),(3.8,8.4),(1.4,10.4),(-3.4,9.4),(-3.6,3),(-3.6,-3)],0,2.1,'c',bev=2); m.pop()
        for s in(1,-1): m.ell((3.6,2.6,s*8.6),(1.6,1.5,1.7),'g')
        m.push((0,0,0)); m.poly([(-4.4,3),(-1,5),(-3.6,12),(-9,14),(-6.6,7)],0,1.3,'c2',bev=1.6); m.pop()
    elif t=='schrecke':
        m.ell((-.3,0,0),(5.6,5.6,4.8),'c') # drei gestaffelte Panzerplatten und zurückgelegte Fühler
        for n in range(3): m.push((2.6-n*3.2,4-n*.5,0),rz(.35+n*.28)@ry(pi/2)); m.poly([(-4.6,-1),(-3.6,2.6),(0,4.4),(3.6,2.6),(4.6,-1)],0,1.5,'c2' if n%2 else 'c',bev=1.4); m.pop()
        for s in(1,-1): m.cap((1.4,4.6,s*2.8),(-6,8,s*4.4),1,.7,'m'); m.cap((-6,8,s*4.4),(-15,6.6,s*6),.7,.25,'g')
    elif t=='narwal':
        m.ell((-.3,0,0),(5.7,5.6,4.8),'c'); m.cap((2.6,4,0),(9.6,17,0),1.7,.2,'w',pat=lambda q:np.mod(q[...,1]*1.0+q[...,2]*.7,3)<1,mat2='g')
        for s in(1,-1): m.push((-1.6,0,s*4.2),rx(s*.25)); m.poly([(1,3),(3,0),(-1,-3),(-8,-1),(-10,3),(-4,2.6)],0,1.2,'c2',bev=1.4); m.pop()
    elif t=='krabbe':
        m.ell((0,0,0),(5.8,5.6,5.6),'c')
        for s in(1,-1): m.push((-.4,3,s*4.2),rx(s*.55)); m.poly([(-2,0),(2,0),(4,4),(3,9),(7,13),(-1,12),(-4,6)],0,1.5,'m',bev=1.6); m.pop()
        m.push((3.4,3.4,0),ry(pi/2)); m.poly([(-5,-1),(-3,3),(0,1.6),(3,3),(5,-1),(0,-2.6)],0,2.4,'c2',bev=1.8); m.pop()
    else:
        m.ell((-.4,0,0),(5.6,5.6,4.7),'c')
        for s in(1,-1): m.push((0,1.6,s*3.6),rx(s*.75)); m.poly([(4.6,-1),(3,3.6),(-6,10.4),(-9,10),(-6,3),(-5,-2)],0,1.1,'c2',bev=1.5,pat=lambda q:np.abs(q[...,1]-1.2+q[...,0]*.85)<.5,mat2='g'); m.pop()
        m.cap((-4,3,0),(-12,1.6,0),1.5,.5,'c')
    if t=='angler': # Gegner: Tiefseekopf mit Leuchtköder
        m.cap((0,4,0),(5,12,0),1.1,.7,'m'); m.cap((5,12,0),(12,11,0),.7,.5,'m'); m.ell((13,9.6,0),(2.3,2.3,2.3),'g'); m.ell((4,1.8,2.6),(1.8,1.6,1.8),'g'); m.push((2,-3,0),rz(-.25)); m.box((2.4,-1.2,0),(5,1.8,4.6),'c2',r=1.2)
        for z in(-3.4,-1.2,1.2,3.4): m.cap((6.6,0,z),(7,3.6,z),.8,.15,'w')
        m.pop(); return
    if t=='haube': # Gegner: Quallenhaube über einem Augenband
        m.ell((-.6,3.4,0),(9.4,7,9.4),'c',pat=lambda q:np.mod(np.arctan2(q[...,2],q[...,0]),pi/4)<.16,mat2='g'); m.ell((1,-.6,0),(5.6,3,5),'vis',pat=lambda q:np.abs(q[...,1]+.6)<.8,mat2='g')
        for n in range(5): a=1.7+n*.72; m.cap((np.cos(a)*7,-1,np.sin(a)*7),(np.cos(a)*9-3,-11,np.sin(a)*8),1.3,.4,'c2')
        return
    if t=='maske': # Gegner: korallenartiger Kopf mit einem Auge
        for s in(1,-1): m.cap((0,3,s*3),(-3,11,s*8),1.8,1,'w'); m.cap((-2,8,s*6),(3,14,s*7),1.2,.4,'w'); m.cap((-3,11,s*8),(-8,15,s*10),1,.3,'w')
        m.ell((4.6,-.4,0),(2.2,2.6,2.6),'g'); return
    # Gesichtsplatte und Visier
    lo={'hammer':-.9,'schrecke':-1,'narwal':.4,'krabbe':-.4,'rochen':.2}[t]
    m.ell((1.3,-.7,0),(4.9,3.9,4.2),'vis',pat=lambda q:np.abs(q[...,1]-lo-np.abs(q[...,2])*(.42 if t!='krabbe' else -.2))<(.75 if t!='rochen' else .5),mat2='g')
    m.push((3.6,-3.6,0),ry(pi/2)); m.poly([(-3.6,1.4),(0,.4),(3.6,1.4),(2.6,-1.6),(0,-3),(-2.6,-1.6)],0,2.3,'c2',bev=1.6); m.pop()
def weapon(m,t,p,hd):
    w=p.get('w',[.5,0]); W=lambda a,o:d(a,o)
    def at(pos,a,o,tw=0): m.push(tuple(pos),frame((0,0,0),-W(a,o)*1,(np.cos(a),np.sin(a),0))@ry(tw)) # +y zeigt in Waffenrichtung
    if t=='saege': # Kreissägeblatt am Schaft
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-17,0),(0,24,0),1.3,1.3,'grip',pat=lambda q:np.mod(q[...,1],6)<1.2,mat2='m'); m.box((0,-18,0),(2.4,1.8,2.4),'m')
        T=[]; 
        for n in range(14): a=n*2*pi/14; T+=[(np.cos(a)*9.6,np.sin(a)*9.6),(np.cos(a+.1)*13.6,np.sin(a+.1)*13.6),(np.cos(a+.3)*10.2,np.sin(a+.3)*10.2)]
        m.push((3,23,0)); m.poly(T,0,1.4,'m',bev=1.6,pat=lambda q:(np.abs(np.hypot(q[...,0],q[...,1])-7)<1.1)|(np.sin(q[...,0]*.8+2)*np.sin(q[...,1]*.9)>.6),mat2='c'); m.ell((0,0,0),(3.6,3.6,2.4),'m'); m.ell((0,0,0),(1.7,1.7,3.1),'g'); m.pop(); m.pop()
    elif t=='stempel': # Stempelhammer: schwerer Kopf, unten das leuchtende Siegel
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-19,0),(0,22,0),1.3,1.3,'grip',pat=lambda q:np.mod(q[...,1],7)<1.4,mat2='m'); m.ell((0,-20,0),(2.2,2.2,2.2),'m'); m.push((0,25,0),rz(pi/2)); m.cap((0,-9,0),(0,3,0),4.4,5.4,'grip'); m.ell((0,-11,0),(5.6,4,5.6),'c2'); m.box((0,6,0),(8.4,2.8,7.4),'m',r=1.2); m.box((0,9.4,0),(7.4,1.2,6.4),'g',r=.6); m.pop(); m.pop()
    elif t=='sicheln': # zwei gebogene Sicheln, nach vorn gekrümmt
        for i in(0,1):
            at(hd[i],*w[i]); m.cap((0,-5,0),(0,7,0),1.05,1.05,'grip'); m.ell((0,-6,0),(1.5,1.5,1.5),'g')
            bo=lambda r,a:(9+r*np.cos(a),16+r*np.sin(a)); U=np.linspace(0,1,14); a0,a1=3.93,.25; w_=lambda u:4.6*np.sin(pi*(.12+.88*u)**.8)+.2
            m.poly([bo(12.7,a0+(a1-a0)*u) for u in U]+[bo(12.7-w_(u),a0+(a1-a0)*u) for u in U[::-1]],0,1.2,'w',bev=1.6)
            m.poly([bo(12.3-w_(u)*.55,a0+(a1-a0)*u) for u in U[1:-1]]+[bo(12.3-w_(u)*.85,a0+(a1-a0)*u) for u in U[-2:0:-1]],0,1.45,'g',bev=.4); m.pop()
    elif t=='splitter': # Lanze aus schwarzem Glas
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-26,0),(0,20,0),1,1,'c2',pat=lambda q:np.mod(q[...,1]+q[...,2],8)<1.2,mat2='g'); m.poly([(-1.8,18),(2,18),(5.4,26),(3,30),(4,38),(.4,50),(-1.4,36),(-4.6,31),(-2.6,25)],0,1.7,'m',bev=2.2); m.poly([(-.4,22),(.9,22),(1.6,32),(.5,43),(-.5,31)],0,2,'g',bev=.5)
        for s in(1,-1): m.push((0,17,0),rz(s*1.1)); m.poly([(-1.2,0),(1.2,0),(0,9)],0,1,'m',bev=1); m.pop()
        m.pop()
    elif t=='klingen':
        for i in(0,1):
            at(hd[i],*w[i]); m.cap((0,-4.5,0),(0,3,0),1,1,'grip'); m.ell((0,-5.4,0),(1.4,1.4,1.4),'g'); m.poly([(-3,2.6),(4,3.6),(3.4,5),(-3.6,4.6)],0,1.7,'m',bev=1); m.poly([(-1.8,4.6),(1.6,4.6),(2.8,14),(5.6,23),(10,31),(2.6,26.5),(-.8,17)],0,1.1,'w',bev=1.5); m.poly([(.9,6),(1.7,6),(3.2,15),(5.8,23),(8,27.6),(3.8,22),(1.8,14)],0,1.25,'g',bev=.5); m.pop()
    elif t=='taschenlampe': # eine Taschenlampe, so lang wie eine Lanze
        at(hd[0],*w); m.cap((0,-20,0),(0,22,0),2.2,2.2,'m',pat=lambda q:np.mod(q[...,1],8)<2,mat2='c2'); m.box((1.8,2,0),(1.4,3,1.4),'g',r=.5); m.cap((0,22,0),(0,28,0),2.6,6,'c'); m.cap((0,28,0),(0,31,0),6.6,6.6,'m'); m.ell((0,33.6,0),(5.4,4,5.4),'g'); m.ell((0,-21,0),(3,2.4,3),'c2'); m.pop()
    elif t=='preis': # Lanze mit einem Preisschild als Blatt, an der Spitze der rote Scanner
        at(hd[0],*w); m.cap((0,-26,0),(0,20,0),1.2,1.2,'m',pat=lambda q:np.mod(q[...,1],8)<1.6,mat2='c'); m.poly([(-7,20),(7,20),(9,25),(9,44),(-9,44),(-9,25)],0,1.4,'c2',bev=1); [m.box((x,35,0),(b,6,1.8),'grip',r=.2) for x,b in((-6,.9),(-3.6,.4),(-1.6,1.1),(1.4,.5),(3.2,.9),(5.8,.5))]; m.ell((0,24,0),(2,2,1.9),'m'); m.box((0,46,0),(9.6,1.4,2.2),'m',r=.8); m.box((0,48,0),(8,1,1.6),'g',r=.5); m.ell((0,-27,0),(2.6,2.6,2.6),'g'); m.pop()
    elif t=='mopp': # Wäschestange mit nassem Mopp
        at(hd[0],*w); m.cap((0,-26,0),(0,36,0),1.3,1.3,'m',pat=lambda q:np.mod(q[...,1],12)<1.4,mat2='c'); m.box((0,37,0),(3.4,2,3.4),'c2',r=1)
        for i in range(9): a=i*2*pi/9; m.cap((0,38,0),(np.cos(a)*6,45+(i%3)*2,np.sin(a)*6),1.8,1.7,'w' if i%2 else 'g'); m.cap((np.cos(a)*6,45+(i%3)*2,np.sin(a)*6),(np.cos(a)*8.4,38-(i%3)*2,np.sin(a)*8.4),1.7,1.,'g' if i%2 else 'w')
        m.pop()
    elif t=='schluessel': # zwei Hausschlüssel, so lang wie Schwerter
        for i in(0,1):
            at(hd[i],*w[i]); m.push((0,-7,0),ry(0)); m.ell((0,0,0),(5,5,1.6),'m',pat=lambda q:np.hypot(q[...,0],q[...,1])<2.4,mat2='c2'); m.pop(); m.cap((0,-3,0),(0,30,0),1.5,1.3,'m',pat=lambda q:np.mod(q[...,1],9)<1.2,mat2='g'); m.poly([(0,30),(9,30),(9,26.6),(5.6,26.6),(5.6,24.4),(10.6,24.4),(10.6,20.4),(6,20.4),(6,18),(0,18)],0,1.6,'m',bev=1); m.poly([(1,28.6),(3.4,28.6),(3.4,19.6),(1,19.6)],0,2,'g',bev=.6); m.ell((0,31,0),(2,2.4,2),'g'); m.pop()
    elif t=='speer':
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-26,0),(0,24,0),.95,.95,'dm',pat=lambda q:np.mod(q[...,1],9)<1.6,mat2='c'); m.poly([(-1.6,24),(1.6,24),(4.4,29),(2,32),(0,44),(-2,32),(-4.4,29)],0,1.5,'w',bev=1.8); m.poly([(-.6,27),(.6,27),(.5,36),(0,39),(-.5,36)],0,1.8,'g',bev=.4); m.push((0,23,0),ry(pi/2)); m.poly([(-1,0),(1,0),(5,6),(1,4),(-1,4),(-5,6)],0,1,'c',bev=1); m.pop(); m.poly([(-1.2,-25),(1.2,-25),(2.4,-29),(0,-34),(-2.4,-29)],0,1.2,'m',bev=1.2); m.pop()
    elif t=='axt':
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-18,0),(0,26,0),1.2,1.2,'grip',pat=lambda q:np.mod(q[...,1],7)<1.4,mat2='m'); m.ell((0,-19,0),(2,2,2),'m')
        m.poly([(1,14),(6,13),(13,8),(16.5,18),(13.5,29),(6,24),(1,23)],0,2.3,'w',bev=4.5); m.poly([(2.6,16.6),(9,15.4),(11,18.5),(9.4,22.4),(2.6,20.6)],0,2.3,'c',bev=1.4); m.poly([(4.4,18),(8.6,17.6),(9.2,18.7),(8.6,20),(4.4,19.4)],0,2.8,'g',bev=.5)
        m.poly([(-1,15),(-5,15),(-11,13.5),(-7,19),(-5,22),(-1,22)],0,1.9,'m',bev=2); m.box((0,18.5,0),(2.2,5.6,2.2),'dm'); m.poly([(-1.8,24),(1.8,24),(0,32)],0,1.4,'w',bev=1.4); m.pop()
    elif t=='morgen':
        at(hd[0],*w[0]); m.cap((0,-7,0),(0,14,0),1.3,1.1,'grip'); m.box((0,14,0),(1.9,1.4,1.9),'m'); m.ell((0,-7.6,0),(1.8,1.8,1.8),'g'); tip=m.world((0,15,0)); m.pop()
        ball=np.asarray(hd[0],F)+v(*w[1]); R,t0=m.R,m.t; loc=R.T@(tip-t0); mid=(loc+ball)/2+v(*w[2]) if len(w)>2 else (loc+ball)/2
        n=max(4,int(np.linalg.norm(ball-loc)/2.7))
        for i in range(1,n):
            u=i/n; q=(1-u)**2*loc+2*u*(1-u)*mid+u*u*ball; m.ell(tuple(q),(1.5,1.05,1.2) if i%2 else (1.05,1.5,1.2),'m')
        m.push(tuple(ball),rz(.3)@ry(.5)); m.ell((0,0,0),(6.2,6.2,6.2),'dm',pat=lambda q:(np.abs(q[...,1])<.8),mat2='g')
        for a in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1),(.7,.7,.4),(-.7,.7,.4),(.7,-.7,.4),(-.7,-.7,.4)): u=unit(a); m.cap(tuple(u*5),tuple(u*11.4),2,.15,'w')
        m.pop()
    else:
        at((hd[0]+hd[1])/2 if p.get('two') else hd[0],*w); m.cap((0,-17,0),(0,17,0),1.1,1.1,'dm',pat=lambda q:np.abs(q[...,1])<4,mat2='grip')
        for s in(1,-1): m.push((0,0,0),rz(0 if s>0 else pi)); m.poly([(-2.4,15.5),(2.4,15.5),(2.8,18),(-2.8,18)],0,2,'m',bev=1); m.poly([(-1.6,18),(2,18),(6.4,25),(6.6,33),(1,41),(2,32),(-.8,25)],0,1.4,'w',bev=2); m.poly([(.2,19.6),(1.6,20),(4.2,26),(4.4,32),(3,34.6),(3,28)],0,1.6,'g',bev=.5); m.pop()
        m.pop()
# Posen: Beine (Winkel, Spreizung, Knie), Arme (Winkel, Spreizung, Ellbogen, Unterarmspreizung); erste Angabe ist die Seite zum Betrachter
POSE={
 'kaya':[dict(legs=[(-.55,.2,.35),(.75,.2,.95)],arms=[(-.7,.5,1.2,.3),(.9,.35,1.5,-.1)],lean=.18,tw=-.3,w=[(2.3,.3),(-13,-20,12),(-7,4,3)],cloth=(1.0,.2),feet=(-.05,0)),
         dict(legs=[(-.85,.15,.1),(1.05,.15,1.05)],arms=[(1.75,.05,-.15,.1),(-1.2,.5,.5,.3)],lean=.5,tw=.7,hp=.1,w=[(1.75,0),(46,6,2),(0,10,0)],cloth=(1.5,.12),feet=(-.35,0)),
         dict(legs=[(.2,.25,1.5),(1.35,.25,1.7)],arms=[(2.7,.25,.35,.1),(.4,.7,.7,.2)],lean=.25,tw=-.2,hp=-.1,w=[(3.0,0),(-20,28,4),(4,14,0)],cloth=(2.0,.2),feet=(-.6,-.3),air=1)],
 'ren':[dict(legs=[(-.45,.25,.55),(.85,.2,1.15)],arms=[(-.35,.6,1.3,.2),(1.2,.2,.7,-.2)],lean=.3,tw=-.45,w=[(2.6,.15),(1.95,.1)],cloth=(1.05,.2)),
        dict(legs=[(-1.0,.1,.15),(1.15,.1,1.2)],arms=[(1.35,.1,.2,.1),(2.3,.2,.3,0)],lean=.6,tw=.5,w=[(1.25,0),(2.5,.1)],cloth=(1.6,.1),feet=(-.5,0)),
        dict(legs=[(-.6,.2,1.2),(1.0,.3,1.6)],arms=[(-1.3,.5,-.2,.3),(1.9,.4,.4,.1)],lean=.4,tw=-.7,w=[(-1.7,.2),(2.2,0)],cloth=(2.1,.15),feet=(-.7,-.2),air=1)],
 'mika':[dict(legs=[(-.6,.2,.3),(.8,.2,1.0)],arms=[(-.8,.35,.7,.1),(1.1,.15,.6,.0)],lean=.15,tw=-.5,w=(1.35,.05),cloth=(.95,.2)),
         dict(legs=[(-1.0,.1,.05),(1.2,.1,1.2)],arms=[(1.55,.05,.05,.0),(-1.0,.5,1.2,.2)],lean=.6,tw=.8,w=(1.57,.0),cloth=(1.55,.1),feet=(-.5,0)),
         dict(legs=[(.0,.1,1.7),(.9,.2,2.0)],arms=[(2.5,.2,-.6,.1),(2.2,.3,-.3,.1)],lean=-.1,tw=.1,hp=-.5,w=(.55,.0),cloth=(2.4,.15),feet=(-.6,-.4),air=1)],
 'bero':[dict(legs=[(-.4,.35,.25),(.6,.35,.65)],arms=[(.35,.4,1.1,-.2),(.6,.45,1.0,-.35)],lean=.05,tw=-.3,w=(2.55,-.15),two=1,cloth=(.7,.2)),
         dict(legs=[(-.85,.2,.1),(1.05,.2,1.0)],arms=[(1.3,.1,.1,-.15),(1.45,.2,.1,-.35)],lean=.65,tw=.35,w=(1.05,0),two=1,cloth=(1.6,.1),feet=(-.35,0)),
         dict(legs=[(.1,.25,1.3),(1.0,.3,1.5)],arms=[(2.9,.2,.3,-.1),(2.75,.3,.4,-.3)],lean=-.2,tw=.1,hp=-.2,w=(3.9,0),two=1,cloth=(2.2,.15),feet=(-.6,-.2),air=1)],
 'suri':[dict(legs=[(-.75,.15,.2),(.75,.25,1.25)],arms=[(-.9,.4,.5,.3),(1.5,.35,.35,.1)],lean=.2,tw=-.5,w=(-2.3,.15),cloth=(1.0,.22)),
         dict(legs=[(-.9,.2,.1),(1.0,.2,1.0)],arms=[(1.5,.2,.1,.1),(-.9,.6,.4,.4)],lean=.45,tw=.7,w=(2.5,.1),cloth=(1.6,.12),feet=(-.4,0)),
         dict(legs=[(-1.1,.3,.5),(1.35,.3,.7)],arms=[(2.0,.3,.2,.2),(-1.4,.7,.2,.5)],lean=.3,tw=.2,w=(1.1,.25),cloth=(2.1,.15),feet=(-.7,.2),air=1)],
}
def sprite(k,i): return hero(k,POSE[k][i]).render(yaw=.62,pitch=.08,zoom=1.35)
