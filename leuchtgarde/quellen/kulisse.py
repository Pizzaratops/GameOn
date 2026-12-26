"""Versunkene Stadt: Bauteile mit dem 3D-Zeichner, Hintergrundebenen daraus zusammengesetzt."""
from px3 import *
from PIL import ImageDraw
pi=np.pi
def mats(tint=None,t=0):
    M={'s':('#7f93a8',.35),'s2':('#4d607a',.3),'s3':('#33415c',.2),'g':('#5affea',-1),'gold':('#d9a13c',.9),'dk':('#1c2440',.3),'moos':('#2f8f7a',.1),'c1':('#ff5f7e',.3),'c1g':('#ffb0a0',-1),'c2':('#a45cff',.3),'c2g':('#f0a8ff',-1),'c3':('#ff9f3c',.3),'c3g':('#ffe08a',-1),'ton':('#b8643c',.5)}
    if tint: a=rgb(tint); M={k:('#%02x%02x%02x'%tuple(int(v) for v in rgb(c)*(1-t)+a*t),g) for k,(c,g) in M.items()}
    return M
def saeule(m,h,x=0,z=0,r=9,kaputt=False):
    m.box((x,3,z),(r+5,3,r+5),'s2',r=1); m.box((x,8,z),(r+3,2,r+3),'s',r=1)
    fl=lambda q:np.mod(np.arctan2(q[...,2]-z,q[...,0]-x),pi/5)<.2
    m.cap((x,12,z),(x,h-10,z),r,r*.86,'s',pat=fl,mat2='s2'); m.box((x,h*.45,z),(r+.8,1.4,r+.8),'gold',r=.6)
    if kaputt: m.poly([(x-r-3,h-14),(x+r+3,h-8),(x+r+3,h+20),(x-r-3,h+20)],z,r+4,'dk',bev=.01) if False else m.box((x+2,h-8,z),(r*.8,4,r*.8),'s2',r=2)
    else: m.box((x,h-7,z),(r+3,2.4,r+3),'s',r=1); m.box((x,h-2,z),(r+6,3,r+6),'s2',r=1)
def koralle(m,c,seed,n=7,h=34):
    R=np.random.default_rng(seed)
    for i in range(n):
        a=(i/(n-1)-.5)*1.9; q=v((i-n/2)*1.6,0,R.uniform(-5,5)); L=h*R.uniform(.55,1)
        for s in range(6): e=q+v(np.sin(a)*L/6,np.cos(a)*L/6,0); m.cap(tuple(q),tuple(e),3.4-s*.36,3-s*.36,c); q=e; a+=R.uniform(-.25,.25)
        m.ell(tuple(q),(2,2,2),c+'g')
