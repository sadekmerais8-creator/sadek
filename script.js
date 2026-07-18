// وظيفة عند الضغط على زر بدء التعلم
function startCourse(courseName) {
    alert(`مرحباً بك! سيتم توجيهك الآن إلى مسار تعلم لغة ${courseName}.`);
}

// معالجة إرسال نموذج التواصل
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // منع الصفحة من إعادة التحميل
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    alert(`شكراً لك يا ${name}! تم استلام رسالتك بنجاح وسنتواصل معك عبر البريد: ${email}.`);
    
    // إعادة تعيين الحقول بعد الإرسال
    this.reset();
});
