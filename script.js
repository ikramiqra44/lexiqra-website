/* =====================================================
   LEXIQRA - COMPLETE JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     MOBILE NAVIGATION
     ===================================================== */

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");

  if (toggle && nav) {

    toggle.addEventListener("click", () => {

      const opened = nav.classList.toggle("open");

      toggle.setAttribute(
        "aria-expanded",
        String(opened)
      );

    });


    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        toggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  /* =====================================================
     FOOTER YEAR
     ===================================================== */

  const year = document.querySelector("#year");

  if (year) {
    year.textContent =
      new Date().getFullYear();
  }


  /* =====================================================
     LEXIQRA 3D GLOBE
     ===================================================== */

  const canvas =
    document.getElementById("lexiqra-globe");


  /*
   * Dashboard is only present on the homepage.
   * Other LexIqra pages can therefore continue using
   * this same script.js without errors.
   */

  if (!canvas) {
    return;
  }


  /*
   * Three.js must be available.
   * If it failed to load, the rest of the website
   * still continues to work normally.
   */

  if (typeof THREE === "undefined") {

    console.warn(
      "LexIqra globe: Three.js is not available."
    );

    return;
  }


  /* =====================================================
     REDUCED MOTION
     ===================================================== */

  const reduceMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


  /* =====================================================
     SCENE
     ===================================================== */

  const scene =
    new THREE.Scene();


  const camera =
    new THREE.PerspectiveCamera(
      40,
      1,
      0.1,
      100
    );


  camera.position.set(
    0,
    0,
    4.5
  );


  /* =====================================================
     RENDERER
     ===================================================== */

  const renderer =
    new THREE.WebGLRenderer({

      canvas: canvas,

      alpha: true,

      antialias: true,

      powerPreference:
        "high-performance"

    });


  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio || 1,
      2
    )
  );


  renderer.setClearColor(
    0x000000,
    0
  );


  /* =====================================================
     GLOBE GROUP
     ===================================================== */

  const globe =
    new THREE.Group();


  scene.add(globe);


  /*
   * Slight tilt gives the globe the same
   * presentation angle as the LexIqra visual.
   */

  globe.rotation.z =
    -0.10;


  /* =====================================================
     MAIN EARTH
     ===================================================== */

  const earthGeometry =
    new THREE.SphereGeometry(
      1.42,
      72,
      72
    );


  const earthMaterial =
    new THREE.MeshPhongMaterial({

      color:
        0x063d78,

      emissive:
        0x001a38,

      emissiveIntensity:
        0.9,

      shininess:
        48,

      transparent:
        true,

      opacity:
        0.98

    });


  const earth =
    new THREE.Mesh(
      earthGeometry,
      earthMaterial
    );


  globe.add(earth);


  /* =====================================================
     INNER BLUE GLOW
     ===================================================== */

  const innerGlowGeometry =
    new THREE.SphereGeometry(
      1.435,
      64,
      64
    );


  const innerGlowMaterial =
    new THREE.MeshBasicMaterial({

      color:
        0x0a6bc1,

      transparent:
        true,

      opacity:
        0.075,

      blending:
        THREE.AdditiveBlending,

      depthWrite:
        false

    });


  const innerGlow =
    new THREE.Mesh(
      innerGlowGeometry,
      innerGlowMaterial
    );


  globe.add(innerGlow);


  /* =====================================================
     GOLD NETWORK GRID
     ===================================================== */

  const wireGeometry =
    new THREE.SphereGeometry(
      1.455,
      30,
      20
    );


  const wireMaterial =
    new THREE.MeshBasicMaterial({

      color:
        0xe8b54b,

      wireframe:
        true,

      transparent:
        true,

      opacity:
        0.18,

      depthWrite:
        false

    });


  const wire =
    new THREE.Mesh(
      wireGeometry,
      wireMaterial
    );


  globe.add(wire);


  /* =====================================================
     OUTER ATMOSPHERE
     ===================================================== */

  const atmosphereGeometry =
    new THREE.SphereGeometry(
      1.54,
      72,
      72
    );


  const atmosphereMaterial =
    new THREE.MeshBasicMaterial({

      color:
        0x168cff,

      transparent:
        true,

      opacity:
        0.075,

      side:
        THREE.BackSide,

      blending:
        THREE.AdditiveBlending,

      depthWrite:
        false

    });


  const atmosphere =
    new THREE.Mesh(
      atmosphereGeometry,
      atmosphereMaterial
    );


  globe.add(atmosphere);


  /* =====================================================
     LIGHTS
     ===================================================== */

  const ambientLight =
    new THREE.AmbientLight(
      0x4d7eac,
      1.65
    );


  scene.add(
    ambientLight
  );


  /*
   * Strong blue light from left.
   */

  const blueLight =
    new THREE.PointLight(
      0x168cff,
      4.5,
      15
    );


  blueLight.position.set(
    -3.5,
    2.4,
    4.5
  );


  scene.add(
    blueLight
  );


  /*
   * Gold light from upper-right.
   */

  const goldLight =
    new THREE.PointLight(
      0xffbd3d,
      3.4,
      13
    );


  goldLight.position.set(
    3.2,
    2.6,
    3.5
  );


  scene.add(
    goldLight
  );


  /*
   * Small cool light from below.
   */

  const lowerLight =
    new THREE.PointLight(
      0x0d5fae,
      2,
      10
    );


  lowerLight.position.set(
    0,
    -3,
    2
  );


  scene.add(
    lowerLight
  );


  /* =====================================================
     RANDOM POINT ON SPHERE
     ===================================================== */

  function randomPointOnSphere(radius) {

    const u =
      Math.random();

    const v =
      Math.random();


    const theta =
      2 *
      Math.PI *
      u;


    const phi =
      Math.acos(
        2 * v - 1
      );


    return new THREE.Vector3(

      radius *
      Math.sin(phi) *
      Math.cos(theta),

      radius *
      Math.cos(phi),

      radius *
      Math.sin(phi) *
      Math.sin(theta)

    );

  }


  /* =====================================================
     GOLD NODES
     ===================================================== */

  const nodes = [];


  const nodeGeometry =
    new THREE.SphereGeometry(
      0.025,
      12,
      12
    );


  const nodeMaterial =
    new THREE.MeshBasicMaterial({

      color:
        0xffc857

    });


  for (
    let i = 0;
    i < 52;
    i++
  ) {

    const point =
      randomPointOnSphere(
        1.49
      );


    const node =
      new THREE.Mesh(
        nodeGeometry,
        nodeMaterial
      );


    node.position.copy(
      point
    );


    node.userData.phase =
      Math.random() *
      Math.PI *
      2;


    node.userData.speed =
      0.002 +
      Math.random() *
      0.002;


    globe.add(
      node
    );


    nodes.push(
      node
    );

  }


  /* =====================================================
     CONNECTION ARCS
     ===================================================== */

  const arcs = [];


  function createArc(
    start,
    end
  ) {

    /*
     * Midpoint is pushed away from Earth
     * to produce the flight-path curve.
     */

    const middle =
      start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(
          1.85 +
          Math.random() *
          0.25
        );


    const curve =
      new THREE.QuadraticBezierCurve3(
        start,
        middle,
        end
      );


    const points =
      curve.getPoints(
        64
      );


    const geometry =
      new THREE.BufferGeometry()
        .setFromPoints(
          points
        );


    const material =
      new THREE.LineBasicMaterial({

        color:
          0xe8ad37,

        transparent:
          true,

        opacity:
          0.38,

        blending:
          THREE.AdditiveBlending,

        depthWrite:
          false

      });


    const line =
      new THREE.Line(
        geometry,
        material
      );


    globe.add(
      line
    );


    /* -------------------------------------
       MOVING GOLD SPARK
       ------------------------------------- */

    const sparkGeometry =
      new THREE.SphereGeometry(
        0.036,
        12,
        12
      );


    const sparkMaterial =
      new THREE.MeshBasicMaterial({

        color:
          0xffe6a2,

        transparent:
          true,

        opacity:
          1,

        blending:
          THREE.AdditiveBlending

      });


    const spark =
      new THREE.Mesh(
        sparkGeometry,
        sparkMaterial
      );


    globe.add(
      spark
    );


    /* -------------------------------------
       SPARK HALO
       ------------------------------------- */

    const haloGeometry =
      new THREE.SphereGeometry(
        0.065,
        12,
        12
      );


    const haloMaterial =
      new THREE.MeshBasicMaterial({

        color:
          0xffc84c,

        transparent:
          true,

        opacity:
          0.20,

        blending:
          THREE.AdditiveBlending,

        depthWrite:
          false

      });


    const halo =
      new THREE.Mesh(
        haloGeometry,
        haloMaterial
      );


    globe.add(
      halo
    );


    arcs.push({

      curve: curve,

      line: line,

      spark: spark,

      halo: halo,

      progress:
        Math.random(),

      speed:
        0.0014 +
        Math.random() *
        0.0018

    });

  }


  /* =====================================================
     CREATE NETWORK CONNECTIONS
     ===================================================== */

  for (
    let i = 0;
    i < 19;
    i++
  ) {

    const start =
      randomPointOnSphere(
        1.50
      );


    const end =
      randomPointOnSphere(
        1.50
      );


    createArc(
      start,
      end
    );

  }


  /* =====================================================
     LARGE ORBIT RINGS
     ===================================================== */

  const orbitGroup =
    new THREE.Group();


  globe.add(
    orbitGroup
  );


  function createOrbit(
    radius,
    rotationX,
    rotationY,
    opacity
  ) {

    const curve =
      new THREE.EllipseCurve(

        0,
        0,

        radius,
        radius * 0.38,

        0,
        Math.PI * 2,

        false,

        0

      );


    const points =
      curve
        .getPoints(120)
        .map(point => {

          return new THREE.Vector3(
            point.x,
            point.y,
            0
          );

        });


    const geometry =
      new THREE.BufferGeometry()
        .setFromPoints(
          points
        );


    const material =
      new THREE.LineBasicMaterial({

        color:
          0xdca53b,

        transparent:
          true,

        opacity:
          opacity,

        blending:
          THREE.AdditiveBlending,

        depthWrite:
          false

      });


    const orbit =
      new THREE.LineLoop(
        geometry,
        material
      );


    orbit.rotation.x =
      rotationX;


    orbit.rotation.y =
      rotationY;


    orbitGroup.add(
      orbit
    );

  }


  createOrbit(
    1.88,
    0.45,
    0.35,
    0.28
  );


  createOrbit(
    1.95,
    -0.55,
    0.85,
    0.20
  );


  createOrbit(
    1.78,
    1.15,
    -0.45,
    0.18
  );


  /* =====================================================
     FLOATING PARTICLES
     ===================================================== */

  const particleCount =
    90;


  const particlePositions =
    new Float32Array(
      particleCount * 3
    );


  for (
    let i = 0;
    i < particleCount;
    i++
  ) {

    const radius =
      2 +
      Math.random() *
      1.7;


    const point =
      randomPointOnSphere(
        radius
      );


    particlePositions[
      i * 3
    ] = point.x;


    particlePositions[
      i * 3 + 1
    ] = point.y;


    particlePositions[
      i * 3 + 2
    ] = point.z;

  }


  const particleGeometry =
    new THREE.BufferGeometry();


  particleGeometry.setAttribute(

    "position",

    new THREE.BufferAttribute(
      particlePositions,
      3
    )

  );


  const particleMaterial =
    new THREE.PointsMaterial({

      color:
        0xe8b54b,

      size:
        0.018,

      transparent:
        true,

      opacity:
        0.55,

      blending:
        THREE.AdditiveBlending,

      depthWrite:
        false

    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );


  scene.add(
    particles
  );


  /* =====================================================
     RESIZE
     ===================================================== */

  function resizeGlobe() {

    const parent =
      canvas.parentElement;


    if (!parent) {
      return;
    }


    const width =
      parent.clientWidth;


    const height =
      parent.clientHeight;


    if (
      width <= 0 ||
      height <= 0
    ) {
      return;
    }


    renderer.setSize(
      width,
      height,
      false
    );


    camera.aspect =
      width / height;


    camera.updateProjectionMatrix();

  }


  resizeGlobe();


  window.addEventListener(
    "resize",
    resizeGlobe,
    { passive: true }
  );


  /* =====================================================
     VISIBILITY OPTIMISATION
     ===================================================== */

  let globeVisible =
    true;


  if (
    "IntersectionObserver"
    in window
  ) {

    const observer =
      new IntersectionObserver(

        entries => {

          entries.forEach(
            entry => {

              globeVisible =
                entry.isIntersecting;

            }
          );

        },

        {
          threshold:
            0.01
        }

      );


    observer.observe(
      canvas
    );

  }


  /* =====================================================
     ANIMATION
     ===================================================== */

  let lastTime =
    performance.now();


  function animate(time) {

    requestAnimationFrame(
      animate
    );


    if (!globeVisible) {
      return;
    }


    const delta =
      Math.min(
        time - lastTime,
        40
      );


    lastTime =
      time;


    if (!reduceMotion) {

      /* -------------------------------------
         EARTH ROTATION
         ------------------------------------- */

      globe.rotation.y +=
        0.000045 *
        delta;


      globe.rotation.x =
        Math.sin(
          time *
          0.00015
        ) *
        0.035;


      /* -------------------------------------
         ORBIT MOVEMENT
         ------------------------------------- */

      orbitGroup.rotation.y +=
        0.000018 *
        delta;


      orbitGroup.rotation.z +=
        0.000008 *
        delta;


      /* -------------------------------------
         FLOATING PARTICLES
         ------------------------------------- */

      particles.rotation.y -=
        0.000012 *
        delta;


      particles.rotation.x =
        Math.sin(
          time *
          0.00008
        ) *
        0.05;


      /* -------------------------------------
         PULSING GOLD NODES
         ------------------------------------- */

      nodes.forEach(
        node => {

          const pulse =
            1 +
            Math.sin(
              time *
              node.userData.speed +
              node.userData.phase
            ) *
            0.55;


          node.scale.setScalar(
            Math.max(
              0.55,
              pulse
            )
          );

        }
      );


      /* -------------------------------------
         MOVING SPARKS
         ------------------------------------- */

      arcs.forEach(
        arc => {

          arc.progress +=
            arc.speed *
            (delta / 16.67);


          if (
            arc.progress >
            1
          ) {

            arc.progress =
              0;

          }


          const position =
            arc.curve.getPoint(
              arc.progress
            );


          arc.spark.position.copy(
            position
          );


          arc.halo.position.copy(
            position
          );


          const pulse =
            1 +
            Math.sin(
              time *
              0.008 +
              arc.progress *
              10
            ) *
            0.25;


          arc.spark.scale.setScalar(
            pulse
          );


          arc.halo.scale.setScalar(
            0.85 +
            pulse *
            0.35
          );

        }
      );

    }


    renderer.render(
      scene,
      camera
    );

  }


  /* =====================================================
     FIRST FRAME
     ===================================================== */

  renderer.render(
    scene,
    camera
  );


  requestAnimationFrame(
    animate
  );

});
