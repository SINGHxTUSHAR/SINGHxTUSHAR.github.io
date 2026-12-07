const blogPosts = [
  {
    id: 'webmethods-ams-support',
    date: 'Enterprise Integration',
    title: 'Troubleshooting webMethods Integration Server in Production (AMS)',
    summary: 'Practical approaches to diagnosing failed integration flows, API timeouts, and adapter issues in webMethods AMS support.',
    content: [
      'In Application Management & Support (AMS) for enterprise integrations, fast root-cause analysis keeps business-critical pipelines running.',
      'Checking Integration Server logs, MWS (My webMethods Server) monitoring dashboards, and payload validation rules helps isolate whether an issue stems from an upstream schema change, an expired certificate, or a downstream API timeout.'
    ]
  },
  {
    id: 'software-ag-api-design',
    date: 'Integration Engineering',
    title: 'Building Reliable REST & SOAP Integrations with Software AG webMethods',
    summary: 'Key patterns for retry handling, schema validation, and clean error logging across enterprise APIs.',
    content: [
      'Enterprise systems rely on predictable contracts between services. Using Software AG webMethods, separating transport error handling from business-logic exceptions makes integrations far easier to support and scale.',
      'Clear correlation IDs, structured audit logging, and idempotent retry mechanisms ensure transient network blips never turn into silent data loss.'
    ]
  },
  {
    id: 'llama3-groq-doc-qa',
    date: 'AI Engineering',
    title: 'Building Fast Document QA with Llama 3 & GROQ',
    summary: 'How I designed Document-QA-Llama-GROQ to parse PDFs and answer questions with low-latency inference.',
    content: [
      'Retrieving accurate answers from large PDFs requires clean text chunking, relevant context selection, and fast inference.',
      'In Document-QA-Llama-GROQ, combining Llama 3 with GROQ hardware acceleration enables near-instant responses while keeping the pipeline simple and modular.'
    ]
  },
  {
    id: 'cascading-vision-ocr',
    date: 'Computer Vision',
    title: 'License Plate Recognition with OpenCV & EasyOCR',
    summary: 'Lessons learned from pairing Haar Cascade classifiers with EasyOCR in Cascading-Vision.',
    content: [
      'Traditional Haar Cascades remain lightweight and effective for region-of-interest detection when paired with modern OCR.',
      'In Cascading-Vision, isolating the license plate bounding box first dramatically improves EasyOCR accuracy and reduces false positives.'
    ]
  },
  {
    id: 'dsa-multi-approach',
    date: 'Algorithms',
    title: 'Why I Document Multiple Approaches for Every DSA Problem',
    summary: 'Notes from maintaining DSA-SINGHxTUSHAR and solving problems on LeetCode.',
    content: [
      'Jumping straight to the optimal solution often hides the intuition behind why it works.',
      'Writing down brute-force, better, and optimal approaches side by side makes patterns stick—and helps others reviewing the repository.'
    ]
  }
];

const blogList = document.getElementById('blog-list');
const modal = document.getElementById('blog-modal');
const modalTitle = document.getElementById('modal-title');
const modalDate = document.getElementById('modal-date');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');

function renderPosts() {
  blogList.innerHTML = blogPosts
    .map(
      (post) => `
      <article class="card blog-card" data-id="${post.id}">
        <span class="project-type">${post.date}</span>
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
        <span class="read-more">Read article →</span>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.blog-card').forEach((card) => {
    card.addEventListener('click', () => {
      const post = blogPosts.find((p) => p.id === card.dataset.id);
      if (!post) return;
      modalDate.textContent = post.date;
      modalTitle.textContent = post.title;
      modalBody.innerHTML = post.content.map((p) => `<p>${p}</p>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Theme toggle
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
themeBtn.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const sendBtn = document.getElementById('send-btn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';
    formStatus.textContent = '';

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm)
      });
      const data = await res.json();
      if (data.success) {
        formStatus.style.color = '#16a34a';
        formStatus.textContent = 'Message sent! Thank you for reaching out.';
        contactForm.reset();
      } else {
        formStatus.style.color = '#dc2626';
        formStatus.textContent = data.message || 'Something went wrong. Please try again.';
      }
    } catch {
      formStatus.style.color = '#dc2626';
      formStatus.textContent = 'Network error. Please try emailing directly.';
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send Message';
    }
  });
}

async function loadPosts() {
  try {
    const res = await fetch('posts.json');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        blogPosts.splice(0, blogPosts.length, ...data);
      }
    }
  } catch {
    // Fallback to built-in blogPosts
  }
  renderPosts();
}

loadPosts();
