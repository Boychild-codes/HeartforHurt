// Optimized Gallery Registry
const galleryItems = [
  // Outreach
  { category: 'outreach', src: 'assets/outreach/outreach-gathering.jpg', title: 'Community Outreach Gathering', tag: 'Field Outreach' },
  { category: 'outreach', src: 'assets/outreach/outreach-group-1.jpg', title: 'Outreach Fellowship Group', tag: 'Community Support' },
  { category: 'outreach', src: 'assets/outreach/outreach-prayers.jpg', title: 'Outreach & Prayer with Students', tag: 'Outreach' },
  { category: 'outreach', src: 'assets/outreach/outreach-session.jpg', title: 'Field Session & Care', tag: 'Outreach' },
  { category: 'outreach', src: 'assets/outreach/outreach-young-ones.jpg', title: 'Supporting Young Ones', tag: 'Child Support' },

  // Discipleship
  { category: 'discipleship', src: 'assets/discipleship/discipleship.jpg', title: 'Discipleship Session in Progress', tag: 'Uganda Ministry' },
  { category: 'discipleship', src: 'assets/discipleship/discipleship-group.jpg', title: 'Youth Discipleship Group', tag: 'Mentorship' },
  { category: 'discipleship', src: 'assets/discipleship/discipleship-progress-uganda.jpg', title: 'Discipleship & Community Gathering', tag: 'Uganda Field' },
  { category: 'discipleship', src: 'assets/discipleship/prayers-with-tumaini.jpg', title: 'Tumaini Church Members Fellowship', tag: 'Church Fellowship' },
  { category: 'discipleship', src: 'assets/discipleship/raising-young-ones.jpg', title: 'Nurturing Young Leaders', tag: 'Discipleship' },
  { category: 'discipleship', src: 'assets/discipleship/youth-discipleship.jpg', title: 'Youth Training & Assembly', tag: 'Discipleship' },

  // Sports
  { category: 'sports', src: 'assets/sports/sports-outreach-briefing.jpg', title: 'Pre-Game Team Briefing', tag: 'Sports Ministry' },
  { category: 'sports', src: 'assets/sports/sports-team-gathering.jpg', title: 'Youth Football Team Gathering', tag: 'Sports Outreach' },
  { category: 'sports', src: 'assets/sports/sports-running-drill.jpg', title: 'Youth Field Running Drills', tag: 'Athletics & Games' },
  { category: 'sports', src: 'assets/sports/discipleship-camp-smiles.jpg', title: 'Camp Mentorship & Joy', tag: 'Camp Discipleship' },
  { category: 'sports', src: 'assets/sports/football-outreach-pose.jpg', title: 'Team Leaders Football Pose', tag: 'Sports Ministry' },
  { category: 'sports', src: 'assets/sports/leading-by-example-games.jpg', title: 'Leading Games & Team Building', tag: 'Youth Games' },

  // Trainings
  { category: 'trainings', src: 'assets/trainings/ugandan-youth-outdoor-training.jpg', title: 'Outdoor Circle Training', tag: 'Youth Workshop' },
  { category: 'trainings', src: 'assets/trainings/youth-pastors-group-photo.jpg', title: 'Youth & Pastors Leadership Group', tag: 'Pastoral Training' },
  { category: 'trainings', src: 'assets/trainings/congo-youth-hall-presentation.jpg', title: 'Youth Hall Workshop Presentation', tag: 'Congo Mission' },
  { category: 'trainings', src: 'assets/trainings/interactive-training-session.jpg', title: 'Interactive Group Session', tag: 'Skills Workshop' },
  { category: 'trainings', src: 'assets/trainings/leadership-presentation-workshop.jpg', title: 'Leadership Presentation & Slides', tag: 'Capacity Building' },
  { category: 'trainings', src: 'assets/trainings/certificate-award-ceremony.jpg', title: 'Certificate Award Ceremony', tag: 'Recognition' },
  { category: 'trainings', src: 'assets/trainings/community-training-handouts.jpg', title: 'Caregivers Training Manual Distribution', tag: 'Community Education' },
  { category: 'trainings', src: 'assets/trainings/caregivers-team-building-circle.jpg', title: 'Caregivers Team Building', tag: 'Caregiver Support' },
  { category: 'trainings', src: 'assets/trainings/special-needs-caregivers-workshop.jpg', title: 'Special Needs Caregivers Workshop', tag: 'Specialized Care' },
  { category: 'trainings', src: 'assets/trainings/congo-church-leaders-group.jpg', title: 'Congo Youth Church Leaders Lineup', tag: 'Leadership Conference' }
];

