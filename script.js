import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");
const carousels = document.querySelectorAll("[data-carousel]");
const wordpressCarousels = document.querySelectorAll("[data-wp-carousel]");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow = selected === "todos" || card.dataset.category === selected;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

carousels.forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = [...track.querySelectorAll("img")];
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const status = carousel.querySelector("[data-carousel-status]");
  let current = 0;
  let intervalId;

  const render = () => {
    slides.forEach((slide) => {
      slide.style.transform = `translateX(-${current * 100}%)`;
    });
    if (status) {
      status.textContent = `${current + 1} / ${slides.length}`;
    }
  };

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    render();
  };

  const start = () => {
    intervalId = window.setInterval(() => goTo(current + 1), 3600);
  };

  const restart = () => {
    window.clearInterval(intervalId);
    start();
  };

  previous?.addEventListener("click", () => {
    goTo(current - 1);
    restart();
  });

  next?.addEventListener("click", () => {
    goTo(current + 1);
    restart();
  });

  render();
  start();
});

wordpressCarousels.forEach((carousel) => {
  const slides = [...carousel.querySelectorAll(".wordpress-slide")];
  const previous = carousel.querySelector("[data-wp-carousel-prev]");
  const next = carousel.querySelector("[data-wp-carousel-next]");
  const status = carousel.querySelector("[data-wp-carousel-status]");
  let current = 0;
  let intervalId;

  const render = () => {
    slides.forEach((slide) => {
      slide.style.transform = `translateX(-${current * 100}%)`;
    });
    if (status) {
      status.textContent = `${current + 1} / ${slides.length}`;
    }
  };

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    render();
  };

  const start = () => {
    intervalId = window.setTimeout(() => {
      goTo(current + 1);
      start();
    }, 6200);
  };

  const restart = () => {
    window.clearTimeout(intervalId);
    start();
  };

  previous?.addEventListener("click", () => {
    goTo(current - 1);
    restart();
  });

  next?.addEventListener("click", () => {
    goTo(current + 1);
    restart();
  });

  render();
  start();
});

const canvas = document.querySelector("[data-hero-canvas]");

