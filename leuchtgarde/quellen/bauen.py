"""Erzeugt alle Bilder des Spiels nach ../bilder und die Tabelle ../bilder.js.  Aufruf: python3 bauen.py"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor as Pool
from px3 import *
import heroes, posen, kolox, kulisse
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
    fn,kw,yaw,pitch,zoom=a; im=getattr(kolox,fn)(**kw).render(yaw=yaw,pitch=pitch,zoom=zoom); return trim(im,*im.info['o'])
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
    for c in kolox.WAF:
        for t in np.arange(4)*np.pi/6: L.append(('tiere','perle_'+c,('perle',dict(f=c,t=f(t)),.35,.1,.95)))
    return L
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
    T={}
    with Pool() as ex:
        for k in ('kaya','ren','mika','bero','suri','fahl','stecher','brecher','schleuder','wirbler'):
            A=posen.ablauf(k,REF.get(k)); A={n:f for n,f in A.items() if k not in REF or n in FOE and (k=='wirbler' or n not in('l','jump'))}
            jobs=[(k,n,i,p,m) for n,f in A.items() for i,(p,m) in enumerate(f)]; pos=sheet(k,list(ex.map(fig,jobs))); T[k]={}
            for j,p in zip(jobs,pos): T[k].setdefault(j[1],[]).append(p)
        J=[('swim',dict(sw=float(np.sin(t))*.6,boese=True),1.45) for t in np.arange(6)*np.pi/3]+[('bite',dict(sw=.2,jaw=1,boese=True),1.45),('dive',dict(sw=-.3,jaw=.6,tilt=-.75,boese=True),1.45),('stun',dict(sw=.5,jaw=.7,tilt=-.2,boese=True),1.45)]+[('frei',dict(sw=float(np.sin(t))*.6),1.45) for t in np.arange(6)*np.pi/3]
        T['hai']={}
        for j,p in zip(J,sheet('hai',list(ex.map(hai,J)))): T['hai'].setdefault(j[0],[]).append(p)
        J=tiere(); R=list(ex.map(tier,[j[2] for j in J]))
        for n in('fang','tiere'):
            I=[i for i,j in enumerate(J) if j[0]==n]; T[n]={}
            for i,p in zip(I,sheet(n,[R[i] for i in I])): T[n].setdefault(J[i][1],[]).append(p)
        T['qualle']={'idle':sheet('qualle',list(ex.map(qual,[t*np.pi/3 for t in range(6)])))}
        P=list(ex.map(kulisse.prop,kulisse.PROPS)); T['teile']=dict(zip(kulisse.PROPS,sheet('teile',[trim(im,*o) for im,o in P])))
    kulisse.ebenen(OUT)
    open(OUT+'../bilder.js','w').write('/* Von quellen/bauen.py erzeugt. Je Bild: x, y, Breite, Höhe, Fußpunkt x, Fußpunkt y */\nconst BILDER='+json.dumps(T,separators=(',',':'))+';\n')
