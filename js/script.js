
// Simple JavaScript: smooth scrolling and form validation

// Smooth scrolling for internal links
document.querySelectorAll('a.nav-link').forEach(function(anchor){
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    var href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      var el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Bootstrap custom form validation
(function () {
  'use strict'
  var forms = document.querySelectorAll('.needs-validation')
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      } else {
        // For demo: prevent actual submission and show alert
        event.preventDefault()
        alert('Message sent (demo). Thank you!')
        form.reset()
      }
      form.classList.add('was-validated')
    }, false)
  })
})();
