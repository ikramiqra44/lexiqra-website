/* =====================================================
   LEXIQRA - COMPLETE JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================R
     MOBILE NAVIGATION
     ===================================================== */

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* =====================================================
     FOOTER YEAR
     ===================================================== */

  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* =====================================================
     LEXIQRA 3D GLOBE
     ===================================================== */

  const canvas = document.getElementById("lexiqra-globe");

  if (!canvas) {
    return;
  }

  if (typeof THREE === "undefined") {
    console.warn("LexIqra globe: Three.js is not available.");
    return;
  }


  /* =====================================================
     ACCESSIBILITY + DEVICE
     ===================================================== */

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const isMobile = window.matchMedia(
    "(max-width: 640px)"
  ).matches;


  /*
     Desktop stays exactly as before.

     Mobile gets denser visual effects because a smaller
     portion of the globe is visible on narrow screens.
  */

  const cityDensityMultiplier =
    isMobile ? 3.0 : 1.8;

  const goldPointCount =
    isMobile ? 800 : 480;


  /* =====================================================
     SCENE
     ===================================================== */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    1,
    0.1,
    100
  );

  camera.position.set(
    0,
    0.02,
    4.65
  );


  /* =====================================================
     RENDERER
     ===================================================== */

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 2)
  );

  renderer.setClearColor(0x000000, 0);


  /* =====================================================
     MAIN GLOBE GROUP
     ===================================================== */

  const globe = new THREE.Group();

  scene.add(globe);

  globe.rotation.z = -0.12;
  globe.rotation.x = 0.08;
  globe.rotation.y = -0.35;


  /* =====================================================
     EARTH
     ===================================================== */

  const earthGeometry = new THREE.SphereGeometry(
    1.42,
    96,
    96
  );

  const earthMaterial = new THREE.MeshPhongMaterial({
    color: 0x032a55,
    emissive: 0x00152d,
    emissiveIntensity: 0.85,
    shininess: 38,
    specular: 0x0a5795,
    transparent: true,
    opacity: 0.99
  });
 
  const earth = new THREE.Mesh(
    earthGeometry,
    earthMaterial
  );

  globe.add(earth);


  /* =====================================================
     WORLD CONTINENTS
     ===================================================== */

  const worldTextureLoader =
    new THREE.TextureLoader();

  const worldTexture =
    worldTextureLoader.load(
      "assets/world-map.png"
    );

  worldTexture.colorSpace =
    THREE.SRGBColorSpace;


  const worldGeometry =
    new THREE.SphereGeometry(
      1.435,
      96,
      96
    );