PROPS=['saeule','stumpf','bogen','lampe','kor1','kor2','kor3','krug','scherbe','platte','platte2','tor','statue','kiste','herz','kern']
def prop(n):
    m=Model(mats()); o=(0,0)
    if n=='saeule': saeule(m,150)
    if n=='stumpf': saeule(m,62,kaputt=True); m.push((26,7,8),rz(1.45)); m.cap((0,0,0),(0,26,0),8,7.6,'s'); m.pop(); m.ell((-10,3,12),(9,4,6),'moos')
    if n=='bogen':
        for x in(-62,62): saeule(m,128,x)
        for i in range(11): a=pi*(i+.5)/11; m.push((np.cos(a)*62,126+np.sin(a)*40,0),rz(np.arctan2(np.sin(a)*40,np.cos(a)*62)-pi/2)); m.box((0,4,0),(10.4,9,11),'s' if i%2 else 's2',r=1.4); m.pop()
        m.poly([(-9,168),(9,168),(6,186),(0,192),(-6,186)],0,14,'gold',bev=5); m.ell((0,178,13),(4,5,3),'g')
    if n=='lampe': m.box((0,3,0),(9,3,9),'s2',r=1); m.cap((0,5,0),(0,64,0),2.6,2.2,'s3'); m.cap((0,64,0),(14,74,0),2,1.6,'s3'); m.cap((14,74,0),(14,66,0),1.2,1.2,'s3'); m.ell((14,58,0),(6.6,8,6.6),'g'); m.box((14,66,0),(6,1.6,6),'gold',r=1); m.box((14,50,0),(4,1.4,4),'gold',r=.6)
    if n[:3]=='kor': koralle(m,'c'+n[3],int(n[3])*7,h=(38,46,30)[int(n[3])-1]); m.ell((0,1,0),(15,5,9),'s3')
    if n=='krug': m.ell((0,14,0),(11,12,11),'ton',pat=lambda q:np.abs(q[...,1]-15-2*np.sin(np.arctan2(q[...,2],q[...,0])*8))<1,mat2='gold'); m.cap((0,24,0),(0,31,0),5,5.6,'ton'); m.box((0,32,0),(7,1.4,7),'gold',r=1); m.box((0,2,0),(7,2,7),'ton',r=1); [m.cap((s*5,30,0),(s*12,22,0),1.5,1.5,'ton') for s in(1,-1)]
    if n=='scherbe': m.poly([(-6,-4),(5,-6),(7,3),(-2,6)],0,2,'ton',bev=2)
    if n in('platte','platte2'):
        w=48 if n=='platte' else 34; m.box((0,-6,0),(w,6,15),'s',r=1.6,pat=lambda q:np.mod(q[...,0]+w,24)<1.2,mat2='s2'); m.box((0,-14,0),(w-6,3,12),'s2',r=1); m.box((0,-4,15.4),(w-4,1,.8),'g',r=.4); m.ell((0,-18,0),(w*.4,8,9),'s3'); m.ell((0,-25,0),(5,5,5),'g'); m.ell((-w*.6,-1,9),(8,2.4,5),'moos')
    if n=='tor':
        for x in(-40,40): m.box((x,70,0),(13,70,16),'s2',r=2,pat=lambda q:np.mod(q[...,1],23)<1.4,mat2='s3'); m.box((x,60,16.5),(2,40,1),'g',r=.6); m.ell((x,146,0),(13,11,13),'gold')
        m.box((0,130,0),(52,11,14),'s',r=2); m.push((0,130,15)); m.poly([(-22,4),(-15,-4),(0,-8),(15,-4),(22,4),(8,3),(0,7),(-8,3)],0,3,'gold',bev=2); m.pop()
    if n=='statue': # Wächter mit Muschelschild
        m.box((0,8,0),(24,8,18),'s2',r=2); m.box((0,19,0),(18,4,14),'s',r=1); m.poly([(-14,22),(14,22),(9,70),(-9,70)],0,11,'s',bev=6); m.ell((0,76,0),(15,11,12),'s2'); m.ell((0,95,0),(8.6,10,8.6),'s'); m.ell((5,95,5),(4,2,4),'g'); [m.cap((s*13,80,0),(s*17,54,6),5,4,'s') for s in(1,-1)]
        for i in range(7): a=pi*(i+.5)/7; m.cap((14,48,12),(14+np.cos(a)*15,48+np.sin(a)*19,13),1.6,3.6,'gold' if i%2 else 's2')
        m.cap((-18,20,8),(-18,116,8),1.7,1.7,'gold'); m.poly([(-23,112),(-13,112),(-18,134)],8,2.6,'g',bev=2)
    if n=='kiste': m.box((0,13,0),(15,13,12),'s3',r=2); m.box((0,13,12.4),(11,2,1),'g',r=.6); [m.box((x,13,0),(2,13.6,12.8),'gold',r=1) for x in(-11,11)]
    if n=='herz': m.poly([(0,-9),(9,1),(8,7),(4,9),(0,6),(-4,9),(-8,7),(-9,1)],0,5,'c1',bev=4); m.poly([(0,-3),(3,1),(0,4),(-3,1)],4,2,'c1g',bev=1.5)
    if n=='kern': m.poly([(0,-11),(7,0),(0,11),(-7,0)],0,5,'g',bev=5); m.poly([(-10,-2),(10,-2),(10,2),(-10,2)],0,3,'gold',bev=1.6)
    im=m.render(yaw=.35 if n not in('herz','kern') else 0,pitch=.12,zoom=1.); return im,im.info['o']
