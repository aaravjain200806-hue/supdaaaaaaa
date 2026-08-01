'use client';

import { useEffect, useRef } from 'react';

export default function SpaceCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Feature detection
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const testCanvas = document.createElement('canvas');
    const webglSupported = !!(
      testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
    );
    if (!webglSupported) return;

    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    const pixelRatio = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);
    const sphereDetail = isMobile ? 48 : 64;
    const starCount = isMobile ? 2000 : 3500;
    const flareParticleCount = isMobile ? 0 : 40;

    let THREE;
    try {
      THREE = require('three');
    } catch {
      return;
    }

    // ==========================================
    // 1. SCENE, CAMERA & RENDERER
    // ==========================================
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    containerRef.current.appendChild(renderer.domElement);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('Anonymous');

    // ==========================================
    // 2. PHOTOREALISTIC EARTH
    // ==========================================
    const spaceGroup = new THREE.Group();
    const earthRadius = 3.6;

    // Load authentic NASA textures from three.js examples CDN
    const earthDiffuse = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    const earthNormal = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg');
    const earthSpecular = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg');
    const earthClouds = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png');

    // Make textures look slightly better natively
    earthDiffuse.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(earthRadius, sphereDetail, sphereDetail);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthDiffuse,
      normalMap: earthNormal,
      roughnessMap: earthSpecular,
      roughness: 0.65,
      metalness: 0.1,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.rotation.z = (23.5 * Math.PI) / 180;
    spaceGroup.add(earthMesh);

    // Realistic Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.015, sphereDetail, sphereDetail);
    const cloudMat = new THREE.MeshLambertMaterial({
      map: earthClouds,
      transparent: true,
      opacity: 0.7,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.rotation.z = (23.5 * Math.PI) / 180;
    spaceGroup.add(cloudMesh);

    // NO CUSTOM ATMOSPHERE MESH - This naturally removes the thick white artificial boundary
    // The planet will blend into space based purely on the lighting and normal maps.

    // ==========================================
    // 3. REALISTIC SUN — Plasma + Authentic Bloom
    // ==========================================
    const sunGroup = new THREE.Group();
    const sunPos = new THREE.Vector3(14, 7, -8);
    sunGroup.position.copy(sunPos);

    // 1. Sun Core: Shader for bubbling plasma surface
    const sunGeo = new THREE.SphereGeometry(2.6, 64, 64);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vDisplacement;
        varying vec3 vNormal;

        // 3D noise function
        float noise3D(vec3 p) {
          return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
        }

        void main() {
          vUv = uv;
          vNormal = normal;
          vec3 pos = position;

          // Multi-octave displacement
          float n1 = noise3D(pos * 2.0 + uTime * 0.2);
          float n2 = noise3D(pos * 4.0 - uTime * 0.4) * 0.5;
          float n3 = noise3D(pos * 8.0 + uTime * 0.6) * 0.25;
          float displacement = (n1 + n2 + n3) * 0.15;
          vDisplacement = displacement;

          pos += normal * displacement;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vDisplacement;
        varying vec3 vNormal;

        void main() {
          // Heat gradient (Core White -> Yellow -> Orange -> Red)
          vec3 white = vec3(1.0, 1.0, 0.95);
          vec3 yellow = vec3(1.0, 0.8, 0.2);
          vec3 orange = vec3(0.9, 0.3, 0.0);
          vec3 red = vec3(0.6, 0.1, 0.0);

          float t = clamp(vDisplacement * 3.5, 0.0, 1.0);
          
          vec3 color = mix(red, orange, clamp(t * 3.0, 0.0, 1.0));
          color = mix(color, yellow, clamp((t - 0.33) * 3.0, 0.0, 1.0));
          color = mix(color, white, clamp((t - 0.66) * 3.0, 0.0, 1.0));

          // Enhance edge brightness
          float rim = 1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
          color += vec3(1.0, 0.8, 0.4) * pow(rim, 3.0) * 0.8;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });
    const sunCore = new THREE.Mesh(sunGeo, sunMat);
    sunGroup.add(sunCore);

    // 2. Authentic Light Bloom (Glow Shader, replaces artificial canvas sprite layers)
    const glowGeo = new THREE.SphereGeometry(2.8, 64, 64);
    const glowMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vEyeVector;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vEyeVector = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vEyeVector;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vEyeVector), 3.0);
          vec3 glowColor = vec3(1.0, 0.6, 0.2); // Warm orange/gold bloom
          gl_FragColor = vec4(glowColor, 1.0) * intensity * 2.5;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const sunGlow = new THREE.Mesh(glowGeo, glowMat);
    sunGlow.scale.set(1.4, 1.4, 1.4);
    sunGroup.add(sunGlow);

    // 3. Wide Corona Ray Sprite (Soft, realistic halo using a generated soft gradient)
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 512;
    haloCanvas.height = 512;
    const hctx = haloCanvas.getContext('2d');
    const hgrad = hctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    hgrad.addColorStop(0, 'rgba(255, 230, 180, 0.6)');
    hgrad.addColorStop(0.1, 'rgba(255, 180, 80, 0.4)');
    hgrad.addColorStop(0.4, 'rgba(250, 100, 30, 0.1)');
    hgrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    hctx.fillStyle = hgrad;
    hctx.fillRect(0, 0, 512, 512);

    const haloMat = new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(haloCanvas),
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.85
    });
    const sunHalo = new THREE.Sprite(haloMat);
    sunHalo.scale.set(22, 22, 1);
    sunGroup.add(sunHalo);

    // ==========================================
    // 3.5 SECONDARY SUN (Left Side)
    // ==========================================
    const sunGroup2 = sunGroup.clone();
    sunGroup2.scale.set(0.5, 0.5, 0.5);
    const sunPos2 = new THREE.Vector3(-18, 11, -12);
    sunGroup2.position.copy(sunPos2);
    scene.add(sunGroup2);

    // ==========================================
    // 4. LIGHTING
    // ==========================================
    // Directional sunlight coming exactly from the main sun's position
    const sunLight = new THREE.DirectionalLight('#fffcf5', 3.0); // Reduced slightly to balance brightness
    sunLight.position.copy(sunPos);
    scene.add(sunLight);

    // Secondary directional light from the left sun (subtle orange-yellow highlights)
    const sunLight2 = new THREE.DirectionalLight('#ffb86c', 0.8); // Subdued for subtle highlight
    sunLight2.position.copy(sunPos2);
    scene.add(sunLight2);

    // Deepened dark ambient light to increase black point
    const ambientLight = new THREE.AmbientLight('#010205', 0.03);
    scene.add(ambientLight);

    // Weak, desaturated blue fill light for subtle cosmic bounce
    const fillLight = new THREE.DirectionalLight('#38526a', 0.12);
    fillLight.position.set(-20, -10, -20);
    scene.add(fillLight);

    scene.add(sunGroup);
    scene.add(spaceGroup);

    // ==========================================
    // 5. DETAILED CRATERED MOON
    // ==========================================
    // Moon texture loaded from three.js examples
    const moonDiffuse = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg');
    
    const moonRadius = 0.9;
    const moonGeo = new THREE.SphereGeometry(moonRadius, 32, 32);
    const moonMat = new THREE.MeshStandardMaterial({
      map: moonDiffuse,
      bumpMap: moonDiffuse, // Use diffuse as a cheap bump
      bumpScale: 0.04,
      roughness: 0.95,
      metalness: 0.0,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(-10, 2.5, -3);
    spaceGroup.add(moonMesh);

    // ==========================================
    // 6. HIGH-DENSITY STARFIELD
    // ==========================================
    const starsGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const starPalette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#e8f0ff'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#7c3aed'),
      new THREE.Color('#fbbf24'),
    ];

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 140;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 140;

      const col = starPalette[Math.floor(Math.random() * starPalette.length)];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starsGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const starField = new THREE.Points(starsGeo, starMat);
    scene.add(starField);

    // ==========================================
    // 7. INTERACTION & SCROLL PARALLAX
    // ==========================================
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || window.pageYOffset;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================
    // 8. ANIMATION LOOP
    // ==========================================
    let animId;
    let orbitAngle = 0;
    let time = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.016;

      if (!prefersReducedMotion) {
        // Natural planet rotations
        earthMesh.rotation.y += 0.001;
        cloudMesh.rotation.y += 0.0013; // Clouds drift slightly faster
        moonMesh.rotation.y += 0.001;
        starField.rotation.y += 0.0001;

        // Sun plasma surface animation
        sunMat.uniforms.uTime.value = time;

        // Moon Orbit
        orbitAngle += 0.0014;
        moonMesh.position.x = Math.cos(orbitAngle) * 10;
        moonMesh.position.z = Math.sin(orbitAngle) * 10 - 3;
        moonMesh.position.y = Math.sin(orbitAngle * 0.5) * 2;
      }

      // Smooth Mouse Damping & Scroll Interpolation
      const scrollFactor = scrollY * 0.002;
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX * 2.2;
      camera.position.y = -targetY * 2.2 + Math.sin(scrollFactor) * 1.5;
      camera.position.z = 16 + Math.sin(scrollFactor) * 2.2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
}
