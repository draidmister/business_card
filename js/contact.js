// Эффект VanillaTilt
document.addEventListener('DOMContentLoaded', function() {
    if (typeof VanillaTilt === 'function') {
        document.querySelectorAll('.vanilla').forEach(function(card) {
            VanillaTilt.init(card, {
                max: 15,
                speed: 400,
                glare: true,
                'max-glare': 0.2
            });
        });
    } else {
        console.error('VanillaTilt is not loaded.');
    }
});

// Маска для телефона
$(document).ready(function() {
    $('#phone-input').mask('+7(000) 000-00-00', {
        placeholder: 'Телефон',
        clearIfNotMatch: true
    });
});


