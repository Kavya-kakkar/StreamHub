document.addEventListener('DOMContentLoaded', function () {
    // Getting access of all the elements.
    const user_email_id = document.getElementById('user-email');
    const user_password_id = document.getElementById('user-password');
    const sign_up_btn = document.querySelector('.submit-button');

    sign_up_btn.addEventListener('click', function (event) {
        const user_email_text = user_email_id.value.trim();
        const user_password_text = user_password_id.value.trim();

        fetch('/signup/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-CSRFToken': getCSRFToken(),
            },
            body: new URLSearchParams ({
                email: user_email_text,
                password: user_password_text
            }),
        })
        .then(response => response.json())
        .then(function (result) {
            if (result.success) {
                alert('Sign up was successful.');
            }

            else if (result.error) {
                alert(result.error);
            }
        })
        .catch(function (error) {
            console.error("Error: " + error)
            alert('Something went wrong. Please check the console.')
        });
    });
    
    // CSRF token extractor
    function getCSRFToken() {
        const name = 'csrftoken';
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.startsWith(name + '=')) {
                return decodeURIComponent(cookie.substring(name.length + 1));
            }
        }
        return '';
    }
});