// Render Gallery Grid with Lazy Loading and Skeletons
function renderGallery(items) {
  const container = document.getElementById('gallery-grid');
  if (!container) return;
  
  if (items.length === 0) {
    container.innerHTML = `<div class="col-span-full text-center py-16 text-stone-500">No photos found in this category.</div>`;
    return;
  }

  container.innerHTML = items.map(item => `
    <article class="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 border border-stone-200">
      <div class="img-skeleton overflow-hidden">
        <img 
          src="${item.src}" 
          alt="${item.title}" 
          loading="lazy" 
          decoding="async"
          width="400"
          height="300"
          onload="this.classList.remove('opacity-0')"
          class="gallery-card-img opacity-0 group-hover:scale-105 transition-all duration-500 ease-out"
        />
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-[#082f2c]/90 via-[#082f2c]/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6 text-white pointer-events-none">
        <span class="inline-block px-3 py-1 rounded-full bg-[#f59e0b] text-stone-950 text-xs font-bold w-max mb-2 shadow">
          ${item.tag}
        </span>
        <h3 class="font-bold text-lg leading-snug">${item.title}</h3>
      </div>
    </article>
  `).join('');
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.add('hidden');
  }
}

// Category Filter
function filterGallery(category) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active-tab');
    btn.classList.add('default-tab');
  });

  const activeBtn = document.getElementById(`btn-${category}`);
  if (activeBtn) {
    activeBtn.classList.remove('default-tab');
    activeBtn.classList.add('active-tab');
  }

  const filtered = galleryItems.filter(item => item.category === category);
  renderGallery(filtered);
}

// YouTube Modal Controls
function openYouTubeModal(videoId) {
  const modal = document.getElementById('youtube-modal');
  const player = document.getElementById('youtube-player');
  if (modal && player) {
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeYouTubeModal() {
  const modal = document.getElementById('youtube-modal');
  const player = document.getElementById('youtube-player');
  if (modal && player) {
    player.src = '';
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }
}

// Land Calculator
function setLandPortion(acres, usd) {
  const ugx = (usd * 3666).toLocaleString();
  document.getElementById('calc-price').innerText = `$${usd.toLocaleString()} USD`;
  document.getElementById('calc-ugx').innerText = `~${ugx} UGX`;
  
  const buttons = document.querySelectorAll('.land-btn');
  buttons.forEach(btn => btn.classList.remove('active-land', 'border-[#082f2c]'));
  if (event && event.target) {
    event.target.classList.add('active-land');
  }
}

// Generic Modals
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }
}

// Prayer Board Counter & Feedback Message
function incrementPrayerCount(btn) {
  const countSpan = btn.querySelector('.count');
  let count = parseInt(countSpan.innerText.replace('(', '').replace(')', ''));
  count++;
  countSpan.innerText = `(${count})`;
  
  const container = btn.parentElement;
  const msgSpan = container.querySelector('.prayer-msg');
  if (msgSpan) {
    msgSpan.innerText = "✓ Thank you for praying!";
    msgSpan.classList.remove('hidden');
    setTimeout(() => {
      msgSpan.classList.add('hidden');
    }, 3000);
  }

  btn.classList.add('bg-amber-100', 'text-amber-900');
  setTimeout(() => btn.classList.remove('bg-amber-100', 'text-amber-900'), 500);
}

function handlePrayerSubmit(e) {
  e.preventDefault();
  alert('Trusting God with your request! It has been posted to the prayer board.');
  e.target.reset();
}

function copyPhone(phone) {
  navigator.clipboard.writeText(phone);
  alert('Phone number copied to clipboard: ' + phone);
}

// Initial Load - Outreach Category Default
document.addEventListener('DOMContentLoaded', () => {
  const initialOutreach = galleryItems.filter(item => item.category === 'outreach');
  renderGallery(initialOutreach);
});