"""Room and rooftop scenes with units from the 2026 catalogues in place of the generic ones."""
import sys,os; SRC2=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,SRC2)
import bodies as BD
from bodies import *
import scenes as scenes2, scenes_outdoor as scenes3
def izen(): scenes2.split=lambda *a,**k: BD.wall(1050,294,255,'band_izen'); scenes2.day()
def yoshi(): scenes2.split=lambda *a,**k: BD.wall(1050,294,255,'band_yoshi'); scenes2.night()
def maxroof(): scenes3.outdoor=lambda *a,**k: BD.vrf(975); scenes3.fixings=lambda *a,**k: None; scenes3.roof3()
S4=dict(izen=izen,yoshi=yoshi,maxroof=maxroof)
if __name__=='__main__':
    n,w,h,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); reset(); lib.finishes(); BD.mm('steel'); S4[n](); lib.HERE=SRC2; render('room-'+n+('' if w>1000 else '-t'),w,h,sm); print('DONE',n)
