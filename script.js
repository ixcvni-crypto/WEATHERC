// ننتظر حتى يتم تحميل كل عناصر الصفحة
document.addEventListener('DOMContentLoaded', () => {

    // 1. برمجة أزرار شريط التنقل السفلي
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة اللون النشط من جميع الأزرار
            navButtons.forEach(b => b.classList.remove('active'));
            
            // إضافة اللون النشط للزر المختار
            this.classList.add('active');
            
            const sectionName = this.getAttribute('data-section');
            console.log("تم فتح قسم: " + sectionName);
        });
    });

    // 2. برمجة زر التحديث المركزي (الغيوم)
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', () => {
        const icon = refreshBtn.querySelector('i');
        
        // عمل حركة دوران للأيقونة عند الضغط
        icon.style.transition = "transform 0.6s ease";
        icon.style.transform = "rotate(360deg)";
        
        setTimeout(() => {
            icon.style.transform = "rotate(0deg)";
            alert("تم تحديث بيانات الأمطار بنجاح!");
        }, 600);
    });

    // 3. برمجة الضغط على البطاقات
    document.getElementById('waterLevelCard').onclick = () => alert("عرض تفاصيل مستويات المياه...");
    document.getElementById('closedRoadsCard').onclick = () => alert("عرض قائمة الطرق المغلقة...");
    document.getElementById('alertsCard').onclick = () => alert("عرض سجل التنبيهات...");
    document.getElementById('menuBtn').onclick = () => alert("فتح القائمة الجانبية...");

});