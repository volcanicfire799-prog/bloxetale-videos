"""Music + sound effects, all synthesised, mixed under the voice -> audio/mix.wav. Needs audio/fx.json (from render.js cues)."""
import json,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d as uf
from pathlib import Path
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100; TL=json.loads(Path('web/timeline.js').read_text()[11:-2]); L=TL['lines']; T=TL['total']; N=int((T+1)*SR); R=np.random.default_rng(7)
t_=lambda d:np.arange(int(d*SR))/SR
def filt(x,lo=None,hi=None):
    if lo and hi: return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
    return sosfilt(butter(2,lo or hi,'high' if lo else 'low',fs=SR,output='sos'),x)
noise=lambda d:R.standard_normal(int(d*SR)); sw=lambda f0,f1,d:np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t_(d)/d))/SR)
dec=lambda d,k:np.exp(-t_(d)*k); mid=lambda m:440*2**((m-69)/12)
def env(x,a=.01,r=.05):
    a=int(a*SR);r=int(r*SR); x=x.copy(); x[:a]*=np.linspace(0,1,a); x[-r:]*=np.linspace(1,0,r); return x
# ---- sound effects ----
def add(n,*p):
    o=np.zeros(int(n*SR))
    for at,x in p: i=int(at*SR); m=min(len(x),len(o)-i); o[i:i+m]+=x[:m]
    return o
