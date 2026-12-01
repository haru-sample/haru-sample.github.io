/* Gray theme background: matte "clay" objects floating at different depths in a soft gray studio.
   Fog fades far objects into the page gray; scroll moves the camera down through them, the pointer tilts it. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
(function(){
  var canvas = document.getElementById('bg3d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small = window.innerWidth < 760;
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'low-power' }); }
  catch (e) { canvas.remove(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var BG = 0xeeeff1;
  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(BG, 9, small ? 30 : 36);
  var camera = new THREE.PerspectiveCamera(small ? 50 : 40, 1, .1, 80);

  /* soft studio light: big sky/ground fill, a warm key from upper left, a cool rim from behind */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xaeb3bc, 1.5));
  var key = new THREE.DirectionalLight(0xfff6ee, 2.2); key.position.set(-6, 9, 8); scene.add(key);
  var rim = new THREE.DirectionalLight(0xdfe7ff, 1.1); rim.position.set(7, 2, -10); scene.add(rim);

  var mats = {
    white: new THREE.MeshStandardMaterial({ color: 0xf7f7f8, roughness: .62, metalness: 0 }),
    gray:  new THREE.MeshStandardMaterial({ color: 0xd3d6dc, roughness: .58, metalness: 0 }),
    ink:   new THREE.MeshStandardMaterial({ color: 0x55575e, roughness: .45, metalness: .1 }),
    pink:  new THREE.MeshStandardMaterial({ color: 0xf0336f, roughness: .38, metalness: 0, emissive: 0x5a0a22, emissiveIntensity: .25 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe9ebef, roughness: .18, metalness: .85 })
  };
  var seg = small ? 32 : 56;
  var geos = {
    sphere:  new THREE.SphereGeometry(1, seg, seg / 2 | 0),
    torus:   new THREE.TorusGeometry(1, .34, seg / 2 | 0, seg * 2),
    ring:    new THREE.TorusGeometry(1, .08, 12, seg * 2),
    capsule: new THREE.CapsuleGeometry(.45, 1.5, 12, seg / 2 | 0),
    disc:    new THREE.CylinderGeometry(1, 1, .28, seg),
    cone:    new THREE.ConeGeometry(.8, 1.6, seg)
  };

  /* hand-placed so the shapes sit at the edges and far back, leaving the middle column for text.
     [geometry, material, x, y, z, scale] — y runs down the page (camera travels to about -46) */
  var layout = [
    ['torus','white',  8.6,  2.2, -6, 1.6], ['sphere','pink', -9.5,  3.6, -9, .9],  ['capsule','gray', 11, -2.6, -12, 1.3],
    ['sphere','white',-7.2, -3.4, -4, 1.25],['ring','ink',     4.5,  5.2,-16, 2.4], ['sphere','chrome', 13, 5.5, -18, 1.4],
    ['disc','gray',   -12, -8.5,-14, 1.5],  ['sphere','gray',  7.4, -9.6, -5, .75], ['torus','pink',   -6.8,-12.5, -8, .8],
    ['cone','white',   10,  -14,-10, 1.2],  ['sphere','white',-3.5, -17, -22, 3.2], ['capsule','ink',  -10, -18.5, -6, .9],
    ['ring','white',    9, -21.5, -7, 1.7], ['sphere','pink',  12, -24, -15, 1.1],  ['torus','gray',   -9, -25.5,-12, 1.5],
    ['sphere','chrome',-7.5,-29.5,-5, .8],  ['disc','white',   8, -30.5,-9, 1.4],   ['sphere','gray',   2, -33, -24, 3.6],
    ['torus','white', -10.5,-35.5,-9, 1.4], ['capsule','pink', 9.5,-37.5,-6, .85],  ['sphere','white', 11.5,-41,-13, 1.6],
    ['ring','pink',    -8, -42.5,-10, 1.6], ['sphere','ink',  -11.5,-46,-14, 1.0],  ['torus','white',   7.5,-47.5,-7, 1.2]
  ];
  if (small) layout = layout.filter(function(_, i){ return i % 3 !== 2; });

  var items = [];
  layout.forEach(function(d, i){
    var m = new THREE.Mesh(geos[d[0]], mats[d[1]]);
    var sx = small ? .4 : 1.12;
    m.position.set(d[2] * sx, d[3], d[4]);
    m.scale.setScalar(d[5] * (small ? .8 : 1));
    m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    scene.add(m);
    items.push({ m: m, y: d[3], spin: (.06 + Math.random() * .12) * (i % 2 ? 1 : -1), bob: Math.random() * 6.28, depth: d[4] });
  });


  /* the hero's wall of sample sites, continued as a real 3D wall behind the whole page.
     It stays with the camera and its columns slide with scroll, so it never runs out. */
  var SITES = ['house','salon','ramen','dental','flower','tax','juice','ryokan','bakery','pilates','b2b'];
  var srcs = [];
  SITES.forEach(function(n){ for (var k = 1; k <= (small ? 2 : 4); k++) srcs.push('works/t-' + n + '-' + k + '.jpg'); });
  var round = (function(){ var c = document.createElement('canvas'); c.width = 256; c.height = 160; var g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(2, 2, 252, 156, 12); g.fill();
    return new THREE.CanvasTexture(c); })();
  var loader = new THREE.TextureLoader();
  var tmats = srcs.map(function(src){
    var mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, alphaMap: round, depthWrite: false });
    loader.load(src, function(tx){ tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; mat.map = tx; mat.needsUpdate = true; mat.userData.ok = true; });
    return mat;
  });
  /* pattern: ?wall=tilt (default) | tunnel | drum | float — remembered for the tab */
  var MODE = 'tilt';
  try { var mq = (location.search.match(/[?&]wall=(tilt|tunnel|drum|float)\b/) || [])[1];
    if (mq) sessionStorage.setItem('haru-wall', mq); MODE = mq || sessionStorage.getItem('haru-wall') || 'tilt'; } catch (e) {}
  var TW = 2.6, TH = 1.625, GAP = .26, STEP = TH + GAP;
  var tgeo = new THREE.PlaneGeometry(TW, TH);
  var wall = new THREE.Group(); scene.add(wall);
  var nTile = 0;
  function tile(parent){ var m = new THREE.Mesh(tgeo, tmats[(nTile * 7 + (nTile / tmats.length | 0)) % tmats.length]); nTile++; m.renderOrder = -1; parent.add(m); return m; }
  var cols = [], LOOP = 0, rings = [], floats = [];
  if (MODE === 'tilt'){
    /* the hero's tilted wall, columns sliding up/down */
    var COLS = small ? 9 : 15, ROWS = small ? 9 : 11; LOOP = ROWS * STEP;
    wall.rotation.set(small ? -.5 : -.78, 0, .35);
    for (var c = 0; c < COLS; c++){
      var col = new THREE.Group(); col.position.x = (c - (COLS - 1) / 2) * (TW + GAP);
      for (var r = 0; r < ROWS; r++) tile(col);
      wall.add(col); cols.push({ g: col, dir: c % 2 ? 1 : -1, speed: .12 + (c % 3) * .03, off: c * 1.7 });
    }
  } else if (MODE === 'tunnel'){
    /* a corridor lined with sites; scrolling flies you forward through it */
    var AROUND = small ? 10 : 14, DEEP = small ? 10 : 12, RAD = small ? 4.6 : 6.6, GAPZ = TW + .5; LOOP = DEEP * GAPZ;
    for (var d = 0; d < DEEP; d++){
      var ring = new THREE.Group();
      for (var k2 = 0; k2 < AROUND; k2++){
        var holder = new THREE.Group(); holder.rotation.z = k2 / AROUND * Math.PI * 2 + (d % 2) * Math.PI / AROUND;
        var tm = tile(holder); tm.position.y = -RAD; tm.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
        ring.add(holder);
      }
      wall.add(ring); rings.push({ g: ring, base: d * GAPZ });
    }
  } else if (MODE === 'drum'){
    /* you stand inside a slowly turning drum of sites */
    var AR = small ? 26 : 40, RW = small ? 8 : 10, DR = small ? 15 : 23; LOOP = RW * STEP;
    for (var c3 = 0; c3 < AR; c3++){
      var arm = new THREE.Group(); arm.rotation.y = c3 / AR * Math.PI * 2;
      var col3 = new THREE.Group(); col3.position.z = -DR; arm.add(col3);
      for (var r3 = 0; r3 < RW; r3++) tile(col3);
      wall.add(arm); cols.push({ g: col3, dir: c3 % 2 ? 1 : -1, speed: .08, off: c3 * 1.3 });
    }
  } else {
    /* sites drifting at different depths, like a gallery in space */
    var NF = small ? 70 : 120;
    for (var f = 0; f < NF; f++){
      var fm = tile(wall), side = f % 2 ? 1 : -1;
      var fx = side * (small ? 1 + Math.random() * 4 : 2.5 + Math.random() * 11);
      var fz = -2 - Math.random() * 15;
      var fy = 6 - (f / NF) * 58 + (Math.random() - .5) * 3;
      fm.position.set(fx, fy, fz);
      fm.rotation.set((Math.random() - .5) * .5, -side * (.25 + Math.random() * .5), (Math.random() - .5) * .25);
      var sc = .7 + Math.random() * .7; fm.scale.set(sc, sc, 1);
      floats.push({ m: fm, y: fy, ry: fm.rotation.y, ph: Math.random() * 6.28 });
    }
  }

  function size(){
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size();
  var rt; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(size, 120); });

  var mx = 0, my = 0, tx = 0, ty = 0, sy = 0;
  if (fine && !reduce){
    window.addEventListener('pointermove', function(e){ tx = e.clientX / window.innerWidth * 2 - 1; ty = e.clientY / window.innerHeight * 2 - 1; }, { passive: true });
    window.addEventListener('blur', function(){ tx = 0; ty = 0; });
  }

  var clock = new THREE.Clock(), raf = 0, running = false;
  function frame(){
    var t = clock.getElapsedTime();
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var s = Math.min(1, window.scrollY / max);
    sy += (s - sy) * (reduce ? 1 : .08);
    mx += (tx - mx) * .05; my += (ty - my) * .05;
    for (var i = 0; i < items.length; i++){
      var it = items[i];
      it.m.rotation.x += it.spin * .01; it.m.rotation.y += it.spin * .014;
      it.m.position.y = it.y + Math.sin(t * .5 + it.bob) * .35;
    }

    /* wall: invisible over the hero (the page's own wall is there), fades in below it */
    var heroK = Math.min(1, Math.max(0, (window.scrollY / window.innerHeight - .55) / .6));
    var wop = heroK * (small ? .42 : .5);
    for (var j = 0; j < tmats.length; j++) tmats[j].opacity = tmats[j].userData.ok ? wop : 0;
    wall.visible = wop > .001;
    var camY = 1 - sy * 46 - my * .6;
    var sc2 = window.scrollY;
    if (MODE === 'tilt'){
      wall.position.set(mx * -.6, camY - (small ? .5 : 1.5), small ? -9 : -12.5);
    } else if (MODE === 'tunnel'){
      wall.position.set(0, camY - .6, 0);
      wall.rotation.z = t * .025 + sc2 * .00025;
      for (var g2 = 0; g2 < rings.length; g2++){
        var zz = ((rings[g2].base + sc2 * .006 + t * .35) % LOOP + LOOP) % LOOP;
        rings[g2].g.position.z = 7 - zz;
      }
    } else if (MODE === 'drum'){
      wall.position.set(0, camY - .8, 10);
      wall.rotation.y = t * .02 + sc2 * .00035 + mx * .08;
    } else {
      for (var h2 = 0; h2 < floats.length; h2++){
        var fl = floats[h2];
        fl.m.position.y = fl.y + Math.sin(t * .4 + fl.ph) * .25;
        fl.m.rotation.y = fl.ry + Math.sin(t * .3 + fl.ph) * .08;
      }
    }
    for (var k = 0; k < cols.length; k++){
      var cl = cols[k], o = (t * cl.speed + sc2 * .0028 + cl.off) * cl.dir;
      o = ((o % LOOP) + LOOP) % LOOP;
      var ch = cl.g.children;
      for (var q = 0; q < ch.length; q++){ var yy = (q * STEP + o) % LOOP; ch[q].position.y = yy - LOOP / 2; }
    }
    /* camera glides down through the field; nearer shapes pass faster than far ones (real parallax) */
    camera.position.set(mx * 1.2, camY, 10);
    camera.lookAt(mx * .3, -sy * 46 - 1, -8);
    camera.rotation.z = mx * -.02;
    renderer.render(scene, camera);
  }
  function loop(){ frame(); raf = requestAnimationFrame(loop); }
  function start(){ if (!running && !reduce){ running = true; clock.start(); loop(); } }
  function stop(){ running = false; cancelAnimationFrame(raf); }

  if (reduce){ frame(); window.addEventListener('scroll', function(){ requestAnimationFrame(frame); }, { passive: true }); }
  else start();
  document.addEventListener('visibilitychange', function(){ document.hidden ? stop() : start(); });
  canvas.addEventListener('webglcontextlost', function(e){ e.preventDefault(); stop(); canvas.style.display = 'none'; });
  frame(); setTimeout(function(){ canvas.classList.add('ready'); }, 60);
  window.addEventListener('pagehide', function(){ stop(); renderer.dispose(); });
})();
