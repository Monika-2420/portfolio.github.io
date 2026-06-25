/**
 * ASYNCHRONOUS PACKET ENGINE & INPUT VALIDATION
 */
document.getElementById('contact-secure-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    let validStatus = true;

    const name = document.getElementById('usr-name');
    const email = document.getElementById('usr-email');
    const msg = document.getElementById('usr-msg');

    // Name Check
    if(name.value.trim().length === 0) {
        document.getElementById('err-name').style.display = 'block';
        validStatus = false;
    } else {
        document.getElementById('err-name').style.display = 'none';
    }

    // Advanced Email Regex Signature Verification
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email.value.trim())) {
        document.getElementById('err-email').style.display = 'block';
        validStatus = false;
    } else {
        document.getElementById('err-email').style.display = 'none';
    }

    // Message context evaluation
    if(msg.value.trim().length === 0) {
        document.getElementById('err-msg').style.display = 'block';
        validStatus = false;
    } else {
        document.getElementById('err-msg').style.display = 'none';
    }

    if(validStatus) {
        alert('Packet Validation Passed. Injecting transmission mechanism here.');
    }
});