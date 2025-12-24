// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 1000);

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize order modal
    initOrderModal();
});

// Order Modal System
let currentStep = 1;
let formData = {
    projectType: '',
    messenger: '',
    description: '',
    contactMethod: '',
    contactInfo: '',
    source: 'website'
};

function initOrderModal() {
    // Create step 2 content templates
    window.step2Templates = {
        chatbot: `
            <div class="form-group">
                <label for="messenger">Выберите мессенджер для чат-бота:</label>
                <div class="messenger-selector">
                    <div class="messenger-option" onclick="selectMessenger('telegram')">
                        <i class="fab fa-telegram"></i>
                        <span>Telegram</span>
                    </div>
                    <div class="messenger-option" onclick="selectMessenger('vk')">
                        <i class="fab fa-vk"></i>
                        <span>ВКонтакте</span>
                    </div>
                    <div class="messenger-option" onclick="selectMessenger('discord')">
                        <i class="fab fa-discord"></i>
                        <span>Discord</span>
                    </div>
                    <div class="messenger-option" onclick="selectMessenger('whatsapp')">
                        <i class="fab fa-whatsapp"></i>
                        <span>WhatsApp</span>
                    </div>
                </div>
                <input type="hidden" id="messenger" name="messenger" required>
            </div>
            
            <div class="form-group">
                <label for="botFeatures">Основные функции бота:</label>
                <div class="features-grid">
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="support">
                        <span>Поддержка клиентов</span>
                    </label>
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="sales">
                        <span>Продажи</span>
                    </label>
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="notifications">
                        <span>Уведомления</span>
                    </label>
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="payments">
                        <span>Платежи</span>
                    </label>
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="crm">
                        <span>Интеграция с CRM</span>
                    </label>
                    <label class="feature-checkbox">
                        <input type="checkbox" name="features" value="other">
                        <span>Другое</span>
                    </label>
                </div>
            </div>
            
            <style>
                .messenger-selector {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                    gap: 15px;
                    margin: 15px 0;
                }
                
                .messenger-option {
                    background: var(--bg-card);
                    border: 2px solid var(--border-color);
                    border-radius: 10px;
                    padding: 20px 10px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .messenger-option:hover, .messenger-option.selected {
                    border-color: var(--primary-color);
                    background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), transparent);
                }
                
                .messenger-option i {
                    font-size: 2rem;
                    color: var(--primary-color);
                    margin-bottom: 10px;
                    display: block;
                }
                
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 10px;
                    margin-top: 10px;
                }
                
                .feature-checkbox {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px;
                    background: var(--bg-card);
                    border-radius: 8px;
                    cursor: pointer;
                }
                
                .feature-checkbox input {
                    width: auto;
                }
            </style>
        `,
        
        website: `
            <div class="form-group">
                <label for="websiteType">Тип сайта:</label>
                <div class="website-type-selector">
                    <div class="website-type" onclick="selectWebsiteType('landing')">
                        <i class="fas fa-flag"></i>
                        <span>Landing Page</span>
                    </div>
                    <div class="website-type" onclick="selectWebsiteType('corporate')">
                        <i class="fas fa-building"></i>
                        <span>Корпоративный</span>
                    </div>
                    <div class="website-type" onclick="selectWebsiteType('shop')">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Интернет-магазин</span>
                    </div>
                    <div class="website-type" onclick="selectWebsiteType('webapp')">
                        <i class="fas fa-code"></i>
                        <span>Веб-приложение</span>
                    </div>
                </div>
                <input type="hidden" id="websiteType" name="websiteType" required>
            </div>
            
            <div class="form-group">
                <label for="pages">Примерное количество страниц:</label>
                <select id="pages" name="pages" required>
                    <option value="">Выберите количество</option>
                    <option value="1-3">1-3 страницы</option>
                    <option value="4-7">4-7 страниц</option>
                    <option value="8-15">8-15 страниц</option>
                    <option value="15+">15+ страниц</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="deadline">Желаемые сроки:</label>
                <select id="deadline" name="deadline" required>
                    <option value="">Выберите срок</option>
                    <option value="urgent">Срочно (1-2 недели)</option>
                    <option value="normal">Стандартно (3-4 недели)</option>
                    <option value="flexible">Гибкие сроки</option>
                </select>
            </div>
            
            <style>
                .website-type-selector {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
                    gap: 15px;
                    margin: 15px 0;
                }
                
                .website-type {
                    background: var(--bg-card);
                    border: 2px solid var(--border-color);
                    border-radius: 10px;
                    padding: 20px 10px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .website-type:hover, .website-type.selected {
                    border-color: var(--primary-color);
                    background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), transparent);
                }
                
                .website-type i {
                    font-size: 2rem;
                    color: var(--primary-color);
                    margin-bottom: 10px;
                    display: block;
                }
            </style>
        `,
        
        other: `
            <div class="form-group">
                <label for="serviceType">Выберите услугу:</label>
                <select id="serviceType" name="serviceType" required>
                    <option value="">Выберите услугу</option>
                    <option value="mobile">Мобильное приложение</option>
                    <option value="design">UI/UX дизайн</option>
                    <option value="automation">Автоматизация процессов</option>
                    <option value="python">Python разработка</option>
                    <option value="consulting">Консультация</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="budget">Примерный бюджет (руб.):</label>
                <select id="budget" name="budget" required>
                    <option value="">Выберите бюджет</option>
                    <option value="0-30000">до 30 000 ₽</option>
                    <option value="30000-70000">30 000 - 70 000 ₽</option>
                    <option value="70000-150000">70 000 - 150 000 ₽</option>
                    <option value="150000+">от 150 000 ₽</option>
                </select>
            </div>
        `
    };
    
    // Create contact input templates
    window.contactInputTemplates = {
        telegram: `
            <label for="telegramUsername">Ваш Telegram username:</label>
            <input type="text" id="telegramUsername" name="telegramUsername" 
                   placeholder="@username" required>
        `,
        email: `
            <label for="email">Ваш Email:</label>
            <input type="email" id="email" name="email" 
                   placeholder="example@mail.ru" required>
        `,
        phone: `
            <label for="phone">Ваш номер телефона:</label>
            <input type="tel" id="phone" name="phone" 
                   placeholder="+7 (999) 123-45-67" required>
        `
    };
}

