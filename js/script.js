document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault(); // منع إعادة تحميل الصفحة

    const form = e.target;
    const formData = new FormData(form);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "contact.php", true);

    xhr.onload = function() {
        if(xhr.status === 200) {
            document.getElementById("result").innerText = xhr.responseText;
            form.reset(); // إعادة تعيين النموذج
        } else {
            document.getElementById("result").innerText = "حدث خطأ، حاول مرة أخرى";
        }
    };

    xhr.send(formData);
});