BY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],F)/16
def verlauf(w,h,st,schr=6):
    y=np.mgrid[0:h,0:w][0].astype(F); C=np.stack([rgb(c) for c in st]); t=np.clip(y/h,0,.999)*(len(st)-1); b=np.tile(BY,(h//4+1,w//4+1))[:h,:w]; i=np.clip(np.floor(t*schr+b)/schr,0,len(st)-1.001); a=np.floor(i).astype(int); return C[a]+(C[a+1]-C[a])*(i-a)[...,None]
def turm(m,x,b,h,k,z=0):
    """Stadtturm mit Kuppel; k wählt die Form"""
    fen=lambda q:(np.mod(q[...,0]-x+b,9)>3.2)&(np.mod(q[...,0]-x+b,9)<5.6)&(np.mod(q[...,1],15)>4)&(np.mod(q[...,1],15)<11)&(np.sin(np.floor((q[...,0]-x+b)/9)*12.9+np.floor(q[...,1]/15)*78.2+x)>.1)
    m.box((x,h/2,z),(b,h/2,b*.7),'s2',r=1.5,pat=fen,mat2='g')
    m.box((x,h,z),(b+3,2.4,b*.7+3),'s',r=1)
    if k==0: m.ell((x,h+2,z),(b*.95,b*.9,b*.7),'s'); m.cap((x,h+b*.8,z),(x,h+b*1.5,z),1.6,.4,'gold')
    if k==1: m.poly([(x-b,h),(x+b,h),(x+b*.3,h+b*1.6),(x,h+b*2.4),(x-b*.3,h+b*1.6)],z,b*.7,'s3',bev=b*.7)
    if k==2: m.box((x-b*.3,h+12,z),(b*.5,12,b*.4),'s2',r=1.5,pat=fen,mat2='g'); m.ell((x-b*.3,h+25,z),(b*.5,b*.6,b*.4),'s')
    if k==3: m.poly([(x-b,h),(x+b,h+1),(x+b*.5,h+9),(x+b*.1,h+4),(x-b*.4,h+16),(x-b*.7,h+6)],z,b*.6,'s2',bev=3)
def band(im,w):
    """nahtlos machen: Überstand rechts nach links legen"""
    q=Image.new('RGBA',(w,im.height)); q.alpha_composite(im.crop((0,0,w,im.height))); 
    if im.width>w: q.alpha_composite(im.crop((w,0,im.width,im.height)),(0,0))
    return q
def stadt(w,h,seed,tint,t,hmin,hmax,bmin,bmax,luecke):
    R=np.random.default_rng(seed); L=Image.new('RGBA',(w+140,h)); x=8
    while x<w-6:
        b=float(R.uniform(bmin,bmax)); m=Model(mats(tint,t)); turm(m,0,b,float(R.uniform(hmin,hmax)),int(R.integers(0,4))); im=m.render(yaw=.3,pitch=.1); ox,oy=im.info['o']
        q=Image.new('RGBA',L.size); q.paste(im,(int(x+b-ox),h-oy)); L.alpha_composite(q); x+=2*b+float(R.uniform(*luecke))
    return band(L,w)
def ebenen(OUT):
    c=verlauf(480,270,['#071030','#0d2658','#145a8c','#2a9ab0','#7fe0d0']); y,x=np.mgrid[0:270,0:480].astype(F)
    for x0,wd in((40,18),(120,34),(230,16),(330,44),(430,20)): k=np.abs(x-x0-(y-20)*.42)<wd*(.35+y/270); c+=(k*(1-y/300))[...,None]*np.array([10,26,30],F)
    r=np.floor(np.exp(-(((x-300)/120)**2+((y-150)/70)**2))*5+np.tile(BY,(68,120))[:270,:480])/5; c+=r[...,None]*np.array([40,60,46],F); Image.fromarray(np.clip(c,0,255).astype(np.uint8)).quantize(96,dither=Image.Dither.NONE).save(OUT+'himmel.png')
    save=lambda im,n:im.quantize(200,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(OUT+n+'.png')
    save(stadt(960,190,3,'#1f6a96',.72,50,120,12,24,(-4,14)),'fern'); save(stadt(960,200,11,'#123a66',.5,36,110,18,34,(6,46)),'mitte')
    # Boden: gepflasterte Straße mit leuchtender Fuge
    m=Model(mats()); R=np.random.default_rng(4)
    for i in range(12): m.box((i*40+20,-5,0),(19.6,5,13),'s' if i%3 else 's2',r=1.6)
    for j in range(3):
        for i in range(-1,13): m.box((i*40+(20 if j%2 else 0)+20,-16-j*13,4),(19.3,6,9),('s2','s3','s3')[j],r=1.4)
    im=m.render(yaw=0,pitch=.32,pad=2); ox,oy=im.info['o']; a=im.crop((int(ox),int(oy)-3,int(ox)+480,int(oy)+48)); g=Image.new('RGBA',(480,51)); g.alpha_composite(a); d=ImageDraw.Draw(g)
    for X in range(0,480,40): d.line((X+8,17,X+31,17),fill=(90,255,234,255)); d.line((X+9,18,X+30,18),fill=(30,120,130,255))
    save(g,'boden')
