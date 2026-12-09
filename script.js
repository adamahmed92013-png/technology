let current = 0;
const pages = document.querySelectorAll('.page');
const pageNum = document.getElementById('page-num');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function changePage(step) {
  pages[current].classList.remove('active');
  current += step;

  if (current < 0) current = 0;
  if (current >= pages.length) current = pages.length - 1;

  pages[current].classList.add('active');
  pageNum.textContent = (current + 1) + " / " + pages.length;

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === pages.length - 1;
}