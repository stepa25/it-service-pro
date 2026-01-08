document.addEventListener('DOMContentLoaded', function() {

    initMenu();
    
    if (document.getElementById('auditCalculator')) {
        initCalculator();
    }
    
    initScrollAnimations();
});

function initMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = this.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = navMenu.contains(event.target) || menuToggle.contains(event.target);
        
        if (!isClickInsideMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

function initCalculator() {
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultDiv = document.getElementById('result');
    const form = document.getElementById('auditCalculator');
    
    if (!calculateBtn || !resultDiv || !form) return;
    
    calculateBtn.addEventListener('click', function() {
        animateButton(this, '#4dabf7', '#1a2a6c');
        
        const employees = parseInt(document.getElementById('employees').value) || 0;
        const servers = parseInt(document.getElementById('servers').value) || 0;
        const workstations = parseInt(document.getElementById('workstations').value) || 0;
        const complexity = parseFloat(document.getElementById('complexity').value) || 1;
        const security = parseFloat(document.getElementById('security').value) || 1;
        const report = parseFloat(document.getElementById('report').value) || 1;
        
        if (employees <= 0) {
            showAlert('Пожалуйста, укажите корректное количество сотрудников', 'error');
            return;
        }
        
        if (workstations <= 0) {
            showAlert('Пожалуйста, укажите корректное количество рабочих станций', 'error');
            return;
        }
        
        const totalCost = calculateAuditCost(employees, servers, workstations, complexity, security, report);
        
        displayResult(totalCost, employees, servers, workstations, complexity, security, report);
    });
    
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            form.reset();
            resultDiv.style.display = 'none';
            
            animateButton(this, '#ff6b6b', '#495057');
        });
    }
}

function calculateAuditCost(employees, servers, workstations, complexity, security, report) {
    let baseCost = 15000;
    
    let totalCost = baseCost;
    totalCost += employees * 500; // За каждого сотрудника
    totalCost += servers * 8000; // За каждый сервер
    totalCost += workstations * 300; // За каждую рабочую станцию
    
    // Применение коэффициентов
    totalCost *= complexity;
    totalCost *= security;
    totalCost *= report;
    
    return Math.round(totalCost);
}


function displayResult(totalCost, employees, servers, workstations, complexity, security, report) {
    const resultDiv = document.getElementById('result');
    
    const baseCost = 15000;
    const analysisCost = Math.round(baseCost * complexity);
    const employeesCost = Math.round(employees * 500 * complexity);
    const serversCost = Math.round(servers * 8000 * complexity);
    const workstationsCost = Math.round(workstations * 300 * complexity);
    const securityCost = Math.round(totalCost * (security - 1));
    const reportCost = Math.round(totalCost * (report - 1));
    
    const formattedCost = totalCost.toLocaleString('ru-RU');
    const formattedAnalysisCost = analysisCost.toLocaleString('ru-RU');
    const formattedEmployeesCost = employeesCost.toLocaleString('ru-RU');
    const formattedServersCost = serversCost.toLocaleString('ru-RU');
    const formattedWorkstationsCost = workstationsCost.toLocaleString('ru-RU');
    const formattedSecurityCost = securityCost.toLocaleString('ru-RU');
    const formattedReportCost = reportCost.toLocaleString('ru-RU');
    
    resultDiv.innerHTML = `
        <div class="result-header">
            <i class="fas fa-file-invoice-dollar"></i>
            <h3>Ориентировочная стоимость IT-аудита</h3>
        </div>
        
        <div class="total-cost">
            <div class="total-amount">${formattedCost} ₽</div>
            <div class="total-label">Общая стоимость</div>
        </div>
        
        <div class="cost-breakdown">
            <h4>Детализация стоимости:</h4>
            <div class="breakdown-item">
                <span>Базовый анализ инфраструктуры</span>
                <span>${formattedAnalysisCost} ₽</span>
            </div>
            <div class="breakdown-item">
                <span>Анализ по сотрудникам (${employees} чел.)</span>
                <span>${formattedEmployeesCost} ₽</span>
            </div>
            <div class="breakdown-item">
                <span>Анализ серверов (${servers} шт.)</span>
                <span>${formattedServersCost} ₽</span>
            </div>
            <div class="breakdown-item">
                <span>Анализ рабочих станций (${workstations} шт.)</span>
                <span>${formattedWorkstationsCost} ₽</span>
            </div>
            <div class="breakdown-item">
                <span>Проверка безопасности (коэф. ${security})</span>
                <span>${formattedSecurityCost} ₽</span>
            </div>
            <div class="breakdown-item">
                <span>Подготовка отчета (коэф. ${report})</span>
                <span>${formattedReportCost} ₽</span>
            </div>
        </div>
        
        <div class="result-footer">
            <p><i class="fas fa-info-circle"></i> Точная стоимость будет определена после детального обсуждения ваших потребностей</p>
            <button id="contactBtn" class="contact-btn">
                <i class="fas fa-envelope"></i> Заказать аудит
            </button>
        </div>
    `;
    
    resultDiv.style.display = 'block';
    resultDiv.style.animation = 'none';
    setTimeout(() => {
        resultDiv.style.animation = 'fadeIn 0.8s ease';
    }, 10);
    
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    document.getElementById('contactBtn').addEventListener('click', function() {
        showAlert('Спасибо за интерес! Наша команда свяжется с вами в ближайшее время для обсуждения деталей аудита.', 'success');
    });
}

function animateButton(button, hoverColor, originalColor) {
    button.style.backgroundColor = hoverColor;
    setTimeout(() => {
        button.style.backgroundColor = originalColor;
    }, 300);
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const alertStyles = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '600',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
    };
    
    Object.assign(alertDiv.style, alertStyles);
    
    if (type === 'error') {
        alertDiv.style.backgroundColor = '#ff6b6b';
    } else {
        alertDiv.style.backgroundColor = '#51cf66';
    }
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
    
    if (!document.querySelector('#alert-animations')) {
        const style = document.createElement('style');
        style.id = 'alert-animations';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function initScrollAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .approach-step, .include-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    document.querySelectorAll('.service-card, .approach-step, .include-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    setTimeout(animateOnScroll, 300);
}

function submitForm(formData) {
    console.log('Данные формы:', formData);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, message: 'Форма успешно отправлена!' });
        }, 1000);
    });
}