// Modal functions
function openOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reset form
    resetForm();
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function resetForm() {
    currentStep = 1;
    formData = {
        projectType: '',
        messenger: '',
        description: '',
        contactMethod: '',
        contactInfo: '',
        source: 'website'
    };
    
    // Reset all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step1').classList.add('active');
    
    // Reset selection states
    document.querySelectorAll('.project-type, .messenger-option, .website-type, .contact-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Hide success message
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('orderForm').style.display = 'block';
}

// Step navigation
function nextStep() {
    // Validate current step
    if (!validateStep(currentStep)) {
        return;
    }
    
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show next step
    currentStep++;
    document.getElementById(`step${currentStep}`).classList.add('active');
    
    // Update step 2 content if needed
    if (currentStep === 2) {
        updateStep2Content();
    }
    
    // Update step 3 contact inputs if needed
    if (currentStep === 3 && formData.contactMethod) {
        updateContactInputs();
    }
}

function prevStep() {
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show previous step
    currentStep--;
    document.getElementById(`step${currentStep}`).classList.add('active');
}

function validateStep(step) {
    switch(step) {
        case 1:
            if (!formData.projectType) {
                alert('Пожалуйста, выберите тип проекта');
                return false;
            }
            return true;
            
        case 2:
            if (formData.projectType === 'chatbot' && !formData.messenger) {
                alert('Пожалуйста, выберите мессенджер для чат-бота');
                return false;
            }
            return true;
            
        case 3:
            if (!formData.contactMethod) {
                alert('Пожалуйста, выберите способ связи');
                return false;
            }
            
            const contactInput = document.querySelector('#contactInputs input');
            if (contactInput && !contactInput.value.trim()) {
                alert('Пожалуйста, заполните контактную информацию');
                contactInput.focus();
                return false;
            }
            
            const description = document.getElementById('description');
            if (!description.value.trim()) {
                alert('Пожалуйста, опишите ваш проект');
                description.focus();
                return false;
            }
            
            formData.description = description.value.trim();
            
            // Get contact info
            if (formData.contactMethod === 'telegram') {
                formData.contactInfo = document.getElementById('telegramUsername').value.trim();
            } else if (formData.contactMethod === 'email') {
                formData.contactInfo = document.getElementById('email').value.trim();
            } else if (formData.contactMethod === 'phone') {
                formData.contactInfo = document.getElementById('phone').value.trim();
            }
            
            return true;
    }
    
    return true;
}

// Project type selection
function selectProjectType(type) {
    formData.projectType = type;
    
    // Update UI
    document.querySelectorAll('.project-type').forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    // Update hidden input
    document.getElementById('projectType').value = type;
}

// Messenger selection for chatbots
function selectMessenger(messenger) {
    formData.messenger = messenger;
    
    // Update UI
    document.querySelectorAll('.messenger-option').forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    // Update hidden input
    document.getElementById('messenger').value = messenger;
}

// Website type selection
function selectWebsiteType(type) {
    formData.websiteType = type;
    
    // Update UI
    document.querySelectorAll('.website-type').forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    // Update hidden input
    document.getElementById('websiteType').value = type;
}

// Contact method selection
function selectContactMethod(method) {
    formData.contactMethod = method;
    
    // Update UI
    document.querySelectorAll('.contact-method').forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    // Update hidden input
    document.getElementById('contactMethod').value = method;
    
    // Update contact inputs
    updateContactInputs();
}

function updateStep2Content() {
    const step2Content = document.getElementById('step2Content');
    const step2Title = document.getElementById('step2Title');
    
    if (formData.projectType && window.step2Templates[formData.projectType]) {
        step2Content.innerHTML = window.step2Templates[formData.projectType];
        step2Title.textContent = `2. Детали ${formData.projectType === 'chatbot' ? 'чат-бота' : 
                                 formData.projectType === 'website' ? 'сайта' : 'проекта'}`;
        
        // Re-attach event listeners for dynamic elements
        if (formData.projectType === 'chatbot') {
            // Messenger selection
            document.querySelectorAll('.messenger-option').forEach(option => {
                option.addEventListener('click', function() {
                    const messenger = this.querySelector('i').className.includes('telegram') ? 'telegram' :
                                    this.querySelector('i').className.includes('vk') ? 'vk' :
                                    this.querySelector('i').className.includes('discord') ? 'discord' : 'whatsapp';
                    selectMessenger(messenger);
                });
            });
        }
    }
}

function updateContactInputs() {
    const contactInputs = document.getElementById('contactInputs');
    
    if (formData.contactMethod && window.contactInputTemplates[formData.contactMethod]) {
        contactInputs.innerHTML = window.contactInputTemplates[formData.contactMethod];
    }
}

// Form submission
document.getElementById('orderForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (!validateStep(3)) {
        return;
    }
    
    // Prepare data for sending
    const orderData = {
        ...formData,
        timestamp: new Date().toISOString(),
        pageUrl: window.location.href
    };
    
    try {
        // Send to Telegram bot
        await sendToTelegram(orderData);
        
        // Show success message
        document.getElementById('orderForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        // Reset form after 5 seconds
        setTimeout(resetForm, 5000);
        
    } catch (error) {
        alert('Произошла ошибка при отправке заявки. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую.');
        console.error('Form submission error:', error);
    }
});

