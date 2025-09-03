  var map = L.map('map').setView([-34.60199101601919, -68.33907352283353], 15); 
    
        
         L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
         }).addTo(map);
    
         L.marker([-34.60199101601919, -68.33907352283353]).addTo(map)
            .bindPopup('Ubicación de Equilibrium Shop')
            .openPopup();
        var circle = L.circle([-34.60199101601919, -68.33907352283353], {
        color: 'red',
        fillColor: '#f03',
        fillOpacity: 0.5,
        radius: 500
        }).addTo(map);