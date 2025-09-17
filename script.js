// Мобильное меню (проверяем наличие элементов)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Закрытие меню при клике на ссылку
if (navMenu) {
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Плавная прокрутка к секциям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Подсветка активной секции в навигации
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Анимация появления элементов при прокрутке
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдение за карточками
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.history-card, .breed-card, .hero-card, .training-card, .gallery-item, .timeline-item');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Анимация статистики
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        
        if (numericValue) {
            let currentValue = 0;
            const increment = numericValue / 50;
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    currentValue = numericValue;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(currentValue) + (finalValue.includes('+') ? '+' : '');
            }, 30);
        }
    });
}

// Анимация временной шкалы
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        // Сразу показываем элементы
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
        item.classList.add('animate');
        
        // Добавляем небольшую задержку для эффекта
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// Анимация иконок героев
function animateHeroIcons() {
    const heroIcons = document.querySelectorAll('.hero-icon');
    
    heroIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.animation = 'bounce 2s infinite';
        }, index * 200);
    });
}

// Анимация методов обучения
function animateTrainingMethods() {
    const methods = document.querySelectorAll('.method');
    
    methods.forEach((method, index) => {
        setTimeout(() => {
            method.style.animation = 'fadeInUp 0.5s ease forwards';
        }, index * 100);
    });
}

// Инициализация всех анимаций
document.addEventListener('DOMContentLoaded', () => {
    // Запуск анимаций при прокрутке
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('timeline')) {
                    animateTimeline();
                }
                if (entry.target.classList.contains('heroes')) {
                    animateHeroIcons();
                }
                if (entry.target.classList.contains('training')) {
                    animateTrainingMethods();
                }
                if (entry.target.querySelector('.stat-number')) {
                    animateStats();
                }
            }
        });
    }, { threshold: 0.3 });
    
    // Наблюдение за секциями
    const sections = document.querySelectorAll('.timeline, .heroes, .training, .historical');
    sections.forEach(section => {
        animationObserver.observe(section);
    });
});

// Кнопка "Көбірек білу"
const cta = document.querySelector('.cta-button');
if (cta) {
    cta.addEventListener('click', () => {
        const historySection = document.querySelector('#history');
        const headerEl = document.querySelector('.header');
        const headerHeight = headerEl ? headerEl.offsetHeight : 0;
        if (!historySection) return;
        const targetPosition = historySection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });
}

// Добавление эффекта параллакса для hero секции
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Предотвращение горизонтальной прокрутки на мобильных устройствах
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflowX = 'hidden';
});

// Добавление loading анимации
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Обработка ошибок изображений (если будут добавлены реальные изображения)
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });
});

