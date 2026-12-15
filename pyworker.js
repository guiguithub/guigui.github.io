function y(e,t,n,r=.5){let f=!1;for(let s=0;s<3;s++)for(let a of t){if(a.step&&n)continue;let u=e.y||0;if(a.up&&u<1.5||a.lo&&u>1.5)continue;let c=Math.max(a.minX,Math.min(e.x,a.maxX)),o=Math.max(a.minZ,Math.min(e.z,a.maxZ)),d=e.x-c,m=e.z-o,i=d*d+m*m;if(i<r*r){if(i>1e-8){let l=Math.sqrt(i);e.x+=d/l*(r-l),e.z+=m/l*(r-l)}else{let l=e.x-a.minX,x=a.maxX-e.x,p=e.z-a.minZ,b=a.maxZ-e.z,h=Math.min(l,x,p,b);h===l?e.x=a.minX-r:h===x?e.x=a.maxX+r:h===p?e.z=a.minZ-r:e.z=a.maxZ+r}a.step&&(f=!0)}}return f}function v(e,t,n,r,f=10){let s=Math.sin(n),a=Math.cos(n),u=f;for(let c of r){if(c.step||c.up)continue;let o=-1e9,d=1e9;for(let[m,i,l,x]of[[e,s,c.minX,c.maxX],[t,a,c.minZ,c.maxZ]])if(Math.abs(i)<1e-9){if(m<l||m>x){o=1e9,d=-1e9;break}}else{let p=(l-m)/i,b=(x-m)/i;if(p>b){let h=p;p=b,b=h}o=Math.max(o,p),d=Math.min(d,b)}d>=o&&o>0&&o<u&&(u=o)}return u}function k(e){let t={x:e.x,z:e.z,yaw:e.yaw},n=[],r=!1,f=s=>(n.push(s),n.length-1);return{p:t,actions:n,count:()=>n.length,move(s,a){let u=s,c=0,o=!1,d=Math.sin(t.yaw)*a,m=Math.cos(t.yaw)*a;for(;u>1e-9;){let i=Math.min(.05,u),l=t.x,x=t.z;t.x+=d*i,t.z+=m*i,y(t,e.colliders,e.canStep);let p=Math.hypot(t.x-l,t.z-x);if(c+=p,u-=i,p<i*.25){o=!0;break}}return r=o,f({t:"move",name:a>0?"avancer":"reculer",n:Math.round(c*1e3)/1e3,x:t.x,z:t.z,yaw:t.yaw,blocked:o})},turn(s){return t.yaw+=s*Math.PI/2,f({t:"turn",dir:s,x:t.x,z:t.z,yaw:t.yaw})},wait(s){return f({t:"wait",s})},say(s){return f({t:"say",text:s})},gag(){return f({t:"gag"})},distance(){return Math.max(0,Math.round((v(t.x,t.z,t.yaw,e.colliders,10)-.5)*10)/10)},touch(){return r}}}var g=null,_=null,M=`
import sys, ast, json, builtins
import robot_api as _r

class RobotError(Exception): pass
class _Stop(BaseException): pass

_T = []; _stack = ['programme']; _CAPS = {}; _n = 0
_MAXEV = 3000; _MAXLINES = 200000; _MAXACT = 500

def _snap(frame):
    d = {}
    for k, v in list(frame.f_locals.items()):
        if k.startswith('_') or callable(v): continue
        if isinstance(v, (int, float, str, bool, type(None), list, tuple, dict)):
            d[k] = repr(v)[:40]
    return d

def _ev(kind, frame, name, arg=None):
    global _n
    _n += 1
    if _n > _MAXLINES: raise _Stop()
    if len(_T) < _MAXEV:
        e = {'k': kind, 'l': frame.f_lineno, 'f': name, 's': list(_stack), 'v': _snap(frame)}
        if kind == 'return' and arg is not None: e['r'] = repr(arg)[:30]
        _T.append(e)

def _tracer(frame, event, arg):
    if frame.f_code.co_filename != '<robot>': return None
    name = frame.f_code.co_name
    if name == '<module>': name = 'programme'
    if event == 'call':
        if name != 'programme': _stack.append(name)
        _ev('call', frame, name)
    elif event == 'line':
        _ev('line', frame, name)
    elif event == 'return':
        _ev('return', frame, name, arg)
        if name != 'programme' and len(_stack) > 1: _stack.pop()
    return _tracer

def _num(fn, n, mx):
    if isinstance(n, bool) or not isinstance(n, (int, float)):
        raise TypeError(fn + "() attend un nombre, par exemple " + fn + "(2).")
    if n < 0: raise ValueError(fn + "() n'accepte pas de nombre n\xE9gatif. Pour reculer, utilise reculer().")
    if n > mx: raise ValueError(fn + "() accepte " + str(mx) + " au maximum.")

def _guard():
    if _r.count() >= _MAXACT: raise _Stop()

def _act(name, args, idx):
    _T.append({'k': 'act', 'l': sys._getframe(2).f_lineno, 'f': _stack[-1], 's': list(_stack), 'a': idx, 'n': name, 'g': args, 'v': {}})

def _need(cap, msg):
    if not _CAPS.get(cap): raise RobotError(msg)

def avancer(n=1):
    _guard(); _num('avancer', n, 20); _act('avancer', [n], _r.move(float(n), 1))
def reculer(n=1):
    _guard(); _num('reculer', n, 20); _act('reculer', [n], _r.move(float(n), -1))
def tourner_gauche():
    _guard(); _act('tourner_gauche', [], _r.turn(1))
def tourner_droite():
    _guard(); _act('tourner_droite', [], _r.turn(-1))
def attendre(secondes=1):
    _guard(); _num('attendre', secondes, 10); _act('attendre', [secondes], _r.wait(float(secondes)))
def dire(texte):
    _need('speaker', "Ton robot n'a pas de haut-parleur. Installe-le dans l'atelier (onglet Int\xE9rieur, il faut le brevet de c\xE2blage).")
    _guard(); _act('dire', [texte], _r.say(str(texte)[:60]))
def blague():
    _guard(); _act('blague', [], _r.gag())
def distance():
    _need('distance', "Ton robot n'a pas de capteur de distance. Installe-en un dans l'atelier (onglet Int\xE9rieur, il faut le brevet de soudure).")
    d = _r.distance()
    if len(_T) < _MAXEV + 500: _T.append({'k': 'sense', 'l': sys._getframe(1).f_lineno, 'f': _stack[-1], 's': list(_stack), 'n': 'distance', 'r': d, 'v': {}})
    return d
def touche():
    _need('touch', "Ton robot n'a pas de capteur de toucher. Installe-en un dans l'atelier (onglet Int\xE9rieur, il faut le brevet de soudure).")
    t = _r.touch()
    if len(_T) < _MAXEV + 500: _T.append({'k': 'sense', 'l': sys._getframe(1).f_lineno, 'f': _stack[-1], 's': list(_stack), 'n': 'touche', 'r': t, 'v': {}})
    return t

_API = {k: v for k, v in globals().items() if k in ('avancer','reculer','tourner_gauche','tourner_droite','attendre','dire','blague','distance','touche','RobotError')}
_ALLOWED = ('math', 'random')
_real_import = builtins.__import__
def _imp(name, globals=None, locals=None, fromlist=(), level=0):
    if name.split('.')[0] not in _ALLOWED:
        raise ImportError("Dans ce jeu, tu peux importer seulement : math, random.")
    return _real_import(name, globals, locals, fromlist, level)

def _stats(tree):
    s = {'for': 0, 'while': 0, 'if': 0, 'def': 0, 'defargs': 0, 'calls': {}}
    for n in ast.walk(tree):
        if isinstance(n, ast.For): s['for'] += 1
        elif isinstance(n, ast.While): s['while'] += 1
        elif isinstance(n, ast.If): s['if'] += 1
        elif isinstance(n, ast.FunctionDef):
            s['def'] += 1; s['defargs'] = max(s['defargs'], len(n.args.args))
        elif isinstance(n, ast.Call) and isinstance(n.func, ast.Name):
            s['calls'][n.func.id] = s['calls'].get(n.func.id, 0) + 1
    return s

def _run(src, caps):
    global _CAPS, _n
    _CAPS = dict(caps); _T.clear(); _stack[:] = ['programme']; _n = 0
    try:
        tree = ast.parse(src, '<robot>')
        stats = _stats(tree)
        code = compile(tree, '<robot>', 'exec')
    except SyntaxError as e:
        return json.dumps({'events': [], 'stats': {}, 'err': {'type': type(e).__name__, 'msg': str(e.msg), 'line': e.lineno or 1}})
    bi = dict(builtins.__dict__); bi['__import__'] = _imp
    g = {'__name__': '__main__', '__builtins__': bi}
    g.update(_API)
    err = None
    sys.settrace(_tracer)
    try:
        exec(code, g)
    except _Stop:
        err = {'type': 'Stop', 'msg': 'trop long', 'line': (_T[-1]['l'] if _T else 1)}
    except Exception as e:
        tb = e.__traceback__; line = 1
        while tb:
            if tb.tb_frame.f_code.co_filename == '<robot>': line = tb.tb_lineno
            tb = tb.tb_next
        err = {'type': type(e).__name__, 'msg': str(e), 'line': line}
    finally:
        sys.settrace(None)
    return json.dumps({'events': _T, 'stats': stats, 'err': err, 'trunc': _n > _MAXEV})
`;async function S(){let e=new URL("pyodide/",self.location.href).href,{loadPyodide:t}=await import(e+"pyodide.mjs");g=await t({indexURL:e}),g.registerJsModule("robot_api",{move:(n,r)=>_.move(n,r),turn:n=>_.turn(n),wait:n=>_.wait(n),say:n=>_.say(n),gag:()=>_.gag(),distance:()=>_.distance(),touch:()=>_.touch(),count:()=>_.count()}),g.runPython(M)}async function z(e){_=k(e.world);let t=[];g.setStdout({batched:r=>t.push(r)}),g.setStderr({batched:r=>t.push(r)}),g.globals.set("_SRC",e.code),g.globals.set("_CAPS_IN",g.toPy(e.caps));let n=JSON.parse(g.runPython("_run(_SRC, _CAPS_IN)"));self.postMessage({type:"result",id:e.id,...n,actions:_.actions,out:t,final:_.p})}self.onmessage=async e=>{let t=e.data;try{t.type==="init"?(await S(),self.postMessage({type:"ready"})):t.type==="run"&&await z(t)}catch(n){self.postMessage({type:"fatal",msg:String(n&&n.message||n)})}};
