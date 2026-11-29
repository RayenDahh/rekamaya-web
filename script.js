document.addEventListener('DOMContentLoaded', function () {

  // Navbar
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelector('.mobile-nav-close');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    mobileClose.addEventListener('click', closeMobileNav);

    mobileNav.addEventListener('click', function (e) {
      if (e.target === mobileNav) closeMobileNav();
    });

    function closeMobileNav() {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Tutup menu saat klik link
    document.querySelectorAll('.mobile-nav-links a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // Navbar
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.08)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  //Paket
  const pkgTabs = document.querySelectorAll('.pkg-tab');
  const pkgContents = document.querySelectorAll('.pkg-content');

  pkgTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const target = this.dataset.tab;

      pkgTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      pkgContents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
      });

      const activeContent = document.querySelector(`.pkg-content[data-tab="${target}"]`);
      if (activeContent) {
        activeContent.style.display = 'grid';
        activeContent.classList.add('active');
      }
    });
  });

  // Set default tab aktif
  if (pkgContents.length > 0) {
    pkgContents.forEach((c, i) => {
      c.style.display = i === 0 ? 'grid' : 'none';
    });
  }
  
  // FAQ
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Tutup semua
      faqItems.forEach(fi => fi.classList.remove('open'));

      // Buka yang diklik (jika belum terbuka)
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
  
  // Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // tinggi navbar
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
  // Animasi
  const animateEls = document.querySelectorAll(
    '.why-card, .pkg-card, .tech-card, .testi-card, .area-item, .faq-item'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.classList.contains('popular')
              ? 'scale(1.03) translateY(0)'
              : 'translateY(0)';
          }, i * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  animateEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = el.classList.contains('popular')
      ? 'scale(1.03) translateY(20px)'
      : 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
  
  // CTA - Daftar Sekarang

  const waNumber = '6281336399993';

  // Formulir pendaftaran (dikirim ke WhatsApp admin)
  const daftarModal = document.getElementById('daftarModal');
  const daftarForm = document.getElementById('daftarForm');
  const fPaket = document.getElementById('fPaket');
  const fPass = document.getElementById('fPass');

  function openDaftar(paket) {
    if (paket && [...fPaket.options].some(o => o.value === paket)) {
      fPaket.value = paket;
    }
    daftarModal.hidden = false;
    document.getElementById('fNama').focus();
  }

  function closeDaftar() {
    daftarModal.hidden = true;
  }

  document.querySelectorAll('.btn-daftar').forEach(btn => {
    btn.addEventListener('click', function () {
      openDaftar(this.dataset.paket);
    });
  });

  document.getElementById('fPassToggle').addEventListener('click', function () {
    const show = fPass.type === 'password';
    fPass.type = show ? 'text' : 'password';
    this.textContent = show ? 'Sembunyikan' : 'Lihat';
  });

  daftarForm.querySelectorAll('.admin-choice').forEach(btn => {
    btn.addEventListener('click', function () {
      if (fPass.value.length < 8) {
        fPass.setCustomValidity('Password minimal 8 karakter');
      } else {
        fPass.setCustomValidity('');
      }
      if (!daftarForm.reportValidity()) return;

      const val = id => document.getElementById(id).value.trim();
      const msg = [
        'Halo Rekamaya, saya ingin mendaftar internet.',
        '',
        `Nama: ${val('fNama')}`,
        `Alamat: ${val('fAlamat')}`,
        `No. HP: ${val('fHp')}`,
        `Paket: ${fPaket.value}`,
        `Username WiFi: ${val('fUser')}`,
        `Password: ${fPass.value}`
      ].join('\n');

      window.open(`https://wa.me/${this.dataset.wa}?text=${encodeURIComponent(msg)}`, '_blank');
      daftarForm.reset();
      fPass.type = 'password';
      document.getElementById('fPassToggle').textContent = 'Lihat';
      closeDaftar();
    });
  });

  fPass.addEventListener('input', () => fPass.setCustomValidity(''));

  document.getElementById('daftarClose').addEventListener('click', closeDaftar);
  daftarModal.addEventListener('click', e => {
    if (e.target === daftarModal) closeDaftar();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDaftar();
  });

  // Tombol WhatsApp langsung ke Admin 1 / Admin 2
  document.querySelectorAll('.wa-float[data-wa], .cta-actions [data-wa]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const msg = encodeURIComponent('Halo Rekamaya, saya ingin bertanya tentang layanan internet. 🙏');
      window.open(`https://wa.me/${this.dataset.wa}?text=${msg}`, '_blank');
    });
  });

  document.querySelectorAll('.btn-telepon').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = `tel:+${waNumber}`;
    });
  });

  document.querySelectorAll('.btn-email-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'mailto:info@replay.net.id';
    });
  });

  // AKTIFKAN nav link sesuai section yang terlihat

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.style.color = 'var(--purple)';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(sec => sectionObserver.observe(sec));

});
