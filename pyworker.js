function h(t,e,a,r=.5){let c=!1;for(let o=0;o<3;o++)for(let n of e){if(n.step&&a)continue;let u=Math.max(n.minX,Math.min(t.x,n.maxX)),_=Math.max(n.minZ,Math.min(t.z,n.maxZ)),i=t.x-u,f=t.z-_,d=i*i+f*f;if(d<r*r){if(d>1e-8){let s=Math.sqrt(d);t.x+=i/s*(r-s),t.z+=f/s*(r-s)}else{let s=t.x-n.minX,x=n.maxX-t.x,b=t.z-n.minZ,m=n.maxZ-t.z,g=Math.min(s,x,b,m);g===s?t.x=n.minX-r:g===x?t.x=n.maxX+r:g===b?t.z=n.minZ-r:t.z=n.maxZ+r}n.step&&(c=!0)}}return c}function y(t,e,a,r,c=10){let o=Math.sin(a),n=Math.cos(a),u=c;for(let _ of r){if(_.step)continue;let i=-1e9,f=1e9;for(let[d,s,x,b]of[[t,o,_.minX,_.maxX],[e,n,_.minZ,_.maxZ]])if(Math.abs(s)<1e-9){if(d<x||d>b){i=1e9,f=-1e9;break}}else{let m=(x-d)/s,g=(b-d)/s;if(m>g){let k=m;m=g,g=k}i=Math.max(i,m),f=Math.min(f,g)}f>=i&&i>0&&i<u&&(u=i)}return u}function v(t){let e={x:t.x,z:t.z,yaw:t.yaw},a=[],r=!1,c=o=>(a.push(o),a.length-1);return{p:e,actions:a,count:()=>a.length,move(o,n){let u=o,_=0,i=!1,f=Math.sin(e.yaw)*n,d=Math.cos(e.yaw)*n;for(;u>1e-9;){let s=Math.min(.05,u),x=e.x,b=e.z;e.x+=f*s,e.z+=d*s,h(e,t.colliders,t.canStep);let m=Math.hypot(e.x-x,e.z-b);if(_+=m,u-=s,m<s*.25){i=!0;break}}return r=i,c({t:"move",name:n>0?"avancer":"reculer",n:Math.round(_*1e3)/1e3,x:e.x,z:e.z,yaw:e.yaw,blocked:i})},turn(o){return e.yaw+=o*Math.PI/2,c({t:"turn",dir:o,x:e.x,z:e.z,yaw:e.yaw})},wait(o){return c({t:"wait",s:o})},say(o){return c({t:"say",text:o})},gag(){return c({t:"gag"})},distance(){return Math.max(0,Math.round((y(e.x,e.z,e.yaw,t.colliders,10)-.5)*10)/10)},touch(){return r}}}var p=null,l=null,M=`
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
`;async function S(){let t=new URL("pyodide/",self.location.href).href,{loadPyodide:e}=await import(t+"pyodide.mjs");p=await e({indexURL:t}),p.registerJsModule("robot_api",{move:(a,r)=>l.move(a,r),turn:a=>l.turn(a),wait:a=>l.wait(a),say:a=>l.say(a),gag:()=>l.gag(),distance:()=>l.distance(),touch:()=>l.touch(),count:()=>l.count()}),p.runPython(M)}async function z(t){l=v(t.world);let e=[];p.setStdout({batched:r=>e.push(r)}),p.setStderr({batched:r=>e.push(r)}),p.globals.set("_SRC",t.code),p.globals.set("_CAPS_IN",p.toPy(t.caps));let a=JSON.parse(p.runPython("_run(_SRC, _CAPS_IN)"));self.postMessage({type:"result",id:t.id,...a,actions:l.actions,out:e,final:l.p})}self.onmessage=async t=>{let e=t.data;try{e.type==="init"?(await S(),self.postMessage({type:"ready"})):e.type==="run"&&await z(e)}catch(a){self.postMessage({type:"fatal",msg:String(a&&a.message||a)})}};
