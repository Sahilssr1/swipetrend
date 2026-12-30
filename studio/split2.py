"""Second-generation indoor unit: real construction gaps, moulded-ABS surface, recessed intake."""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import lib; from lib import *
lib.HERE=os.path.dirname(os.path.abspath(__file__)); HERE=lib.HERE
def tactile(m,scale=1500,strength=.05,rvar=.06):
    """fine moulding texture plus slow roughness drift, so highlights break up like real plastic"""
    nt=m.node_tree; b=nt.nodes['Principled BSDF']; 
    if nt.nodes.get('tact'): return m
    c=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.name='tact'; n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=3
    w=nt.nodes.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=5.5; w.inputs['Detail'].default_value=2
    mx=nt.nodes.new('ShaderNodeMath'); mx.operation='MULTIPLY_ADD'; mx.inputs[1].default_value=.6; 
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=strength; bp.inputs['Distance'].default_value=.0004
    b2=nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.10; b2.inputs['Distance'].default_value=.0016
    r=nt.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=b.inputs['Roughness'].default_value-rvar; r.inputs['To Max'].default_value=b.inputs['Roughness'].default_value+rvar
    r.inputs['From Min'].default_value=.3; r.inputs['From Max'].default_value=.7
    for t in (n,w): nt.links.new(c.outputs['Object'],t.inputs['Vector'])
    nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(w.outputs[0],b2.inputs['Height']); nt.links.new(b2.outputs[0],bp.inputs['Normal']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    nt.links.new(w.outputs[0],r.inputs['Value']); nt.links.new(r.outputs[0],b.inputs['Roughness']); return m
def fin2():
    F=finishes()
    b=F['white'].node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.80,.805,.795,1); b.inputs['Roughness'].default_value=.36; b.inputs['Coat Weight'].default_value=.22; b.inputs['Coat Roughness'].default_value=.18
    b.inputs['Subsurface Weight'].default_value=.06; b.inputs['Subsurface Radius'].default_value=(.004,.004,.003); b.inputs['Subsurface Scale'].default_value=.4
    tactile(F['white']); tactile(F['grey'],2200,.04,.05); tactile(F['marble'],1,.0,.03); return F
def split2(W,H,D,fin='white',open_=34,digits=None,tact=True):
    W,H,D=W/1e3,H/1e3,D/1e3; F=FIN; f=F[fin]
    dark=mat('cavity',(.018,.019,.020),.55); vane=mat('vane',(.035,.036,.038),.42)
    base=f if fin=='white' else mat('base_'+fin,{'grey':(.075,.078,.084),'silver':(.40,.41,.42),'marble':(.74,.74,.73)}[fin],.38,.35 if fin!='marble' else 0,.15)
    trim=mat('trim',(.62,.63,.65),.24,1); shell=mat('innershell',(.50,.51,.51),.5) if fin in('white','marble') else base
    root=bpy.data.objects.new('split',None); bpy.context.collection.objects.link(root)
    top=bez((.46*D,H),(.82*D,H),(.985*D,.965*H),(.99*D,.72*H),22); fr=bez((.99*D,.72*H),(.995*D,.56*H),(.98*D,.41*H),(.93*D,.285*H),16)[1:]
    skin=top+fr; low=bez((.921*D,.266*H),(.855*D,.105*H),(.67*D,.004),(.43*D,.002),20)
    ins=offset(skin,.009); x0,x1=-W/2,W/2; e=.026; g=.007
    # chassis stands off the wall on a mounting plate
    box('plate',x0+.05,x1-.05,0,g+.002,.03,H-.03,dark,root,0)
    well=[(g,0),(g,H-.004),(.07*D,H-.004),(.07*D,H-.020),(.40*D,H-.020),(.40*D,H-.004),(.45*D,H-.004)]
    body=well+ins[2:]+[(.62*D,.37*H),(.36*D,.14*H),(.39*D,.002)]
    extrude('body',body,x0+.004,x1-.004,base,root,.0012,2)
    cap=[(g,0),(g,H-.005),(.45*D,H-.005)]+ins[2:]+offset(low,.006)
    for a,b in ((x0+.0025,x0+e),(x1-e,x1-.0025)): extrude('cap',cap,a,b,base,root,.0035,4)
    # intake louvres sit inside the well
    for i in range(11):
        d=.085*D+i*.028*D; box('slat',x0+.03,x1-.03,d,d+.0022,H-.017,H-.0045,base,root,.0006,2)
    for i in range(9):
        x=x0+.06+(W-.12)*i/8; box('slat',x-.0012,x+.0012,.075*D,.395*D,H-.016,H-.006,base,root,0)
    panel('liner',[(.915*D,.274*H),(.62*D,.362*H),(.365*D,.138*H),(.395*D,.004)],x0+e,x1-e,.001,dark,root,0)
    panel('front',skin,x0,x1,.0062,f,root,.0026,uvw=1.05)
    q=fr[-1]; extrude('accent',[(q[0]-.0075,q[1]-.0008),(q[0]-.0004,q[1]-.0008),(q[0]-.0018,q[1]-.0040),(q[0]-.0088,q[1]-.0040)],x0+.003,x1-.003,trim,root,.0007,2)
    n=int(W/.052)
    for i in range(n):
        x=x0+e+.022+(W-2*e-.044)*i/(n-1); o=extrude('vane',bez((.76*D,.25*H),(.74*D,.17*H),(.64*D,.11*H),(.50*D,.10*H),6)+[(.45*D,.14*H),(.60*D,.30*H)],-.0011,.0011,vane,root,.0005,2); o.location=(x,0,0); o.rotation_euler=(0,0,math.radians(9))
    # rear guide louvre, half in shadow
    ip=panel('inner',bez((.80*D,.225*H),(.76*D,.145*H),(.66*D,.085*H),(.52*D,.078*H),12),x0+e+.006,x1-e-.006,.0032,shell,root,.0013)
    pv=(.51*D,.034*H); flap=panel('flap',[(d-pv[0],z-pv[1]) for d,z in low],x0+e+.0025,x1-e-.0025,.0058,f,root,.0026,uvw=1.05)
    flap.location=(0,-pv[0],pv[1]); flap.rotation_euler=(math.radians(open_),0,0)
    for i in range(5):
        x=x0+.12+(W-.24)*i/4; rib=extrude('flaprib',[(low[4][0]-pv[0]-.006,low[4][1]-pv[1]+.004),(low[14][0]-pv[0],low[14][1]-pv[1]+.005),(low[14][0]-pv[0],low[14][1]-pv[1]+.012),(low[8][0]-pv[0]-.006,low[8][1]-pv[1]+.014)],x-.0012,x+.0012,shell,flap,0)
    # infrared window and status light at the lower right of the panel
    i=len(top)+11; p=skin[i]; gl=mat('gloss',(.015,.016,.018),.06,0,1)
    s=prism('sensor',[(x*.9,z*.9) for x,z in rounded_rect(.030,.0085,.0042)],-.0006,.0008,gl,root,.0003); s.location=(x1-.065,-p[0],p[1]); s.rotation_euler=(math.radians(-7),0,0)
    if digits: text(digits,.028,x1-.115,skin[len(top)-1][0]+.0007,.60*H,mat('digits2',(1,1,1),.5,emit=(.72,.88,1) if fin!='white' else (.42,.62,.76),es=3 if fin!='white' else 1.1),root)
    return root
