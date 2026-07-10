document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('rentalForm').addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        this.innerHTML = `
            <div class="text-center py-5">
                <i class="fa-solid fa-circle-check text-gold mb-3" style="font-size: 4rem;"></i>
                <h3 class="text-gold fw-bold mb-2">THANK YOU FOR BOOKING!</h3>
                <p class="text-secondary">Your ride is reserved. Our team will contact you shortly to confirm the details.</p>
            </div> `;
    });
});
// tech spec
const bikeData = {
    benelli: {
        name: "The Italian Symphony (Benelli 600i)",
        engine: "Inline 4-Cylinder, 4-Stroke, Liquid-Cooled",
        displacement: "600 cc",
        power: "85.07 BHP @ 11,500 rpm",
        torque: "54.6 Nm @ 10,500 rpm",
        fuel: "15 Litres",
        brakes: "Dual Channel ABS",
        img: "https://i.pinimg.com/736x/d2/d4/c6/d2d4c69bbad854eea202b2ac6124a12b.jpg"
    },
    bmw: {
        name: "The Shadow Streak (BMW S1000 RR)",
        engine: "Inline 4-Cylinder, 4-Stroke, Liquid-Cooled",
        displacement: "999 cc",
        power: "205 BHP @ 13,000 rpm",
        torque: "113 Nm @ 11,000 rpm",
        fuel: "16.5 Litres",
        brakes: "BMW Motorrad Race ABS (Partial Integral)",
        img: "https://i.pinimg.com/736x/07/26/d4/0726d470f17b74a7b1a32168efc3ae80.jpg"
    },
    gt650: {
        name: "The Desert Storm (Continental GT 650)",
        engine: "Inline twin, 4-Stroke, SOHC, Air-Oil Cooled",
        displacement: "648 cc",
        power: "47 BHP @ 7,250 rpm",
        torque: "52 Nm @ 5,250 rpm",
        fuel: "12.5 Litres",
        brakes: "Dual Channel ABS (Bosch)",
        img: "https://i.pinimg.com/736x/b7/6d/a1/b76da1b2f67369b63d1b1093b7871a54.jpg"
    }
};

//  "View Specs" 
const specButtons = document.querySelectorAll('.spec-btn');

// listner
specButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        
        const selectedBike = this.getAttribute('data-bike');
        const data = bikeData[selectedBike];

        if (data) {
            // HTML spec and photo dynamic
            document.getElementById('spec-name').innerText = data.name;
            document.getElementById('spec-engine').innerText = data.engine;
            document.getElementById('spec-disp').innerText = data.displacement;
            document.getElementById('spec-power').innerText = data.power;
            document.getElementById('spec-torque').innerText = data.torque;
            document.getElementById('spec-fuel').innerText = data.fuel;
            document.getElementById('spec-brakes').innerText = data.brakes;
            
            // photo update
            document.getElementById('spec-img').src = data.img;
            document.getElementById('spec-img').alt = data.name;
        }
    });
});