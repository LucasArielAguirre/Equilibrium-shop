document.addEventListener('DOMContentLoaded', function() {
  feather.replace();
  
  var swiper = new Swiper(".mySwiper", {
  });
  
  const userButton = document.getElementById('userButton');
  const userMenu = document.getElementById('userMenu');
  
  if (userButton && userMenu) {
    userButton.addEventListener('click', function(e) {
      e.preventDefault();
      userMenu.classList.toggle('hidden');
      userMenu.classList.toggle('opacity-0');
      userMenu.classList.toggle('scale-95');
      userMenu.classList.toggle('opacity-100');
      userMenu.classList.toggle('scale-100');
      
      console.log('Menú de usuario toggled'); // Para depuración
    });
    
    // Agregar evento al documento para cerrar el menú al hacer clic fuera
    document.addEventListener('click', function(e) {
      // Verificar si el clic fue fuera del botón y del menú
      if (userButton && userMenu && 
          !userButton.contains(e.target) && 
          !userMenu.contains(e.target)) {
        userMenu.classList.add('hidden', 'opacity-0', 'scale-95');
        userMenu.classList.remove('opacity-100', 'scale-100');
      }
    });
  } else {
    console.error('No se encontró el botón de usuario o el menú');
  }
});