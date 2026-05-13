// form validations for the new listing form(new.ejs, edit.ejs)
(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

document.addEventListener("DOMContentLoaded", function () {
    const toastEl = document.getElementById("successToast");
    if (toastEl) {
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();
    }
});

let taxSwitch = document.getElementById('switchCheckDefault');
let taxSwitchMobile = document.getElementById('switchCheckDefaultMobile');
taxSwitch.addEventListener('click', function() {
    let taxInfo = document.getElementsByClassName('tax-info');
    for(info of taxInfo) {
        if(info.style.display != 'inline') {
            info.style.display = 'inline';
        } else {
            info.style.display = 'none';
        }
    }
});
taxSwitchMobile.addEventListener('click', function() {
    let taxInfo = document.getElementsByClassName('tax-info');
    for(info of taxInfo) {
        if(info.style.display != 'inline') {
            info.style.display = 'inline';
        } else {
            info.style.display = 'none';
        }
    }
});