const worldMaterial = new THREE.MeshBasicMaterial({
  map: worldTexture,
  transparent: true,
  opacity: isMobile ? 0.82 : 0.42,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

  const worldContinents =
    new THREE.Mesh(
      worldGeometry,
      worldMaterial
    );


  globe.add(worldContinents);
   
  /* =====================================================
     INNER OCEAN DEPTH
     ===================================================== */

  const oceanDepthGeometry = new THREE.SphereGeometry(
    1.425,
    72,
    72
  );

  const oceanDepthMaterial = new THREE.MeshBasicMaterial({
    color: 0x064f8f,
    transparent: true,
    opacity: 0.055,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const oceanDepth = new THREE.Mesh(
    oceanDepthGeometry,
    oceanDepthMaterial
  );

  globe.add(oceanDepth);


  /* =====================================================
     SUBTLE TECHNICAL GRID
     ===================================================== */

  const gridGeometry = new THREE.SphereGeometry(
    1.445,
    48,
    32
  );

  const gridMaterial = new THREE.MeshBasicMaterial({
    color: 0x4ba4df,
    wireframe: true,
    transparent: true,
    opacity: 0.026,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const grid = new THREE.Mesh(
    gridGeometry,
    gridMaterial
  );

  globe.add(grid);


  /* =====================================================
     ATMOSPHERIC SHELL
     ===================================================== */

  const atmosphereGeometry = new THREE.SphereGeometry(
    1.53,
    96,
    96
  );

  const atmosphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x178dff,
    transparent: true,
    opacity: 0.07,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const atmosphere = new THREE.Mesh(
    atmosphereGeometry,
    atmosphereMaterial
  );

  globe.add(atmosphere);


  /* =====================================================
     SECOND ATMOSPHERE RIM
     ===================================================== */

  const atmosphereOuterGeometry = new THREE.SphereGeometry(
    1.58,
    72,
    72
  );

  const atmosphereOuterMaterial = new THREE.MeshBasicMaterial({
    color: 0x0879d7,
    transparent: true,
    opacity: 0.025,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const atmosphereOuter = new THREE.Mesh(
    atmosphereOuterGeometry,
    atmosphereOuterMaterial
  );

  globe.add(atmosphereOuter);


  /* =====================================================
     LIGHTING
     ===================================================== */

  const ambientLight = new THREE.AmbientLight(
    0x315f89,
    1.45
  );

  scene.add(ambientLight);


  const blueLight = new THREE.PointLight(
    0x178fff,
    4.3,
    14
  );

  blueLight.position.set(
    -3.5,
    2.3,
    4.5
  );

  scene.add(blueLight);


  const rimLight = new THREE.PointLight(
    0x0c68bd,
    2.2,
    12
  );

  rimLight.position.set(
    3.2,
    -1.8,
    2.2
  );

  scene.add(rimLight);


  const goldLight = new THREE.PointLight(
    0xe7ad38,
    2.2,
    12
  );

  goldLight.position.set(
    3.2,
    2.5,
    3.4
  );

  scene.add(goldLight);


  /* =====================================================
     HELPERS
     ===================================================== */

  function randomPointOnSphere(radius) {

    const u = Math.random();
    const v = Math.random();

    const theta =
      2 * Math.PI * u;

    const phi =
      Math.acos(2 * v - 1);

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


  function latLonToVector3(
    latitude,
    longitude,
    radius
  ) {

    const lat =
      latitude * Math.PI / 180;

    const lon =
      -longitude * Math.PI / 180;

    return new THREE.Vector3(
      radius *
        Math.cos(lat) *
        Math.cos(lon),

      radius *
        Math.sin(lat),

      radius *
        Math.cos(lat) *
        Math.sin(lon)
    );
  }


  /* =====================================================
     WORLD / CONTINENT LIGHT DATA
     ===================================================== */

  const regions = [

    /* EUROPE */

    {
      latMin: 36,
      latMax: 61,
      lonMin: -10,
      lonMax: 35,
      amount: 290
    },

    /* UNITED KINGDOM / NORTH WEST EUROPE */

    {
      latMin: 49,
      latMax: 58,
      lonMin: -8,
      lonMax: 12,
      amount: 130
    },

    /* NORTH AFRICA */

    {
      latMin: 16,
      latMax: 36,
      lonMin: -15,
      lonMax: 42,
      amount: 120
    },

    /* AFRICA */

    {
      latMin: -34,
      latMax: 17,
      lonMin: -17,
      lonMax: 44,
      amount: 150
    },

    /* MIDDLE EAST */

    {
      latMin: 18,
      latMax: 40,
      lonMin: 34,
      lonMax: 62,
      amount: 125
    },

    /* SOUTH ASIA */

    {
      latMin: 7,
      latMax: 35,
      lonMin: 65,
      lonMax: 91,
      amount: 175
    },

    /* EAST ASIA */

    {
      latMin: 20,
      latMax: 50,
      lonMin: 95,
      lonMax: 145,
      amount: 185
    },

    /* NORTH AMERICA */

    {
      latMin: 25,
      latMax: 57,
      lonMin: -125,
      lonMax: -67,
      amount: 180
    },

    /* SOUTH AMERICA */

    {
      latMin: -45,
      latMax: 10,
      lonMin: -80,
      lonMax: -35,
      amount: 125
    }

  ];


  /* =====================================================
     MICRO CITY LIGHTS
     ===================================================== */

  const cityPositions = [];

  regions.forEach(region => {

    for (
      let i = 0;
      i < region.amount * cityDensityMultiplier;
      i++
    ) {

      const latitude =
        region.latMin +
        Math.random() *
        (region.latMax - region.latMin);

      const longitude =
        region.lonMin +
        Math.random() *
        (region.lonMax - region.lonMin);

      const point =
        latLonToVector3(
          latitude,
          longitude,
          1.455 +
          Math.random() * 0.012
        );

      cityPositions.push(
        point.x,
        point.y,
        point.z
      );
    }
  });


  const cityGeometry =
    new THREE.BufferGeometry();

  cityGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      cityPositions,
      3
    )
  );


  const cityMaterial =
    new THREE.PointsMaterial({
      color: 0xd9f1ff,
      size: isMobile ? 0.014 : 0.012,
      transparent: true,
      opacity: 0.90,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });


  const cityLights =
    new THREE.Points(
      cityGeometry,
      cityMaterial
    );

  globe.add(cityLights);

   /* =====================================================
   PERMANENT GLOBAL WHITE LIGHTS
   ===================================================== */
/* =====================================================
   GOLD GLOBAL NETWORK
   Thin gold connections across the globe
   ===================================================== */

const goldNetworkGroup = new THREE.Group();
globe.add(goldNetworkGroup);


/* -------------------------------------
   NETWORK POINTS
   ------------------------------------- */

const goldNetworkLocations = [
  [51.5074, -0.1278],    // London
  [48.8566, 2.3522],     // Paris
  [52.5200, 13.4050],    // Berlin
  [52.2297, 21.0122],    // Warsaw
  [40.4168, -3.7038],    // Madrid
  [41.9028, 12.4964],    // Rome

  [40.7128, -74.0060],   // New York
  [43.6532, -79.3832],   // Toronto
  [34.0522, -118.2437],  // Los Angeles
  [19.4326, -99.1332],   // Mexico City
  [-23.5505, -46.6333],  // Sao Paulo

  [25.2048, 55.2708],    // Dubai
  [24.8607, 67.0011],    // Karachi
  [28.6139, 77.2090],    // Delhi
  [1.3521, 103.8198],    // Singapore
  [35.6762, 139.6503],   // Tokyo
  [37.5665, 126.9780],   // Seoul

  [-1.2921, 36.8219],    // Nairobi
  [-33.9249, 18.4241],   // Cape Town

  [-33.8688, 151.2093],  // Sydney
  [-37.8136, 144.9631]   // Melbourne
];


/* -------------------------------------
   CREATE NETWORK NODES
   ------------------------------------- */

const goldNetworkNodes =
  goldNetworkLocations.map(
    ([lat, lon]) =>
      latLonToVector3(
        lat,
        lon,
        1.485
      )
  );


const goldNodePositions = [];

goldNetworkNodes.forEach(point => {

  goldNodePositions.push(
    point.x,
    point.y,
    point.z
  );

});


const goldNodeGeometry =
  new THREE.BufferGeometry();

goldNodeGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(
    goldNodePositions,
    3
  )
);


const goldNodeMaterial =
  new THREE.PointsMaterial({
    color: 0xf2bd45,
    size: isMobile ? 0.025 : 0.018,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });


const goldNetworkPoints =
  new THREE.Points(
    goldNodeGeometry,
    goldNodeMaterial
  );


goldNetworkGroup.add(
  goldNetworkPoints
);


/* -------------------------------------
   CONNECTION LIST
   ------------------------------------- */

const goldConnections = [

  /* EUROPE */

  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 4],
  [1, 5],
  [2, 3],
  [3, 5],
  [4, 5],

  /* EUROPE -> AMERICAS */

  [0, 6],
  [0, 7],
  [1, 6],
  [4, 9],
  [4, 10],

  /* NORTH AMERICA */

  [6, 7],
  [6, 8],
  [7, 8],
  [8, 9],
  [9, 10],

  /* EUROPE -> MIDDLE EAST */

  [0, 11],
  [2, 11],
  [3, 11],
  [5, 11],

  /* MIDDLE EAST -> ASIA */

  [11, 12],
  [11, 13],
  [12, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [16, 17],

  /* AFRICA */

  [5, 17],
  [11, 17],
  [17, 18],
  [10, 18],

  /* ASIA -> AUSTRALIA */

  [14, 19],
  [16, 19],
  [16, 20],
  [19, 20],

  /* TRANS-PACIFIC */

  [8, 15],
  [8, 16]

];


/* -------------------------------------
   CREATE CURVED GOLD CONNECTION
   ------------------------------------- */

function createGoldNetworkLine(
  start,
  end
) {

  const midpoint =
    start.clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize();


  const distance =
    start.distanceTo(end);


  const height =
    1.51 +
    Math.min(
      distance * 0.16,
      0.22
    );


  midpoint.multiplyScalar(
    height
  );


  const curve =
    new THREE.QuadraticBezierCurve3(
      start,
      midpoint,
      end
    );


  const points =
    curve.getPoints(42);


  const geometry =
    new THREE.BufferGeometry()
      .setFromPoints(points);


  const material =
    new THREE.LineBasicMaterial({
      color: 0xd9a93b,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });


  const line =
    new THREE.Line(
      geometry,
      material
    );


  goldNetworkGroup.add(line);

}


/* -------------------------------------
   BUILD GLOBAL NETWORK
   ------------------------------------- */

goldConnections.forEach(
  ([startIndex, endIndex]) => {

    createGoldNetworkLine(
      goldNetworkNodes[startIndex],
      goldNetworkNodes[endIndex]
    );

  }
);

  /* =====================================================
     SMALL GOLD SURFACE LIGHTS
     ===================================================== */

  const goldPositions = [];

  for (
    let i = 0;
    i < goldPointCount;
    i++
  ) {

    const region =
      regions[
        Math.floor(
          Math.random() *
          regions.length
        )
      ];

    const latitude =
      region.latMin +
      Math.random() *
      (region.latMax - region.latMin);

    const longitude =
      region.lonMin +
      Math.random() *
      (region.lonMax - region.lonMin);

    const point =
      latLonToVector3(
        latitude,
        longitude,
        1.47
      );

    goldPositions.push(
      point.x,
      point.y,
      point.z
    );
  }


  const goldPointGeometry =
    new THREE.BufferGeometry();

  goldPointGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      goldPositions,
      3
    )
  );


  const goldPointMaterial =
    new THREE.PointsMaterial({
      color: 0xffcf5a,
      size: isMobile ? 0.014 : 0.011,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });


  const goldSurfaceLights =
    new THREE.Points(
      goldPointGeometry,
      goldPointMaterial
    );

  globe.add(goldSurfaceLights);


  /* =====================================================
     IMPORTANT NETWORK LOCATIONS
     ===================================================== */

  const networkLocations = [

    /* London */
    [51.5074, -0.1278],

    /* Manchester */
    [53.4808, -2.2426],

    /* Paris */
    [48.8566, 2.3522],

    /* Amsterdam */
    [52.3676, 4.9041],

    /* Berlin */
    [52.5200, 13.4050],

    /* Warsaw */
    [52.2297, 21.0122],

    /* Madrid */
    [40.4168, -3.7038],

    /* Rome */
    [41.9028, 12.4964],

    /* Dubai */
    [25.2048, 55.2708],

    /* Islamabad */
    [33.6844, 73.0479],

    /* Karachi */
    [24.8607, 67.0011],

    /* Delhi */
    [28.6139, 77.2090],

    /* Singapore */
    [1.3521, 103.8198],

    /* Tokyo */
    [35.6762, 139.6503],

    /* New York */
    [40.7128, -74.0060],

    /* Toronto */
    [43.6532, -79.3832],

    /* Los Angeles */
    [34.0522, -118.2437],

    /* São Paulo */
    [-23.5505, -46.6333],

    /* Cape Town */
    [-33.9249, 18.4241],

    /* Nairobi */
    [-1.2921, 36.8219]

  ];


  const hubs = [];


  const hubGeometry =
    new THREE.SphereGeometry(
      isMobile ? 0.018 : 0.014,
      10,
      10
    );


  const hubMaterial =
    new THREE.MeshBasicMaterial({
      color: 0xffc65a,
      transparent: true,
      opacity: 0.92
    });


  networkLocations.forEach(
    (location, index) => {

      const position =
        latLonToVector3(
          location[0],
          location[1],
          1.49
        );

      const hub =
        new THREE.Mesh(
          hubGeometry,
          hubMaterial
        );

      hub.position.copy(position);

      hub.userData.phase =
        Math.random() *
        Math.PI *
        2;

      hub.userData.speed =
        0.002 +
        Math.random() *
        0.0015;

      hub.userData.index =
        index;

      globe.add(hub);

      hubs.push(hub);
    }
  );


  /* =====================================================
     NETWORK ARCS
     ===================================================== */

  const arcs = [];


  function createArc(
    startIndex,
    endIndex
  ) {

    const start =
      latLonToVector3(
        networkLocations[startIndex][0],
        networkLocations[startIndex][1],
        1.495
      );

    const end =
      latLonToVector3(
        networkLocations[endIndex][0],
        networkLocations[endIndex][1],
        1.495
      );


    const distance =
      start.distanceTo(end);


    const height =
      1.60 +
      Math.min(
        distance * 0.16,
        0.40
      );


    const middle =
      start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(height);


    const curve =
      new THREE.QuadraticBezierCurve3(
        start,
        middle,
        end
      );


    const points =
      curve.getPoints(80);


    const geometry =
      new THREE.BufferGeometry()
        .setFromPoints(points);


    const material =
      new THREE.LineBasicMaterial({
        color: 0xe5ad42,
        transparent: true,
        opacity: isMobile ? 0.42 : 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });


    const line =
      new THREE.Line(
        geometry,
        material
      );


    globe.add(line);


    /* -------------------------------------
       SMALL MOVING SPARK
       ------------------------------------- */

    const sparkGeometry =
      new THREE.SphereGeometry(
        isMobile ? 0.020 : 0.016,
        8,
        8
      );


    const sparkMaterial =
      new THREE.MeshBasicMaterial({
        color: 0xffe5a0,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });


    const spark =
      new THREE.Mesh(
        sparkGeometry,
        sparkMaterial
      );


    globe.add(spark);


    /* -------------------------------------
       SMALL SPARK HALO
       ------------------------------------- */

    const haloGeometry =
      new THREE.SphereGeometry(
        isMobile ? 0.038 : 0.030,
        8,
        8
      );


    const haloMaterial =
      new THREE.MeshBasicMaterial({
        color: 0xf4bb48,
        transparent: true,
        opacity: isMobile ? 0.20 : 0.13,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });


    const halo =
      new THREE.Mesh(
        haloGeometry,
        haloMaterial
      );


    globe.add(halo);


    arcs.push({
      curve,
      line,
      spark,
      halo,
      progress: Math.random(),
      speed:
        0.00075 +
        Math.random() *
        0.00085
    });
  }


  /* =====================================================
     CURATED CONNECTIONS
     ===================================================== */

  const desktopConnections = [

    [0, 2],
    [0, 3],
    [0, 5],
    [0, 8],
    [0, 9],
    [0, 14],

    [2, 4],
    [2, 6],
    [3, 4],

    [5, 9],

    [8, 9],
    [8, 12],

    [9, 10],
    [9, 11],

    [11, 12],

    [12, 13],

    [14, 15],
    [14, 16],
    [14, 17],

    [18, 19]

  ];


  /*
     Extra connections are created ONLY on mobile.
     Desktop therefore keeps exactly the existing network.
  */

  const mobileExtraConnections = [

    [0, 1],
    [0, 4],
    [0, 6],
    [0, 7],
    [0, 10],
    [0, 11],
    [0, 12],

    [1, 2],
    [1, 3],
    [1, 5],

    [2, 3],
    [2, 5],
    [2, 7],
    [2, 8],

    [3, 5],
    [3, 6],
    [3, 8],

    [4, 5],
    [4, 7],
    [4, 13],

    [5, 6],
    [5, 8],
    [5, 11],

    [6, 7],
    [6, 8],

    [8, 10],
    [8, 11],
    [8, 13],

    [9, 12],
    [9, 13],

    [10, 11],
    [10, 12],

    [11, 13],

    [14, 18],
    [15, 16],
    [15, 17],
    [16, 17],

    [17, 18],
    [18, 14]

  ];


  const connections =
    isMobile
      ? desktopConnections.concat(mobileExtraConnections)
      : desktopConnections;


  connections.forEach(connection => {
    createArc(
      connection[0],
      connection[1]
    );
  });


  /* =====================================================
     SUBTLE OUTER ORBITS
     ===================================================== */

  const orbitGroup =
    new THREE.Group();

  globe.add(orbitGroup);


  function createOrbit(
    radius,
    flatten,
    rotationX,
    rotationY,
    rotationZ,
    opacity
  ) {

    const curve =
      new THREE.EllipseCurve(
        0,
        0,
        radius,
        radius * flatten,
        0,
        Math.PI * 2,
        false,
        0
      );


    const points =
      curve
        .getPoints(160)
        .map(point =>
          new THREE.Vector3(
            point.x,
            point.y,
            0
          )
        );


    const geometry =
      new THREE.BufferGeometry()
        .setFromPoints(points);


    const material =
      new THREE.LineBasicMaterial({
        color: 0xdba63d,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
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

    orbit.rotation.z =
      rotationZ;


    orbitGroup.add(orbit);
  }


  createOrbit(
    1.83,
    0.34,
    0.48,
    0.20,
    0.15,
    isMobile ? 0.20 : 0.14
  );


  createOrbit(
    1.91,
    0.28,
    -0.58,
    0.75,
    -0.12,
    isMobile ? 0.16 : 0.10
  );


  /* =====================================================
     FLOATING SPACE PARTICLES
     ===================================================== */

  const particleCount =
    isMobile ? 190 : 115;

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
      1.9 +
      Math.random() *
      1.9;


    const point =
      randomPointOnSphere(radius);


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
      color: 0xe5b24b,
      size: isMobile ? 0.013 : 0.010,
      transparent: true,
      opacity: isMobile ? 0.58 : 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );


  scene.add(particles);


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

  let globeVisible = true;


  if (
    "IntersectionObserver" in window
  ) {

    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(entry => {
            globeVisible =
              entry.isIntersecting;
          });

        },
        {
          threshold: 0.01
        }
      );


    observer.observe(canvas);
  }


  /* =====================================================
     ANIMATION
     ===================================================== */

  let lastTime =
    performance.now();


  function animate(time) {

    requestAnimationFrame(animate);


    if (!globeVisible) {

      lastTime = time;

      return;
    }


    const delta =
      Math.min(
        time - lastTime,
        40
      );


    lastTime = time;


    if (!reduceMotion) {

      /* -------------------------------------
         SLOW EARTH ROTATION
         ------------------------------------- */

      globe.rotation.y +=
        0.000032 *
        delta;


      globe.rotation.x =
        0.08 +
        Math.sin(
          time * 0.00012
        ) *
        0.018;


      /* -------------------------------------
         VERY SUBTLE GRID MOVEMENT
         ------------------------------------- */

      grid.rotation.y +=
        0.000003 *
        delta;


      /* -------------------------------------
         CITY LIGHT PULSE

         Minimum opacity remains high so
         points never disappear.
         ------------------------------------- */


cityMaterial.opacity = 0.90;

goldPointMaterial.opacity =
  0.82 +
  Math.sin(
    time * 0.0015
  ) *
  0.04;

      /* -------------------------------------
         HUB PULSE
         ------------------------------------- */

      hubs.forEach(hub => {

        const pulse =
          1 +
          Math.sin(
            time *
              hub.userData.speed +
              hub.userData.phase
          ) *
          0.30;


        hub.scale.setScalar(
          Math.max(
            0.72,
            pulse
          )
        );
      });


      /* -------------------------------------
         MOVING NETWORK SPARKS
         ------------------------------------- */

      arcs.forEach(arc => {

        arc.progress +=
          arc.speed *
          (delta / 16.67);


        if (
          arc.progress > 1
        ) {
          arc.progress = 0;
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
          0.85 +
          Math.sin(
            time * 0.006 +
            arc.progress * 8
          ) *
          0.14;


        arc.spark.scale.setScalar(
          pulse
        );


        arc.halo.scale.setScalar(
          0.9 +
          pulse * 0.20
        );
      });


      /* -------------------------------------
         ORBITS
         ------------------------------------- */

      orbitGroup.rotation.y +=
        0.000009 *
        delta;


      orbitGroup.rotation.z +=
        0.000004 *
        delta;


      /* -------------------------------------
         BACKGROUND PARTICLES
         ------------------------------------- */

      particles.rotation.y -=
        0.000006 *
        delta;


      particles.rotation.x =
        Math.sin(
          time * 0.00006
        ) *
        0.025;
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
