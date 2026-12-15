/* =========================================
   Assignment-1: Interactivity (jQuery + JS)
   ========================================= */

$(document).ready(function () {
    // 1. Mobile navigation toggle
    var $navToggle = $('#nav-toggle');
    var $navList = $('.nav-list');

    $navToggle.on('click', function () {
        var isOpen = $navList.hasClass('open');
        $navList.toggleClass('open', !isOpen);
        $navToggle.attr('aria-expanded', !isOpen);
    });

    // Close mobile menu when a link is clicked
    $('.nav-list a').on('click', function () {
        if ($navList.hasClass('open')) {
            $navList.removeClass('open');
            $navToggle.attr('aria-expanded', 'false');
        }
    });

    // 2. Smooth scrolling for internal anchor links
    $('a[href^="#"]').on('click', function (e) {
        var target = $($(this).attr('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate(
                { scrollTop: target.offset().top - 80 },
                400
            );
        }
    });

    // 3. Auto current year in footer
    $('#year').text(new Date().getFullYear());

    // 4. Print buttons
    $('#print-resume').on('click', function () {
        window.print();
    });

    $('#print-biodata').on('click', function () {
        window.print();
    });

    // 5. Contact form client-side validation + AJAX-style submission demo
    $('#contact-form').on('submit', function (e) {
        e.preventDefault();

        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var subject = $('#subject').val().trim();
        var message = $('#message').val().trim();

        var isValid = true;
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Reset errors
        $('.error-msg').text('');
        $('#name, #email, #subject, #message').css('border-color', '');

        if (name === '') {
            $('#err-name').text('Name is required.');
            $('#name').css('border-color', '#dc2626');
            isValid = false;
        }

        if (email === '') {
            $('#err-email').text('Email is required.');
            $('#email').css('border-color', '#dc2626');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#err-email').text('Please enter a valid email address.');
            $('#email').css('border-color', '#dc2626');
            isValid = false;
        }

        if (subject === '') {
            $('#err-subject').text('Subject is required.');
            $('#subject').css('border-color', '#dc2626');
            isValid = false;
        }

        if (message === '') {
            $('#err-message').text('Message is required.');
            $('#message').css('border-color', '#dc2626');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Simulate successful submission (static site — no backend)
        var $status = $('#form-status');
        $status
            .removeClass('error')
            .addClass('success')
            .text('Thank you, ' + name + '! Your message has been sent (demo).')
            .slideDown(200);

        this.reset();

        setTimeout(function () {
            $status.slideUp(200);
        }, 5000);
    });

    // 6. Simple dark-mode toggle (optional enhancement, persisted in localStorage)
    var darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.documentElement.classList.add('dark');
    }

    // Only add toggle if user wants it — comment out to keep default light theme
    /*
    var $toggle = $('<button class="btn btn-outline dark-toggle">Dark Mode</button>');
    $('.hero-actions').prepend($toggle);

    $toggle.on('click', function () {
        var enabled = document.documentElement.classList.toggle('dark');
        localStorage.setItem('darkMode', enabled);
        $toggle.text(enabled ? 'Light Mode' : 'Dark Mode');
    });
    */
});
