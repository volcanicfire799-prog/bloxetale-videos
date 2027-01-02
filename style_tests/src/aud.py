import numpy as np,soundfile as sf
from scipy.signal import butter,lfilter,resample_poly
R=48000;N=R*10;rg=np.random.default_rng(4);T=np.arange(N)/R
def bp(x,a,b):
    B,A=butter(2,[a/(R/2),b/(R/2)],'band');return lfilter(B,A,x)
def put(m,x,t,g=1):
    i=int(t*R);e=min(N,i+len(x));m[i:e]+=x[:e-i]*g
def tt(d):return np.arange(int(d*R))/R
def pop(f=420,d=.13):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.6*t/d))/R)*np.exp(-t*26)
def whoosh(d=.3):t=tt(d);return bp(rg.normal(size=len(t)),500,3500)*np.sin(np.pi*t/d)**2
def thud():t=tt(.25);return np.sin(2*np.pi*(95*t-90*t*t))*np.exp(-t*18)
def caw(f=620,d=.3):
    t=tt(d);p=np.cumsum(f*(1+.18*np.sin(np.pi*t/d)))/R;x=sum(np.sin(2*np.pi*p*k)/k for k in range(1,9));x=x*(.6+.4*np.sign(np.sin(2*np.pi*55*t)))+.5*rg.normal(size=len(t));return bp(x,700,3600)*np.sin(np.pi*t/d)**.6
def baa(f=330,d=.6):
    t=tt(d);p=np.cumsum(f*(1+.04*np.sin(2*np.pi*9*t)-.1*t/d))/R;x=sum(np.sin(2*np.pi*p*k)/k**.7 for k in range(1,14))*(.55+.45*np.sin(2*np.pi*9*t));e=np.minimum(1,t/.05)*np.minimum(1,(d-t)/.15);return (bp(x,500,1300)+.5*bp(x,1700,2700))*e
def pluck(f,d=.45):t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*9)
def ding():t=tt(.5);return (np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t*9)
def buzz():t=tt(.2);return np.sign(np.sin(2*np.pi*150*t))*np.exp(-t*9)
def scr():t=tt(.16);return bp(rg.normal(size=len(t)),1800,6000)*np.exp(-t*12)
H=lambda m:440*2**((m-69)/12)
def music(ch,bpm,mode):
    m=np.zeros(N);b=60/bpm;i=0;t=0
    while t<10:
        c=ch[int(t//(4*b))%len(ch)]
        if mode=='a':
            if i%8 in(0,3,4,6):put(m,pluck(H(c[0]-12),.5),t,.9)
            if i%2==0 or i%8==5:put(m,pluck(H(c[[0,2,1,2][i%4]]+12),.35),t,.4)
        else:
            if i%4==0:put(m,pluck(H(c[0]-12),.3),t,.9)
            if i%4==2:
                for n in c:put(m,pluck(H(n),.2),t,.33)
        t+=b/2;i+=1
    return m
def mix(name,fx,mu,mg):
    v,sr=sf.read(f'vo_{name}.wav');v=resample_poly(v,2,1);V=np.zeros(N);V[:min(N,len(v))]=v[:N];V/=abs(V).max()
    env=np.convolve(abs(V),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env*9,0,1)
    x=V*.85+fx*(1-.35*np.clip(env*9,0,1))+mu/abs(mu).max()*mg*duck
    f=int(.12*R);x[-f:]*=np.linspace(1,0,f);sf.write(name+'.wav',np.tanh(x*1.05),R)
n=lambda x:x/abs(x).max()
# A
C=[0,1.95,4.85,6.75,8.75];fx=np.zeros(N);sea=n(bp(rg.normal(size=N),150,1400))*(.5+.5*np.sin(T*1.7))*.14;cu=(T<C[2])|(T>C[3]);sea*=np.convolve(cu,np.ones(1500)/1500,'same');fx+=sea
for t in(.7,2.4,7.2):cr=tt(.4);put(fx,n(bp(np.sign(np.sin(2*np.pi*np.cumsum(70+50*cr)/R)),300,1500))*np.sin(np.pi*cr/.4),t,.07)
put(fx,n(whoosh(.35)),.22,.2);put(fx,pop(300),1.25,.3)
for t in C[1:]:put(fx,n(whoosh(.22)),t-.1,.16)
put(fx,n(thud()),2.3,.4);put(fx,pop(520),3.55,.28)
for a,b in((.15,.5),(.75,1.15)):put(fx,pop(),C[2]+a+.04,.35);put(fx,n(scr()),C[2]+b,.25);put(fx,n(scr()),C[2]+b+.13,.25);put(fx,buzz(),C[2]+b+.13,.07)
put(fx,n(whoosh(.3)),C[3],.2);put(fx,thud(),C[3]+.28,.3);put(fx,n(caw()),C[3]+1.0,.16);put(fx,n(caw(560,.24)),C[3]+1.5,.16);put(fx,pop(600),C[3]+.8,.25);put(fx,pop(700),C[3]+1.15,.25)
for i in range(9):put(fx,pop(900,.05),8.95+i*.1,.14)
put(fx,n(caw(500,.35)),9.3,.13);mix('a',fx,music([(57,60,64),(53,57,60),(55,59,62),(52,56,59)],104,'a'),.17)
# B
C=[0,3.68,5.38,8.0];fx=np.zeros(N)
for i in range(5):put(fx,thud(),.05+i*.14,.16)
t=tt(1.0);put(fx,np.sin(2*np.pi*np.cumsum(180+380*t**2+20*np.sin(50*t))/R)*t,1.55,.12)
put(fx,n(pop(330,.2)),2.55,.6);put(fx,n(whoosh(.3)),2.55,.2);put(fx,n(baa()),2.72,.2)
for t in C[1:]:put(fx,n(whoosh(.22)),t-.1,.18)
put(fx,pop(500),C[1]+.12,.3)
for i in range(13):put(fx,pop(1300,.025),C[1]+.22+i*.053,.12)
put(fx,n(scr()),C[1]+.8,.18)
for a,f in((.05,360),(.22,520),(.3,420),(.57,300),(1.25,520)):put(fx,pop(f),C[2]+a+.03,.33)
put(fx,ding(),C[2]+1.6,.16);put(fx,pop(260,.2),C[2]+1.57,.4)
g=tt(.6);put(fx,np.sin(2*np.pi*np.cumsum(260+300*g)/R)*np.sin(np.pi*g/.6),8.42,.1);put(fx,n(baa(300,.62)),9.14,.34)
mu=music([(60,64,67),(57,60,64),(65,69,72),(55,59,62)],132,'b');mu[int(8.05*R):int(8.05*R)+R//50]*=.5;mu[int(8.07*R):]=0
mix('b',fx,mu,.13)
