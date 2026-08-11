import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050b, 0.0012);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 40;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Cosmic Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0x00f2fe, 4, 80);
    sunLight.position.set(20, 20, 15);
    scene.add(sunLight);

    const nebulaLight = new THREE.PointLight(0xff007f, 3.5, 80);
    nebulaLight.position.set(-25, -15, -10);
    scene.add(nebulaLight);

    const purpleStarLight = new THREE.PointLight(0x7f00ff, 3, 70);
    purpleStarLight.position.set(0, 30, -20);
    scene.add(purpleStarLight);

    // 5. 3D Celestial Objects
    // A. Cosmic Wireframe Planet with Rings
    const planetGeo = new THREE.SphereGeometry(6.5, 32, 32);
    const planetMat = new THREE.MeshStandardMaterial({
      color: 0x070a19,
      wireframe: true,
      emissive: 0x003366,
      roughness: 0.2,
      metalness: 0.9
    });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    planetMesh.position.set(16, 2, -10);
    scene.add(planetMesh);

    // Planet Atmosphere Ring
    const ringGeo = new THREE.RingGeometry(8.5, 12.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      side: THREE.DoubleSide,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.3;
    ringMesh.rotation.y = Math.PI / 8;
    planetMesh.add(ringMesh);

    // B. Floating Moon / Space Station Node
    const moonGeo = new THREE.IcosahedronGeometry(3.5, 2);
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0x7f00ff,
      wireframe: true,
      emissive: 0x330066,
      roughness: 0.4
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(-20, -10, -15);
    scene.add(moonMesh);

    // C. Orbiting Satellite Octahedron
    const satGeo = new THREE.OctahedronGeometry(2.5, 1);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xff007f,
      wireframe: true,
      emissive: 0x440022
    });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    satMesh.position.set(-12, 14, -8);
    scene.add(satMesh);

    // 6. Deep Space Starfield & Constellations (1500 Stars)
    const starCount = 1500;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const cCyan = new THREE.Color(0x00f2fe);
    const cMagenta = new THREE.Color(0xff007f);
    const cWhite = new THREE.Color(0xffffff);
    const cPurple = new THREE.Color(0x7f00ff);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 160;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 160;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 110;

      const rand = Math.random();
      let colorChoice = cWhite;
      if (rand > 0.75) colorChoice = cCyan;
      else if (rand > 0.5) colorChoice = cPurple;
      else if (rand > 0.3) colorChoice = cMagenta;

      starColors[i * 3] = colorChoice.r;
      starColors[i * 3 + 1] = colorChoice.g;
      starColors[i * 3 + 2] = colorChoice.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.45,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    const starSystem = new THREE.Points(starGeo, starMat);
    scene.add(starSystem);

    // 7. Shooting Meteor Particles
    const meteorCount = 60;
    const meteorGeo = new THREE.BufferGeometry();
    const meteorPositions = new Float32Array(meteorCount * 3);

    for (let i = 0; i < meteorCount; i++) {
      meteorPositions[i * 3] = (Math.random() - 0.5) * 100;
      meteorPositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      meteorPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }

    meteorGeo.setAttribute('position', new THREE.BufferAttribute(meteorPositions, 3));

    const meteorMat = new THREE.PointsMaterial({
      size: 0.8,
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

    const meteorSystem = new THREE.Points(meteorGeo, meteorMat);
    scene.add(meteorSystem);

    // 8. Mouse & Orbit Camera Physics
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0012;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0012;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    let animationFrameId;
    let isRenderingPaused = false;

    const animate = () => {
      if (!isRenderingPaused) {
        targetX += (mouseX - targetX) * 0.04;
        targetY += (mouseY - targetY) * 0.04;

        camera.position.x = targetX * 22;
        camera.position.y = -targetY * 22;
        camera.lookAt(scene.position);

        // Planet & Ring Rotation
        planetMesh.rotation.y += 0.003;
        ringMesh.rotation.z += 0.002;

        // Moon Orbit
        moonMesh.rotation.x += 0.004;
        moonMesh.rotation.y += 0.005;

        // Satellite Rotation
        satMesh.rotation.x += 0.006;
        satMesh.rotation.z += 0.005;

        // Starfield Motion
        starSystem.rotation.y += 0.0004;
        starSystem.rotation.x += 0.0002;

        // Meteor Trail Shift
        const positionsArr = meteorGeo.attributes.position.array;
        for (let i = 0; i < meteorCount; i++) {
          positionsArr[i * 3 + 1] -= 0.15;
          positionsArr[i * 3] += 0.08;
          if (positionsArr[i * 3 + 1] < -50) {
            positionsArr[i * 3 + 1] = 50;
            positionsArr[i * 3] = (Math.random() - 0.5) * 100;
          }
        }
        meteorGeo.attributes.position.needsUpdate = true;

        // Dynamic Nebula Light Pulsing
        sunLight.position.x = Math.sin(Date.now() * 0.0008) * 22;
        sunLight.position.y = Math.cos(Date.now() * 0.0012) * 22;

        nebulaLight.position.x = Math.cos(Date.now() * 0.001) * -25;
        nebulaLight.position.z = Math.sin(Date.now() * 0.001) * -15;

        renderer.render(scene, camera);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleVisibilityChange = () => {
      isRenderingPaused = document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="canvas-container" />;
}