if (canvas) {
  window.__portfolio3dStage = "canvas-found";
  document.documentElement.dataset.portfolio3dStage = "canvas-found";
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  window.__portfolio3dStage = "renderer-created";
  document.documentElement.dataset.portfolio3dStage = "renderer-created";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0.35, 8.6);

  const group = new THREE.Group();
  scene.add(group);
  window.__portfolio3dStage = "scene-created";
  document.documentElement.dataset.portfolio3dStage = "scene-created";

  const ambient = new THREE.AmbientLight(0xffffff, 1.4);
  scene.add(ambient);

  const cyanLight = new THREE.PointLight(0x22d3ee, 3.2, 16);
  cyanLight.position.set(2.8, 2.4, 3.5);
  scene.add(cyanLight);

  const roseLight = new THREE.PointLight(0xfb7185, 2.4, 14);
  roseLight.position.set(-3.2, -1.8, 4.6);
  scene.add(roseLight);

  const createTextTexture = (label, color) => {
    const textureCanvas = document.createElement("canvas");
    const size = 512;
    textureCanvas.width = size;
    textureCanvas.height = size;
    const context = textureCanvas.getContext("2d");
    const drawRoundedRect = (x, y, width, height, radius) => {
      context.beginPath();
      context.moveTo(x + radius, y);
      context.lineTo(x + width - radius, y);
      context.quadraticCurveTo(x + width, y, x + width, y + radius);
      context.lineTo(x + width, y + height - radius);
      context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      context.lineTo(x + radius, y + height);
      context.quadraticCurveTo(x, y + height, x, y + height - radius);
      context.lineTo(x, y + radius);
      context.quadraticCurveTo(x, y, x + radius, y);
      context.closePath();
    };

    context.clearRect(0, 0, size, size);
    context.fillStyle = "rgba(7,17,31,0.86)";
    drawRoundedRect(26, 26, size - 52, size - 52, 42);
    context.fill();
    context.strokeStyle = color;
    context.lineWidth = 8;
    context.stroke();
    context.fillStyle = color;
    context.font = "800 68px Inter, Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(label, size / 2, size / 2);

    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };

  const cards = [
    { label: "Angular", color: "#fb7185", position: [-2.65, 1.22, 0.4], rotation: [0.18, 0.48, -0.08] },
    { label: "Laravel", color: "#f59e0b", position: [1.95, 1.08, -0.2], rotation: [-0.08, -0.42, 0.1] },
    { label: "WordPress", color: "#60a5fa", position: [-1.7, -1.45, 0.2], rotation: [0.1, 0.32, 0.06] },
    { label: "Apps", color: "#22d3ee", position: [2.65, -1.12, 0.35], rotation: [-0.12, -0.5, -0.08] },
  ];

  const cardMeshes = cards.map((card) => {
    const material = new THREE.MeshStandardMaterial({
      map: createTextTexture(card.label, card.color),
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.12,
      transparent: true,
      opacity: 0.96,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 0.08), material);
    mesh.position.set(...card.position);
    mesh.rotation.set(...card.rotation);
    mesh.userData.baseY = card.position[1];
    group.add(mesh);
    return mesh;
  });
  window.__portfolio3dStage = "cards-created";
  document.documentElement.dataset.portfolio3dStage = "cards-created";

  const nodeMaterial = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0e7490,
    emissiveIntensity: 0.38,
    roughness: 0.28,
    metalness: 0.35,
  });

  const nodes = [];
  for (let index = 0; index < 34; index += 1) {
    const radius = 1.7 + Math.random() * 2.8;
    const angle = Math.random() * Math.PI * 2;
    const y = -2.1 + Math.random() * 4.2;
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035 + Math.random() * 0.06, 1), nodeMaterial);
    mesh.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius - 1.6);
    mesh.userData.speed = 0.25 + Math.random() * 0.4;
    nodes.push(mesh);
    group.add(mesh);
  }

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0.28,
  });
  const lineGeometry = new THREE.BufferGeometry();
  const linePositions = new Float32Array(nodes.length * 3);
  lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  const line = new THREE.Line(lineGeometry, lineMaterial);
  group.add(line);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.75, 0.012, 16, 140),
    new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.68,
    })
  );
  ring.rotation.set(1.22, 0.16, 0.3);
  group.add(ring);

  const mouse = { x: 0, y: 0 };
  window.addEventListener("pointermove", (event) => {
    mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  const resize = () => {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const isSmall = width < 700;
    group.position.set(isSmall ? 0.45 : 1.3, isSmall ? -0.18 : 0, 0);
    group.scale.setScalar(isSmall ? 0.72 : 1);
  };

  window.addEventListener("resize", resize);
  resize();
  window.__portfolio3dStage = "resized";
  document.documentElement.dataset.portfolio3dStage = "resized";

  const clock = new THREE.Clock();

  const animate = () => {
    const elapsed = clock.getElapsedTime();

    group.rotation.y = Math.sin(elapsed * 0.22) * 0.18 + mouse.x * 0.08;
    group.rotation.x = Math.cos(elapsed * 0.18) * 0.06 - mouse.y * 0.05;
    ring.rotation.z = elapsed * 0.24;

    cardMeshes.forEach((mesh, index) => {
      mesh.position.y = mesh.userData.baseY + Math.sin(elapsed * 1.1 + index) * 0.12;
      mesh.rotation.z += Math.sin(elapsed + index) * 0.0008;
    });

    nodes.forEach((mesh, index) => {
      mesh.rotation.x += 0.01 * mesh.userData.speed;
      mesh.rotation.y += 0.012 * mesh.userData.speed;
      linePositions[index * 3] = mesh.position.x;
      linePositions[index * 3 + 1] = mesh.position.y;
      linePositions[index * 3 + 2] = mesh.position.z;
    });
    lineGeometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
    window.__portfolio3dFrames = (window.__portfolio3dFrames || 0) + 1;
    document.documentElement.dataset.portfolio3dFrames = String(window.__portfolio3dFrames);
    if (!window.__portfolio3dSignal && window.__portfolio3dFrames > 4) {
      try {
        window.__portfolio3dSignal = canvas.toDataURL("image/png").length;
      } catch (error) {
        window.__portfolio3dSignal = -1;
      }
      document.documentElement.dataset.portfolio3dSignal = String(window.__portfolio3dSignal);
    }
    requestAnimationFrame(animate);
  };

  animate();
  window.__portfolio3dStage = "animate-started";
  document.documentElement.dataset.portfolio3dStage = "animate-started";
}
