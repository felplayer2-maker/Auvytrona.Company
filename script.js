    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const year = document.getElementById('year');

    if (year) {
      year.textContent = new Date().getFullYear();
    }

    if (menuToggle && nav) {
      menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      document.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (form && formStatus) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = form.querySelector('input[name="name"]').value.trim();
        const email = form.querySelector('input[name="email"]').value.trim();
        const subject = form.querySelector('input[name="subject"]').value.trim();
        const message = form.querySelector('textarea[name="message"]').value.trim();

        const recipient = 'felplayer2@gmail.com';
        const gmailComposeUrl = new URL('https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox');
        gmailComposeUrl.hash = '';
        gmailComposeUrl.searchParams.set('view', 'cm');
        gmailComposeUrl.searchParams.set('fs', '1');
        gmailComposeUrl.searchParams.set('to', recipient);
        gmailComposeUrl.searchParams.set('su', subject || 'رسالة من الموقع');
        gmailComposeUrl.searchParams.set('body', `الاسم: ${name}\nالبريد: ${email}\n\n${message}`);
        window.open(gmailComposeUrl.href, '_blank', 'noopener,noreferrer');
        formStatus.textContent = 'تم فتح مسودة Gmail في علامة تبويب جديدة. راجعها ثم اضغط إرسال.';
      });
    }