// 3D Модели система
class Model3D {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.model = null;
        this.autoRotate = false;
        this.animationId = null;
    }

    init() {
        if (!this.container) return;

        // Создание сцены
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x8B4513);

        // Создание камеры
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 0, 5);

        // Создание рендерера
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(width, height);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Очистка контейнера и добавление рендерера
        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);

        // Создание контролов
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.enableZoom = true;
        this.controls.enablePan = true;

        // Адаптивные настройки для мобильных устройств
        if (window.innerWidth <= 768) {
            this.controls.enablePan = false;
            this.controls.maxDistance = 8;
            this.controls.minDistance = 2;
        }

        // Добавление освещения
        this.setupLighting();

        // Создание простой 3D модели собаки (геометрия)
        this.createDogModel();

        // Запуск анимации
        this.animate();

        // Обработка изменения размера окна
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLighting() {
        // Основной свет
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Направленный свет
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 10, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // Дополнительный свет
        const pointLight = new THREE.PointLight(0xffffff, 0.5);
        pointLight.position.set(-10, -10, -5);
        this.scene.add(pointLight);
    }

    createDogModel() {
        // Создание детализированной модели собаки
        const dogGroup = new THREE.Group();

        // Основное тело (более реалистичная форма)
        const bodyGeometry = new THREE.CapsuleGeometry(0.4, 1.2, 4, 8);
        const bodyMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x654321,
            shininess: 30
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0;
        body.rotation.z = Math.PI / 2;
        dogGroup.add(body);

        // Голова (более детализированная)
        const headGeometry = new THREE.SphereGeometry(0.6, 12, 8);
        const headMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x654321,
            shininess: 30
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.set(1.3, 0.4, 0);
        head.scale.set(1, 0.9, 0.8);
        dogGroup.add(head);

        // Морда (более длинная)
        const snoutGeometry = new THREE.CylinderGeometry(0.15, 0.12, 0.5, 8);
        const snoutMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8B4513,
            shininess: 20
        });
        const snout = new THREE.Mesh(snoutGeometry, snoutMaterial);
        snout.position.set(1.8, 0.3, 0);
        snout.rotation.z = Math.PI / 2;
        dogGroup.add(snout);

        // Нос
        const noseGeometry = new THREE.SphereGeometry(0.08, 8, 6);
        const noseMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        const nose = new THREE.Mesh(noseGeometry, noseMaterial);
        nose.position.set(2.1, 0.3, 0);
        dogGroup.add(nose);

        // Уши (более реалистичные)
        const earGeometry = new THREE.ConeGeometry(0.15, 0.5, 6);
        const earMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8B4513,
            shininess: 20
        });
        
        const leftEar = new THREE.Mesh(earGeometry, earMaterial);
        leftEar.position.set(1.2, 0.8, -0.4);
        leftEar.rotation.z = -Math.PI / 4;
        leftEar.rotation.x = Math.PI / 6;
        dogGroup.add(leftEar);

        const rightEar = new THREE.Mesh(earGeometry, earMaterial);
        rightEar.position.set(1.2, 0.8, 0.4);
        rightEar.rotation.z = Math.PI / 4;
        rightEar.rotation.x = -Math.PI / 6;
        dogGroup.add(rightEar);

        // Глаза
        const eyeGeometry = new THREE.SphereGeometry(0.08, 8, 6);
        const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        
        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(1.5, 0.6, -0.3);
        dogGroup.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(1.5, 0.6, 0.3);
        dogGroup.add(rightEye);

        // Лапы (более детализированные)
        const legGeometry = new THREE.CylinderGeometry(0.12, 0.08, 0.9, 8);
        const legMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8B4513,
            shininess: 20
        });
        
        const positions = [
            [-0.4, -1.0, -0.5],
            [0.4, -1.0, -0.5],
            [-0.4, -1.0, 0.5],
            [0.4, -1.0, 0.5]
        ];

        positions.forEach(pos => {
            const leg = new THREE.Mesh(legGeometry, legMaterial);
            leg.position.set(pos[0], pos[1], pos[2]);
            dogGroup.add(leg);
        });

        // Хвост (более подвижный)
        const tailGeometry = new THREE.CylinderGeometry(0.08, 0.12, 0.8, 6);
        const tailMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x654321,
            shininess: 30
        });
        const tail = new THREE.Mesh(tailGeometry, tailMaterial);
        tail.position.set(-1.3, 0.3, 0);
        tail.rotation.z = -Math.PI / 3;
        dogGroup.add(tail);

        // Добавляем анимацию хвоста
        tail.userData = { originalRotation: tail.rotation.z };
        
        // Специальные детали для разных пород
        if (this.containerId === 'model-gsd') {
            // Немецкая овчарка - более крупная
            dogGroup.scale.set(1.2, 1.2, 1.2);
        } else if (this.containerId === 'model-dob') {
            // Доберман - более стройная
            body.scale.set(0.8, 1.1, 0.8);
            head.scale.set(0.9, 1.0, 0.7);
        } else if (this.containerId === 'model-rot') {
            // Ротвейлер - более мощная
            dogGroup.scale.set(1.1, 1.1, 1.1);
            body.scale.set(1.1, 1.0, 1.1);
        }

        this.model = dogGroup;
        this.scene.add(this.model);
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        if (this.controls) {
            this.controls.update();
        }

        if (this.model && this.autoRotate) {
            this.model.rotation.y += 0.01;
        }

        // Анимация хвоста
        if (this.model) {
            const tail = this.model.children.find(child => child.geometry.type === 'CylinderGeometry' && child.position.x < -1);
            if (tail && tail.userData.originalRotation !== undefined) {
                tail.rotation.z = tail.userData.originalRotation + Math.sin(Date.now() * 0.005) * 0.3;
            }
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    onWindowResize() {
        if (!this.container || !this.camera || !this.renderer) return;

        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    resetCamera() {
        if (this.camera && this.controls) {
            this.camera.position.set(0, 0, 5);
            this.controls.reset();
        }
    }

    toggleAutoRotate() {
        this.autoRotate = !this.autoRotate;
        return this.autoRotate;
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
        if (this.controls) {
            this.controls.dispose();
        }
    }
}

// Глобальные переменные для 3D моделей
let models3D = {};
// Конфигурация путей моделей (из файлов проекта)
// Положите файлы по этим путям или измените на свои
const MODEL_PATHS = {
    model1: 'assets/models/dog1.glb',
    model2: 'assets/models/dog2.glb',
    model3: 'assets/models/dog3.glb'
};

// Инициализация 3D моделей
function init3DModels() {
    const modelContainers = ['model1', 'model2', 'model3'];
    
    modelContainers.forEach(containerId => {
        const container = document.getElementById(containerId);
        if (container) {
            models3D[containerId] = new Model3D(containerId);
            models3D[containerId].init();
            // Если указан путь к внешней модели — загрузим её
            if (MODEL_PATHS[containerId]) {
                loadExternalModel(containerId, MODEL_PATHS[containerId]);
            }
        }
    });
}

// Загрузка внешней glTF/GLB модели по пути
function loadExternalModel(containerId, path) {
    if (!models3D[containerId]) return;
    const model = models3D[containerId];
    const loader = new THREE.GLTFLoader();

    // Очистка старой модели, если была
    if (model.model) {
        model.scene.remove(model.model);
        model.model.traverse?.((child) => {
            if (child.isMesh) {
                child.geometry?.dispose?.();
                child.material?.dispose?.();
            }
        });
        model.model = null;
    }

    loader.load(path, (gltf) => {
        const sceneObj = gltf.scene || gltf.scenes?.[0];
        if (!sceneObj) {
            console.error('GLTF scene is empty');
            return;
        }
        sceneObj.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
        normalizeAndCenterModel(sceneObj);
        model.scene.add(sceneObj);
        model.model = sceneObj;
        model.resetCamera();
    }, undefined, (err) => {
        console.error('Model load error:', err);
    });
}

// Нормализация масштаба и центрирование модели
function normalizeAndCenterModel(object3d) {
    const box = new THREE.Box3().setFromObject(object3d);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Центруем
    object3d.position.x -= center.x;
    object3d.position.y -= center.y;
    object3d.position.z -= center.z;

    // Масштабируем до разумного размера
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
        const scale = 2.0 / maxDim; // чтобы модель умещалась в кадре
        object3d.scale.setScalar(scale);
    }
}

// Функции для кнопок управления
function resetCamera(modelId) {
    if (models3D[modelId]) {
        models3D[modelId].resetCamera();
    }
}

function toggleAutoRotate(modelId) {
    if (models3D[modelId]) {
        const isActive = models3D[modelId].toggleAutoRotate();
        return isActive;
    }
    return false;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, что Three.js загружен
    if (typeof THREE !== 'undefined') {
        init3DModels();
    } else {
        console.error('Three.js не загружен');
    }
    
    // Инициализируем временную шкалу
    setTimeout(() => {
        animateTimeline();
    }, 500);
});

// Очистка при выгрузке страницы
window.addEventListener('beforeunload', () => {
    Object.values(models3D).forEach(model => {
        if (model) {
            model.destroy();
        }
    });
});
