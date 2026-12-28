"""Kleiner 3D-Zeichner für Pixelfiguren: Formen als Abstandsfelder, Ausgabe als Sprite mit Farbstufen und Konturen."""
import numpy as np
from PIL import Image
F=np.float32
HD=2 # Bildpunkte je Spielpunkt
STUFEN=2 # Zwischentöne je Farbstufe
def v(*a): return np.array(a,dtype=F)
def unit(a): a=np.asarray(a,F); return a/max(1e-6,np.linalg.norm(a))
def rx(a): c,s=np.cos(a),np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]],F)
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]],F)
def rz(a): c,s=np.cos(a),np.sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]],F)
def rgb(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],F)
def ramp(h,gloss=0):
    c=rgb(h); lo=np.array([18,10,46],F); hi=np.array([255,250,225],F)
    m=lambda a,b,t:a+(b-a)*t
    return np.stack([m(c,lo,.84),m(c,lo,.64),m(c,lo,.4),m(c,lo,.16),m(c,hi,.06),m(c,hi,.34),m(c,hi,.8 if gloss else .55)])
class Model:
    def __init__(s,mats): s.mats=mats; s.names=list(mats); s.p=[]; s.R=np.eye(3,dtype=F); s.t=v(0,0,0); s.st=[]; s.mirror=False
    # --- Transformationen
    def push(s,pos=(0,0,0),R=None):
        s.st.append((s.R,s.t)); s.t=s.t+s.R@v(*pos)
        if R is not None: s.R=s.R@R
        return s
    def pop(s): s.R,s.t=s.st.pop()
    def __enter__(s): return s
    def __exit__(s,*a): s.pop()
    def world(s,p): return s.t+s.R@v(*p)
    # --- Formen
    def add(s,f,c,r,mat,pat=None,mat2=None): s.p.append((f,s.R.copy(),s.t+s.R@v(*c),v(*c),r,mat,pat,mat2))
    def ell(s,c,r,mat,**k):
        c0=v(*c); r0=v(*r)
        def f(p):
            q=(p-c0)/r0; k0=np.sqrt((q*q).sum(-1)); k1=np.sqrt(((q/r0)**2).sum(-1))+1e-6; return k0*(k0-1)/k1
        s.add(f,c,max(r)+1,mat,**k)
    def cap(s,a,b,r1,r2,mat,**k):
        a0=v(*a); d=v(*b)-a0; L=float(d@d)+1e-6
        def f(p):
            q=p-a0; t=np.clip((q@d)/L,0,1); return (np.sqrt(((q-t[...,None]*d)**2).sum(-1))-(r1+(r2-r1)*t))*.95
        s.add(f,tuple((a0+d/2).tolist()),np.sqrt(L)/2+max(r1,r2)+1,mat,**k)
    def box(s,c,h,mat,r=.6,**k):
        c0=v(*c); h0=v(*h)-r
        def f(p):
            q=np.abs(p-c0)-h0; return np.sqrt((np.maximum(q,0)**2).sum(-1))+np.minimum(q.max(-1),0)-r
        s.add(f,c,float(np.linalg.norm(h))+1,mat,**k)
    def poly(s,pts,z,t,mat,bev=2.,**k):
        """Platte in der xy-Ebene, Mitte bei z, halbe Dicke t, Kanten über bev angeschliffen"""
        P=np.array(pts,F); c=(P.min(0)+P.max(0))/2; r=float(np.linalg.norm(P-c,axis=1).max())+t+1
        sl=1/np.sqrt(1+(t/bev)**2)
        def f(p):
            x=p[...,:2]; d=np.full(x.shape[:-1],1e9,F); sg=np.ones(x.shape[:-1],F)
            for i in range(len(P)):
                a,b=P[i],P[i-1]; e=b-a; w=x-a; h=np.clip((w@e)/(e@e+1e-9),0,1); q=w-h[...,None]*e; d=np.minimum(d,(q*q).sum(-1))
                c1=x[...,1]>=a[1]; c2=x[...,1]<b[1]; c3=e[0]*w[...,1]>e[1]*w[...,0]
                sg=np.where((c1&c2&c3)|(~c1&~c2&~c3),-sg,sg)
            d=np.sqrt(d)*sg; hh=t*np.clip(-d/bev,0,1); return np.maximum(d,(np.abs(p[...,2]-z)-hh)*sl)*.9
        s.add(f,(float(c[0]),float(c[1]),z),r,mat,**k)
    # --- Zeichnen
    def render(s,yaw=0,pitch=0,w=None,h=None,origin=None,ss=2,pad=6,zoom=1.,light=(-.55,.75,.62),dither=.0):
        zoom=zoom*HD; pad=pad*HD
        C=rx(pitch)@ry(-yaw); S=[(lambda q,f=f:f(q/zoom)*zoom,C@R,C@t*zoom,c*zoom,r*zoom,m,(lambda q,p=p:p(q/zoom)) if p else None,m2) for f,R,t,c,r,m,p,m2 in s.p]
        X0=min(t[0]-r for _,_,t,_,r,*_ in S); X1=max(t[0]+r for _,_,t,_,r,*_ in S); Y0=min(t[1]-r for _,_,t,_,r,*_ in S); Y1=max(t[1]+r for _,_,t,_,r,*_ in S)
        X0=int(np.floor(X0))-pad; Y1=int(np.ceil(Y1))+pad; W=int(np.ceil(X1))+pad-X0; H=Y1-int(np.floor(Y0))+pad
        Z=np.full((H*ss,W*ss),-1e9,F); T=np.zeros((H*ss,W*ss),F); M=np.full((H*ss,W*ss),-1,np.int16); N=np.zeros((H*ss,W*ss,3),F)
        for f,R,t,c,r,m,pat,m2 in S:
            x0=max(0,int((t[0]-r-X0)*ss)); x1=min(W*ss,int((t[0]+r-X0)*ss)+2); y0=max(0,int((Y1-t[1]-r)*ss)); y1=min(H*ss,int((Y1-t[1]+r)*ss)+2)
            if x1<=x0 or y1<=y0: continue
            gx=(np.arange(x0,x1)+.5)/ss+X0; gy=Y1-(np.arange(y0,y1)+.5)/ss; xx,yy=np.meshgrid(gx.astype(F),gy.astype(F))
            P=np.stack([xx-t[0],yy-t[1],np.full_like(xx,r)],-1).reshape(-1,3); Q=P@R+c; D=(np.array([0,0,-1],F)@R); u=np.zeros(len(Q),F); act=np.arange(len(Q)); hit=np.zeros(len(Q),bool)
            for _ in range(48):
                d=f(Q[act]+u[act,None]*D); done=d<.04; hit[act[done]]=True; u[act]+=np.maximum(d,.04)*(~done); act=act[~done]; act=act[u[act]<2*r]
                if len(act)==0: break
            i=np.nonzero(hit)[0]
            if len(i)==0: continue
            q=Q[i]+u[i,None]*D; z=t[2]+r-u[i]; fy,fx=np.divmod(i,x1-x0); fy=fy+y0; fx=fx+x0; ok=z>Z[fy,fx]; i,q,z,fy,fx=i[ok],q[ok],z[ok],fy[ok],fx[ok]
            if len(i)==0: continue
            e=.12; n=np.zeros_like(q)
            for a in range(3):
                o=np.zeros(3,F); o[a]=e; n[:,a]=f(q+o)-f(q-o)
            n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-6; N[fy,fx]=n@R.T; Z[fy,fx]=z; mi=np.full(len(i),s.names.index(m),np.int16)
            if pat is not None: mi[pat(q)]=s.names.index(m2)
            M[fy,fx]=mi
        L=unit(light); n=N; diff=np.clip(n@L,-.4,1); hv=unit(L+v(0,0,1)); spec=np.clip(n@hv,0,1)**26; rim=np.clip(1-n[...,2],0,1)**2.2*np.clip(n@unit((.85,.05,-.3)),0,1)
        # Schlagschatten aus der Tiefe
        occ=np.zeros_like(Z)
        for k in np.arange(1,8,1/HD):
            dx,dy=int(k*HD*ss*3//4),int(k*HD*ss); q=np.full_like(Z,-1e9); q[dy:,dx:]=Z[:-dy,:-dx]; occ=np.maximum(occ,((q-Z>(k*.9+.8)*HD)&(q>-1e8))*(1-k/10))
        gl=np.array([s.mats[a][1] for a in s.names]+[0],F)[M]
        T=1.1+3.5*np.clip(diff,0,1)+.9*np.clip(diff+.4,0,.4)+rim*2.6+spec*gl*3.2-occ*1.7
        # Kanten der Platten glänzen, Fugen werden dunkel (Krümmung aus den Normalen)
        g=ss; kr=np.zeros_like(Z)
        for ax,ko,vz in((1,0,1),(0,1,-1)):
            a,b=np.roll(n,-g,ax),np.roll(n,g,ax); za,zb=np.roll(Z,-g,ax),np.roll(Z,g,ax); ok=(np.abs(za-Z)<1.6*HD)&(np.abs(zb-Z)<1.6*HD)&(Z>-1e8); kr+=np.where(ok,(a[...,ko]-b[...,ko])*vz,0)
        T+=np.clip(kr-.34,0,.8)*2.1-np.clip(-kr-.2,0,.8)*2.2
        # auf Pixelgröße verdichten
        out=np.zeros((H,W,4),np.uint8); bl=lambda a:a.reshape(H,ss,W,ss).transpose(0,2,1,3).reshape(H,W,ss*ss)
        Mb,Tb,Zb=bl(M),bl(T),bl(Z); nm=len(s.names); cnt=np.stack([(Mb==i).sum(-1) for i in range(nm)],-1).astype(F); cov=cnt.sum(-1)
        emi=np.array([s.mats[a][1]<0 for a in s.names]); w8=np.where(emi,2.4,1.); idx=(cnt*w8).argmax(-1); full=cov>=ss*ss/2
        sel=Mb==idx[...,None]; tone=(Tb*sel).sum(-1)/np.maximum(1,sel.sum(-1)); dep=np.where(Mb>=0,Zb,-1e9).max(-1)
        by=np.array([[0,2],[3,1]],F)/4-.375; tone+=np.tile(by,(H//2+1,W//2+1))[:H,:W]*dither
        D=np.where(full,dep,-1e9); edge=np.zeros((H,W),bool)
        for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)): 
            q=np.roll(D,(dy,dx),(0,1)); edge|=(q-D>2.3*HD)&(q>-1e8)
        tone=np.where(edge,np.minimum(tone-2.4,1.2),tone); ti=np.clip(np.round(tone*STUFEN),0,6*STUFEN).astype(int)
        R_=np.stack([ramp(s.mats[a][0],s.mats[a][1]>0) for a in s.names])
        for i,a in enumerate(s.names):
            if s.mats[a][1]<0: c=rgb(s.mats[a][0]); R_[i]=np.stack([c*.75,c*.85,c,c+(255-c)*.3,c+(255-c)*.5,c+(255-c)*.7,c+(255-c)*.85])
        R7=R_; g=np.arange(6*STUFEN+1)/STUFEN; lo=np.minimum(g.astype(int),5); R_=R7[:,lo]+(R7[:,lo+1]-R7[:,lo])*(g-lo)[None,:,None]
        col=R_[idx,ti]; eg=emi[idx]&full
        # Leuchten färbt die Nachbarn
        gw=np.zeros((H,W),F); gc=np.zeros((H,W,3),F)
        for dy in range(-2*HD,2*HD+1):
            for dx in range(-2*HD,2*HD+1):
                k=.34/(1+(dx*dx+dy*dy)/HD**2)
                if dy or dx: e2=np.roll(eg,(dy,dx),(0,1)); c2=np.roll(np.where(eg[...,None],R_[idx,2*STUFEN],0),(dy,dx),(0,1)); up=e2&(k>gw); gw=np.where(up,k,gw); gc=np.where(up[...,None],c2,gc)
        gq=gw[...,None]*(~eg)[...,None]; col=col*(1-gq)+gc*gq
        out[...,:3]=np.clip(col,0,255); out[...,3]=full*255
        ol=np.zeros((H,W),bool); oc=np.zeros((H,W,3),F)
        for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)):
            q=np.roll(full,(dy,dx),(0,1))&~full; oc=np.where((q&~ol)[...,None],np.roll(R_[idx,0]*.55,(dy,dx),(0,1)),oc); ol|=q
        out[ol,:3]=oc[ol]; out[ol,3]=255
        im=Image.fromarray(out,'RGBA'); im.info['o']=(-X0,Y1); return im
def stufe(x,a,b,c,d=0,schlaff=0):
    """Pose zwischen ausgeholt (-1), Ruhe (0) und zugeschlagen (1); schlaff mischt zur betäubten Haltung d"""
    return float(np.interp(x,(-1,0,1),(a,b,c)))*(1-schlaff)+d*schlaff
def frame(A,B,fwd):
    """Knochenrahmen: Ursprung A, -y zeigt nach B, x nach vorn"""
    A,B=np.asarray(A,F),np.asarray(B,F); y=unit(A-B); x=np.asarray(fwd,F); x=unit(x-y*(x@y)); z=np.cross(x,y); return np.stack([x,y,z],1)