bell=lambda f,d=1.,k=4:sum(a*np.sin(2*np.pi*f*h*t_(d))*dec(d,k*h**.5) for h,a in [(1,1),(2.01,.5),(3.02,.25),(5.4,.12)])
thump=lambda f=60,d=.6,k=8:sw(f*2.4,f,d)*dec(d,k)
wsh=lambda d=.4,lo=400,hi=3500:filt(noise(d),lo,hi)*np.sin(np.pi*t_(d)/d)**2
rv0=np.random.default_rng(3).standard_normal(int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.2); rv0/=np.sqrt((rv0**2).sum())
rev1=lambda x:np.pad(x,(0,SR))+.6*fftconvolve(np.pad(x,(0,SR)),rv0)[:len(x)+SR]
def S():
    s={}
    s['tick']=filt(noise(.04),1800,6000)*dec(.04,120)+.5*np.sin(2*np.pi*1500*t_(.04))*dec(.04,110)
    s['pop']=env(sw(320,980,.1)*dec(.1,16),.003,.02); s['ding']=bell(1046,1.2,4)+add(1.2,(.02,bell(1568,1.1,5)*.5)); s['click']=filt(noise(.05),900,5000)*dec(.05,90)
    s['whoosh']=wsh(.5); s['rewind']=env(sw(1400,220,2.6)*(.6+.4*np.sin(2*np.pi*17*t_(2.6))),.1,.3)*.35+wsh(2.6,300,2500)*.5
    s['whistle']=env(sw(1500,260,1.3)*(1+.12*np.sin(2*np.pi*7*t_(1.3))),.03,.2)*.5
    s['slam']=thump(48,.9,6)+filt(noise(.9),80,1800)*dec(.9,9)*.5; s['boom']=thump(42,1.4,3.6)+filt(noise(1.4),40,300)*dec(1.4,4)*.5
    s['crackle']=filt(noise(.35)*(R.random(int(.35*SR))>.93),900,4200)*1.6; s['trap']=add(.5,(0,filt(noise(.12),200,1600)*dec(.12,30)),(.1,thump(90,.35,14)))
    s['wrong']=env(np.sign(np.sin(2*np.pi*156*t_(.28)))*.25+np.sign(np.sin(2*np.pi*147*t_(.28)))*.25,.01,.06); s['correct']=add(.9,(0,bell(784,.5,7)),(.11,bell(1046,.5,7)),(.22,bell(1318,.6,6)))*.8
    s['sink']=env(filt(noise(.8),80,500)*(1+np.sin(2*np.pi*9*t_(.8))),.05,.3); s['bubble']=add(.6,*[(i*.09,env(sw(260+90*i,620+110*i,.08),.004,.03)) for i in range(5)])*.6
    s['gasp']=wsh(.42,900,4200)*.8; s['breath']=add(1.3,(0,wsh(.6,300,1500)),(.65,wsh(.65,200,1000)*.8)); s['growl']=env(filt(np.sign(np.sin(2*np.pi*np.cumsum(58+9*np.sin(2*np.pi*5*t_(1.5)))/SR))*(1+.5*noise(1.5)),60,520),.2,.5)*.7
    s['roar']=env(filt(np.sign(np.sin(2*np.pi*np.cumsum(95*np.exp(-t_(1.8)*.5)+14*np.sin(2*np.pi*23*t_(1.8)))/SR))+noise(1.8)*1.3,90,1900),.12,.7); s['match']=add(.9,(0,filt(noise(.35),1800,8000)*dec(.35,7)),(.1,filt(noise(.8),200,1200)*dec(.8,4)*.5)); s['step']=thump(75,.25,20)+filt(noise(.25),300,1600)*dec(.25,45)*.3
    s['run']=add(1.6,*[(i*.13,thump(95,.12,30)*.6+filt(noise(.12),500,2400)*dec(.12,50)*.3) for i in range(12)]); s['gallop']=add(2.2,*[(i*.42+j,thump(64,.2,18)) for i in range(5) for j in (0,.1,.2)]); s['snort']=filt(noise(.55),150,1300)*dec(.55,6)
    s['bell']=add(1.4,(0,bell(620,1.2,3)),(.22,bell(620,1.2,3))); s['sparkle']=add(1.,*[(i*.06,bell(1568*2**([0,4,7,12,16][i]/12),.5,8)*.4) for i in range(5)]); s['flap']=add(.3,(0,wsh(.14,200,1800)),(.13,wsh(.14,200,1500)*.8))
    s['creak']=env(filt(np.sign(np.sin(2*np.pi*np.cumsum(120+70*np.sin(2*np.pi*.9*t_(1.2))+14*np.sin(2*np.pi*13*t_(1.2)))/SR)),400,2200),.1,.3)*.35; s['crack']=add(.9,(0,filt(noise(.06),600,9000)*dec(.06,50)*1.6),(.05,filt(noise(.5)*(R.random(int(.5*SR))>.985),700,7000)*3),(0,thump(70,.4,10)*.7)); s['splash']=filt(noise(1.4),300,5200)*dec(1.4,3.4)+thump(60,1.4,8)*.7
    s['drum']=filt(noise(1.1),150,2600)*(.4+.6*(np.sin(2*np.pi*17*t_(1.1))>0))*np.linspace(.2,1,int(1.1*SR))*.6; s['fanfare']=add(1.4,*[(a,env(sum(np.sin(2*np.pi*mid(m)*h*t_(d))/h for h in (1,2,3,4)),.01,.12)*.4) for a,m,d in [(0,67,.13),(.15,67,.13),(.3,67,.13),(.45,72,.7),(.45,76,.7),(.45,79,.7)]])
    s['wind']=env(filt(noise(4),150,700)*(1+.6*np.sin(2*np.pi*.4*t_(4))),1,1.6)*.9; s['sand']=filt(noise(1.6),2500,8000)*np.sin(np.pi*t_(1.6)/1.6)*.35; s['glass']=add(1.3,(0,bell(2093,1.2,4)*.6),(.07,bell(2793,1.1,5)*.4),(.16,bell(3136,1,5)*.3)); s['roll']=env(filt(noise(1.9),300,1800)*(1+.8*np.sin(2*np.pi*6*t_(1.9))),.1,.4)*.3
    s['fire']=filt(noise(3)*(R.random(3*SR)>.9985),300,5000)*5+env(filt(noise(3),80,350),.5,1)*.25; s['stomp']=thump(34,1.1,5)*1.5+filt(noise(1.1),30,160)*dec(1.1,6); s['snap']=add(.4,(0,filt(noise(.05),700,7000)*dec(.05,60)*1.8),(0,thump(110,.3,16))); s['sniff']=add(1.3,*[(i*.42,wsh(.3,500,3200)) for i in range(3)])*.8; s['throw']=wsh(.7,700,5000)
    s['hum']=env(np.sin(2*np.pi*60*t_(5))+.5*np.sin(2*np.pi*120.4*t_(5))+.2*np.sin(2*np.pi*181*t_(5)),1.2,1.5)*.35; s['knock']=thump(210,.14,34)+filt(noise(.14),700,3000)*dec(.14,80)*.5; s['reveal']=add(2.2,*[(i*.1,bell(mid([60,64,67,72,76,79][i]),1.6,2.6)*.45) for i in range(6)]); s['shutter']=add(.25,(0,filt(noise(.03),1500,8000)*dec(.03,80)),(.07,filt(noise(.05),900,6000)*dec(.05,60)),(0,bell(880,.25,10)*.4))
    s['hum2']=env(sw(70,210,3)+.5*sw(140,420,3)+.3*sw(210,630,3),1.6,.2)*.6; s['bigdoor']=add(1.8,(0,thump(40,1.6,3)*1.3),(0,filt(noise(1.6),60,900)*dec(1.6,3))); s['sun']=add(4,*[(i*.04,env(sum(np.sin(2*np.pi*mid(m)*(1+.002*j)*t_(3.6)) for j in (-1,0,1)),.5,2)*.18) for i,m in enumerate([48,55,60,64,67,72,76])])
    s['cheer']=env(sum(filt(noise(3.6),f*.8,f*1.25)*(1+.5*np.sin(2*np.pi*(3+i*.7)*t_(3.6)+i)) for i,f in enumerate([500,800,1200,1900,2800])),.3,1.4)*.8; s['calm']=add(3,*[(i*.35,bell(mid(m),1.6,2.4)*.3) for i,m in enumerate([72,76,79,83])]); s['flicker']=add(.9,*[(a,env(np.sign(np.sin(2*np.pi*100*t_(.07)))*.5+filt(noise(.07),1500,7000)*.5,.004,.02)) for a in (0,.12,.2,.4,.62,.7)]); s['off']=env(sw(900,40,.35)*dec(.35,6),.003,.05)
    s['door']=add(.7,(0,filt(noise(.55),120,900)*np.sin(np.pi*t_(.55)/.55)),(.5,thump(70,.2,18))); s['lift']=env(np.sin(2*np.pi*np.cumsum(110+30*t_(1.5))/SR)+.4*np.sin(2*np.pi*np.cumsum(220+62*t_(1.5))/SR),.2,.3)*.3+add(1.5,*[(i*.16,filt(noise(.03),1500,5000)*dec(.03,90)*.5) for i in range(8)])
    saw=lambda f,d:sum(np.sin(2*np.pi*f*h*t_(d))/h for h in range(1,9))
    s['horn']=env(saw(311,1.1)+saw(392,1.1)+.5*saw(233,1.1),.03,.15); s['rumble']=env(filt(noise(2.6),30,170)*(1+.4*np.sin(2*np.pi*13*t_(2.6)))*np.linspace(.2,1,int(2.6*SR)),.1,.2)
    s['freeze']=add(2.4,(0,env(sw(900,36,.55),.003,.05)*.9),(.1,thump(40,1,5)),(.35,bell(1760,2,2.2)*.22),(.42,bell(2637,1.9,2.4)*.16)); s['scrib']=add(.5,*[(i*.1,filt(noise(.09),1800,6500)*np.sin(np.pi*t_(.09)/.09)) for i in range(4)])
    s['munch']=add(.8,*[(i*.24,filt(noise(.12),500,3200)*dec(.12,26)+thump(150,.12,30)*.4) for i in range(3)]); s['heart']=add(.9,(0,thump(48,.35,12)),(.27,thump(42,.4,11)*.8))
    s['crash']=add(2,(0,thump(44,1.5,4)*1.2),(0,filt(noise(1.6),120,5200)*dec(1.6,3.8)),(.06,filt(noise(1)*(R.random(SR)>.98),900,8000)*2.2)); s['gravel']=env(filt(noise(1.8)*(.35+(R.random(int(1.8*SR))>.9)*2.2),500,5200),.05,.5)
    s['screech']=env(sum(np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*31*t_(1.3)))*np.linspace(1,.82,int(1.3*SR)))/SR) for f in (1240,1610,2230))+filt(noise(1.3),1500,5000)*.8,.05,.4); s['airbr']=filt(noise(1.3),1800,9000)*dec(1.3,3)
    s['squeak']=env(sw(700,1500,.35)*(1+.5*np.sin(2*np.pi*40*t_(.35))),.02,.08); s['rain']=env(filt(noise(7),1400,8500)*(1+.15*np.sin(2*np.pi*.5*t_(7))),1,2); s['type']=add(2.1,*[(i*.1,filt(noise(.03),1500,6000)*dec(.03,90)) for i in range(19)])
    s['page']=env(filt(noise(.45),900,6500)*np.sin(np.pi*t_(.45)/.45)**.6,.03,.1); s['sizzle']=env(filt(noise(1.6)*(.5+(R.random(int(1.6*SR))>.97)*3),2500,9000),.1,.4); s['badum']=add(1.5,(0,thump(150,.2,18)),(.17,thump(110,.25,16)),(.42,filt(noise(1),3500,12000)*dec(1,5)*.7))
    s['dig']=add(.8,(0,filt(noise(.3),700,4800)*np.sin(np.pi*t_(.3)/.3)),(.42,filt(noise(.3),400,3000)*dec(.3,14)*.7)); s['honk']=add(.9,(0,env(saw(290,.25)*(1+.6*np.sin(2*np.pi*34*t_(.25))),.02,.06)),(.35,env(saw(260,.35)*(1+.6*np.sin(2*np.pi*34*t_(.35))),.02,.1)))
    s['car']=env(filt(noise(2.4),90,900)*np.sin(np.pi*t_(2.4)/2.4)**2,.1,.3)

    # ---- episode 3: the four-note song and the island's noises ----
    def voc(f,d,br=.1,h=(1,.45,.2,.1)): ph=2*np.pi*np.cumsum(f*(1+.009*np.sin(2*np.pi*5.2*t_(d))*np.clip(t_(d)*3,0,1)))/SR; return env(sum(a*np.sin(ph*(i+1)) for i,a in enumerate(h))+br*filt(noise(d),300,2200)*.3,.07,.2)
    SONG=(67,71,69,74)
    def song(tr=0,br=.1,h=(1,.45,.2,.1),off=(0,0,0,0),det=(1,),far=0): o=add(3.4,*[(i*.5,voc(mid(m+tr+off[i])*k,.52 if i<3 else 1.5,br,h)) for i,m in enumerate(SONG) for k in det]); return filt(o,None,900) if far else o
    s['song']=song(-5); s['songman']=song(-17,.15,(1,.7,.5,.3,.15)); s['songbad']=song(-17,.2,(1,.7,.5,.3),(0,-1.4,1.2,-2.3))
    s['songlow']=filt(song(-24,.05,(1,.6,.35,.2,.1),det=(1,1.004,2.)),45,1800); s['songfar']=rev1(song(-12,.05,(1,.3,.1),far=1))
    gl=lambda a,b,c,d:np.sin(2*np.pi*np.cumsum(np.interp(t_(d),[0,d*.45,d],[a,b,c])*(1+.01*np.sin(2*np.pi*4.5*t_(d))))/SR)
    s['whale']=rev1(env(gl(82,148,70,2.6)+.4*gl(164,296,140,2.6)+.2*gl(246,444,210,2.6),.4,1)); s['whalehi']=rev1(env(gl(330,560,420,1.)+.3*gl(660,1120,840,1.),.08,.3))
    s['inhale']=filt(noise(1.1),250,2600)*(t_(1.1)/1.1)**1.6; s['exhale']=filt(noise(1.2),150,1500)*np.exp(-t_(1.2)*2.6)*np.clip(t_(1.2)*14,0,1)
    s['sneeze']=add(1.6,(0,filt(noise(1.5),180,5200)*dec(1.5,5)*1.3),(0,env(sw(420,90,.5),.01,.2)*.8),(.02,thump(46,1.2,5)))
    s['goat']=env(sum(np.sin(2*np.pi*np.cumsum(h*(430-70*t_(.75)))/SR)/h**.7 for h in range(1,8))*(.55+.45*np.sin(2*np.pi*14*t_(.75))),.03,.2)
    s['ping']=bell(2350,1.6,3.4); s['bloop']=add(.5,(0,env(sw(190,620,.16),.01,.04)),(.17,env(sw(300,760,.1),.01,.04)*.5))
    s['chain']=add(1.5,*[(float(R.random())*1.2,bell(float(R.uniform(900,2600)),.22,20)*float(R.uniform(.3,1))+0) for i in range(26)],*[(i*.11,filt(noise(.06),1500,7000)*dec(.06,60)*.6) for i in range(11)])
    # ---- episode 4: the race ----
    form=lambda f,d,br=.3,lo=300,hi=2600:filt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.6+noise(d)[:len(f)]*br,lo,hi)
    bk=lambda f,d:env(form(np.linspace(f*1.5,f*.75,int(d*SR)),d,.8,250,2400)*dec(d,9),.008,.04)
    s['bark']=add(.8,(0,bk(260,.2)),(.3,bk(240,.24)))
    s['putt']=env(add(2.6,*[(i*.105+.01*(i%2),thump(70 if i%2 else 92,.1,34)+filt(noise(.1),150,900)*dec(.1,50)*.6) for i in range(24)]),.25,.6)
    s['oompah']=add(3.6,*[(i*.44,env(saw(mid([36,43][i%2]),.3),.02,.1)*.7) for i in range(8)],*[(i*.44+.22,env(sum(saw(mid(m),.15) for m in (60,64,67)),.01,.06)*.22) for i in range(8)],*[(a*.22,env(saw(mid(m),.2),.02,.06)*.35) for a,m in enumerate([72,76,79,76,74,77,79,77,72,76,79,84,83,79,77,74])])
    s['bikebell']=add(1.3,*[(i*.045,bell(2350,.9,5)*.5) for i in range(5)],*[(.5+i*.045,bell(2350,.8,5)*.5) for i in range(5)])
    s['snip']=add(.7,*[(a,filt(noise(.07),2500,9000)*dec(.07,45)+bell(3300,.07,30)*.3) for a in (0,.2,.4)]); s['coin']=add(.9,(0,bell(1976,.2,14)),(.09,bell(2637,.8,6)))
    s['dice']=add(.9,*[(float(x),filt(noise(.05),900,5000)*dec(.05,70)+thump(300,.05,60)*.4) for x in (0,.09,.17,.3,.38,.5,.58,.63)]); s['gun']=filt(noise(1.2),200,7000)*dec(1.2,7)+thump(70,1.2,9)
    crowd=lambda f0,f1,d,br:env(sum(voc(np.interp(t_(d),[0,d],[f0,f1])*k,d,br,(1,.6,.4,.2)) for k in (.72,.84,1,1.13,1.31,1.5)),.15,.35)
    s['hey']=crowd(330,300,.55,.6); s['boo']=rev1(crowd(150,118,1.9,.5)); s['clap']=env(filt(noise(2.6)*(R.random(int(2.6*SR))>.985),900,5000)*3,.1,.9)
    s['chatter']=env(sum(filt(noise(2.4),f,f*1.5)*(.3+np.clip(np.sin(2*np.pi*(2.1+i*.83)*t_(2.4)+i*2),0,1)) for i,f in enumerate([320,420,560,760,1000])),.3,.7)
    s['cough']=add(.9,(0,filt(noise(.18),350,2400)*dec(.18,16)),(.3,filt(noise(.26),300,2000)*dec(.26,12)))
    s['tootoo']=add(1.5,*[(a,env(sum(saw(f,d) for f in (440,554,659))+noise(d)*.8,.04,.1)) for a,d in ((0,.35),(.5,.85))]); s['glug']=add(1.1,*[(i*.25,env(sw(330,150,.13),.01,.04)) for i in range(4)])
    s['crow']=add(1.8,*[(a,env(form(np.linspace(620,470,int(.34*SR)),.34,.7,600,3000)*(1+.5*np.sin(2*np.pi*45*t_(.34))),.03,.1)) for a in (0,.55)]); s['cricket']=env(add(2.6,*[(i*.5+j*.05,env(np.sin(2*np.pi*4300*t_(.035)),.005,.01)) for i in range(5) for j in range(4)]),.1,.3)
    s['snore']=add(2,(0,env(filt(np.sign(np.sin(2*np.pi*np.cumsum(62+10*np.sin(2*np.pi*3*t_(.9)))/SR))+noise(.9),80,700),.3,.25)),(1.05,env(filt(noise(.8),400,1600),.2,.5)*.35))
    s['boing']=env(np.sin(2*np.pi*np.cumsum(170+120*t_(.7)+60*np.sin(2*np.pi*13*t_(.7))*np.exp(-t_(.7)*4))/SR)*dec(.7,4),.005,.1); s['flash']=add(1,(0,filt(noise(.9),300,8000)*dec(.9,9)),(0,thump(80,.3,14)*.6))
    s['scratch']=add(.7,(0,env(sw(300,2400,.16)+filt(noise(.16),800,6000)*.8,.01,.03)),(.18,env(sw(2200,200,.35)+filt(noise(.35),500,5000)*.8,.01,.1)))
    s['drone']=env(sum(filt(noise(1.8),f,f*1.3) for f in (300,500))*np.linspace(1,.1,int(1.8*SR)),.02,.5); s['whist']=add(1.9,*[(a,env(np.sin(2*np.pi*np.cumsum(mid(m)*(1+.008*np.sin(2*np.pi*6*t_(d))))/SR)+.03*noise(d),.03,.05)) for a,m,d in ((0,84,.2),(.24,88,.2),(.48,91,.35),(.9,88,.2),(1.14,84,.55))])
    s['sad']=add(2.2,*[(i*.48,env(saw(mid(m),.42 if i<3 else .75)*(1+.1*np.sin(2*np.pi*6*t_(.42 if i<3 else .75))),.03,.12)) for i,m in enumerate((58,57,56,55))])
    return {k:v/np.abs(v).max() for k,v in s.items()}
