const continuousBtn = document.getElementById('continuous');
const singleBtn = document.getElementById('single');
const promptInput = document.getElementById('promptInput');
const responseText = document.getElementById('responseText');
const imageArea = document.getElementById('imageArea');
const sendBtn = document.getElementById('sendBtn');
const mediaInput = document.getElementById('mediaInput');

let mode = 'continuous';

// Cambiar entre modos
continuousBtn.addEventListener('click', () => {
  mode = 'continuous';
  continuousBtn.classList.add('active');
  singleBtn.classList.remove('active');
  responseText.textContent = 'Mode: Continuous.';
});

singleBtn.addEventListener('click', () => {
  mode = 'single';
  singleBtn.classList.add('active');
  continuousBtn.classList.remove('active');
  responseText.textContent = 'Mode: Single.';
});

// Mostrar imagen o video subido
mediaInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (isImage) {
    imageArea.innerHTML = `<img src="${url}" alt="Uploaded Image" style="max-width:100%; max-height:100%; border-radius:10px;">`;
  } else if (isVideo) {
    imageArea.innerHTML = `<video controls style="max-width:100%; max-height:100%; border-radius:10px;">
                             <source src="${url}" type="${file.type}">
                             Your browser does not support the video tag.
                           </video>`;
  } else {
    imageArea.innerHTML = `<span>❌ Unsupported file type.</span>`;
  }
});

// Enviar pregunta al modelo (simulado)
sendBtn.addEventListener('click', async () => {
  const question = promptInput.value.trim();
  if (!question) {
    responseText.textContent = "Please enter a question first!";
    return;
  }

  // Simulación de respuesta
  responseText.textContent = `(${mode.toUpperCase()}) → Answer for: "${question}"`;
});
mediaInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (isImage) {
    imageArea.innerHTML = `<img src="${url}" alt="Uploaded Image">`;
  } else if (isVideo) {
    imageArea.innerHTML = `
      <video controls>
        <source src="${url}" type="${file.type}">
        Your browser does not support the video tag.
      </video>`;
  } else {
    imageArea.innerHTML = `<span>❌ Unsupported file type.</span>`;
  }
});
