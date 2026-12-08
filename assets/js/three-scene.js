/* ==========================================================================
   ARCELING INTERIORS
   Signature Three.js experience — a restrained golden architectural portal.
   --------------------------------------------------------------------------
   Three.js is loaded dynamically from a pinned CDN build. If the import or
   WebGL context fails, the CSS wireframe fallback remains visible and the
   rest of the site is unaffected.
   ========================================================================== */

(function () {
  "use strict";

  var canvas = document.getElementById("hero-canvas");
  var hero = document.querySelector(".hero");
  if (!canvas || !hero) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var smallScreen = window.matchMedia("(max-width: 767px)").matches;

  if (reduce || smallScreen) {
    document.documentElement.classList.add("webgl-failed");
    return;
  }

  var THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.171.0/build/three.module.js";
  var disposed = false;
  var resources = [];
  var frameId = null;
  var active = true;
  var visible = true;
  var clock = null;
  var sceneState = null;

  function fail() {
    document.documentElement.classList.add("webgl-failed");
    if (frameId) window.cancelAnimationFrame(frameId);
  }

  function track(geometry, material) {
    if (geometry) resources.push({ type: "geometry", value: geometry });
    if (material) resources.push({ type: "material", value: material });
  }

  function createArchLine(THREE, width, height, radius, material) {
    var shape = new THREE.Shape();
    var halfW = width / 2;
    var halfH = height / 2;
    var r = Math.min(radius, halfW, halfH);

    shape.moveTo(-halfW + r, -halfH);
    shape.lineTo(halfW - r, -halfH);
    shape.quadraticCurveTo(halfW, -halfH, halfW, -halfH + r);
    shape.lineTo(halfW, halfH - r);
    shape.quadraticCurveTo(halfW, halfH, halfW - r, halfH);
    shape.lineTo(-halfW + r, halfH);
    shape.quadraticCurveTo(-halfW, halfH, -halfW, halfH - r);
    shape.lineTo(-halfW, -halfH + r);
    shape.quadraticCurveTo(-halfW, -halfH, -halfW + r, -halfH);

    var points = shape.getPoints(72);
    var geometry = new THREE.BufferGeometry().setFromPoints(points);
    var line = new THREE.LineLoop(geometry, material);
    track(geometry, material);
    return line;
  }

  function createThinBar(THREE, width, height, depth, material) {
    var geometry = new THREE.BoxGeometry(width, height, depth);
    var mesh = new THREE.Mesh(geometry, material);
    track(geometry, null);
    return mesh;
  }

  function init(THREE) {
    if (disposed) return;

    var context;
    try {
      context = canvas.getContext("webgl2", { alpha: true, antialias: true }) ||
        canvas.getContext("webgl", { alpha: true, antialias: true });
    } catch (error) {
      fail();
      return;
    }

    if (!context) {
      fail();
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        context: context,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch (error) {
      fail();
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.026);

    var camera = new THREE.PerspectiveCamera(41, 1, 0.1, 100);
    camera.position.set(0, 0.1, 10);

    var group = new THREE.Group();
    group.position.set(2.55, 0.15, 0);
    scene.add(group);

    var gold = new THREE.MeshStandardMaterial({
      color: 0xd6a928,
      metalness: 1,
      roughness: 0.28,
      transparent: true,
      opacity: 0.82
    });
    track(null, gold);

    var darkGold = new THREE.MeshStandardMaterial({
      color: 0x7f6115,
      metalness: 0.8,
      roughness: 0.48,
      transparent: true,
      opacity: 0.5
    });
    track(null, darkGold);

    var lineGold = new THREE.LineBasicMaterial({
      color: 0xf5c518,
      transparent: true,
      opacity: 0.52
    });
    track(null, lineGold);

    var lineSoft = new THREE.LineBasicMaterial({
      color: 0xd6a928,
      transparent: true,
      opacity: 0.22
    });
    track(null, lineSoft);

    var ivoryLine = new THREE.LineBasicMaterial({
      color: 0xf5f2eb,
      transparent: true,
      opacity: 0.13
    });
    track(null, ivoryLine);

    // Nested portals — the signature architectural gesture.
    var portalA = createArchLine(THREE, 3.65, 5.1, 0.7, lineGold);
    var portalB = createArchLine(THREE, 4.55, 6.15, 0.9, lineSoft);
    var portalC = createArchLine(THREE, 5.5, 7.3, 1.1, ivoryLine);

    portalA.position.z = 0.35;
    portalB.position.z = -0.45;
    portalC.position.z = -1.35;
    portalB.rotation.y = -0.2;
    portalC.rotation.y = 0.26;

    group.add(portalA, portalB, portalC);

    // A skeletal frame gives the portal an architectural scale.
    var frame = new THREE.Group();
    var verticals = [-2.15, -1.28, 1.28, 2.15];
    verticals.forEach(function (x) {
      var bar = createThinBar(THREE, 0.018, 6.6, 0.018, gold);
      bar.position.set(x, 0, -0.9);
      frame.add(bar);
    });

    var horizontals = [-2.9, -1.55, 0.2, 1.95, 3.1];
    horizontals.forEach(function (y) {
      var bar = createThinBar(THREE, 4.7, 0.018, 0.018, darkGold);
      bar.position.set(0, y, -0.9);
      frame.add(bar);
    });

    frame.rotation.y = 0.1;
    frame.rotation.z = -0.02;
    group.add(frame);

    // A wireframe monolith, rotated out of plane.
    var monolithGeo = new THREE.BoxGeometry(1.7, 3.9, 1.1);
    var monolithEdges = new THREE.EdgesGeometry(monolithGeo);
    var monolith = new THREE.LineSegments(monolithEdges, lineSoft);
    monolith.position.set(-2.5, -0.2, -2.2);
    monolith.rotation.set(0.15, 0.65, 0.08);
    group.add(monolith);
    track(monolithGeo, null);
    track(monolithEdges, lineSoft);

    // Floating brass forms are drawn as edges, not solid cards. This keeps
    // the composition architectural and lets the photograph breathe.
    var shardData = [
      { size: [0.5, 1.2, 0.018], pos: [-3.4, 1.45, 0.2], rot: [0.15, 0.55, -0.15] },
      { size: [0.58, 1.42, 0.018], pos: [3.35, 1.2, -0.6], rot: [-0.1, -0.6, 0.22] },
      { size: [0.44, 0.95, 0.018], pos: [3.6, -1.7, 0.7], rot: [0.28, -0.4, 0.1] },
      { size: [0.38, 0.78, 0.018], pos: [-3.8, -1.45, 0.34], rot: [-0.1, 0.5, 0.15] }
    ];

    var shards = [];
    shardData.forEach(function (data) {
      var geometry = new THREE.BoxGeometry(data.size[0], data.size[1], data.size[2]);
      var edges = new THREE.EdgesGeometry(geometry);
      var mesh = new THREE.LineSegments(edges, lineSoft);
      mesh.position.set(data.pos[0], data.pos[1], data.pos[2]);
      mesh.rotation.set(data.rot[0], data.rot[1], data.rot[2]);
      group.add(mesh);
      shards.push(mesh);
      track(geometry, null);
      track(edges, null);
    });

    // A single luminous ring adds a softer, more human counterpoint.
    var ringGeo = new THREE.TorusGeometry(3.5, 0.008, 8, 180);
    var ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5c518,
      transparent: true,
      opacity: 0.34
    });
    var ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0.35, 0.1, -2.6);
    ring.rotation.set(1.24, 0.18, -0.2);
    group.add(ring);
    track(ringGeo, ringMat);

    // Particle dust — deliberately sparse.
    var particleCount = 420;
    var positions = new Float32Array(particleCount * 3);
    for (var i = 0; i < particleCount; i += 1) {
      var radius = 3.2 + Math.random() * 5.5;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8.8;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    var particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    var particleMat = new THREE.PointsMaterial({
      color: 0xf5c518,
      size: 0.025,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      depthWrite: false
    });
    var particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);
    track(particleGeo, particleMat);

    // Light: warm key, cool fill, golden rim.
    var ambient = new THREE.AmbientLight(0xffffff, 0.42);
    var key = new THREE.DirectionalLight(0xffe6a6, 2.1);
    key.position.set(-4, 5, 5);
    var fill = new THREE.DirectionalLight(0x9ca8b8, 0.65);
    fill.position.set(5, -3, 2);
    var rim = new THREE.PointLight(0xf5c518, 16, 14, 2);
    rim.position.set(1.5, 2.2, 3);
    scene.add(ambient, key, fill, rim);

    sceneState = {
      scene: scene,
      camera: camera,
      group: group,
      ring: ring,
      portalA: portalA,
      portalB: portalB,
      portalC: portalC,
      shards: shards,
      particles: particles,
      frame: frame
    };

    clock = new THREE.Clock();

    function resize() {
      if (!renderer) return;
      var bounds = canvas.getBoundingClientRect();
      var width = Math.max(1, bounds.width);
      var height = Math.max(1, bounds.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      var mobile = width < 900;
      group.position.x = mobile ? 1.35 : 2.55;
      group.scale.setScalar(mobile ? 0.78 : 1);
      camera.position.z = mobile ? 11.5 : 10;
    }

    var pointerX = 0;
    var pointerY = 0;
    var targetPointerX = 0;
    var targetPointerY = 0;
    var scrollValue = 0;

    function onPointerMove(event) {
      targetPointerX = (event.clientX / window.innerWidth) * 2 - 1;
      targetPointerY = -((event.clientY / window.innerHeight) * 2 - 1);
    }

    function onScroll() {
      scrollValue = Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    var observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      observer.observe(hero);
    }

    document.addEventListener("visibilitychange", function () {
      active = !document.hidden;
      if (active && !frameId) animate();
    });

    canvas.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      fail();
    }, false);

    resize();
    document.documentElement.classList.add("webgl-ready");
    animate();

    function animate() {
      if (disposed) return;
      frameId = window.requestAnimationFrame(animate);

      if (!active || !visible) return;

      var delta = Math.min(clock.getDelta(), 0.05);
      var t = clock.elapsedTime;

      pointerX += (targetPointerX - pointerX) * 0.045;
      pointerY += (targetPointerY - pointerY) * 0.045;

      group.rotation.y = Math.sin(t * 0.10) * 0.055 + pointerX * 0.10 + scrollValue * 0.22;
      group.rotation.x = Math.cos(t * 0.08) * 0.018 + pointerY * 0.045;
      group.position.y = 0.15 + Math.sin(t * 0.32) * 0.055 - scrollValue * 0.35;

      portalA.rotation.y = Math.sin(t * 0.12) * 0.09;
      portalB.rotation.y = -0.2 + Math.sin(t * 0.09 + 1.4) * 0.06;
      portalC.rotation.y = 0.26 + Math.sin(t * 0.07 + 2.8) * 0.04;

      portalA.rotation.z = Math.sin(t * 0.16) * 0.012;
      portalB.rotation.z = Math.cos(t * 0.13) * 0.01;

      frame.rotation.y = 0.1 + Math.sin(t * 0.08) * 0.035;
      ring.rotation.z = -0.2 + t * 0.025;
      ring.rotation.x = 1.24 + Math.sin(t * 0.14) * 0.04;

      particles.rotation.y = t * 0.012;
      particles.position.y = Math.sin(t * 0.22) * 0.08;

      shards.forEach(function (shard, index) {
        shard.position.y += Math.sin(t * 0.35 + index * 1.7) * 0.0008;
        shard.rotation.z += Math.sin(t * 0.18 + index) * 0.0004;
      });

      camera.position.x += (pointerX * 0.26 - camera.position.x) * 0.035;
      camera.position.y += (0.1 + pointerY * 0.16 - camera.position.y) * 0.035;
      camera.lookAt(1.0, 0.1, 0);

      renderer.render(scene, camera);
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      if (observer) observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      resources.forEach(function (resource) {
        if (resource.value && typeof resource.value.dispose === "function") {
          resource.value.dispose();
        }
      });
      resources.length = 0;
      renderer.dispose();
    }

    window.addEventListener("pagehide", dispose, { once: true });
  }

  import(THREE_URL)
    .then(function (module) {
      init(module);
    })
    .catch(function () {
      fail();
    });
})();