VOL=dict(bark=.26,putt=.24,oompah=.2,bikebell=.16,snip=.2,coin=.18,dice=.24,gun=.42,hey=.2,boo=.34,clap=.22,chatter=.16,cough=.24,tootoo=.17,glug=.24,crow=.16,cricket=.09,snore=.24,boing=.26,flash=.34,scratch=.2,drone=.14,whist=.13,sad=.15,bubble=.2,song=.3,songman=.34,songbad=.3,songlow=.5,songfar=.3,whale=.38,whalehi=.28,inhale=.25,exhale=.28,sneeze=.55,goat=.2,ping=.3,bloop=.3,chain=.2,horn=.24,rumble=.4,freeze=.36,scrib=.15,munch=.24,heart=.5,crash=.55,gravel=.27,screech=.13,airbr=.15,squeak=.16,rain=.1,type=.16,page=.16,sizzle=.1,badum=.28,dig=.2,honk=.2,car=.2,tick=.16,pop=.24,ding=.2,click=.2,whoosh=.24,rewind=.2,whistle=.15,slam=.5,boom=.42,crackle=.13,wrong=.17,correct=.24,hum=.15,hum2=.3,wind=.17,fire=.12,cheer=.2,roar=.42,stomp=.55,growl=.3,glass=.2,sparkle=.17,sand=.15,roll=.16,run=.2,gallop=.33,breath=.2,gasp=.17,lift=.14,door=.24,drum=.2,fanfare=.2,reveal=.26,sun=.36,bigdoor=.5,calm=.2,snap=.45,splash=.38,crack=.34,sink=.28,shutter=.22,flicker=.18,knock=.33,creak=.17,sniff=.25,snort=.27,step=.36,bell=.22,trap=.32)
# ---- music ----
def note(kind,m,d):
    f=mid(m); t=t_(d)
    if kind=='pluck': return env(sum(np.sin(2*np.pi*f*h*t)*a*np.exp(-t*(5+3*h)) for h,a in [(1,1),(2,.45),(3,.25),(4,.1)]),.003,.04)
    if kind=='mar': return env((np.sin(2*np.pi*f*t)*np.exp(-t*6)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*18)),.002,.04)
    if kind=='pad': return env(sum(np.sin(2*np.pi*f*k*t+j)*a for j,(k,a) in enumerate([(.997,.6),(1.003,.6),(2.001,.2),(.5,.35)])),min(.8,d/3),min(1.,d/3))
    if kind=='bass': return env((np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*2.6),.006,.05)
    if kind=='bell': return env(bell(f,d,3.2),.002,.1)
    if kind=='pno': return env(sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*a*np.exp(-t*(1.5+.9*h)) for h,a in [(1,1),(2,.5),(3,.3),(4,.15),(5,.08)]),.003,.1)