async function sendToTelegram(data) {
    const botToken = '8518906584:AAH3ibspMsIjekNfeqYKlTG6E_v-cHEcGns';
    const adminId = '1514979458';
    
    // Format message for Telegram
    let message = `📋 *Новая заявка с сайта CodeForge!*\n\n`;
    message += `🕒 *Время:* ${new Date(data.timestamp).toLocaleString('ru-RU')}\n`;
    message += `🌐 *Источник:* Веб-сайт\n\n`;
    message += `📦 *Тип проекта:* ${data.projectType === 'chatbot' ? 'Чат-бот' : 
                                     data.projectType === 'website' ? 'Сайт' : 'Другое'}\n`;
    
    if (data.projectType === 'chatbot') {
        const messengerNames = {
            telegram: 'Telegram',
            vk: 'ВКонтакте',
            discord: 'Discord',
            whatsapp: 'WhatsApp'
        };
        message += `🤖 *Мессенджер:* ${messengerNames[data.messenger] || data.messenger}\n`;
    }
    
    message += `\n📝 *Описание проекта:*\n${data.description}\n\n`;
    message += `📞 *Контактная информация:*\n`;
    message += `Способ связи: ${data.contactMethod === 'telegram' ? 'Telegram' : 
                                  data.contactMethod === 'email' ? 'Email' : 'Телефон'}\n`;
    message += `Контакт: ${data.contactInfo}\n`;
    message += `\n🔗 *Страница заявки:* ${data.pageUrl}`;
    
    // Send to Telegram
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: adminId,
            text: message,
            parse_mode: 'Markdown',
            disable_web_page_preview: true
        })
    });
    
    if (!response.ok) {
        throw new Error('Telegram API error');
    }
    
    return response.json();
}

// Add animation on scroll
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

// Observe all service cards and process steps
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.service-card, .process-step, .contact-card').forEach(el => {
        observer.observe(el);
    });
});