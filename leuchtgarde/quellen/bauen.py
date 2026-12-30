"""Erzeugt alle Bilder des Spiels nach ../bilder und die Tabelle ../bilder.js.  Aufruf: python3 bauen.py"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor as Pool
from px3 import *
import heroes, posen, kolox, kulisse, wueste, prisma, amt, mechs, mechs2, mechs3, mechs4, riesen4,riesen5, haus, mechs5, keller, bett, dach, kueche
Z={'brecher':1.62,'fahl':1.25,'stecher':1.25,'schleuder':1.28,'wirbler':1.25}; REF={'fahl':'ren','stecher':'mika','brecher':'bero','schleuder':'kaya','wirbler':'suri'}
RANGER={'rost':'bero','gift':'ren','blut':'kaya','obsidian':'mika','grau':'bero','neun':'suri','sach':'mika','anwalt':'suri','morgen':'suri','mieter':'ren','fleck':'mika','monster':'mika','ersatz':'bero','kasse':'mika'}; Z.update(kasse=1.5,ersatz=1.42,monster=1.5,mieter=1.5,fleck=1.5,morgen=1.5,anwalt=1.5,sach=1.5,neun=1.4,grau=1.5,rost=1.5,gift=1.42,blut=1.5,obsidian=1.55) # böse Light Ranger
PRISMA=('hirsch','libelle','chamaeleon','baer','eule','spinne','falter','golem','linse','wolf') # Zeichner aus prisma.py
AMT=('motte','laeufer','krake','kroete','hammer','paragraf','fessel','fuchs','tuerling','moewe','koffer','feder','klecks','tipper','paket','taube','stempler','akte','schreiber','siegel') # Zeichner aus amt.py
HAUS=('kuckuck','stuhl','gabel','lampe') # Zeichner aus haus.py
KUECHE=('elefant','toaster','teebeutel','topf') # Zeichner aus kueche.py
DACH=('pferd','soldat','marionette','kasten') # Zeichner aus dach.py
BETT=('katze','teddy','kreisel','flusen') # Zeichner aus bett.py
KELLER=('waschbaer','socke','buegel','eisen') # Zeichner aus keller.py
FOE=('idle','run','a','c','l','luft','hurt','ko')
def fig(a):
    k,anim,i,p,mode=a; z=Z.get(k,1.35); m=heroes.hero(k,p); im=m.render(yaw=.62,pitch=.08,zoom=z); ox,Y1=im.info['o']; cam=rx(.08)@ry(-.62)
    foot=min((cam@f)[1] for f in m.feet)*z*HD if mode==1 else -43*z*HD
    if mode==2: al=np.array(im)[...,3]; foot=Y1-1-np.nonzero(al.any(1))[0].max()+3*HD
    return trim(im,ox,Y1-foot)
def trim(im,ox,oy):
    b=im.getbbox(); return im.crop(b),round(ox-b[0]),round(oy-b[1])
def hai(a):
    n,kw,zoom=a; im=kolox.hai(**kw).render(yaw=.5,pitch=.2,zoom=zoom); return trim(im,*im.info['o'])
def qual(t): im=kolox.qualle(t).render(yaw=.5,pitch=.1,zoom=1.15); return trim(im,*im.info['o'])
def tier(a):
    fn,kw,yaw,pitch,zoom=a; im=getattr(kueche if fn in KUECHE else dach if fn in DACH else bett if fn in BETT else keller if fn in KELLER else haus if fn in HAUS else amt if fn in AMT else prisma if fn in PRISMA else kolox if hasattr(kolox,fn) and fn!='solkaron' else wueste,fn)(**kw).render(yaw=yaw,pitch=pitch,zoom=zoom); return trim(im,*im.info['o'])
def tiere():
    """Alle Tiere und Kolox: (Blatt, Ablauf, (Zeichner, Werte, Drehung, Neigung, Größe))"""
    L=[]; f=lambda w:float(w) if isinstance(w,(np.floating,int)) and not isinstance(w,bool) else w; N=8; S8=np.arange(N)*2*np.pi/N; S12=np.arange(12)*np.pi/6
    A=lambda b,n,fn,kw,y,p,z: L.append((b,n,(fn,{k:f(w) for k,w in kw.items()},y,p,z)))
    def mische(a,c,t): return {k:a.get(k,0)+(c.get(k,0)-a.get(k,0))*t for k in {**a,**c}}
    def kolox_(k,geh,zug,stun,extra,yaw,pitch,zoom,boese,art='lauf'):
        """Gangart mit 12 Bildern befallen und befreit, 'zug' von ausgeholt (0) über neutral (4) bis zugeschlagen (8), Taumeln"""
        B={boese:True}
        for t in S12: A(k,art,k,{**geh(t),**B},yaw,pitch,zoom)
        for t in np.arange(9)/4: A(k,'zug',k,{**(mische(zug[0],zug[1],t) if t<1 else mische(zug[1],zug[2],t-1)),**B},yaw,pitch,zoom)
        for t in S8: A(k,'stun',k,{**{q:w+(.05 if q in('neig','tilt') else .1 if q=='hieb' else 0)*np.sin(t+(q=='hieb')) for q,w in stun.items()},**B},yaw,pitch,zoom)
        for n,F in extra.items(): [A(k,n,k,{**kw,**B},yaw,pitch,zoom) for kw in F]
        for t in S12: A(k,'frei',k,geh(t),yaw,pitch,zoom)
    lauf=lambda t:dict(lauf=t+.01); fl=lambda t:dict(schlag=np.sin(t)); H=lambda h,n,**k:dict(hieb=h,neig=n,**k)
    kolox_('fang',lauf,(H(-1,.1),H(0,0),H(1,-.05)),H(.35,-.2),{'flug':[H(-.6,.3,lauf=1.5)]},.5,.12,1.25,'boese')
    kolox_('narwal',lambda t:dict(sw=np.sin(t)*.8),(dict(tilt=1.25),dict(tilt=0),dict(tilt=-1.1)),dict(tilt=-.22),{},.42,.2,1.3,'boese','swim')
    kolox_('krabbe',lauf,(H(-1,.12),H(0,0),H(1,-.08)),H(0,-.14,schlaff=1.),{},.7,.3,1.35,'boese')
    kolox_('rochen',fl,(dict(tilt=.6,schlag=.6),dict(tilt=0,schlag=0),dict(tilt=-.6,schlag=-.7)),dict(tilt=-.2,schlag=-.9),{},.6,.62,1.35,'boese','swim')
    kolox_('skorpion',lauf,(H(-1,.08),H(0,0),H(1,-.08)),H(0,-.1,schlaff=1.),{},.6,.24,1.15,'befallen')
    kolox_('kobra',lambda t:dict(wieg=np.sin(t)),(H(-1,0),H(0,0),H(1,0,maul=1.)),H(1,-.12,maul=.4),{'spei':[dict(maul=w) for w in(.25,.5,.75,1.)]},.6,.2,1.15,'befallen')
    kolox_('geier',fl,(dict(tilt=.6,schlag=-.7,klaue=0),dict(tilt=0,schlag=0,klaue=0),dict(tilt=-.7,schlag=.9,klaue=1.)),dict(tilt=-.15,schlag=-.9,klaue=.3),{},.6,.34,1.3,'befallen','swim')
    kolox_('kaefer',lauf,(H(-1,-.04),H(0,0),H(1,.1)),dict(hieb=-1,neig=-.12,flug=.35),{'flug':[dict(neig=.12,flug=w) for w in(.35,.7,1.,.9,.8,.9)]},.55,.22,1.3,'befallen')
    kolox_('guertel',lauf,(H(-1,.2),H(0,0),H(1,-.04)),H(0,-.12),{},.55,.2,1.35,'befallen')
    for t in np.arange(8)*2*np.pi/80: A('guertel','rolle','guertel',dict(rolle=t,befallen=True),.3,.1,1.35)
    kolox_('hirsch',lauf,(H(-1,.1),H(0,0),H(1,-.06)),H(.7,-.1),{},.55,.16,1.2,'befallen')
    kolox_('libelle',lambda t:dict(schlag=t),(dict(tilt=.6,schlag=.4,klaue=0),dict(tilt=0,schlag=0,klaue=0),dict(tilt=-.7,schlag=1.5,klaue=1.)),dict(tilt=-.16,schlag=-.8,klaue=.3),{},.6,.34,1.2,'befallen','swim')
    kolox_('chamaeleon',lauf,(H(-1,.04),H(0,0),H(1,-.03,maul=1.)),H(.4,-.1,maul=.5),{'zunge':[H(1,0,maul=w) for w in(.4,.8,1.)]},.55,.16,1.25,'befallen')
    kolox_('baer',lauf,(H(-1,0),H(0,0),H(1,0)),H(.5,-.1),{},.55,.18,1.3,'befallen')
    kolox_('eule',fl,(dict(tilt=.6,schlag=-.7,klaue=0),dict(tilt=0,schlag=0,klaue=0),dict(tilt=-.6,schlag=.9,klaue=1.)),dict(tilt=-.15,schlag=-.9,klaue=.3),{},.55,.24,1.25,'befallen','swim')
    kolox_('motte',fl,(dict(tilt=.6,schlag=-.7,klaue=0),dict(tilt=0,schlag=0,klaue=0),dict(tilt=-.6,schlag=.9,klaue=1.)),dict(tilt=-.15,schlag=-.9,klaue=.3),{},.6,.4,1.25,'befallen','swim')
    kolox_('laeufer',lauf,(H(-1,.0),H(0,0),H(1,0)),H(.3,-.06,schlaff=1.),{'rohr':[dict(lauf=float(t)+.01,lang=1.) for t in np.arange(8)*np.pi/4]},.5,.16,1.25,'befallen')
    kolox_('krake',lambda t:dict(schlag=np.sin(t)),(dict(tilt=.4,schlag=.6,klaue=-1.),dict(tilt=0,schlag=0,klaue=0),dict(tilt=-.35,schlag=-.7,klaue=1.)),dict(tilt=-.3,schlag=-.9,klaue=.2),{},.55,.16,1.25,'befallen','swim')
    kolox_('kroete',lauf,(H(-1,.04),H(0,0),H(1,0)),H(.4,-.08),{'panzer':[dict(zu=w) for w in(.4,.75,1.)],'kreisel':[dict(zu=1.,kreis=float(t)) for t in np.arange(10)*np.pi/5]},.5,.18,1.2,'befallen')
    kolox_('fuchs',lauf,(H(-1,.04),H(0,0),H(1,0)),H(-.5,-.06,faecher=.45),{'sprung':[H(w,n) for w,n in((-1,-.05),(.6,.3),(1,.12),(1,-.12),(.6,-.3))]},.42,.14,1.2,'befallen')
    kolox_('kuckuck',lauf,(H(-1,.04),H(0,0),H(1,0)),H(.5,-.14),{'flug':[dict(flug=1.,schlag=float(np.sin(t)),neig=.1) for t in S8],'sturz':[dict(flug=w,schlag=.9,hieb=w,neig=-.35*w) for w in(.5,.8,1.)]},.5,.14,1.2,'befallen')
    kolox_('waschbaer',lauf,(H(-1,.0),H(0,0),H(1,0)),H(.3,-.1),{'rolle':[dict(rolle=1.,kreis=-float(t)) for t in np.arange(10)*np.pi/5]},.5,.14,1.2,'befallen')
    kolox_('katze',lauf,(H(-1,.0),H(0,0),H(1,0)),H(.25,-.1),{'satz':[dict(satz=w,neig=n) for w,n in((-1,-.05),(.6,.3),(1,.12),(1,-.12),(.6,-.3))]},.46,.14,1.3,'befallen')
    for t in S8: A('tiere4','teddy','teddy',dict(t=t+.01),.55,.12,1.2); A('tiere4','kreisel','kreisel',dict(t=t),.4,.22,1.2); A('tiere4','flusen','flusen',dict(t=t),.5,.1,1.2)
    for w in(0,-.5,-1.,.3,.7,1.): A('tiere4','teddyA','teddy',dict(t=0,auf=w),.55,.12,1.2)
    for t in S8[:4]: A('tiere4','kreiselA','kreisel',dict(t=t,auf=1.),.4,.22,1.2)
    for w in(0,.35,.7,1.): A('tiere4','flusenA','flusen',dict(t=0,auf=w),.5,.1,1.2)
    kolox_('pferd',lambda t:dict(lauf=t,kipp=.17*np.sin(t)),(H(-1,.0),H(0,0),H(1,0)),H(.3,-.12),{},.46,.14,1.25,'befallen','lauf')
    kolox_('elefant',lauf,(H(-1,.0),H(0,0),H(1,0)),H(.5,-.1),{'spei':[H(0,.05,maul=w) for w in(.2,.5,.8,1.)]},.46,.14,1.2,'befallen')
    for t in S8: A('tiere4','toaster','toaster',dict(t=t+.01),.5,.14,1.2); A('tiere4','teebeutel','teebeutel',dict(t=t),.45,.1,1.2); A('tiere4','topf','topf',dict(t=t+.01),.5,.2,1.2)
    for w in(0,-.5,-1.,.6,1.): A('tiere4','toasterA','toaster',dict(t=0,auf=w),.5,.14,1.2); A('tiere4','topfA','topf',dict(t=0,auf=w),.5,.2,1.2)
    for w in(0,.35,.7,1.): A('tiere4','teebeutelA','teebeutel',dict(t=0,auf=w),.45,.1,1.2)
    for t in S8: A('tiere4','soldat','soldat',dict(t=t+.01),.5,.12,1.2); A('tiere4','marionette','marionette',dict(t=t),.5,.1,1.2); A('tiere4','kasten','kasten',dict(t=t+.01),.45,.14,1.2)
    for w in(0,-.5,-1.,1.,.5): A('tiere4','soldatA','soldat',dict(t=0,auf=w),.5,.12,1.2)
    for w in(0,.35,.7,1.): A('tiere4','marionetteA','marionette',dict(t=0,auf=w),.5,.1,1.2)
    for w in(0,-.5,-1.,.35,.7,1.): A('tiere4','kastenA','kasten',dict(t=0,auf=w),.45,.14,1.2)
    for t in S8: A('tiere4','socke','socke',dict(t=t+.01),.45,.12,1.2); A('tiere4','buegel','buegel',dict(t=t),.4,.1,1.2)
    for t in S8[:4]: A('tiere4','eisen','eisen',dict(t=t+.01),.45,.16,1.2)
    for w in(0,-.5,-1.,.3,.7,1.): A('tiere4','sockeA','socke',dict(t=0,auf=w),.45,.12,1.2); A('tiere4','eisenA','eisen',dict(t=0,auf=w),.45,.16,1.2)
    for w in np.arange(8)/2: A('tiere4','buegelA','buegel',dict(t=0,auf=float(w)),.4,.1,1.2)
    for t in S8: A('tiere4','stuhl','stuhl',dict(t=t+.01),.5,.12,1.2); A('tiere4','gabel','gabel',dict(t=t),.45,.12,1.2); A('tiere4','lampe','lampe',dict(t=t/2),.45,.1,1.2)
    for w in(0,-.5,-1.,-.2,.5,1.): A('tiere4','stuhlA','stuhl',dict(t=0,auf=w),.5,.12,1.2)
    for w in(0,.35,.7,1.): A('tiere4','gabelA','gabel',dict(t=0,auf=w),.45,.12,1.2); A('tiere4','lampeA','lampe',dict(t=0,auf=w),.45,.1,1.2)
    for t in S8: A('tiere4','tuerling','tuerling',dict(t=t+.01),0,.1,1.2); A('tiere4','moewe','moewe',dict(schlag=np.sin(t)),.45,.16,1.2); A('tiere4','koffer','koffer',dict(t=t+.01),.5,.14,1.2)
    for w in(0,.35,.7,1.): A('tiere4','tuerlingA','tuerling',dict(t=0,auf=w),0,.1,1.2); A('tiere4','moeweA','moewe',dict(schlag=.4,sturz=w),.45,.16,1.2)
    for w in(-1.,-.5,0,.5,1.): A('tiere4','kofferA','koffer',dict(t=0,auf=w),.5,.14,1.2)
    for t in S8: A('tiere4','hammer','hammer',dict(t=t+.01),.5,.12,1.2); A('tiere4','paragraf','paragraf',dict(t=t),.45,.1,1.2); A('tiere4','fessel','fessel',dict(t=t/8),.45,.12,1.2)
    for w in(0,-.5,-1.,-.2,.5,1.): A('tiere4','hammerA','hammer',dict(t=0,auf=w),.5,.12,1.2)
    for w in(.35,.7,1.): A('tiere4','paragrafA','paragraf',dict(t=0,auf=w),.45,.1,1.2); A('tiere4','fesselA','fessel',dict(t=0,auf=w),.45,.12,1.2)
    for t in S8: A('tiere4','feder','feder',dict(t=t),.4,.14,1.2); A('tiere4','klecks','klecks',dict(t=t),.45,.14,1.2); A('tiere4','tipper','tipper',dict(t=t+.01),.5,.2,1.2)
    for w in(0,-.5,-1.,-.3,.5,1.): A('tiere4','federA','feder',dict(t=0,auf=w),.4,.14,1.2); A('tiere4','klecksA','klecks',dict(t=0,auf=w),.45,.14,1.2); A('tiere4','tipperA','tipper',dict(t=0,auf=w),.5,.2,1.2)
    for t in S8: A('tiere4','taube','taube',dict(t=t),.45,.14,1.2); A('tiere4','paket','paket',dict(t=t+.01),.45,.14,1.2)
    for w in(.35,.7,1.): A('tiere4','taubeA','taube',dict(t=0,auf=w),.45,.14,1.2)
    for w in(0,-.5,-1.,-.3,.5,1.): A('tiere4','paketA','paket',dict(t=0,auf=w),.45,.14,1.2)
    for t in S8: A('tiere4','stempler','stempler',dict(t=t+.01),.45,.12,1.2); A('tiere4','akte','akte',dict(t=t),.5,.2,1.2); A('tiere4','schreiber','schreiber',dict(t=t+.01),.45,.1,1.2); A('tiere4','siegel','siegel',dict(t=t),.45,.1,1.2)
    for w in(0,-.35,-.7,-1.,-.2,.5,1.): A('tiere4','stemplerA','stempler',dict(t=0,auf=w),.45,.12,1.2); A('tiere4','schreiberA','schreiber',dict(t=0,auf=w),.45,.1,1.2)
    for w in(.35,.7,1.): A('tiere4','akteA','akte',dict(t=0,auf=w),.5,.2,1.2); A('tiere4','siegelA','siegel',dict(t=w*.2,auf=1),.45,.1,1.2)
    for t in S8: A('tiere3','spinne','spinne',dict(t=t+.01),.45,.15,1.2); A('tiere3','falter','falter',dict(t=t),.5,.2,1.2); A('tiere3','golem','golem',dict(t=t+.01),.5,.1,1.1); A('tiere3','linse','linse',dict(t=t/6),.5,.1,1.15); A('tiere3','wolf','wolf',dict(t=t+.01),.45,.12,1.2)
    for w in(.35,.7,1.): A('tiere3','spinneA','spinne',dict(t=0,auf=w),.45,.15,1.2); A('tiere3','falterA','falter',dict(t=0,auf=w),.5,.2,1.2); A('tiere3','linseA','linse',dict(t=0,auf=w),.5,.1,1.15); A('tiere3','wolfA','wolf',dict(t=0,auf=w),.45,.12,1.2)
    for w in(0,-.35,-.7,-1.,-.2,.5,1.): A('tiere3','golemA','golem',dict(t=0,auf=w),.5,.1,1.1)
    for t in S8: A('tiere','krebs','krebs',dict(t=t),.5,.16,1.25)
    for w in(-.4,-.8,-1): A('tiere','krebsA','krebs',dict(t=0,schere=w),.5,.16,1.25)
    for w in(0,1): A('tiere','krebsB','krebs',dict(t=0,schere=w),.5,.16,1.25)
    for t in S8: A('tiere','igel','igel',dict(auf=.1,t=t),.5,.1,1.2)
    for w in(.3,.5,.65,.8,.9,1.): A('tiere','igelA','igel',dict(auf=w),.5,.1,1.2)
    for t in S8: A('tiere','manta','manta',dict(t=t),.45,.3,1.2)
    for w in(.15,.45,.75,1.): A('tiere','muraene','muraene',dict(auf=w),.4,.06,1.2)
    for w in(0,.35,.7,1.): A('tiere','schnecke','schnecke',dict(lad=w),.45,.12,1.25)
    for t in np.arange(8)*2*np.pi/40: A('tiere','stern','seestern',dict(t=t),.35,.1,1.15)
    for w in(.35,.7,1.): A('tiere','fassA','einsiedler',dict(auf=w),.45,.14,1.25)
    for t in S8: A('tiere','fass','einsiedler',dict(auf=0,t=t),.45,.14,1.25)
    for t in S8: A('tiere','mine','mine',dict(t=t),.4,.1,1.1)
    for t in S8: A('tiere','pferd','seepferd',dict(t=t),.4,.06,1.25)
    for w in(.35,.7,1.): A('tiere','pferdA','seepferd',dict(t=0,auf=w),.4,.06,1.25)
    for w in(0,.35,.7,1.): A('tiere2','wurm','wurm',dict(auf=w),.4,.08,1.15); A('tiere2','kaktus','kaktus',dict(auf=w),.4,.08,1.15)
    for t in S8: A('tiere2','skara','skarabaeus',dict(t=t),.45,.2,1.25); A('tiere2','wespe','wespe',dict(t=t),.5,.2,1.2); A('tiere2','echse','echse',dict(t=t),.5,.12,1.25)
    for w in(.35,.7,1.): A('tiere2','skaraA','skarabaeus',dict(t=0,auf=w),.45,.2,1.25); A('tiere2','wespeA','wespe',dict(t=0,auf=w),.5,.2,1.2); A('tiere2','echseA','echse',dict(t=0,auf=w),.5,.12,1.25)
    for t in np.arange(8)*np.pi/16: A('tiere2','kugel','glutkugel',dict(t=t),.3,.1,1.1)
    for c in kolox.WAF:
        for t in np.arange(8)*np.pi/12: A('tiere','perle_'+c,'perle',dict(f=c,t=t),.35,.1,.95)
    return L
LG=lambda t:[(.64*np.sin(t),.2,.16+.95*max(0,np.cos(t))**1.2),(.64*np.sin(t+np.pi),.2,.16+.95*max(0,np.cos(t+np.pi))**1.2)]
FLUG=dict( # Haltungen in der Luft und am Boden davor und danach
 ab=dict(lg=[(.3,.3,1.3),(1.15,.28,1.5)],R=(-1.3,.35,-.8,.25),L=(-1.,.4,-.4,.2),lean=.46),
 steig=dict(lg=[(-.55,.14,.3),(.5,.16,1.3)],R=(2.5,.3,2.9,.1),L=(-.8,.5,-.3,.3),lean=.1),
 gipfel=dict(lg=[(.35,.3,1.4),(1.25,.26,1.7)],R=(1.2,.6,1.9,.2),L=(.2,.8,1.3,.3),lean=.2),
 fall=dict(lg=[(-.4,.32,.75),(.75,.3,.7)],R=(1.7,.95,2.3,.6),L=(1.5,1.05,2.2,.7),lean=.12),
 hocke=dict(lg=[(1.5,.2,2.1),(1.75,.2,2.25)],R=(1.2,.4,2.3,-.1),L=(1.2,.5,2.4,-.2),lean=.5),
 pfeil=dict(lg=[(-.12,.05,.1),(.14,.05,.25)],R=(2.95,.12,3.1,.05),L=(-.2,.16,.1,0.),lean=0.),
 bogen=dict(lg=[(-.55,.16,.6),(-.3,.16,.8)],R=(.3,1.25,.5,1.3),L=(.3,1.25,.5,1.3),lean=-.32),
 stampf=dict(lg=[(.12,.1,.06),(1.35,.22,2.)],R=(2.8,.25,3.2,.05),L=(-.7,.9,-.3,.6),lean=-.04),
 land=dict(lg=[(-.45,.36,1.35),(1.35,.32,1.75)],R=(1.,.3,.7,.1),L=(-1.2,.6,-1.,.4),lean=.62),
 dash=dict(lg=[(-1.1,.15,.35),(1.15,.2,1.25)],R=(-1.2,.35,-.9,.2),L=(.9,.4,1.9,0.),lean=.56))
def riesen(dreh='salto'):
    """Schlüsselposen der Riesen und Mechs; dreh ist die Art des Doppelsprungs"""
    G=dict(lg=[(-.38,.22,.16),(.5,.24,.62)]); W=dict(lg=[(-.62,.2,.1),(.72,.22,.8)]); L=[]
    for t in np.arange(10)*np.pi/5: s=float(np.sin(t)); L.append(('idle',dict(G,R=(-.6+s*.05,.3,.8+s*.07,.12),L=(.6-s*.05,.4,1.55-s*.06,.05),lean=.04+s*.02)))
    for t in np.arange(12)*np.pi/6: s=float(np.sin(t)); L.append(('lauf',dict(lg=[tuple(float(v) for v in q) for q in LG(t)],R=(-.25-s*.5,.3,.7-s*.5,.12),L=(.45+s*.45,.4,1.35+s*.35,.05),lean=.16+.05*float(np.cos(2*t)),tw=-.2*s)))
    L+=[('a',dict(G,R=(-1.3,.3,-.3,.2),L=(.8,.4,1.8,.1),tw=-.45,lean=-.05)),('a',dict(W,R=(1.3,.1,1.5,.05),L=(-.5,.5,.6,.2),tw=.55,lean=.25)),
     ('b',dict(G,R=(.5,.3,1.6,.1),L=(-.9,.3,.6,.1),tw=.5,lean=0.)),('b',dict(W,R=(-.8,.4,.3,.2),L=(1.45,.05,1.57,0.),tw=-.5,lean=.28)),
     ('c',dict(G,R=(2.5,.2,3.1,.05),L=(.6,.5,1.3,.1),tw=-.2,lean=-.2)),('c',dict(W,R=(1.05,.1,.85,.05),L=(-.6,.5,.4,.2),tw=.35,lean=.5)),
     ('block',dict(G,R=(.7,.05,2.5,-.2),L=(.8,.1,2.5,-.1),lean=-.08)),('hurt',dict(lg=[(.2,.25,.3),(.6,.25,.4)],R=(.6,.6,1.4,.4),L=(.3,.7,1.,.5),lean=-.34)),
     ('jump',dict(lg=[(.1,.2,1.),(1.,.2,1.4)],R=(-.6,.5,.4,.3),L=(.4,.5,1.2,.3),lean=.15)),('spei',dict(G,R=(-1.,.6,-.4,.5),L=(-.8,.7,-.2,.6),lean=.16,maul=1)),
     ('ko',dict(lg=[(.1,.2,.2),(.4,.3,.5)],R=(2.,.5,2.4,.3),L=(.4,.6,.8,.4),roll=1.45)),('win',dict(lg=[(-.22,.2,.05),(.26,.2,.1)],R=(2.8,.2,3.05,.05),L=(-.5,.4,.3,.1),lean=-.05))]
    # Zwischenbilder: Schläge laufen Stand, ausgeholt (2), getroffen (5), zurück (8); alles andere geht vom Stand aus
    M=posen.mix; Z=dict(lean=0,tw=0,roll=0,maul=0,salto=0,dreh=0); ST=dict({**Z,**G},R=(-.6,.3,.8,.12),L=(.6,.4,1.55,.05),lean=.04); m=lambda a,c,t:{k:M({**Z,**a}[k],{**Z,**c}[k],t) for k in ST}
    E=[j for j in L if j[0] in('idle','lauf')]; g=posen.GL
    for n in 'abc': w,h=[kw for q,kw in L if q==n]; E+=[(n,m(ST,w,t)) for t in(g(.33),g(.7),1)]+[(n,m(w,h,t)) for t in(.4,.8,1)]+[(n,m(h,ST,t)) for t in(.25,.55,.85)]
    for n,T in(('block',(.4,.8,1)),('hurt',(1,.65,.3)),('jump',(.4,.8,1)),('spei',(.4,.8,1)),('ko',(.12,.3,.5,.75,1)),('win',(.4,.8,1,.97))): k=[kw for q,kw in L if q==n][0]; E+=[(n,m(ST,k,t)) for t in T]
    # Sprung: ducken, steigen, Gipfel, fallen, landen. Der Doppelsprung ist eine ganze Drehung im Raum
    U=FLUG; E+=[('ab',m(ST,U['ab'],t)) for t in(.6,1)]+[('luft',m(U[a],U[b],t)) for a,b,t in(('ab','steig',.6),('steig','steig',1),('steig','gipfel',.5),('gipfel','gipfel',1),('gipfel','fall',.5),('fall','fall',1))]
    E+=[('stampf',m(U['hocke'],U['stampf'],t)) for t in(.2,.7,1)]+[('land',m(ST,U['land'],t)) for t in(.7,1,.85,.55,.25)]+[('dash',m(ST,U['dash'],t)) for t in(.5,1,.95)]
    for i in range(14):
        t=(i+.5)/14; w=min(1,float(np.sin(np.pi*t))*1.7); H={'salto':'hocke','schraube':'pfeil','schwinge':'bogen'}[dreh]; k=m(m(U['steig'],U['fall'],t),U[H],w); g=t+.6*float(np.sin(2*np.pi*t))/(2*np.pi)*-1
        k.update(salto=-2*np.pi*g) if dreh=='salto' else k.update(salto=2*np.pi*g) if dreh=='schwinge' else k.update(dreh=4*np.pi*g,salto=-.75*float(np.sin(np.pi*t))); E.append(('salto',k))
    return E
LUFT=('jump','luft','salto','stampf') # diese Bilder hängen an der Hüfte, nicht am Fuß
DREH=dict(fang='schraube',narwal='schraube',kobra='schraube',chamaeleon='schraube',rochen='schwinge',geier='schwinge',libelle='schwinge',eule='schwinge',motte='schwinge',laeufer='schraube',krake='salto',kuckuck='schwinge')
def riese(a):
    n,k,kw=a; z={'abyssar':.86,'solkaron':.84,'luminar':.84,'umbragor':.88,'paragon':.84,'dasamt':.84,'heimaron':.84,'vergessen':.84}.get(k,.9); im=getattr(riesen5 if k in('heimaron','vergessen') else riesen4 if k in('paragon','dasamt') else prisma if k in('luminar','umbragor') else wueste if k in('solkaron','duerr') else kolox,k)(**kw).render(yaw=.55,pitch=.05,zoom=z); ox,oy=im.info['o']; b=im.getbbox(); y=b[3]-1
    if n in LUFT: y=oy+96*.86*HD
    if n=='ko': y=b[3]-3*HD
    return trim(im,ox,y)
MECH=('hai','fang','narwal','krabbe','rochen','skorpion','kobra','geier','kaefer','guertel','hirsch','libelle','chamaeleon','baer','eule','motte','laeufer','krake','kroete','fuchs','kuckuck','waschbaer','katze','pferd','elefant') # je Mech ein Blatt: m_hai, dazu der Schattenmech s_hai
def mechbild(a):
    k,sch,n,w,kw=a
    if n=='kugel': # Panzorr rollt sich ein; Fußpunkt unten in der Mitte
        m=wueste.guertel(rolle=w); m.mats=mechs.truebe() if sch else m.mats; im=m.render(yaw=.5,pitch=.1,zoom=1.15); b=im.getbbox(); return trim(im,(b[0]+b[2])//2,b[3]-1)
    o=max(0,1-w*1.2); im=mechs.mech(k,w,sch,**kw).render(yaw=.55,pitch=.05+o*(.5 if k=='rochen' else .2),zoom=.7); ox,oy=im.info['o']; y=im.getbbox()[3]-1
    if n in LUFT: y=oy+84*.7*HD
    if n=='ko': y-=2*HD
    return trim(im,ox,y)
def mechbilder(k,sch): return [(k,sch,n,1,kw) for n,kw in riesen(DREH.get(k,'salto')) if not(sch and n in('salto','ab'))]+[(k,sch,'wandel',float(w),{}) for w in (np.linspace(0,1,16) if not sch else np.linspace(.62,1,6))]+([(k,sch,'kugel',float(t),{}) for t in np.arange(8)*np.pi/20] if k=='guertel' else [])
def sheet(name,fr):
    """Bilder in Zeilen packen, auf 255 Farben bringen. Die Tabelle rechnet in Spielpunkten."""
    W=2048; x=y=h=0; pos=[]
    for im,ox,oy in fr:
        if x+im.width>W: x=0; y+=h+2; h=0
        pos.append((x,y,im.width,im.height,ox,oy)); x+=im.width+2; h=max(h,im.height)
    S=Image.new('RGBA',(W,y+h)); [S.paste(im,p[:2]) for (im,_,_),p in zip(fr,pos)]
    S.quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+name+'.png',optimize=False); return [[int(v/HD) if v%HD==0 else v/HD for v in p] for p in pos]
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bilder','')
if __name__=='__main__':
    nur=sys.argv[1:]; js=OUT+'../bilder.js'; T=json.loads(open(js).read().split('BILDER=')[1].rstrip(';\n')) if nur else {} # mit Namen nur diese Blätter neu
    will=lambda n:not nur or n in nur
    def sichern(): open(js,'w').write('/* Von quellen/bauen.py erzeugt. Je Bild: x, y, Breite, Höhe, Fußpunkt x, Fußpunkt y, in Spielpunkten */\nconst BILDER='+json.dumps(T,separators=(',',':'))+';\n')
    with Pool() as ex:
        for k in ('abyssar','grimm','solkaron','duerr','luminar','umbragor','paragon','dasamt','heimaron','vergessen'):
            if not will(k): continue
            J=riesen(); T[k]={}
            for j,p in zip(J,sheet(k,list(ex.map(riese,[(n,k,kw) for n,kw in J])))): T[k].setdefault(j[0],[]).append(p)
            sichern()
        for k in MECH:
            for vor,sch in(('m_',False),('s_',True)):
                if not will(vor+k): continue
                J=mechbilder(k,sch); T[vor+k]={}
                for j,p in zip(J,sheet(vor+k,list(ex.map(mechbild,J)))): T[vor+k].setdefault(j[2],[]).append(p)
                sichern()
        for k in ('kaya','ren','mika','bero','suri','kaya_r','ren_r','mika_r','bero_r','suri_r','kaya_w','ren_w','mika_w','bero_w','suri_w','kaya_q','ren_q','mika_q','bero_q','suri_q','kaya_h','ren_h','mika_h','bero_h','suri_h','kaya_f','ren_f','mika_f','bero_f','suri_f','fahl','stecher','brecher','schleuder','wirbler'):
            if not will(k): continue
            A=posen.ablauf(k[:-2] if k[-2:] in('_r','_w','_q','_f','_h') else k,REF.get(k)); A={n:f for n,f in A.items() if k not in REF or n in FOE and (k=='wirbler' or n not in('l','luft'))}
            jobs=[(k,n,i,p,m) for n,f in A.items() for i,(p,m) in enumerate(f)]; pos=sheet(k,list(ex.map(fig,jobs))); T[k]={}
            for j,p in zip(jobs,pos): T[k].setdefault(j[1],[]).append(p)
            sichern()
        for k,ref in RANGER.items():
            if not will(k): continue
            A=posen.ablauf(k,ref); A={n:f for n,f in A.items() if n in('idle','run','a','b','c','l','luft','dash','hurt','win','knie')}
            jobs=[(k,n,i,p,m) for n,f in A.items() for i,(p,m) in enumerate(f)]; pos=sheet(k,list(ex.map(fig,jobs))); T[k]={}
            for j,p in zip(jobs,pos): T[k].setdefault(j[1],[]).append(p)
            sichern()
        if will('hai'):
            Q=np.arange(12)*np.pi/6; fl=float; J=[('swim',dict(sw=fl(np.sin(t))*.6,boese=True),1.45) for t in Q]+[('bite',dict(sw=.2*w,jaw=w,boese=True),1.45) for w in(.35,.7,1)]+[('dive',dict(sw=-.3*w,jaw=.6*w,tilt=-.75*w,boese=True),1.45) for w in(.4,.8,1)]+[('stun',dict(sw=.5+.1*fl(np.sin(t)),jaw=.7+.1*fl(np.cos(t)),tilt=-.2+.05*fl(np.sin(t)),boese=True),1.45) for t in np.arange(8)*np.pi/4]+[('frei',dict(sw=fl(np.sin(t))*.6),1.45) for t in Q]
            T['hai']={}
            for j,p in zip(J,sheet('hai',list(ex.map(hai,J)))): T['hai'].setdefault(j[0],[]).append(p)
        J=[j for j in tiere() if will(j[0])]; R=list(ex.map(tier,[j[2] for j in J]))
        for n in dict.fromkeys(j[0] for j in J):
            I=[i for i,j in enumerate(J) if j[0]==n]; T[n]={}
            for i,p in zip(I,sheet(n,[R[i] for i in I])): T[n].setdefault(J[i][1],[]).append(p)
        if will('qualle'): T['qualle']={'idle':sheet('qualle',list(ex.map(qual,[t*np.pi/6 for t in range(12)])))}
        if will('teile'): P=list(ex.map(kulisse.prop,kulisse.PROPS)); T['teile']=dict(zip(kulisse.PROPS,sheet('teile',[trim(im,*o) for im,o in P])))
        if will('teile2'): P=list(ex.map(wueste.prop,wueste.PROPS)); T['teile2']=dict(zip(wueste.PROPS,sheet('teile2',[trim(im,*o) for im,o in P])))
        if will('teile3'): P=list(ex.map(prisma.prop,prisma.PROPS)); T['teile3']=dict(zip(prisma.PROPS,sheet('teile3',[trim(im,*o) for im,o in P])))
        if will('teile4'): P=list(ex.map(kueche.prop,kueche.ALLE)); T['teile4']=dict(zip(kueche.ALLE,sheet('teile4',[trim(im,*o) for im,o in P])))
        if will('amt'): amt.welten(OUT,16)
        if will('post'): amt.welten17(OUT)
        if will('stube'): amt.welten18(OUT)
        if will('gericht'): amt.welten19(OUT)
        if will('haus24'): dach.welten24(OUT)
        if will('haus25'): kueche.welten25(OUT)
        if will('haus23'): bett.welten23(OUT)
        if will('haus22'): keller.welten22(OUT)
        if will('haus21'): haus.welten21(OUT)
        if will('zimmer'): amt.welten20(OUT)
        if will('prisma'): list(ex.map(prisma.welten,[OUT]*5,range(11,16)))
        if will('wueste'): list(ex.map(wueste.welten,[OUT]*5,range(6,11)))
    if will('amtlich') or not nur: [amt.amtlich(OUT,k) for k in REF]
    if will('prismatisch') or not nur: [prisma.prismatisch(OUT,k) for k in REF]
    if will('sandig') or not nur: [wueste.sandig(OUT,k) for k in REF]
    if will('kulisse'): kulisse.ebenen(OUT)
    sichern()
