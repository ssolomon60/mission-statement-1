document.addEventListener('DOMContentLoaded', () => {
  let selectElem = document.querySelector('#theme');
  let pageContent = document.querySelector('body');
  let card = document.querySelector('.card');
  let logo = document.querySelector('.logo');

  selectElem.addEventListener('change', changeTheme);

  function changeTheme() {
    let current = selectElem.value;

    if (current === 'dark') {
      pageContent.style.backgroundColor = '#333';
      pageContent.style.color = '#fff';
      card.style.backgroundColor = '#333';
      card.style.color = '#fff';
      logo.src = 'byui-logo-blue.webp';
    } else {
      pageContent.style.backgroundColor = '#fff';
      pageContent.style.color = '#000';
      card.style.backgroundColor = '#fff';
      card.style.color = '#000';
      logo.src = 'byui-logo-blue.webp';
    }
  }
});