CH=lambda r,q:[r+x for x in {'M':(0,4,7),'m':(0,3,7),'7':(0,4,10),'d':(0,3,6)}[q]]
ST={ # bpm, chords, lead instrument, lead density, pad level, drum level, octave shift
 'mystery':(84,[(57,'m'),(53,'M'),(50,'m'),(52,'7')],'pluck',.35,.5,.25,0),'quirky':(108,[(60,'M'),(57,'m'),(53,'M'),(55,'7')],'mar',.62,.16,.5,12),'jungle':(112,[(57,'m'),(55,'M'),(53,'M'),(52,'7')],'mar',.6,.18,.75,12),
 'dark':(66,[(50,'m'),(49,'d'),(46,'M'),(49,'d')],'bell',.16,.7,0,12),'bull':(126,[(52,'7'),(53,'M'),(52,'7'),(50,'m')],'pluck',.66,.14,.85,12),'ice':(76,[(50,'m'),(46,'M'),(53,'M'),(48,'M')],'bell',.34,.6,.12,12),
 'show':(122,[(60,'M'),(62,'m'),(55,'7'),(60,'M')],'mar',.7,.14,.8,12),'void':(80,[(52,'m'),(48,'M'),(50,'M'),(47,'m')],'bell',.3,.6,.2,12),'cosy':(92,[(53,'M'),(50,'m'),(46,'M'),(48,'7')],'pno',.5,.3,.12,12),
 'rex':(104,[(45,'m'),(46,'M'),(45,'m'),(44,'d')],'pluck',.4,.4,1.,0),'sad':(64,[(57,'m'),(53,'M'),(60,'M'),(55,'M')],'pno',.36,.35,0,12),'top':(70,[(50,'m'),(46,'M'),(53,'M'),(48,'M')],'pno',.34,.6,.08,12),'joy':(112,[(60,'M'),(55,'M'),(57,'m'),(53,'M')],'mar',.7,.35,.7,12),'end':(58,[(45,'m'),(44,'d')],'bell',.08,.8,0,12)}
