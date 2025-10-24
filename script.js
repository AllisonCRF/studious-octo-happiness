// Adiciona o botão do menu hamburguer ao HTML
const navbar = document.querySelector('.navbar');
if (!document.querySelector('.menu-toggle')) {
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    for (let i = 0; i < 3; i++) {
        const span = document.createElement('span');
        menuToggle.appendChild(span);
    }
    navbar.insertBefore(menuToggle, document.getElementById('theme-toggle'));
}

// Gerencia o menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Adiciona efeito de hover nos links do menu
const navItems = document.querySelectorAll('.nav-links li');
navItems.forEach((item, index) => {
    item.style.setProperty('--delay', `${index * 0.1}s`);
    
    // Efeito de hover com ripple
    item.addEventListener('mouseenter', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'nav-ripple';
        
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        item.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 1000);
    });
});

// Animação do menu hamburger
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    // Anima cada item do menu com delay
    if (navLinks.classList.contains('active')) {
        navItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'translateX(0)';
                item.style.opacity = '1';
            }, 100 * index);
        });
    } else {
        navItems.forEach(item => {
            item.style.transform = 'translateX(-20px)';
            item.style.opacity = '0';
        });
    }
});

// Fecha o menu ao clicar em um link e adiciona classe active
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.classList.remove('active');
        
        // Remove active de todos os items
        document.querySelectorAll('.nav-links li').forEach(item => {
            item.classList.remove('active');
        });
        
        // Adiciona active ao item clicado
        link.parentElement.classList.add('active');
        
        // Scroll suave até a seção
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Fecha o menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// Gerencia o tema escuro
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se há preferência salva
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Atualiza o item de menu ativo baseado na seção visível
function setActiveNavItem() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links li');
    
    let currentSection = '';
    let maxVisibility = 0;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const viewHeight = Math.min(window.innerHeight, rect.height);
        const visibleHeight = Math.min(
            rect.bottom,
            window.innerHeight
        ) - Math.max(rect.top, 0);
        
        const visibility = Math.max(0, visibleHeight / viewHeight);
        
        if (visibility > maxVisibility) {
            maxVisibility = visibility;
            currentSection = section.getAttribute('id');
        }
    });
    
    // Atualiza a navegação com animação suave
    navItems.forEach(item => {
        const link = item.querySelector('a');
        const isActive = link.getAttribute('href') === `#${currentSection}`;
        
        if (isActive && !item.classList.contains('active')) {
            item.classList.add('active');
            
            // Adiciona efeito de pulse ao ativar
            item.style.animation = 'none';
            item.offsetHeight; // Força reflow
            item.style.animation = 'navPulse 0.5s ease-out';
        } else if (!isActive) {
            item.classList.remove('active');
        }
    });
    
    // Atualiza a URL sem recarregar a página
    if (currentSection && window.location.hash !== `#${currentSection}`) {
        history.replaceState(null, null, `#${currentSection}`);
    }
}

// Atualiza o item ativo no scroll
window.addEventListener('scroll', setActiveNavItem);

// Animações avançadas para o header
function initHeaderAnimations() {
    const header = document.querySelector('header.fade-in');
    const title = header.querySelector('.header-title h1');
    const subtitle = header.querySelector('.header-subtitle');
    const tags = header.querySelectorAll('.header-tags .tag');
    const shapes = header.querySelectorAll('.geometric-shapes .shape');

    // Função para animar texto com efeito de digitação
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Animação inicial
    setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
        
        // Anima o título
        typeWriter(title, title.textContent, 30);
        
        // Anima o subtítulo
        setTimeout(() => {
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }, 1000);
        
        // Anima as tags com delay
        tags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0)';
            }, 1500 + (index * 200));
        });
        
        // Anima as formas geométricas
        shapes.forEach((shape, index) => {
            setTimeout(() => {
                shape.style.opacity = '1';
                shape.style.transform = 'scale(1) rotate(0)';
            }, 500 + (index * 300));
        });
    }, 300);

    // Efeito parallax no scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax para formas geométricas
        shapes.forEach((shape, index) => {
            const speed = 0.2 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Fade out suave do conteúdo
        if (scrolled > 50) {
            header.querySelector('.header-content').style.opacity = 1 - (scrolled * 0.003);
        } else {
            header.querySelector('.header-content').style.opacity = 1;
        }
    });

    // Efeito de hover nas tags
    tags.forEach(tag => {
        tag.addEventListener('mouseover', () => {
            tag.style.transform = 'translateY(-5px) scale(1.05)';
            tag.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        });
        
        tag.addEventListener('mouseout', () => {
            tag.style.transform = 'translateY(0) scale(1)';
            tag.style.boxShadow = 'none';
        });
    });
}

// Animação de fade-in nos elementos
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Inicia animações do header quando ele estiver visível
            if (entry.target.matches('header.fade-in')) {
                initHeaderAnimations();
            }
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});