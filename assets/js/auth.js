// Password visibility toggle
document.querySelectorAll('.toggle-password').forEach(btn => {
  btn.addEventListener('click', function () {
    const input = this.closest('.input-wrap').querySelector('input');
    const isText = input.type === 'text';
    input.type = isText ? 'password' : 'text';
    this.querySelector('.eye-show').style.display = isText ? '' : 'none';
    this.querySelector('.eye-hide').style.display = isText ? 'none' : '';
  });
});
