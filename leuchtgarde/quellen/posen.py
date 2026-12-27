"""Bewegungsabläufe: wenige Schlüsselposen je Figur, Zwischenbilder werden gemischt."""
import numpy as np
from heroes import POSE
S,C=np.sin,np.cos
def mix(a,b,t):
    if isinstance(a,(tuple,list)): return [mix(x,y,t) for x,y in zip(a,b)]
    return a+(b-a)*t
BASE=dict(lean=0,tw=0,hp=0,hy=0,roll=0,turn=0,cloth=(1.,.2),feet=(0,0))
def full(p): return {**BASE,**p}
def blend(a,b,t):
    a,b=full(a),full(b); r={k:mix(a[k],b[k],t) for k in b if k in a and k not in('two','air')}
    if b.get('two') or a.get('two'): r['two']=1
    return r
W0=[(-.5,.2,.5),(.6,.2,.9)]; LU=[(-.95,.12,.1),(1.1,.12,1.1)]; UP=[(-.6,.2,.2),(.6,.2,.6)]; SL=[(-.75,.2,.55),(1.25,.2,1.6)]; JU=[(-.1,.2,1.3),(1.1,.2,1.6)]; FA=[(-.55,.2,.6),(.75,.2,.8)]
f_=(-.9,.5,.5,.3)
# je Angriff: ausholen, treffen
ATT={
 'kaya':dict(a=[dict(legs=W0,arms=[(-1.3,.4,.3,.2),(.9,.4,.8,.1)],lean=0,tw=-.7,w=[(-1.6,0),(-34,14,0),(0,-6,0)]),POSE['kaya'][1]],
  b=[dict(legs=SL,arms=[(-.4,.4,.2,.2),(.8,.4,.8,.1)],lean=.35,tw=-.3,w=[(-.5,0),(-16,-26,6),(-8,-4,0)]),dict(legs=UP,arms=[(2.3,.15,.2,.1),f_],lean=.05,tw=.6,w=[(2.3,0),(34,36,2),(4,10,0)],cloth=(1.3,.2))],
  c=[dict(legs=UP,arms=[(2.9,.2,.3,.1),(1,.4,.6,.1)],lean=-.2,tw=-.2,w=[(3.3,0),(-30,26,0),(0,12,0)]),dict(legs=SL,arms=[(1.05,.1,.1,.1),f_],lean=.7,tw=.5,w=[(1.1,0),(42,-26,2),(10,16,0)],cloth=(1.9,.15))],
  l=[POSE['kaya'][2],dict(legs=FA,arms=[(.95,.15,.1,.1),f_],lean=.4,tw=.4,w=[(.8,0),(34,-32,2),(8,8,0)],cloth=(2.3,.15))]),
 'ren':dict(a=[dict(legs=W0,arms=[(-1.2,.5,.4,.2),(1,.3,.6,0)],lean=.1,tw=-.7,w=[(-1.9,.1),(1.9,.1)]),dict(legs=LU,arms=[(1.45,.1,.1,.1),(-1.1,.5,.2,.3)],lean=.5,tw=.8,w=[(1.5,0),(-1.4,.1)],cloth=(1.5,.12),feet=(-.4,0))],
  b=[dict(legs=UP,arms=[(1.2,.2,.2,.1),(-1.2,.5,.4,.2)],lean=.3,tw=.6,w=[(1.3,0),(-1.8,.1)]),dict(legs=LU,arms=[(-.9,.5,.2,.3),(1.55,.1,.1,0)],lean=.5,tw=-.5,w=[(-1.3,0),(1.6,0)],cloth=(1.6,.1),feet=(-.4,0))],
  c=[dict(legs=UP,arms=[(2.7,.3,.4,.1),(2.7,.3,.4,.1)],lean=-.25,w=[(3.7,.1),(3.6,.1)]),dict(legs=SL,arms=[(1.15,.2,.1,0),(1.3,.2,.1,0)],lean=.7,tw=.1,w=[(.95,0),(1.25,0)],cloth=(1.9,.12))],
  l=[POSE['ren'][2],dict(legs=FA,arms=[(1.1,.3,.1,.1),(1.6,.3,.1,.1)],lean=.45,tw=.2,w=[(.7,0),(1.2,0)],cloth=(2.3,.15))]),
 'mika':dict(a=[dict(legs=W0,arms=[(-1.3,.3,1.3,.1),(1.2,.2,.3,.1)],lean=.05,tw=-.8,w=(1.55,0)),POSE['mika'][1]],
  b=[dict(legs=SL,arms=[(-1.0,.3,1.2,.1),(1.2,.2,.3,.1)],lean=.3,tw=-.7,w=(1.9,0)),dict(legs=LU,arms=[(2.0,.1,.05,0),(-.9,.5,.8,.2)],lean=.25,tw=.75,w=(2.0,0),cloth=(1.4,.12),feet=(-.4,0))],
  c=[dict(legs=UP,arms=[(2.8,.2,.4,.1),(1,.4,.6,.1)],lean=-.25,tw=-.2,w=(3.7,0)),dict(legs=SL,arms=[(1.15,.1,.05,.1),f_],lean=.65,tw=.6,w=(1.15,0),cloth=(1.9,.12))],
  l=[POSE['mika'][2],dict(legs=FA,arms=[(.95,.15,.1,.1),f_],lean=.35,tw=.4,w=(.65,0),cloth=(2.4,.15))]),
 'bero':dict(a=[dict(legs=W0,arms=[(-.4,.5,.6,-.2),(.3,.3,.9,-.5)],lean=.1,tw=-.7,w=(-1.8,0),two=1),dict(legs=LU,arms=[(1.4,.1,.1,-.15),(1.5,.2,.1,-.35)],lean=.55,tw=.4,w=(1.55,0),two=1,cloth=(1.5,.1),feet=(-.35,0))],
  b=[dict(legs=SL,arms=[(.2,.2,.3,-.1),(.5,.3,.3,-.3)],lean=.5,tw=-.1,w=(.1,0),two=1),dict(legs=UP,arms=[(2.2,.1,.1,-.15),(2.3,.2,.1,-.35)],lean=-.05,tw=.2,w=(2.4,0),two=1,cloth=(1.1,.2))],
  c=[{**POSE['bero'][2],'legs':UP},dict(legs=SL,arms=[(1.0,.1,.1,-.15),(1.1,.2,.1,-.35)],lean=.75,tw=.1,w=(.95,0),two=1,cloth=(2.,.1))],
  l=[POSE['bero'][2],dict(legs=FA,arms=[(1.0,.1,.1,-.15),(1.1,.2,.1,-.35)],lean=.5,tw=.1,w=(.8,0),two=1,cloth=(2.4,.1))]),
 'suri':dict(a=[dict(legs=W0,arms=[(-1.,.4,.4,.3),(1.3,.4,.3,.1)],lean=.1,tw=-.7,w=(-1.2,0)),dict(legs=LU,arms=[(1.45,.2,.1,.1),(-.9,.6,.4,.4)],lean=.45,tw=.7,w=(1.45,.1),cloth=(1.6,.12),feet=(-.4,0))],
  b=[dict(legs=SL,arms=[(.2,.3,.3,.2),(-.8,.6,.4,.4)],lean=.4,tw=.2,w=(.4,0)),dict(legs=UP,arms=[(2.2,.2,.2,.1),(-.9,.6,.4,.4)],lean=0,tw=.5,w=(2.7,.1),cloth=(1.2,.2))],
  c=[dict(legs=UP,arms=[(2.8,.2,.3,.1),(-.6,.6,.4,.4)],lean=-.2,tw=-.1,w=(4.3,0)),dict(legs=SL,arms=[(1.1,.15,.1,.1),(-1.2,.6,.3,.4)],lean=.65,tw=.5,w=(1.0,0),cloth=(1.9,.12))],
  l=[dict(legs=FA,arms=[(2.4,.3,.2,.2),(-1.2,.7,.2,.5)],lean=.1,w=(3.9,.1),cloth=(2.2,.15)),dict(legs=[(-1.1,.3,.5),(1.35,.3,.7)],arms=[(1.4,.3,.2,.2),(-1.4,.7,.2,.5)],lean=.4,tw=.3,w=(1.0,.15),cloth=(2.3,.15))]),
}
def ablauf(k,ref=None):
    """Liefert {Name: [(Pose, steht am Boden), ...]}"""
    r=ref or k; g=full(POSE[r][0]); A=ATT[r]; out={}
    arm=lambda p,a,b:[[p[0][0]+a,*p[0][1:]],[p[1][0]+b,*p[1][1:]]]
    out['idle']=[({**g,'lean':g['lean']+.03*S(t),'arms':arm(g['arms'],.05*S(t+.6),-.05*S(t+.6)),'cloth':(g['cloth'][0]+.12*S(t),g['cloth'][1]+.06*C(t))},1) for t in np.arange(6)*np.pi/3]
    run=[]
    for i in range(8):
        t=i*np.pi/4; q=lambda o:(.12+.98*S(t+o),.07,.3+1.25*max(0,C(t+o)))
        L=[q(0),q(np.pi)]; run.append(({**g,'legs':L,'lean':.5,'tw':.25*S(t+np.pi),'hp':-.05,'arms':arm(g['arms'],-.45*S(t),.35*S(t)),'cloth':(1.45+.12*S(2*t),.22+.05*C(2*t)),'feet':(-.5*max(0,-S(t)),-.5*max(0,S(t)))},1))
    out['run']=run
    out['jump']=[({**g,'legs':JU,'lean':.25,'cloth':(.7,.2),'feet':(-.7,-.3)},0)]; out['fall']=[({**g,'legs':FA,'lean':.1,'cloth':(2.3,.2),'feet':(-.6,-.3)},0)]
    out['dash']=[({**g,'legs':LU,'lean':.85,'hp':.2,'cloth':(1.55,.06),'feet':(-.6,0)},1)]
    for n in 'abc': w,h=A[n]; out[n]=[(w,1),(blend(w,h,.6),1),(h,1),(blend(h,g,.5),1)]
    w,h=A['l']; out['l']=[(w,0),(blend(w,h,.6),0),(h,0)]
    out['hurt']=[({**g,'legs':[(.35,.2,.35),(.75,.2,.5)],'arms':[(1.2,.5,.4,.3),(1.4,.6,.4,.3)],'lean':-.45,'hp':.3,'cloth':(.4,.3)},1)]
    out['ko']=[({**g,'legs':[(.15,.2,.2),(.4,.3,.6)],'arms':[(2.2,.5,.3,.3),(.4,.6,.4,.3)],'lean':-.05,'roll':1.42,'cloth':(.05,.05)},2)]
    out['win']=[({**blend(A['c'][0],g,.12),'legs':[(-.2,.18,.05),(.25,.18,.1)],'lean':-.06,'hp':0,'cloth':(1.0+.12*S(t),.25)},1) for t in (0,1.6,3.1,4.7)]
    return out
