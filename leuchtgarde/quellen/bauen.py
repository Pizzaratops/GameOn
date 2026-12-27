"""Erzeugt alle Bilder des Spiels nach ../bilder und die Tabelle ../bilder.js.  Aufruf: python3 bauen.py"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor as Pool
from px3 import *
import heroes, posen, kolox, kulisse, wueste
Z={'brecher':1.62,'fahl':1.25,'stecher':1.25,'schleuder':1.28,'wirbler':1.25}; REF={'fahl':'ren','stecher':'mika','brecher':'bero','schleuder':'kaya','wirbler':'suri'}
FOE=('idle','run','a','c','l','jump','hurt','ko')
def fig(a):
    k,anim,i,p,mode=a; z=Z.get(k,1.35); m=heroes.hero(k,p); im=m.render(yaw=.62,pitch=.08,zoom=z); ox,Y1=im.info['o']; cam=rx(.08)@ry(-.62)
    foot=min((cam@f)[1] for f in m.feet)*z if mode==1 else -43*z
    if mode==2: al=np.array(im)[...,3]; foot=Y1-1-np.nonzero(al.any(1))[0].max()+3
    return trim(im,ox,Y1-foot)
def trim(im,ox,oy):
    b=im.getbbox(); return im.crop(b),round(ox-b[0]),round(oy-b[1])
def hai(a):
    n,kw,zoom=a; im=kolox.hai(**kw).render(yaw=.5,pitch=.2,zoom=zoom); return trim(im,*im.info['o'])
def qual(t): im=kolox.qualle(t).render(yaw=.5,pitch=.1,zoom=1.15); return trim(im,*im.info['o'])
def tier(a):
    fn,kw,yaw,pitch,zoom=a; im=getattr(kolox if hasattr(kolox,fn) and fn!='solkaron' else wueste,fn)(**kw).render(yaw=yaw,pitch=pitch,zoom=zoom); return trim(im,*im.info['o'])
def tiere():
    S=np.arange(4)*np.pi/2; f=lambda x:float(x); L=[]
    for t in np.arange(6)*np.pi/3: L.append(('fang','lauf',('fang',dict(lauf=f(t),boese=True),.5,.12,1.25)))
    L+=[('fang','holt',('fang',dict(hieb=-1,boese=True,neig=.1),.5,.12,1.25)),('fang','hieb',('fang',dict(hieb=1,boese=True,neig=-.05),.5,.12,1.25)),('fang','flug',('fang',dict(hieb=-.6,lauf=1.5,boese=True,neig=.3),.5,.12,1.25)),('fang','stun',('fang',dict(hieb=.35,boese=True,neig=-.2),.5,.12,1.25))]
    for t in np.arange(6)*np.pi/3: L.append(('fang','frei',('fang',dict(lauf=f(t),hieb=f(np.sin(t)*.4)),.5,.12,1.25)))
    for t in S: L.append(('tiere','krebs',('krebs',dict(t=f(t)),.5,.16,1.25)))
    L+=[('tiere','krebsA',('krebs',dict(t=0.,schere=-1),.5,.16,1.25)),('tiere','krebsB',('krebs',dict(t=0.,schere=1),.5,.16,1.25))]
    for t in S: L.append(('tiere','igel',('igel',dict(auf=.1,t=f(t)),.5,.1,1.2)))
    L+=[('tiere','igelA',('igel',dict(auf=a),.5,.1,1.2)) for a in(.5,.8,1.)]
    for t in S: L.append(('tiere','manta',('manta',dict(t=f(t)),.45,.3,1.2)))
    L+=[('tiere','muraene',('muraene',dict(auf=a),.4,.06,1.2)) for a in(.15,1.)]+[('tiere','schnecke',('schnecke',dict(lad=a),.45,.12,1.25)) for a in(0.,1.)]
    A=lambda b,n,fn,kw,y,p,z: L.append((b,n,(fn,{k:(f(w) if isinstance(w,np.floating) else w) for k,w in kw.items()},y,p,z)))
    for t in S: A('narwal','swim','narwal',dict(sw=np.sin(t)*.8,boese=True),.42,.2,1.3)
    for n,t in(('stoss',-.02),('steil',1.25),('sturz',-1.1),('stun',-.22)): A('narwal',n,'narwal',dict(tilt=t,boese=True),.42,.2,1.3)
    for t in S: A('narwal','frei','narwal',dict(sw=np.sin(t)*.8),.42,.2,1.3)
    for t in S: A('krabbe','lauf','krabbe',dict(lauf=t+.01,boese=True),.7,.3,1.35)
    for n,h,q in(('holt',-1,.12),('hieb',1,-.08),('stun',.5,-.14)): A('krabbe',n,'krabbe',dict(hieb=h,neig=q,boese=True),.7,.3,1.35)
    for t in S: A('krabbe','frei','krabbe',dict(lauf=t+.01),.7,.3,1.35)
    for t in S: A('rochen','swim','rochen',dict(schlag=np.sin(t),boese=True),.6,.62,1.35)
    for n,t,q in(('sturz',-.6,-.7),('steil',.6,.6),('stun',-.2,-.9)): A('rochen',n,'rochen',dict(tilt=t,schlag=q,boese=True),.6,.62,1.35)
    for t in S: A('rochen','frei','rochen',dict(schlag=np.sin(t)),.6,.62,1.35)
    for t in np.arange(4)*2*np.pi/20: A('tiere','stern','seestern',dict(t=t),.35,.1,1.15)
    A('tiere','fassA','einsiedler',dict(auf=1.),.45,.14,1.25)
    for t in S: A('tiere','fass','einsiedler',dict(auf=0,t=t),.45,.14,1.25)
    for t in S: A('tiere','mine','mine',dict(t=t),.4,.1,1.1)
    for t in S: A('tiere','pferd','seepferd',dict(t=t),.4,.06,1.25)
    A('tiere','pferdA','seepferd',dict(t=0,auf=1.),.4,.06,1.25)
    b=True
    for t in S: A('skorpion','lauf','skorpion',dict(lauf=t+.01,befallen=b),.6,.24,1.15)
    for n,h,q in(('holt',-1,.08),('hieb',1,-.08),('stun',.5,-.1)): A('skorpion',n,'skorpion',dict(hieb=h,neig=q,befallen=b),.6,.24,1.15)
    for t in S: A('skorpion','frei','skorpion',dict(lauf=t+.01),.6,.24,1.15)
    for t in S: A('kobra','lauf','kobra',dict(wieg=np.sin(t),befallen=b),.6,.2,1.15)
    for n,h,q,w in(('holt',-1,0,0),('hieb',1,0,1.),('spei',0,0,1.),('stun',1,-.12,.4)): A('kobra',n,'kobra',dict(hieb=h,neig=q,maul=w,befallen=b),.6,.2,1.15)
    for t in S: A('kobra','frei','kobra',dict(wieg=np.sin(t)),.6,.2,1.15)
    for t in S: A('geier','swim','geier',dict(schlag=np.sin(t),befallen=b),.6,.34,1.3)
    for n,t,q,w in(('sturz',-.7,.9,1.),('steil',.6,-.7,0),('stun',-.15,-.9,.3)): A('geier',n,'geier',dict(tilt=t,schlag=q,klaue=w,befallen=b),.6,.34,1.3)
    for t in S: A('geier','frei','geier',dict(schlag=np.sin(t)),.6,.34,1.3)
    for t in S: A('kaefer','lauf','kaefer',dict(lauf=t+.01,befallen=b),.55,.22,1.3)
    for n,h,q,w in(('holt',-1,-.04,0),('hieb',1,.1,0),('flug',0,.12,1.),('stun',-1,-.12,.35)): A('kaefer',n,'kaefer',dict(hieb=h,neig=q,flug=w,befallen=b),.55,.22,1.3)
    for t in S: A('kaefer','frei','kaefer',dict(lauf=t+.01),.55,.22,1.3)
    for t in S: A('guertel','lauf','guertel',dict(lauf=t+.01,befallen=b),.55,.2,1.35)
    for t in np.arange(4)*2*np.pi/40: A('guertel','rolle','guertel',dict(rolle=t,befallen=b),.3,.1,1.35)
    for n,h,q in(('holt',-1,.2),('hieb',1,-.04),('stun',0,-.12)): A('guertel',n,'guertel',dict(hieb=h,neig=q,befallen=b),.55,.2,1.35)
    for t in S: A('guertel','frei','guertel',dict(lauf=t+.01),.55,.2,1.35)
    for w in(0.,1.): A('tiere2','wurm','wurm',dict(auf=w),.4,.08,1.15)
    for t in S: A('tiere2','skara','skarabaeus',dict(t=t),.45,.2,1.25)
    A('tiere2','skaraA','skarabaeus',dict(t=0.,auf=1.),.45,.2,1.25)
    for t in np.arange(4)*np.pi/8: A('tiere2','kugel','glutkugel',dict(t=t),.3,.1,1.1)
    for w in(0.,1.): A('tiere2','kaktus','kaktus',dict(auf=w),.4,.08,1.15)
    for t in S: A('tiere2','wespe','wespe',dict(t=t),.5,.2,1.2)
    A('tiere2','wespeA','wespe',dict(t=0.,auf=1.),.5,.2,1.2)
    for t in S: A('tiere2','echse','echse',dict(t=t),.5,.12,1.25)
    A('tiere2','echseA','echse',dict(t=0.,auf=1.),.5,.12,1.25)
    for c in kolox.WAF:
        for t in np.arange(4)*np.pi/6: L.append(('tiere','perle_'+c,('perle',dict(f=c,t=f(t)),.35,.1,.95)))
    return L
LG=lambda t:[(.55*np.sin(t),.2,.2+.7*max(0,np.cos(t))),(.55*np.sin(t+np.pi),.2,.2+.7*max(0,np.cos(t+np.pi)))]
def riesen():
    """Schlüsselposen der beiden Riesen"""
    G=dict(lg=[(-.38,.22,.16),(.5,.24,.62)]); W=dict(lg=[(-.62,.2,.1),(.72,.22,.8)]); L=[]
    for t in np.arange(4)*np.pi/2: s=float(np.sin(t)); L.append(('idle',dict(G,R=(-.6+s*.05,.3,.8+s*.07,.12),L=(.6-s*.05,.4,1.55-s*.06,.05),lean=.04+s*.02)))
    for t in np.arange(6)*np.pi/3: s=float(np.sin(t)); L.append(('lauf',dict(lg=[tuple(float(v) for v in q) for q in LG(t)],R=(-.3-s*.35,.3,.7-s*.3,.12),L=(.5+s*.3,.4,1.4+s*.2,.05),lean=.12)))
    L+=[('a',dict(G,R=(-1.3,.3,-.3,.2),L=(.8,.4,1.8,.1),tw=-.45,lean=-.05)),('a',dict(W,R=(1.3,.1,1.5,.05),L=(-.5,.5,.6,.2),tw=.55,lean=.25)),
     ('b',dict(G,R=(.5,.3,1.6,.1),L=(-.9,.3,.6,.1),tw=.5,lean=0.)),('b',dict(W,R=(-.8,.4,.3,.2),L=(1.45,.05,1.57,0.),tw=-.5,lean=.28)),
     ('c',dict(G,R=(2.5,.2,3.1,.05),L=(.6,.5,1.3,.1),tw=-.2,lean=-.2)),('c',dict(W,R=(1.05,.1,.85,.05),L=(-.6,.5,.4,.2),tw=.35,lean=.5)),
     ('block',dict(G,R=(.7,.05,2.5,-.2),L=(.8,.1,2.5,-.1),lean=-.08)),('hurt',dict(lg=[(.2,.25,.3),(.6,.25,.4)],R=(.6,.6,1.4,.4),L=(.3,.7,1.,.5),lean=-.34)),
     ('jump',dict(lg=[(.1,.2,1.),(1.,.2,1.4)],R=(-.6,.5,.4,.3),L=(.4,.5,1.2,.3),lean=.15)),('spei',dict(G,R=(-1.,.6,-.4,.5),L=(-.8,.7,-.2,.6),lean=.16,maul=1)),
     ('ko',dict(lg=[(.1,.2,.2),(.4,.3,.5)],R=(2.,.5,2.4,.3),L=(.4,.6,.8,.4),roll=1.45)),('win',dict(lg=[(-.22,.2,.05),(.26,.2,.1)],R=(2.8,.2,3.05,.05),L=(-.5,.4,.3,.1),lean=-.05))]
    return L
def riese(a):
    n,k,kw=a; z={'abyssar':.86,'solkaron':.84}.get(k,.9); im=getattr(wueste if k in('solkaron','duerr') else kolox,k)(**kw).render(yaw=.55,pitch=.05,zoom=z); ox,oy=im.info['o']; b=im.getbbox(); y=b[3]-1
    if n=='jump': y=oy+96*.86
    if n=='ko': y=b[3]-3
    return trim(im,ox,y)
def sheet(name,fr):
    """Bilder in Zeilen packen, auf 255 Farben bringen"""
    W=1024; x=y=h=0; pos=[]
    for im,ox,oy in fr:
        if x+im.width>W: x=0; y+=h+1; h=0
        pos.append((x,y,im.width,im.height,ox,oy)); x+=im.width+1; h=max(h,im.height)
    S=Image.new('RGBA',(W,y+h)); [S.paste(im,p[:2]) for (im,_,_),p in zip(fr,pos)]
    S.quantize(255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+name+'.png',optimize=False); return pos
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bilder','')
if __name__=='__main__':
    nur=sys.argv[1:]; js=OUT+'../bilder.js'; T=json.loads(open(js).read().split('BILDER=')[1].rstrip(';\n')) if nur else {} # mit Namen nur diese Blätter neu
    will=lambda n:not nur or n in nur
    with Pool() as ex:
        for k in ('abyssar','grimm','solkaron','duerr'):
            if not will(k): continue
            J=riesen(); T[k]={}
            for j,p in zip(J,sheet(k,list(ex.map(riese,[(n,k,kw) for n,kw in J])))): T[k].setdefault(j[0],[]).append(p)
        for k in ('kaya','ren','mika','bero','suri','fahl','stecher','brecher','schleuder','wirbler'):
            if not will(k): continue
            A=posen.ablauf(k,REF.get(k)); A={n:f for n,f in A.items() if k not in REF or n in FOE and (k=='wirbler' or n not in('l','jump'))}
            jobs=[(k,n,i,p,m) for n,f in A.items() for i,(p,m) in enumerate(f)]; pos=sheet(k,list(ex.map(fig,jobs))); T[k]={}
            for j,p in zip(jobs,pos): T[k].setdefault(j[1],[]).append(p)
        if will('hai'):
            J=[('swim',dict(sw=float(np.sin(t))*.6,boese=True),1.45) for t in np.arange(6)*np.pi/3]+[('bite',dict(sw=.2,jaw=1,boese=True),1.45),('dive',dict(sw=-.3,jaw=.6,tilt=-.75,boese=True),1.45),('stun',dict(sw=.5,jaw=.7,tilt=-.2,boese=True),1.45)]+[('frei',dict(sw=float(np.sin(t))*.6),1.45) for t in np.arange(6)*np.pi/3]
            T['hai']={}
            for j,p in zip(J,sheet('hai',list(ex.map(hai,J)))): T['hai'].setdefault(j[0],[]).append(p)
        J=[j for j in tiere() if will(j[0])]; R=list(ex.map(tier,[j[2] for j in J]))
        for n in dict.fromkeys(j[0] for j in J):
            I=[i for i,j in enumerate(J) if j[0]==n]; T[n]={}
            for i,p in zip(I,sheet(n,[R[i] for i in I])): T[n].setdefault(J[i][1],[]).append(p)
        if will('qualle'): T['qualle']={'idle':sheet('qualle',list(ex.map(qual,[t*np.pi/3 for t in range(6)])))}
        if will('teile'): P=list(ex.map(kulisse.prop,kulisse.PROPS)); T['teile']=dict(zip(kulisse.PROPS,sheet('teile',[trim(im,*o) for im,o in P])))
        if will('teile2'): P=list(ex.map(wueste.prop,wueste.PROPS)); T['teile2']=dict(zip(wueste.PROPS,sheet('teile2',[trim(im,*o) for im,o in P])))
        if will('wueste'): list(ex.map(wueste.welten,[OUT]*5,range(6,11)))
    if will('sandig') or not nur: [wueste.sandig(OUT,k) for k in REF]
    if will('kulisse'): kulisse.ebenen(OUT)
    open(js,'w').write('/* Von quellen/bauen.py erzeugt. Je Bild: x, y, Breite, Höhe, Fußpunkt x, Fußpunkt y */\nconst BILDER='+json.dumps(T,separators=(',',':'))+';\n')
