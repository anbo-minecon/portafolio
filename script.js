// ========================================
// Configuración inicial
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavigation();
    initScrollAnimations();
    initTypingEffect();
    initSkillBars();
    initContactForm();
    initEstudios();
});

// ========================================
// Sistema de Partículas
// ========================================
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    // Configurar tamaño del canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Clase Partícula
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wrap around screen
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(0, 255, 136, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Crear partículas
    function createParticles() {
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    // Conectar partículas cercanas
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.3;
                    ctx.strokeStyle = `rgba(0, 255, 136, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animar partículas
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        animationId = requestAnimationFrame(animateParticles);
    }
    
    createParticles();
    animateParticles();
    
    // Recrear partículas al cambiar tamaño
    window.addEventListener('resize', () => {
        createParticles();
    });
}

// ========================================
// Navegación
// ========================================
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('header');
    
    // Toggle menú móvil
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
    
    // Navegación suave
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Actualizar enlace activo
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        rootMargin: '-100px 0px -50% 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Scroll header effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ========================================
// Animaciones al hacer scroll
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Elementos a animar (excluimos edu-card para que no interfiera con los filtros)
    const elementsToAnimate = document.querySelectorAll(
        '.skill-category, .project-card, .timeline-item, .mini-card, .code-block'
    );
    
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ========================================
// Efecto de escritura
// ========================================
function initTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;
    
    const text = 'cat welcome.txt';
    let index = 0;
    
    typingText.textContent = '';
    
    function type() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    // Iniciar después de un pequeño delay
    setTimeout(type, 500);
}

// ========================================
// Animación de barras de habilidades
// ========================================
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
                
                observer.unobserve(bar);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ========================================
// Formulario de contacto
// ========================================
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    // Asegúrate de inicializar emailjs en el <head> o antes de usarlo
    // emailjs.init("YOUR_EMAILJS_USER_ID"); // ya se inicializa en index.html

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (typeof emailjs === 'undefined') {
            console.error('EmailJS no está cargado, revisa la etiqueta <script> en tu HTML');
            showNotification('Error: servicio de correo no disponible.');
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        // Desactiva botón y muestra estado
        submitButton.innerHTML = '<span class="btn-text">Enviando...</span>';
        submitButton.disabled = true;

        // Envía usando EmailJS (replacea SERVICE_ID y TEMPLATE_ID con los tuyos)
        emailjs.sendForm('service_fpjgadk', 'template_manyhu6', form)
            .then((result) => {
                // éxito
                submitButton.innerHTML = '<span class="btn-text">¡Mensaje enviado!</span>';
                setTimeout(() => {
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    form.reset();
                    showNotification('¡Mensaje enviado con éxito! Te responderé pronto.');
                }, 2000);
                console.log('EmailJS success:', result.status, result.text);
            }, (error) => {
                // error
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                showNotification('Ocurrió un error al enviar. Intenta de nuevo.');
                console.error('EmailJS error:', error);
            });
    });
}

// ========================================
// Sistema de notificaciones
// ========================================
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-tertiary);
        color: var(--accent-primary);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        border: 1px solid var(--accent-primary);
        box-shadow: var(--shadow-md);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Agregar animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// Easter Eggs
// ========================================
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateMatrixMode();
    }
});

function activateMatrixMode() {
    showNotification('🎮 Matrix Mode Activated! 🎮');
    
    const colors = [
        'var(--accent-primary)',
        'var(--accent-secondary)',
        'var(--accent-tertiary)'
    ];
    
    let colorIndex = 0;
    const interval = setInterval(() => {
        document.documentElement.style.setProperty('--accent-primary', colors[colorIndex % colors.length]);
        colorIndex++;
    }, 500);
    
    setTimeout(() => {
        clearInterval(interval);
        document.documentElement.style.setProperty('--accent-primary', '#00ff88');
        showNotification('Matrix Mode Deactivated');
    }, 10000);
}

// ========================================
// Cursor personalizado (opcional)
// ========================================
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid var(--accent-primary);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Expandir en hover de elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Descomentar para activar cursor personalizado
// initCustomCursor();

// ========================================
// Performance Optimization
// ========================================
// Lazy loading de imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Console Terminal Interactivo
// ========================================
(function initConsoleTerminal() {

    const C = {
        green:   'color:#00ff88; font-family:monospace;',
        cyan:    'color:#0ea5e9; font-family:monospace;',
        purple:  'color:#8b5cf6; font-family:monospace;',
        yellow:  'color:#f59e0b; font-family:monospace;',
        red:     'color:#ef4444; font-family:monospace;',
        white:   'color:#e2e8f0; font-family:monospace;',
        dim:     'color:#64748b; font-family:monospace;',
        title:   'color:#00ff88; font-family:monospace; font-size:11px; line-height:1.2;',
        cmd:     'color:#00ff88; font-family:monospace; font-weight:bold; font-size:13px;',
        big:     'color:#00ff88; font-family:monospace; font-size:20px; font-weight:bold;',
        info:    'color:#0ea5e9; font-family:monospace; font-size:13px;',
        warn:    'color:#f59e0b; font-family:monospace; font-size:13px;',
        err:     'color:#ef4444; font-family:monospace; font-size:13px;',
    };

    const divider = () => console.log('%c' + '─'.repeat(55), C.dim);
    const print   = (msg, style = C.white) => console.log(`%c${msg}`, style);

    // ── ASCII Banner ─────────────────────────────────────────────
    console.log('%c\n  █████╗ ██████╗  █████╗ ███╗   ██╗██╗███████╗███████╗\n ██╔══██╗██╔══██╗██╔══██╗████╗  ██║██║██╔════╝██╔════╝\n ███████║██║  ██║███████║██╔██╗ ██║██║█████╗  ███████╗\n ██╔══██║██║  ██║██╔══██║██║╚██╗██║██║██╔══╝  ╚════██║\n ██║  ██║██████╔╝██║  ██║██║ ╚████║██║███████╗███████║\n ╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚══════╝\n', C.title);

    divider();
    print('  👋  ¡Hola, desarrollador curioso!', C.big);
    divider();
    print('  Si estás aquí, saber leer código fuente está en tu ADN.', C.info);
    print('  Bienvenido a la consola secreta de adanies.dev 🕵️', C.info);
    print('');
    print('  💡  Tienes acceso a comandos exclusivos. Prueba:', C.warn);
    print('');
    print('   help()          → Ver todos los comandos disponibles', C.cmd);
    print('   whoami()        → Descubre quién eres según la máquina', C.cmd);
    print('   sysinfo()       → Info de tu sistema + IP pública', C.cmd);
    print('   greet("nombre") → Saludo personalizado', C.cmd);
    print('   hack()          → 👀 sorpresa...', C.cmd);
    print('   contact()       → Hablar con Adanies', C.cmd);
    divider();
    print('  ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️ B A   →  Konami Code activado 🎮', C.dim);
    divider();

    // ── help() ────────────────────────────────────────────────────
    window.help = function () {
        divider();
        print('  📖  COMANDOS DISPONIBLES', C.cmd);
        divider();
        const cmds = [
            ['help()',           'Muestra esta ayuda'],
            ['whoami()',         'Analiza quién eres según el navegador'],
            ['sysinfo()',        'Specs de tu equipo + IP pública'],
            ['greet("nombre")', 'Saludo personalizado para ti'],
            ['hack()',           'Simulación de hackeo épica 🔥'],
            ['contact()',        'Cómo contactar a Adanies'],
            ['matrix()',         'Activa el modo Matrix (10 seg)'],
        ];
        cmds.forEach(([cmd, desc]) => {
            console.log(`%c  ➜ ${cmd.padEnd(22)}%c${desc}`, C.green, C.white);
        });
        divider();
    };

    // ── whoami() ──────────────────────────────────────────────────
    window.whoami = function () {
        const nombre = prompt('¿Cómo te llamas, desarrollador/a? 👤');
        if (!nombre || !nombre.trim()) {
            print('  ⚠️  Anda, no me dijiste tu nombre... 😅', C.warn);
            return;
        }
        const ua   = navigator.userAgent;
        const lang = navigator.language || 'desconocido';
        const tz   = Intl.DateTimeFormat().resolvedOptions().timeZone || 'desconocida';
        const hora = new Date().toLocaleTimeString('es-MX');

        let os = 'Desconocido';
        if (/Windows NT 10/.test(ua))   os = 'Windows 10/11';
        else if (/Windows NT 6.3/.test(ua)) os = 'Windows 8.1';
        else if (/Mac OS X/.test(ua))   os = 'macOS';
        else if (/Linux/.test(ua))      os = 'Linux';
        else if (/Android/.test(ua))    os = 'Android';
        else if (/iPhone|iPad/.test(ua))os = 'iOS';

        let browser = 'Desconocido';
        if (/Edg\//.test(ua))           browser = 'Microsoft Edge';
        else if (/Chrome\//.test(ua))   browser = 'Google Chrome';
        else if (/Firefox\//.test(ua))  browser = 'Mozilla Firefox';
        else if (/Safari\//.test(ua))   browser = 'Safari';
        else if (/OPR\//.test(ua))      browser = 'Opera';

        divider();
        print(`  🔍  PERFIL DE: ${nombre.toUpperCase()}`, C.big);
        divider();
        print(`  🖥️  Sistema Operativo  → ${os}`, C.cyan);
        print(`  🌐  Navegador          → ${browser}`, C.cyan);
        print(`  🗣️  Idioma             → ${lang}`, C.cyan);
        print(`  🕐  Zona horaria       → ${tz}`, C.cyan);
        print(`  ⏰  Hora local         → ${hora}`, C.cyan);
        print(`  📐  Resolución pantalla→ ${screen.width} × ${screen.height} px`, C.cyan);
        print(`  🎨  Profundidad color  → ${screen.colorDepth} bits`, C.cyan);
        print('');
        print(`  ¡Hola ${nombre}! Parece que usas ${browser} en ${os}. 👌`, C.green);
        print('  Un gusto conocerte. Escribe sysinfo() para más detalles.', C.dim);
        divider();
    };

    // ── sysinfo() ─────────────────────────────────────────────────
    window.sysinfo = async function () {
        divider();
        print('  ⚙️   INFORMACIÓN DEL SISTEMA', C.cmd);
        divider();

        // Datos del navegador/SO
        const cores  = navigator.hardwareConcurrency || 'N/A';
        const ram    = navigator.deviceMemory        ? `~${navigator.deviceMemory} GB` : 'No disponible';
        const ua     = navigator.userAgent;
        const touch  = navigator.maxTouchPoints > 0 ? 'Sí' : 'No';
        const online = navigator.onLine ? '✅ En línea' : '❌ Sin conexión';
        const conn   = navigator.connection;
        const net    = conn ? `${conn.effectiveType?.toUpperCase() || '?'} (↓ ~${conn.downlink || '?'} Mbps)` : 'No disponible';

        print(`  🧠  Núcleos CPU (lógicos)  → ${cores}`, C.green);
        print(`  💾  RAM aproximada         → ${ram}`, C.green);
        print(`  📐  Resolución             → ${screen.width} × ${screen.height} px`, C.green);
        print(`  🎨  Color depth            → ${screen.colorDepth} bits`, C.green);
        print(`  👆  Pantalla táctil        → ${touch}`, C.green);
        print(`  📡  Conexión               → ${online}`, C.green);
        print(`  🌐  Tipo de red            → ${net}`, C.green);
        print(`  🗣️  Idioma                 → ${navigator.language}`, C.green);
        print('');
        print('  🔄  Obteniendo IP pública...', C.yellow);

        try {
            const res  = await fetch('https://api.ipify.org?format=json');
            const data = await res.json();
            print(`  📍  IP pública             → ${data.ip}`, C.cyan);

            // Geo info
            const geo  = await fetch(`https://ipapi.co/${data.ip}/json/`);
            const gd   = await geo.json();
            if (gd && !gd.error) {
                print(`  🌍  País                   → ${gd.country_name || '?'} ${gd.country_code ? '(' + gd.country_code + ')' : ''}`, C.cyan);
                print(`  🏙️  Ciudad                 → ${gd.city || '?'}, ${gd.region || '?'}`, C.cyan);
                print(`  🏢  ISP / Org              → ${gd.org || '?'}`, C.cyan);
                print(`  🕐  Zona horaria           → ${gd.timezone || '?'}`, C.cyan);
            }
        } catch {
            print('  ⚠️  No se pudo obtener la IP (posible bloqueador de ads)', C.warn);
        }

        divider();
        print('  💡  Tip: Escribe whoami() para un perfil personalizado.', C.dim);
        divider();
    };

    // ── greet(name) ───────────────────────────────────────────────
    window.greet = function (name) {
        if (!name || typeof name !== 'string') {
            print('  ⚠️  Uso: greet("tu nombre")   Ej: greet("Ana")', C.warn);
            return;
        }
        const saludos = [
            `¡Qué tal, ${name}! Espero que tu código compile a la primera. 🤞`,
            `Hola ${name}, bienvenido/a al lado oscuro del DevTools. 🖤`,
            `${name}! Un/a dev de los buenos/as, ¡se nota! 🚀`,
            `¡${name} en la casa! Agarra café y hagamos algo chido. ☕`,
            `Ey ${name}, siempre es bueno ver a otro dev curioso. 👀`,
        ];
        const random = saludos[Math.floor(Math.random() * saludos.length)];
        divider();
        print(`  👋  ${random}`, C.big);
        print('');
        print('  Si tienes un proyecto interesante, escribe contact()', C.info);
        divider();
    };

    // ── hack() ────────────────────────────────────────────────────
    window.hack = async function () {
        const lines = [
            '  > Iniciando secuencia de hackeo...',
            '  > Conectando a servidor remoto...',
            '  > [████░░░░░░] 40% — Bypassing firewall...',
            '  > [████████░░] 80% — Accediendo a mainframe...',
            '  > [██████████] 100% — ¡Acceso concedido!',
            '  > Descargando archivos secretos...',
            '  > cat /secrets/adanies.txt',
            '  ',
            '  ┌──────────────────────────────────────────┐',
            '  │  ARCHIVO SECRETO ENCONTRADO 🗂️             │',
            '  │                                          │',
            '  │  Nombre:  Adanies                        │',
            '  │  Rol:     Full Stack Developer           │',
            '  │  Skills:  React · Node · Python · Java   │',
            '  │  Modo:    ☕ → 💻 → 🚀                    │',
            '  │  Misión:  Crear cosas que importen        │',
            '  │  Bug fix: 99% de su tiempo 😅             │',
            '  └──────────────────────────────────────────┘',
            '  ',
            '  > Hackeo completado. Nah, es broma 😄',
            '  > ¡Pero ya sabes dónde encontrarme! → contact()',
        ];

        divider();
        for (let i = 0; i < lines.length; i++) {
            await new Promise(r => setTimeout(r, i < 5 ? 350 : i < 8 ? 150 : 60));
            const style = lines[i].includes('100%') ? C.green
                        : lines[i].includes('>') ? C.cyan
                        : lines[i].includes('│') ? C.yellow
                        : C.white;
            print(lines[i], style);
        }
        divider();
    };

    // ── contact() ─────────────────────────────────────────────────
    window.contact = function () {
        divider();
        print('  📬  CONTACTO', C.cmd);
        divider();
        print('  ✉️   Email    → adanies@adanies.dev', C.green);
        print('  💼  LinkedIn → linkedin.com/in/adanies', C.cyan);
        print('  🐙  GitHub   → github.com/adanies', C.purple);
        print('  🌐  Web      → adanies.dev', C.yellow);
        print('');
        print('  ¿Proyecto interesante? ¡Mándame un mensaje! 🚀', C.info);
        divider();
    };

    // ── matrix() ─────────────────────────────────────────────────
    window.matrix = function () {
        activateMatrixMode();
        print('  🟢  Matrix Mode ON por 10 segundos... disfrútalo.', C.green);
    };

})();
// ========================================
// Sección Estudios - Filtros y Modal
// ========================================
function initEstudios() {
    // ── Filtros ──────────────────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.edu-filter-btn');
    const eduCards   = document.querySelectorAll('.edu-card');

    // Mostrar todas las cards al inicio (por si tienen opacity/transform inline)
    eduCards.forEach(card => {
        card.style.opacity  = '';
        card.style.transform = '';
        card.classList.remove('edu-hidden', 'edu-card-show');
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Activar botón seleccionado
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            eduCards.forEach(card => {
                const match = filter === 'all' || card.dataset.level === filter;
                if (match) {
                    card.classList.remove('edu-hidden');
                    card.style.opacity  = '';
                    card.style.transform = '';
                    // Re-disparar animación de entrada
                    card.classList.remove('edu-card-show');
                    void card.offsetWidth; // reflow forzado
                    card.classList.add('edu-card-show');
                } else {
                    card.classList.add('edu-hidden');
                    card.classList.remove('edu-card-show');
                }
            });
        });
    });

    // ── Modal para ver imágenes ampliadas ────────────────────────────
    const modal      = document.getElementById('cert-modal');
    const modalImg   = document.getElementById('cert-modal-img');
    const modalClose = document.getElementById('cert-modal-close');

    if (!modal || !modalImg) return;

    // Abrir modal al hacer clic en cualquier imagen de certificado
    document.querySelectorAll('.certificate-img-wrapper').forEach(wrapper => {
        wrapper.style.cursor = 'zoom-in';
        wrapper.addEventListener('click', () => {
            const img = wrapper.querySelector('.cert-img');
            if (!img) return;

            // Si la imagen cargó bien, mostrarla; si no, mostrar un aviso
            if (img.naturalWidth > 0) {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalImg.style.display = 'block';
            } else {
                // Imagen no disponible aún
                modalImg.src = '';
                modalImg.style.display = 'none';
            }
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}