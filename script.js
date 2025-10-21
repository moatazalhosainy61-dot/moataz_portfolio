
console.log('Portfolio ready');
fetch('projects/data/images.json')
  .then(r => r.json())
  .then(images => {
    const gallery = document.getElementById('data-gallery');
    images.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      gallery.appendChild(img);
    });
  });
