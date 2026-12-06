// 1. مسك العناصر من صفحة الـ HTML
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 2. دالة إضافة مهمة جديدة
function addTask() {
    const taskText = taskInput.value.trim(); // مسح المسافات الفاضية

    // التأكد إن المستخدم كتب حاجة فعلاً
    if (taskText === "") {
        alert("من فضلك اكتب مهمة أولاً!");
        return;
    }

    // إنشاء عنصر <li> جديد
    const li = document.createElement('li');
    li.textContent = taskText;

    // عند الضغط على المهمة، يتم الشطب عليها (اكتملت)
    li.addEventListener('click', function () {
        li.classList.toggle('completed');
    });

    // إنشاء زرار الحذف
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'حذف';
    deleteBtn.className = 'delete-btn';

    // عند الضغط على زرار الحذف
    deleteBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // عشان ميعتبرش الضغطة على الزرار ضغطة على المهمة نفسها
        li.remove();
    });

    // وضع الزرار جوه الـ li، ووضع الـ li جوه القائمة
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // تفريغ مربع الكتابة بعد الإضافة
    taskInput.value = "";
}

// 3. تشغيل الدالة عند الضغط على زرار الإضافة
addBtn.addEventListener('click', addTask);

// 4. تشغيل الدالة كمان لو المستخدم ضغط زرار Enter من الكيبورد
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});