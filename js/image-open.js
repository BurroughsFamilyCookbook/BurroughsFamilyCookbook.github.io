// Add the image popup to the page (shared by every page that loads this file)
document.body.insertAdjacentHTML('beforeend', `
  <div id="globalImageModal" class="image-modal-overlay" onclick="closeImageModalOnOverlay(event)">
    <div class="image-modal-wrapper">
      <button type="button" class="image-modal-close" aria-label="Close image" onclick="closeImageModal()">&times;</button>
      <img class="image-modal-content" id="imageModalTarget" alt="Enlarged cookbook page">
    </div>
  </div>`);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('globalImageModal').classList.contains('show')) closeImageModal();
});

function openImageModal(event, imageSrc) {
  // Prevent browser from switching tabs or downloading
  event.preventDefault(); 

  const imgModal = document.getElementById('globalImageModal');
  const modalTargetImg = document.getElementById('imageModalTarget');
  
  // Apply image source path
  modalTargetImg.src = imageSrc;
  
  // Set execution layout state
  imgModal.style.display = 'flex';
  
  // Timeout triggers the soft transition fade-in effect smoothly
  setTimeout(() => {
    imgModal.classList.add('show');
  }, 15); 
}

function closeImageModal() {
  const imgModal = document.getElementById('globalImageModal');
  imgModal.classList.remove('show');
  
  // Wait out the opacity transition duration before altering display status
  setTimeout(() => {
    imgModal.style.display = 'none';
  }, 300);
}

function closeImageModalOnOverlay(event) {
  const imgModal = document.getElementById('globalImageModal');
  if (event.target === imgModal) {
    closeImageModal();
  }
}