def music(name,a,b,seed):
    bpm,ch,ld,dens,pad,dr,ov=ST[name]; r=np.random.default_rng(seed); q=60/bpm; D=b-a; o=np.zeros((int((D+3)*SR),2)); cache={}
    def put(at,x,g,pan=0.):
        at=max(0,at)
        i=int(at*SR); m=min(len(x),len(o)-i)
        if m>0: o[i:i+m,0]+=x[:m]*g*(1-pan*.5); o[i:i+m,1]+=x[:m]*g*(1+pan*.5)
    def nt(k,m,d):
        z=(k,m,round(d,3)); cache.setdefault(z,None)
        if cache[z] is None: cache[z]=note(k,m,d)
        return cache[z]
    mot=[[ (r.random()<dens,r.integers(0,5)) for _ in range(8)] for _ in range(3)]; form=[0,1,0,2,0,1,2,1]
    kick=thump(52,.3,13); hat=filt(noise(.05),5000,11000)*dec(.05,70); sn=filt(noise(.14),600,4500)*dec(.14,26)
    bar=0; x=0
    while x<D:
        root,ql=ch[bar%len(ch)]; c=CH(root,ql); sc=c+[c[0]+12,c[1]+12]; up=(bar//8)%3
        for m in c: put(x,nt('pad',m,4*q+.5),.085*pad,(-1)**m*.4)
        for bt in ((0,2) if dr<.5 else (0,1.5,2,3)): put(x+bt*q,nt('bass',root-12 if root>50 else root,q*1.4),.24*(.5+.5*min(1,dr+.3)))
        for i,(hit,d) in enumerate(mot[form[bar%8]]):
            if hit and not (bar%8==7 and i>4): put(x+i*q/2+r.normal(0,.004),nt(ld,sc[d]+ov+(12 if up==1 and i%4==0 else 0),max(.6,q*1.6)),(.15 if ld!='bell' else .1)*(.8+.3*r.random()),.35*np.sin(i))
        if dr>0 and bar>=2:
            for bt in (0,2): put(x+bt*q,kick,.3*dr)
            if dr>.4:
                for bt in (1,3): put(x+bt*q,sn,.09*dr)
            for i in range(8): put(x+i*q/2,hat,.03*dr*(1 if i%2 else .6),.3)
        x+=4*q; bar+=1
    k=int(1.2*SR); o[:k]*=np.linspace(0,1,k)[:,None]; e=int(D*SR); k=int(1.6*SR); o[e-k:e]*=np.linspace(1,0,k)[:,None]; o[e:]=0
    return o
def s(c): return L[f'{c}.1']['s']
e_=lambda i:L[i]['e']; b_=lambda i:L[i]['s']
W=lambda i,w:next(a[1] for a in L[i]['w'] if a[0].lower().startswith(w.lower()))
SEC=[('show',0,b_('1.4')-.2,1.),('cosy',b_('1.5')-.2,s(2)-.3,.9),('quirky',s(2)-.3,b_('2.6')-.2,.9),('mystery',b_('2.6')-.2,s(3)-.3,.9),('quirky',s(3)-.3,b_('3.5')-.2,.85),('jungle',b_('3.5')-.2,s(4)-.3,.85),
 ('bull',s(4)-.3,b_('4.3')-.3,.9),('mystery',b_('4.3')-.2,b_('4.4')-.3,1.),('show',b_('4.4')-.2,b_('4.5')-.1,.9),('sad',b_('4.5')-.1,b_('4.7')-.3,.85),('quirky',b_('4.7')-.2,W('5.1','cars')-.5,.85),('bull',W('5.1','cars')-.3,b_('5.3')-.2,.95),('quirky',b_('5.3')-.2,b_('5.6')-.3,.9),('sad',b_('5.6')-.2,s(6)-.3,.85),
 ('mystery',s(6)-.3,b_('6.6')-.2,.85),('dark',b_('6.6')-.2,b_('6.9')-.3,.95),('cosy',b_('6.9')-.2,b_('6.10')-.2,1.),('mystery',b_('6.10')-.2,b_('6.11')-.3,1.),('quirky',b_('6.11')-.2,s(7)-.3,.9),
 ('jungle',s(7)-.3,b_('7.6')-.2,.9),('cosy',b_('7.6')-.2,b_('7.7')-.2,.9),('mystery',b_('7.7')-.2,b_('7.8')-.3,1.),('dark',b_('7.8')-.2,b_('7.10')-.3,.9),('quirky',b_('7.10')-.2,s(8)-.3,.85),
 ('cosy',s(8)-.3,b_('8.2')-.2,.85),('void',b_('8.2')-.1,b_('8.5')-.3,1.),('rex',b_('8.5')-.3,b_('8.7')-.3,1.1),('sad',b_('8.7')-.2,W('8.8','And')-.3,.85),('joy',W('8.8','And')-.2,s(9)-.3,.8),
 ('sad',s(9)-.3,b_('9.2')-.2,.9),('quirky',b_('9.2')-.2,b_('9.5')-.2,.85),('mystery',b_('9.5')-.2,b_('9.6')-.3,1.),('void',b_('9.6')-.2,b_('9.7')-.3,1.),('show',b_('9.7')-.1,b_('9.9')-.2,.9),('mystery',b_('9.9')-.1,b_('9.11')-.3,1.1),('quirky',b_('9.11')-.2,s(10)-.4,.85),
 ('dark',s(10)-.3,b_('10.3')-.2,.95),('void',b_('10.3')-.2,b_('10.5')-.2,1.),('mystery',b_('10.5')-.2,b_('10.7')-.2,.95),('show',b_('10.7')-.1,b_('10.8')-.4,.8),('quirky',e_('10.8')+.1,b_('11.1')+4.5,.8),
 ('joy',b_('11.2')-.3,b_('11.4')-.3,1.05),('end',W('11.4','hang')-.2,b_('11.5')-.1,1.),('dark',b_('11.5')+.3,b_('11.7')-.3,.9),('show',b_('11.7')-.2,b_('11.9')-.2,.85),('cosy',b_('11.9')-.2,s(12)-.4,.9),
 ('sad',s(12)-.3,b_('12.4')-.3,1.),('top',b_('12.4')-.3,b_('12.6')-.3,1.1),('quirky',b_('12.6')-.2,b_('12.7')-.3,.85),('joy',b_('12.7')-.1,b_('12.11')-.2,1.05),('cosy',b_('12.11')-.2,b_('12.13')-.2,.95),('mystery',b_('12.13')-.2,b_('12.14')-.2,.95),('joy',b_('12.14')-.2,b_('12.15')-.3,.95),('cosy',b_('12.15')-.2,T-.2,1.)]
SEC=[x for x in SEC if x[2]-x[1]>1.5]
mus=np.zeros((N,2))
for i,(n,a,b,g) in enumerate(SEC): x=music(n,a,b,i+11); k=int(a*SR); m=min(len(x),N-k); mus[k:k+m]+=x[:m]*g
fxb=np.zeros((N,2)); bank=S(); F=json.loads(Path('audio/fx.json').read_text()); miss={n for _,n,_ in F if n not in bank}; assert not miss,miss
for at,n,g in F:
    x=bank[n]*VOL.get(n,.25)*g; i=max(0,int(at*SR)); m=min(len(x),N-i)
    if m>0: fxb[i:i+m]+=x[:m,None]
ir=R.standard_normal((int(.9*SR),2))*np.exp(-np.arange(int(.9*SR))/SR*7)[:,None]; ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,w:x+w*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in (0,1)],1)
v,_=sf.read('audio/voice.wav'); v=np.pad(v,(0,max(0,N-len(v))))[:N]
vo=np.zeros(N); pa=np.zeros(N)
for i,l in L.items():
    a,b=int((l['s']-.02)*SR),int((l['e']+.05)*SR); (pa if i in () else vo)[a:b]=v[a:b]
p=filt(pa,120,6500)*1.05; V=rev(np.repeat(p[:,None],2,1),.42)+np.repeat(filt(vo,75)[:,None],2,1)
e=np.abs(v); w=int(.25*SR); e=uf(e,w)>.006; duck=1-.52*np.clip(uf(e.astype(float),w)*1.4,0,1)
hush=np.ones(N)
for at,n,g in F: # the song is always heard alone
    if n.startswith('song'): a,b=int((at-.5)*SR),int((at+3)*SR); hush[max(0,a):b]=.12
mus*=uf(hush,int(.6*SR))[:,None]; mus=rev(mus,.16); mus*=.046/np.sqrt((mus**2).mean()); fxb*=(1-.5*np.clip(uf(e.astype(float),w)*1.4,0,1))[:,None]; mix=V*1.0+mus*duck[:,None]*.95+rev(fxb,.12)*.95
mix=np.tanh(mix*1.05)*.98; mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))[:,None]; sf.write('audio/mix.wav',mix[:int(T*SR)],SR)
r=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1); print('voice',r(V[np.repeat(e[:,None],2,1)[:,0]]),'music under voice',r((mus*duck[:,None])[e]),'fx',r(fxb),'cues',len(F),'peak',np.abs(mix).max())
