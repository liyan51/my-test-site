// 技能条动画效果
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
}

// 表单提交处理
function handleFormSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const formMessage = document.getElementById('form-message');
    
    // 简单的表单验证
    if (!name || !email || !message) {
        formMessage.textContent = '请填写所有必填字段';
        formMessage.className = 'error';
        return;
    }
    
    // 模拟表单提交
    formMessage.textContent = '留言发送成功！我们会尽快回复您。';
    formMessage.className = 'success';
    
    // 清空表单
    document.getElementById('contact-form').reset();
    
    // 3秒后清除消息
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = '';
    }, 3000);
}

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 触发技能条动画
    animateSkillBars();
    
    // 绑定表单提交事件
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // 添加平滑滚动效果
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // 添加滚动时的导航效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '80px 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '100px 0';
            header.style.boxShadow = 'none';
        }
    });
});