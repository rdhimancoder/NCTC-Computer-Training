(() => {
  'use strict';

  const OWNER_EMAIL = 'tally.bhiwani9@gmail.com';
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/' + OWNER_EMAIL;
  const ADMIN_PASSCODE = 'nctc2026';

  const STORAGE_KEYS = {
    courses: 'nctc_courses_v1',
    enquiries: 'nctc_enquiries_v1',
    unlocked: 'nctc_admin_unlocked_v1',
  };

  const THUMB_BY_CATEGORY = {
    'Beginner & HKCL': 'images/thumb_hkcl.jpg',
    'Tally & Tax': 'images/thumb_tally.jpg',
    'Govt Job / SETC': 'images/thumb_setc.jpg',
    'Programming': 'images/thumb_coding.jpg',
  };

  const DEFAULT_COURSES = [
    {
      id: 'c1',
      title: 'Basic Computer',
      category: 'Beginner & HKCL',
      duration: '2 mo',
      fee: '₹4,000',
      desc: 'Essential computer fundamentals, Windows, typing, email, and practical file management for beginners.',
      status: 'Active',
    },
    {
      id: 'c2',
      title: 'HS-CIT',
      category: 'Beginner & HKCL',
      duration: '3 mo',
      fee: '₹6,000',
      desc: 'Haryana State Certificate in IT by HKCL covering MS Office, internet skills, and digital literacy.',
      status: 'Active',
    },
    {
      id: 'c3',
      title: 'HCOC',
      category: 'Beginner & HKCL',
      duration: '3 mo',
      fee: '₹6,000',
      desc: 'Haryana Certificate in Office Computing focused on Word, Excel formulas, and PowerPoint workflows.',
      status: 'Active',
    },
    {
      id: 'c4',
      title: 'HS-CIT(A)',
      category: 'Beginner & HKCL',
      duration: '6 mo',
      fee: '₹12,000',
      desc: 'Advanced IT & office automation track with spreadsheet analytics, database basics, and lab projects.',
      status: 'Active',
    },
    {
      id: 'c5',
      title: 'HS-CIT(A+)',
      category: 'Beginner & HKCL',
      duration: '1 yr',
      fee: '₹24,000',
      desc: 'Comprehensive 1-year career diploma combining advanced IT, accounting tools, and coding foundations.',
      status: 'Active',
    },
    {
      id: 'c6',
      title: 'TallyEssential',
      category: 'Tally & Tax',
      duration: '3 mo',
      fee: '₹6,500',
      desc: 'Official Tally Education certification covering company creation, vouchers, inventory, and billing.',
      status: 'Active',
    },
    {
      id: 'c7',
      title: 'TallyProfessional',
      category: 'Tally & Tax',
      duration: '6 mo',
      fee: '₹11,500',
      desc: 'Complete business accounting, payroll, banking reconciliation, and statutory compliance in TallyPrime.',
      status: 'Active',
    },
    {
      id: 'c8',
      title: 'GST using TallyPrime',
      category: 'Tally & Tax',
      duration: '2 mo',
      fee: '₹5,500',
      desc: 'Hands-on GST return filing, e-way bills, e-invoicing, and GSTR-1/3B reconciliation on live cases.',
      status: 'Active',
    },
    {
      id: 'c9',
      title: 'TDS using Tally',
      category: 'Tally & Tax',
      duration: '1.5 mo',
      fee: '₹4,500',
      desc: 'Practical TDS deduction, challan payments, and quarterly return preparation using TallyPrime.',
      status: 'Active',
    },
    {
      id: 'c10',
      title: 'SETC Exam & Typing',
      category: 'Govt Job / SETC',
      duration: '3 mo',
      fee: '₹5,000',
      desc: 'Haryana Govt SETC Part-I exemption guidance and Part-II English/Hindi speed typing lab drills.',
      status: 'Active',
    },
    {
      id: 'c11',
      title: 'C & C++',
      category: 'Programming',
      duration: '3 mo',
      fee: '₹6,500',
      desc: 'Structured programming logic, pointers, arrays, and object-oriented C++ for college and tech careers.',
      status: 'Active',
    },
    {
      id: 'c12',
      title: 'Python',
      category: 'Programming',
      duration: '3 mo',
      fee: '₹7,500',
      desc: 'Modern Python syntax, data structures, file handling, and real-world automation mini-projects.',
      status: 'Active',
    },
  ];

  const DEFAULT_ENQUIRIES = [
    {
      id: 'e1',
      name: 'Aman Sangwan',
      phone: '+91 98124 44210',
      email: 'aman.sangwan@gmail.com',
      course: 'HS-CIT',
      batch: '8:30 AM – 10:00 AM',
      message: 'Need HS-CIT for Haryana Clerk SETC Part-I exemption.',
      status: 'New',
      notes: 'Call back before 11 AM.',
      timestamp: '2026-12-09 10:15',
    },
    {
      id: 'e2',
      name: 'Ritu Verma',
      phone: '+91 94162 88301',
      email: 'ritu.verma21@gmail.com',
      course: 'GST using TallyPrime',
      batch: '10:00 AM – 11:30 AM',
      message: 'Looking for practical GST return filing classes.',
      status: 'Contacted',
      notes: 'Scheduled demo session for tomorrow 10 AM.',
      timestamp: '2026-12-08 14:40',
    },
    {
      id: 'e3',
      name: 'Karan Chauhan',
      phone: '+91 99911 50422',
      email: 'karan.chauhan@gmail.com',
      course: 'Python',
      batch: '4:00 PM – 5:30 PM',
      message: 'B.Sc CS student, want evening batch for Python.',
      status: 'Enrolled',
      notes: 'Fee receipt #412 issued. Assigned Lab PC-09.',
      timestamp: '2026-12-06 16:20',
    },
  ];

  const REVIEWS = [
    {
      name: 'Yogita Kaushik',
      course: 'TallyPrime & GST',
      quote: 'Best computer institute in Bhiwani. Teachers explain every Tally voucher and GST entry patiently on individual computers.',
    },
    {
      name: 'Mohit Kaushik',
      course: 'HS-CIT (HKCL)',
      quote: 'Completed my HS-CIT certification with 1:1 lab practice. Very supportive staff and flexible batch timings near Old Bus Stand.',
    },
    {
      name: 'Priya Tanwar',
      course: 'SETC & Typing',
      quote: 'Clear guidance for SETC Part-I exemption and daily typing speed practice helped me clear my exam confidently.',
    },
    {
      name: 'Sahil Verma',
      course: 'C & C++ / Python',
      quote: 'Practical coding sessions instead of just theory notes. My college programming concepts became crystal clear at NCTC.',
    },
    {
      name: 'Neha Sharma',
      course: 'TallyProfessional',
      quote: 'Joined after graduation and got placed in an accounting firm in Bhiwani. The TDS and GST modules are super practical.',
    },
    {
      name: 'Ankit Jangra',
      course: 'HS-CIT(A)',
      quote: 'Clean lab, disciplined environment, and 6 daily batches make it easy to attend alongside college classes.',
    },
  ];

  const CATEGORIES = ['All', 'Beginner & HKCL', 'Tally & Tax', 'Govt Job / SETC', 'Programming'];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeLoad(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSave(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function formatTimestamp(dateObj) {
    const pad = (n) => String(n).padStart(2, '0');
    return (
      dateObj.getFullYear() +
      '-' +
      pad(dateObj.getMonth() + 1) +
      '-' +
      pad(dateObj.getDate()) +
      ' ' +
      pad(dateObj.getHours()) +
      ':' +
      pad(dateObj.getMinutes())
    );
  }

  // State
  let courses = safeLoad(STORAGE_KEYS.courses, DEFAULT_COURSES);
  let enquiries = safeLoad(STORAGE_KEYS.enquiries, DEFAULT_ENQUIRIES).map((item) => ({
    ...item,
    timestamp: item.timestamp || item.date || formatTimestamp(new Date()),
  }));
  let activeCategory = 'All';
  let activeEnquiryFilter = 'All';
  let adminUnlocked = false;
  try {
    adminUnlocked = window.sessionStorage.getItem(STORAGE_KEYS.unlocked) === '1';
  } catch {
    adminUnlocked = false;
  }

  // DOM Elements
  const publicView = document.getElementById('public-view');
  const publicNavLinks = document.getElementById('public-nav-links');
  const headerEnquireBtn = document.getElementById('header-enquire-btn');
  const adminView = document.getElementById('admin-view');

  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileAdminOpen = document.getElementById('mobile-admin-open');

  const courseFilterBar = document.getElementById('course-filter-bar');
  const coursesGrid = document.getElementById('courses-grid');
  const reviewsTrack = document.getElementById('reviews-marquee-track');

  const enquiryForm = document.getElementById('enquiry-form');
  const enqCourseSelect = document.getElementById('enq-course');
  const enquiryFeedback = document.getElementById('enquiry-feedback');
  const enqSubmitBtn = document.getElementById('enq-submit-btn');

  const footerAdminBtn = document.getElementById('footer-admin-btn');
  const adminExitBtn = document.getElementById('admin-exit-btn');
  const adminLockBtn = document.getElementById('admin-lock-btn');

  const tabBtnCourses = document.getElementById('tab-btn-courses');
  const tabBtnEnquiries = document.getElementById('tab-btn-enquiries');
  const adminTabCourses = document.getElementById('admin-tab-courses');
  const adminTabEnquiries = document.getElementById('admin-tab-enquiries');
  const newEnquiryBadge = document.getElementById('new-enquiry-badge');

  const adminCourseForm = document.getElementById('admin-course-form');
  const courseEditIdInput = document.getElementById('course-edit-id');
  const courseFormTitle = document.getElementById('course-form-title');
  const courseSubmitLabel = document.getElementById('course-submit-label');
  const courseCancelEditBtn = document.getElementById('course-cancel-edit');
  const adminCourseCount = document.getElementById('admin-course-count');
  const adminCoursesList = document.getElementById('admin-courses-list');

  const enqSearchInput = document.getElementById('enq-search');
  const adminEnquiriesList = document.getElementById('admin-enquiries-list');

  const passcodeModal = document.getElementById('passcode-modal');
  const passcodeForm = document.getElementById('passcode-form');
  const passcodeInput = document.getElementById('passcode-input');
  const passcodeError = document.getElementById('passcode-error');
  const passcodeCloseBtn = document.getElementById('passcode-close-btn');
  const passcodeCancelBtn = document.getElementById('passcode-cancel-btn');

  // Scroll-Driven Half-Area Course Card Animation (.1, .2, .3... per card step, reversible up/down)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getCardEnterDirection(index, total) {
    const col = index % 4;
    if (col === 0) return 'left';
    if (col === 3) return 'right';
    if (index >= total - 2) return 'bottom';
    return col === 1 ? 'left' : 'right';
  }

  function applyCardScrollAnimation(card) {
    const stepFactor = Number(card.dataset.scrollStep || 0.1);
    if (reducedMotion) {
      card.classList.add('is-revealed');
      card.style.opacity = '1';
      card.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    const rect = card.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const cardHeight = Math.max(1, rect.height);
    const halfAreaHeight = cardHeight * 0.5;

    // Visible portion of card within viewport [0, vh]
    const visibleTop = Math.max(0, rect.top);
    const visibleBottom = Math.min(vh, rect.bottom);
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);

    // Card enters only once at least half (50%) of its area is inside the viewport
    const enteredHalf = visibleHeight >= halfAreaHeight;

    // Scroll progress from half-area entry (0) to full settle (1), scaled by card step (.1, .2, .3...)
    const rawProgress = enteredHalf
      ? Math.max(0, Math.min(1, (visibleHeight - halfAreaHeight) / Math.max(1, cardHeight - halfAreaHeight)))
      : 0;
    const scrollProgress = Math.max(0, Math.min(1, rawProgress + (enteredHalf ? stepFactor * 0.5 : 0)));

    const dir = card.dataset.enterFrom || 'bottom';
    const hiddenOffset = Math.round(36 * (1 + stepFactor * 2));
    const remainingOffset = (1 - scrollProgress) * hiddenOffset;

    let tx = 0;
    let ty = 0;
    if (!enteredHalf) {
      if (dir === 'left') tx = -hiddenOffset;
      else if (dir === 'right') tx = hiddenOffset;
      else ty = hiddenOffset;
    } else {
      if (dir === 'left') tx = -remainingOffset;
      else if (dir === 'right') tx = remainingOffset;
      else ty = remainingOffset;
    }

    card.dataset.scrollProgress = scrollProgress.toFixed(2);
    card.style.opacity = enteredHalf ? String(Math.max(0.15, Math.min(1, scrollProgress))) : '0';
    card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    card.classList.toggle('is-revealed', enteredHalf && scrollProgress >= 0.5);
  }

  function revealVisibleCards() {
    const cards = coursesGrid.querySelectorAll('.course-card');
    cards.forEach((card) => {
      applyCardScrollAnimation(card);
    });
  }

  function syncCourseCardsWithViewport() {
    const cards = coursesGrid.querySelectorAll('.course-card');
    cards.forEach((card, idx) => {
      const stepVal = Number(((idx + 1) * 0.1).toFixed(1));
      card.dataset.scrollStep = String(stepVal);
      card.style.setProperty('--scroll-step', String(stepVal));
      applyCardScrollAnimation(card);
    });
  }

  // 1. RENDER COURSE FILTER PILLS
  function renderFilterTabs() {
    courseFilterBar.innerHTML = CATEGORIES.map((cat) => {
      const isActive = cat === activeCategory;
      return `<button type="button" role="tab" aria-selected="${isActive}" data-category="${escapeHtml(cat)}" class="filter-tab-btn${isActive ? ' is-active' : ''}">${escapeHtml(cat)}</button>`;
    }).join('');
  }

  // 2. RENDER PUBLIC COURSE CARDS & ENQUIRY SELECT
  function renderCoursesGrid() {
    const visible = courses.filter(
      (c) => c.status === 'Active' && (activeCategory === 'All' || c.category === activeCategory)
    );

    if (visible.length === 0) {
      coursesGrid.innerHTML = `
        <div class="empty-state-card">
          <h3>No active courses in this category</h3>
          <p>Select "All" above or add a course from the Admin Panel.</p>
        </div>
      `;
    } else {
      coursesGrid.innerHTML = visible
        .map((c, idx) => {
          const thumb = THUMB_BY_CATEGORY[c.category] || 'images/thumb_hkcl.jpg';
          const enterFrom = getCardEnterDirection(idx, visible.length);
          return `
            <article class="course-card" data-enter-from="${enterFrom}">
              <div>
                <div class="course-thumb-wrap">
                  <img src="${escapeHtml(thumb)}" alt="${escapeHtml(c.title)} training at NCTC Bhiwani" class="course-thumb-img">
                </div>
                <div class="course-body">
                  <div class="course-meta-row">
                    <span class="course-cat-badge">${escapeHtml(c.category)}</span>
                    <span class="course-duration tabular-nums">${escapeHtml(c.duration)}</span>
                  </div>
                  <h3 class="course-title">${escapeHtml(c.title)}</h3>
                  <p class="course-fee tabular-nums">${escapeHtml(c.fee)}</p>
                  <p class="course-desc">${escapeHtml(c.desc)}</p>
                </div>
              </div>
              <div class="course-card-footer">
                <button type="button" data-enquire-course="${escapeHtml(c.title)}" class="btn btn-primary">
                  Enquire Now
                </button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    syncCourseCardsWithViewport();

    const prevValue = enqCourseSelect.value;
    const activeCourses = courses.filter((c) => c.status === 'Active');
    enqCourseSelect.innerHTML = activeCourses
      .map(
        (c) =>
          `<option value="${escapeHtml(c.title)}">${escapeHtml(c.title)} (${escapeHtml(c.duration)} · ${escapeHtml(c.fee)})</option>`
      )
      .join('');
    if (prevValue && activeCourses.some((c) => c.title === prevValue)) {
      enqCourseSelect.value = prevValue;
    }
  }

  function enquireForCourse(title) {
    showPublicView();
    if (title) {
      enqCourseSelect.value = title;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const headerOffset = document.querySelector('.site-header')?.offsetHeight || 68;
      const destY = Math.max(0, contactEl.getBoundingClientRect().top + window.scrollY - headerOffset);
      if (typeof window.smoothScrollToSection === 'function') {
        window.smoothScrollToSection(destY);
      } else {
        window.scrollTo({ top: destY, behavior: 'smooth' });
      }
    }
    window.setTimeout(() => {
      document.getElementById('enq-name').focus();
    }, 350);
  }

  // 3. RENDER INFINITE REVIEWS MARQUEE
  function renderReviewsMarquee() {
    const starSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#D97706" stroke="#D97706" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
    const starsRow = starSvg.repeat(5);

    reviewsTrack.innerHTML = [...REVIEWS, ...REVIEWS]
      .map(
        (r) => `
          <article class="review-card">
            <div class="review-top">
              <div class="review-stars-row">
                <div class="review-stars" aria-label="5 out of 5 stars">${starsRow}</div>
                <span class="review-source">GOOGLE</span>
              </div>
              <p class="review-quote">"${escapeHtml(r.quote)}"</p>
            </div>
            <div class="review-author-row">
              <span class="review-name">${escapeHtml(r.name)}</span>
              <span class="review-course">${escapeHtml(r.course)}</span>
            </div>
          </article>
        `
      )
      .join('');
  }

  // 4. ENQUIRY SUBMISSION + EMAIL DISPATCH (FORMSUBMIT + MAILTO FALLBACK)
  function buildMailtoHref(enquiry) {
    const subject = encodeURIComponent(
      `NCTC Course Enquiry: ${enquiry.course} — ${enquiry.name}`
    );
    const body = encodeURIComponent(
      `New Student Course Enquiry (NCTC Bhiwani)\n\n` +
        `Student Name: ${enquiry.name}\n` +
        `Phone Number: ${enquiry.phone}\n` +
        `Email Address: ${enquiry.email}\n` +
        `Selected Course: ${enquiry.course}\n` +
        `Preferred Batch: ${enquiry.batch}\n` +
        `Message: ${enquiry.message}\n` +
        `Submitted At: ${enquiry.timestamp}\n`
    );
    return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  }

  async function dispatchEnquiryEmail(enquiry) {
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `NCTC Course Enquiry: ${enquiry.course} — ${enquiry.name}`,
          _template: 'table',
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email,
          course: enquiry.course,
          batch: enquiry.batch,
          message: enquiry.message,
          timestamp: enquiry.timestamp,
        }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('enq-name').value.trim();
    const phone = document.getElementById('enq-phone').value.trim();
    const email = document.getElementById('enq-email').value.trim();
    const course = enqCourseSelect.value;
    const batch = document.getElementById('enq-batch').value;
    const message = document.getElementById('enq-message').value.trim();

    if (!name || !phone || !email) {
      enquiryFeedback.className = 'form-feedback is-error field-full';
      enquiryFeedback.textContent = 'Please fill in your name, phone number, and email address.';
      enquiryFeedback.classList.remove('hidden');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      enquiryFeedback.className = 'form-feedback is-error field-full';
      enquiryFeedback.textContent = 'Please enter a valid 10-digit phone number.';
      enquiryFeedback.classList.remove('hidden');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      enquiryFeedback.className = 'form-feedback is-error field-full';
      enquiryFeedback.textContent = 'Please enter a valid email address.';
      enquiryFeedback.classList.remove('hidden');
      return;
    }

    const newEnquiry = {
      id: 'e' + Date.now(),
      name,
      phone,
      email,
      course,
      batch,
      message: message || 'Requested course details and batch availability.',
      status: 'New',
      notes: '',
      timestamp: formatTimestamp(new Date()),
    };

    enquiries.unshift(newEnquiry);
    safeSave(STORAGE_KEYS.enquiries, enquiries);
    updateNewBadge();
    renderAdminEnquiries();

    enqSubmitBtn.disabled = true;
    const emailSent = await dispatchEnquiryEmail(newEnquiry);
    enqSubmitBtn.disabled = false;

    const mailtoHref = buildMailtoHref(newEnquiry);
    enquiryFeedback.className = 'form-feedback is-success field-full';

    if (emailSent) {
      enquiryFeedback.innerHTML =
        `Thank you, ${escapeHtml(name)}! Your enquiry for <strong>${escapeHtml(course)}</strong> (${escapeHtml(batch)}) has been emailed to <strong>${OWNER_EMAIL}</strong> and logged in the Admin Panel.`;
    } else {
      enquiryFeedback.innerHTML =
        `Thank you, ${escapeHtml(name)}! Your enquiry for <strong>${escapeHtml(course)}</strong> (${escapeHtml(batch)}) is saved in the Admin Panel. ` +
        `<br><a href="${mailtoHref}" class="mailto-fallback-link">Click here to send directly via your Email app (${OWNER_EMAIL})</a>`;
    }

    enquiryFeedback.classList.remove('hidden');
    enquiryForm.reset();
    renderCoursesGrid();
  });

  // 5. ADMIN PASSCODE MODAL & VIEW SWITCHING
  function openPasscodeModal() {
    if (adminUnlocked) {
      showAdminView();
      return;
    }
    passcodeError.classList.add('hidden');
    passcodeInput.value = '';
    passcodeModal.classList.remove('hidden');
    window.setTimeout(() => passcodeInput.focus(), 50);
  }

  function closePasscodeModal() {
    passcodeModal.classList.add('hidden');
    passcodeError.classList.add('hidden');
  }

  passcodeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = passcodeInput.value.trim();
    if (entered === ADMIN_PASSCODE) {
      adminUnlocked = true;
      try {
        window.sessionStorage.setItem(STORAGE_KEYS.unlocked, '1');
      } catch {
        // Ignore session storage errors
      }
      closePasscodeModal();
      showAdminView();
    } else {
      passcodeError.textContent = 'Incorrect passcode. Hint: use nctc2026.';
      passcodeError.classList.remove('hidden');
      passcodeInput.focus();
      passcodeInput.select();
    }
  });

  passcodeCloseBtn.addEventListener('click', closePasscodeModal);
  passcodeCancelBtn.addEventListener('click', closePasscodeModal);
  passcodeModal.addEventListener('click', (e) => {
    if (e.target === passcodeModal) closePasscodeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !passcodeModal.classList.contains('hidden')) {
      closePasscodeModal();
    }
  });

  function showAdminView() {
    publicView.classList.add('hidden');
    publicNavLinks.classList.add('hidden');
    headerEnquireBtn.classList.add('hidden');
    mobileNavDrawer.classList.add('hidden');
    adminView.classList.remove('hidden');
    renderAdminCourses();
    renderAdminEnquiries();
    updateNewBadge();
    if (typeof window.syncScrollEnginePosition === 'function') {
      window.syncScrollEnginePosition(0);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function showPublicView() {
    adminView.classList.add('hidden');
    publicView.classList.remove('hidden');
    publicNavLinks.classList.remove('hidden');
    headerEnquireBtn.classList.remove('hidden');
    if (typeof window.syncScrollEnginePosition === 'function') {
      window.syncScrollEnginePosition(window.scrollY || 0);
    }
    revealVisibleCards();
  }

  function lockAdmin() {
    adminUnlocked = false;
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.unlocked);
    } catch {
      // Ignore
    }
    showPublicView();
  }

  function switchAdminTab(tab) {
    if (tab === 'courses') {
      adminTabCourses.classList.remove('hidden');
      adminTabEnquiries.classList.add('hidden');
      tabBtnCourses.classList.add('is-active');
      tabBtnCourses.setAttribute('aria-selected', 'true');
      tabBtnEnquiries.classList.remove('is-active');
      tabBtnEnquiries.setAttribute('aria-selected', 'false');
    } else {
      adminTabEnquiries.classList.remove('hidden');
      adminTabCourses.classList.add('hidden');
      tabBtnEnquiries.classList.add('is-active');
      tabBtnEnquiries.setAttribute('aria-selected', 'true');
      tabBtnCourses.classList.remove('is-active');
      tabBtnCourses.setAttribute('aria-selected', 'false');
    }
  }

  // 6. ADMIN COURSES CRUD
  function renderAdminCourses() {
    adminCourseCount.textContent = String(courses.length);
    adminCoursesList.innerHTML = courses
      .map(
        (c) => `
          <div class="admin-course-row">
            <div class="admin-course-info">
              <div class="admin-course-head">
                <span class="admin-course-name">${escapeHtml(c.title)}</span>
                <span class="tag-cobalt">${escapeHtml(c.category)}</span>
                <span class="tag-status ${c.status === 'Active' ? 'is-active' : 'is-paused'}">${escapeHtml(c.status)}</span>
              </div>
              <p class="admin-course-meta tabular-nums">${escapeHtml(c.duration)} · ${escapeHtml(c.fee)}</p>
              <p class="admin-course-desc">${escapeHtml(c.desc)}</p>
            </div>
            <div class="admin-course-actions">
              <button type="button" data-edit-course="${escapeHtml(c.id)}" class="btn btn-outline btn-sm">Edit</button>
              <button type="button" data-delete-course="${escapeHtml(c.id)}" class="btn btn-danger-soft btn-sm">Delete</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  function resetCourseForm() {
    adminCourseForm.reset();
    courseEditIdInput.value = '';
    courseFormTitle.textContent = 'Add New Course';
    courseSubmitLabel.textContent = 'Save Course';
    courseCancelEditBtn.classList.add('hidden');
  }

  function startEditCourse(id) {
    const course = courses.find((c) => c.id === id);
    if (!course) return;
    courseEditIdInput.value = course.id;
    document.getElementById('c-title').value = course.title;
    document.getElementById('c-category').value = course.category;
    document.getElementById('c-status').value = course.status;
    document.getElementById('c-duration').value = course.duration;
    document.getElementById('c-fee').value = course.fee;
    document.getElementById('c-desc').value = course.desc;
    courseFormTitle.textContent = 'Edit Course';
    courseSubmitLabel.textContent = 'Update Course';
    courseCancelEditBtn.classList.remove('hidden');
    document.getElementById('c-title').focus();
  }

  function deleteCourse(id) {
    courses = courses.filter((c) => c.id !== id);
    safeSave(STORAGE_KEYS.courses, courses);
    renderAdminCourses();
    renderCoursesGrid();
  }

  adminCourseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = courseEditIdInput.value;
    const item = {
      id: editId || 'c' + Date.now(),
      title: document.getElementById('c-title').value.trim(),
      category: document.getElementById('c-category').value,
      status: document.getElementById('c-status').value,
      duration: document.getElementById('c-duration').value.trim(),
      fee: document.getElementById('c-fee').value.trim(),
      desc: document.getElementById('c-desc').value.trim(),
    };
    if (!item.title || !item.duration || !item.fee || !item.desc) return;

    if (editId) {
      courses = courses.map((c) => (c.id === editId ? item : c));
    } else {
      courses.unshift(item);
    }
    safeSave(STORAGE_KEYS.courses, courses);
    resetCourseForm();
    renderAdminCourses();
    renderCoursesGrid();
  });

  courseCancelEditBtn.addEventListener('click', resetCourseForm);

  // 7. ADMIN ENQUIRIES INBOX
  function updateNewBadge() {
    const newCount = enquiries.filter((e) => e.status === 'New').length;
    newEnquiryBadge.textContent = String(newCount);
  }

  function renderAdminEnquiries() {
    const q = (enqSearchInput.value || '').trim().toLowerCase();
    const filtered = enquiries.filter((e) => {
      const matchStatus = activeEnquiryFilter === 'All' || e.status === activeEnquiryFilter;
      const matchSearch =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.course.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });

    if (filtered.length === 0) {
      adminEnquiriesList.innerHTML = `
        <div class="empty-state-card">
          <h3>No enquiries match this view</h3>
          <p>Try clearing the search box or switching status filters.</p>
        </div>
      `;
      return;
    }

    adminEnquiriesList.innerHTML = filtered
      .map((e) => {
        const statusClass =
          e.status === 'Enrolled'
            ? 'status-enrolled'
            : e.status === 'Contacted'
            ? 'status-contacted'
            : 'status-new';
        return `
          <article class="enquiry-card">
            <div class="enquiry-card-top">
              <div>
                <h3 class="enquiry-student-name">${escapeHtml(e.name)}</h3>
                <p class="enquiry-contact-line tabular-nums">${escapeHtml(e.phone)} · ${escapeHtml(e.email)}</p>
              </div>
              <div class="enquiry-top-right">
                <select aria-label="Status for ${escapeHtml(e.name)}" data-enq-status="${escapeHtml(e.id)}" class="enquiry-status-select ${statusClass}">
                  <option value="New" ${e.status === 'New' ? 'selected' : ''}>New</option>
                  <option value="Contacted" ${e.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                  <option value="Enrolled" ${e.status === 'Enrolled' ? 'selected' : ''}>Enrolled</option>
                </select>
                <button type="button" data-delete-enq="${escapeHtml(e.id)}" class="btn btn-danger-soft btn-sm">Delete</button>
              </div>
            </div>

            <div class="enquiry-meta-row tabular-nums">
              <span>${escapeHtml(e.course)}</span>
              <span>·</span>
              <span>${escapeHtml(e.batch)}</span>
              <span>·</span>
              <span class="enquiry-timestamp">${escapeHtml(e.timestamp)}</span>
            </div>

            <p class="enquiry-message">${escapeHtml(e.message)}</p>

            <input type="text" data-enq-notes="${escapeHtml(e.id)}" value="${escapeHtml(e.notes)}" placeholder="Add counselor note..." class="enquiry-note-input">
          </article>
        `;
      })
      .join('');
  }

  // 8. EVENT DELEGATION & SMOOTH ANCHOR SCROLLING
  courseFilterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category');
    renderFilterTabs();
    renderCoursesGrid();
  });

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const targetId = anchor.getAttribute('href').slice(1);
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (!adminView.classList.contains('hidden')) {
          showPublicView();
        }
        e.preventDefault();
        const headerOffset = document.querySelector('.site-header')?.offsetHeight || 68;
        const destY =
          targetId === 'top'
            ? 0
            : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
        if (typeof window.smoothScrollToSection === 'function') {
          window.smoothScrollToSection(destY);
        } else {
          window.scrollTo({ top: destY, behavior: 'smooth' });
        }
        return;
      }
    }

    const enquireTrigger = e.target.closest('[data-enquire-course]');
    if (enquireTrigger) {
      enquireForCourse(enquireTrigger.getAttribute('data-enquire-course'));
      return;
    }

    const editBtn = e.target.closest('[data-edit-course]');
    if (editBtn) {
      startEditCourse(editBtn.getAttribute('data-edit-course'));
      return;
    }

    const delCourseBtn = e.target.closest('[data-delete-course]');
    if (delCourseBtn) {
      deleteCourse(delCourseBtn.getAttribute('data-delete-course'));
      return;
    }

    const filterBtn = e.target.closest('[data-enq-filter]');
    if (filterBtn) {
      activeEnquiryFilter = filterBtn.getAttribute('data-enq-filter');
      document.querySelectorAll('.enq-filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === filterBtn);
      });
      renderAdminEnquiries();
      return;
    }

    const delEnqBtn = e.target.closest('[data-delete-enq]');
    if (delEnqBtn) {
      const id = delEnqBtn.getAttribute('data-delete-enq');
      enquiries = enquiries.filter((item) => item.id !== id);
      safeSave(STORAGE_KEYS.enquiries, enquiries);
      updateNewBadge();
      renderAdminEnquiries();
    }
  });

  adminEnquiriesList.addEventListener('change', (e) => {
    const statusSel = e.target.closest('[data-enq-status]');
    if (statusSel) {
      const id = statusSel.getAttribute('data-enq-status');
      const nextStatus = statusSel.value;
      enquiries = enquiries.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      );
      safeSave(STORAGE_KEYS.enquiries, enquiries);
      updateNewBadge();
      renderAdminEnquiries();
      return;
    }

    const notesInput = e.target.closest('[data-enq-notes]');
    if (notesInput) {
      const id = notesInput.getAttribute('data-enq-notes');
      enquiries = enquiries.map((item) =>
        item.id === id ? { ...item, notes: notesInput.value } : item
      );
      safeSave(STORAGE_KEYS.enquiries, enquiries);
    }
  });

  enqSearchInput.addEventListener('input', renderAdminEnquiries);

  tabBtnCourses.addEventListener('click', () => switchAdminTab('courses'));
  tabBtnEnquiries.addEventListener('click', () => switchAdminTab('enquiries'));

  footerAdminBtn.addEventListener('click', openPasscodeModal);
  mobileAdminOpen.addEventListener('click', () => {
    mobileNavDrawer.classList.add('hidden');
    openPasscodeModal();
  });
  adminExitBtn.addEventListener('click', showPublicView);
  adminLockBtn.addEventListener('click', lockAdmin);

  mobileMenuToggle.addEventListener('click', () => {
    const isHidden = mobileNavDrawer.classList.toggle('hidden');
    mobileMenuToggle.setAttribute('aria-expanded', String(!isHidden));
  });

  mobileNavDrawer.querySelectorAll('a.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.classList.add('hidden');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('brand-home-link').addEventListener('click', () => {
    showPublicView();
  });

  // 9. RESPONSIVE STEPPED/GLIDE SCROLL + 4-LAYER PARALLAX ENGINE
  (function initSteppedHeavyParallaxEngine() {
    if (reducedMotion) return;

    const GLIDE_LERP = 0.14;
    const LAYER_WEIGHT = {
      1: 0.72,
      2: 0.85,
      3: 1.0,
      4: 1.18,
    };

    const parallaxEls = Array.from(
      document.querySelectorAll('[data-parallax-layer], [data-parallax-speed], [data-parallax-x]')
    );
    const labImg = document.getElementById('lab-showcase-img');

    let currentY = window.scrollY || window.pageYOffset || 0;
    let targetY = currentY;
    let notchAccumulator = 0;
    let lastDir = 0;
    let rafId = null;
    let programmaticScroll = false;

    function getStepConfig() {
      const w = window.innerWidth || 1024;
      if (w < 768) {
        return { clicksPerStep: 1.65, stepPx: 120 };
      }
      if (w < 1024) {
        return { clicksPerStep: 1.85, stepPx: 145 };
      }
      return { clicksPerStep: 2.0, stepPx: 165 };
    }

    function getMaxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function canInterceptWheel(target) {
      if (publicView.classList.contains('hidden')) return false;
      if (!passcodeModal.classList.contains('hidden')) return false;
      const scrollable = target && target.closest ? target.closest('textarea, select') : null;
      return !scrollable;
    }

    function applyTransforms(effectiveY) {
      const vh = window.innerHeight || 800;
      const allowParallax = window.innerWidth >= 1024;

      parallaxEls.forEach((el) => {
        if (!allowParallax) {
          el.style.transform = '';
          return;
        }
        const layerNum = parseInt(el.getAttribute('data-parallax-layer') || '3', 10);
        const layerFactor = LAYER_WEIGHT[layerNum] || 1;
        const speedY = (parseFloat(el.getAttribute('data-parallax-speed')) || 0) * layerFactor;
        const speedX = (parseFloat(el.getAttribute('data-parallax-x')) || 0) * layerFactor;

        const host = el.closest('section') || el.parentElement || el;
        const rect = host.getBoundingClientRect();
        const deltaFromNative = window.scrollY - effectiveY;
        const adjustedTop = rect.top + deltaFromNative;
        const centerOffset = adjustedTop + rect.height * 0.5 - vh * 0.5;

        const y = Math.max(-110, Math.min(110, -centerOffset * speedY));
        const x = Math.max(-75, Math.min(75, -centerOffset * speedX));
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      if (labImg) {
        if (!allowParallax) {
          labImg.style.transform = '';
          return;
        }
        const frame = labImg.parentElement || labImg;
        const rect = frame.getBoundingClientRect();
        const deltaFromNative = window.scrollY - effectiveY;
        const adjustedTop = rect.top + deltaFromNative;
        const progress = Math.max(0, Math.min(1, (vh - adjustedTop) / (vh + rect.height)));
        const scale = 1.11 - progress * 0.11;
        const shiftY = (progress - 0.5) * -32;
        labImg.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
    }

    function step() {
      const diff = targetY - currentY;
      currentY += diff * GLIDE_LERP;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
      }

      programmaticScroll = true;
      window.scrollTo(0, Math.round(currentY));
      programmaticScroll = false;

      applyTransforms(currentY);
      revealVisibleCards();

      if (Math.abs(targetY - currentY) > 0.4) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
        revealVisibleCards();
      }
    }

    function startLoop() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    window.smoothScrollToSection = function (destY) {
      targetY = Math.max(0, Math.min(getMaxScroll(), destY));
      notchAccumulator = 0;
      startLoop();
    };

    window.syncScrollEnginePosition = function (yVal) {
      const clamped = Math.max(0, Math.min(getMaxScroll(), yVal || 0));
      currentY = clamped;
      targetY = clamped;
      notchAccumulator = 0;
      applyTransforms(currentY);
      revealVisibleCards();
    };

    window.addEventListener(
      'wheel',
      (e) => {
        if (!canInterceptWheel(e.target)) return;
        if (Math.abs(e.deltaY) < 0.5) return;

        e.preventDefault();

        const { clicksPerStep, stepPx } = getStepConfig();
        const dir = e.deltaY > 0 ? 1 : -1;
        if (lastDir !== 0 && dir !== lastDir) {
          notchAccumulator = 0;
        }
        lastDir = dir;

        // Supports both discrete wheel clicks (~100px) and fine trackpad deltas
        const notchWeight =
          e.deltaMode === 1
            ? Math.max(0.5, Math.abs(e.deltaY) / 3)
            : Math.max(0.25, Math.min(2.0, Math.abs(e.deltaY) / 90));

        notchAccumulator += notchWeight;

        if (notchAccumulator >= clicksPerStep) {
          const stepsTriggered = Math.floor(notchAccumulator / clicksPerStep);
          notchAccumulator = notchAccumulator % clicksPerStep;
          targetY = Math.max(
            0,
            Math.min(getMaxScroll(), targetY + dir * stepsTriggered * stepPx)
          );
          startLoop();
        }
      },
      { passive: false }
    );

    window.addEventListener(
      'scroll',
      () => {
        if (!programmaticScroll && !rafId) {
          currentY = window.scrollY || window.pageYOffset || 0;
          targetY = currentY;
        }
        applyTransforms(currentY);
        revealVisibleCards();
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        targetY = Math.min(getMaxScroll(), window.scrollY || window.pageYOffset || 0);
        currentY = targetY;
        applyTransforms(currentY);
        revealVisibleCards();
      },
      { passive: true }
    );

    applyTransforms(currentY);
  })();

  // Initial Render
  renderFilterTabs();
  renderCoursesGrid();
  renderReviewsMarquee();
  updateNewBadge();
})();
