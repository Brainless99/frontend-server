javascript
import './styles/style.css';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('myButton');
  const msg = document.getElementById('message');

  btn.addEventListener('click', () => {
    msg.textContent = 'Button clicked! 🎉';
  });
});