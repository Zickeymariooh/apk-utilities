const projects = [
  {
    name: "Casa Amora",
    category: "E-COMMERCE · ALIMENTOS ARTESANAIS",
    description: "Uma experiência acolhedora para uma cozinha artesanal que faz tudo com tempo e cuidado. O site apresenta a história da marca, organiza o catálogo e deixa o caminho até o pedido simples em qualquer tela.",
    services: ["Estratégia", "Identidade digital", "E-commerce", "SEO essencial"],
    art: "art-amora"
  },
  {
    name: "Estúdio Vértice",
    category: "SITE INSTITUCIONAL · BEM-ESTAR",
    description: "Um espaço digital leve e organizado para um estúdio de movimento. A navegação mostra modalidades, horários e informações importantes para que cada pessoa encontre sua primeira aula.",
    services: ["Direção visual", "Site institucional", "Agendamento", "Performance"],
    art: "art-vertice"
  },
  {
    name: "Botânica Café",
    category: "SITE INSTITUCIONAL · GASTRONOMIA",
    description: "Um convite para desacelerar. Criamos uma presença online que traduz o clima do café, apresenta o cardápio e ajuda quem está por perto a descobrir seu novo lugar favorito.",
    services: ["Estratégia", "Landing page", "Cardápio digital", "SEO local"],
    art: "art-botanica"
  },
  {
    name: "Aurora Arquitetura",
    category: "PORTFÓLIO · ARQUITETURA",
    description: "Um portfólio digital que deixa os projetos respirarem. A estrutura prioriza imagens, contexto e uma navegação tranquila para aproximar novos clientes do escritório.",
    services: ["Direção de arte", "Portfólio", "Conteúdo", "Otimização"],
    art: "art-aurora"
  },
  {
    name: "Ateliê Linha",
    category: "E-COMMERCE · DESIGN AUTORAL",
    description: "Um espaço para peças únicas e as histórias por trás delas. O catálogo foi pensado para valorizar cada coleção e tornar a compra direta, bonita e intuitiva.",
    services: ["Identidade digital", "E-commerce", "Fotografia de produto", "SEO"],
    art: "art-linha"
  },
  {
    name: "Raiz Orgânicos",
    category: "LANDING PAGE · ALIMENTAÇÃO LOCAL",
    description: "Uma página direta para conectar produtores locais a quem quer comer melhor. Cestas da estação, informações de entrega e contato ficam a poucos toques de distância.",
    services: ["Landing page", "SEO local", "Integração WhatsApp", "Performance"],
    art: "art-raiz"
  }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dialog = document.querySelector(".project-dialog");
const dialogArt = document.querySelector(".dialog-art");
let lastFocusedElement;

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const project = projects[Number(card.dataset.project)];
    if (!project) return;
    lastFocusedElement = card;
    dialog.querySelector(".dialog-category").textContent = project.category;
    dialog.querySelector("#dialog-title").textContent = project.name;
    dialog.querySelector(".dialog-description").textContent = project.description;
    dialog.querySelector(".dialog-services").replaceChildren(
      ...project.services.map((service) => {
        const tag = document.createElement("span");
        tag.textContent = service;
        return tag;
      })
    );
    const art = card.querySelector(".project-art").cloneNode(true);
    art.classList.add("dialog-project-art");
    dialogArt.replaceChildren(art);
    dialog.showModal();
    document.body.classList.add("dialog-open");
    window.dispatchEvent(new CustomEvent("nexo:project-open"));
    if (window.gsap && !reducedMotion) {
      gsap.fromTo(dialogArt, { scale: 0.94 }, { scale: 1, duration: 0.55, ease: "power3.out" });
      gsap.fromTo(".dialog-content > *", { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.4, delay: 0.12, ease: "power2.out" });
    }
    dialog.querySelector(".dialog-close").focus();
  });
});

function closeDialog() {
  if (!dialog.open) return;
  dialog.close();
  document.body.classList.remove("dialog-open");
  if (lastFocusedElement) lastFocusedElement.focus();
  window.dispatchEvent(new CustomEvent("nexo:project-close"));
}

dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}));

function setupScrollEffects() {
  const sections = document.querySelectorAll(".section-glow");
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    sections.forEach((section) => {
      gsap.timeline({
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 }
      })
        .fromTo(section, { "--light-opacity": 0.3 }, { "--light-opacity": 1, duration: 0.5, ease: "none" })
        .to(section, { "--light-opacity": 0.3, duration: 0.5, ease: "none" });
    });
    gsap.utils.toArray(".section-heading, .service-row, .about-copy, .quote-card, .contact-layout").forEach((element) => {
      gsap.fromTo(element, { opacity: 0, y: 18 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-heading, .service-row, .about-copy, .quote-card, .contact-layout").forEach((element) => {
      element.dataset.reveal = "";
      observer.observe(element);
    });
  }
}

function startHeroScene() {
  const canvas = document.querySelector("#hero-canvas");
  const isMobile = matchMedia("(max-width: 760px)").matches;
  if (reducedMotion || !window.WebGLRenderingContext) return;

  import("https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js").then((THREE) => {
    if (!canvas.isConnected) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobile, powerPreference: "low-power" });
    } catch (error) {
      console.warn("A cena 3D não pôde ser iniciada; mantendo o fundo estático.", error);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const baseCameraZ = 15;
    camera.position.set(0, 0, baseCameraZ);
    const count = isMobile ? 55 : 125;
    const positions = new Float32Array(count * 3);
    const drift = [];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      drift.push({ x: (Math.random() - 0.5) * 0.0015, y: (Math.random() - 0.5) * 0.0015 });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0x7da0ff, size: isMobile ? 0.035 : 0.045, transparent: true, opacity: 0.8, sizeAttenuation: true });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const shapeGroup = new THREE.Group();
    const shapeMaterial = new THREE.MeshBasicMaterial({ color: 0x5886ff, wireframe: true, transparent: true, opacity: 0.23 });
    const shapes = [
      new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), shapeMaterial),
      new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), shapeMaterial),
      new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.012, 5, 48), shapeMaterial)
    ];
    shapes[0].position.set(3.9, 0.6, -1.5);
    shapes[1].position.set(5.5, -1.5, -2.7);
    shapes[2].position.set(2.6, -2, -1.8);
    shapes[2].rotation.set(0.8, 0.3, 0.6);
    shapes.forEach((shape) => shapeGroup.add(shape));
    scene.add(shapeGroup);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = -(event.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!isMobile) window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.7));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let frameId;
    let running = true;
    let tick = 0;
    const animate = () => {
      if (!running) return;
      frameId = requestAnimationFrame(animate);
      tick += 0.004;
      pointer.x += (target.x - pointer.x) * 0.035;
      pointer.y += (target.y - pointer.y) * 0.035;
      camera.position.x = pointer.x * (isMobile ? 0.08 : 0.28);
      camera.position.y = pointer.y * (isMobile ? 0.05 : 0.16) + Math.sin(tick) * 0.04;
      camera.lookAt(0, 0, 0);
      shapes[0].rotation.y += 0.0017;
      shapes[0].rotation.x += 0.0007;
      shapes[1].rotation.y -= 0.001;
      shapes[2].rotation.z += 0.0015;
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] += drift[i].x;
        positions[i * 3 + 1] += drift[i].y;
        if (Math.abs(positions[i * 3]) > 7) drift[i].x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 4) drift[i].y *= -1;
      }
      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    const zoom = (amount) => {
      if (!window.gsap || reducedMotion) return;
      gsap.to(camera.position, { z: amount ? baseCameraZ - 2.2 : baseCameraZ, duration: 0.75, ease: "power3.out" });
    };
    window.addEventListener("nexo:project-open", () => zoom(1));
    window.addEventListener("nexo:project-close", () => zoom(0));
    if (dialog.open) zoom(1);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frameId);
      } else if (!running) {
        running = true;
        animate();
      }
    });
  }).catch((error) => {
    console.warn("Three.js indisponível; mantendo o fundo estático.", error);
  });
}

setupScrollEffects();
startHeroScene();
