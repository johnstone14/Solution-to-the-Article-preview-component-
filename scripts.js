const shareButton = document.querySelector('.share');
const socialMedia = document.querySelector('.social-media')
const card = document.querySelector('.card__content');

shareButton.addEventListener('click', () => {
  socialMedia.classList.toggle('active')
  
  card.classList.toggle('active')
})