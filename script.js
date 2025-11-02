// Sidebar navigation
const navItems = document.querySelectorAll('.sidebar li');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    const target = item.getAttribute('data-page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

// Calendar setup
const calendar = document.getElementById('calendar');
const monthYear = document.getElementById('monthYear');
let currentDate = new Date();

let goals = JSON.parse(localStorage.getItem('calendarGoals')) || {};

function renderCalendar() {
  calendar.innerHTML = '';
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  monthYear.textContent = currentDate.toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  });

  const startDay = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  // Empty cells before first day
  for (let i = 0; i < startDay; i++) {
    const blank = document.createElement('div');
    calendar.appendChild(blank);
  }

  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement('div');
    cell.classList.add('day');
    const dateKey = `${year}-${month + 1}-${day}`;
    cell.dataset.date = dateKey;
    cell.innerHTML = `<strong>${day}</strong>`;

    // Mark today
    const today = new Date();
    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      cell.classList.add('today');
    }

    // Past days animation
    if (new Date(year, month, day) < today.setHours(0, 0, 0, 0)) {
      cell.classList.add('past');
    }

    // Display note if exists
    if (goals[dateKey]) {
      const note = document.createElement('div');
      note.classList.add('goal-note');
      note.textContent = goals[dateKey];
      cell.appendChild(note);
    }

    // Click to add/edit goal
    cell.addEventListener('click', () => openGoalModal(dateKey));
    calendar.appendChild(cell);
  }
}

document.getElementById('prevMonth').onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};
document.getElementById('nextMonth').onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

// Modal logic
const modal = document.getElementById('goalModal');
const goalInput = document.getElementById('goalText');
const selectedDateText = document.getElementById('selectedDateText');
let selectedDate = null;

function openGoalModal(date) {
  selectedDate = date;
  selectedDateText.textContent = `For: ${date}`;
  goalInput.value = goals[date] || '';
  modal.style.display = 'flex';
}

document.getElementById('closeModal').onclick = () => (modal.style.display = 'none');
document.getElementById('saveGoal').onclick = () => {
  goals[selectedDate] = goalInput.value;
  localStorage.setItem('calendarGoals', JSON.stringify(goals));
  modal.style.display = 'none';
  renderCalendar();
};

// Animate daily refresh
setInterval(renderCalendar, 1000 * 60 * 60 * 24); // refresh every day
renderCalendar();

// Profile JS Logic
const profilePic = document.getElementById('profilePic');
const uploadPic = document.getElementById('uploadPic');
const individualBtn = document.getElementById('individualBtn');
const businessBtn = document.getElementById('businessBtn');
const individualFields = document.getElementById('individualFields');
const businessFields = document.getElementById('businessFields');

const profileData = JSON.parse(localStorage.getItem('userProfile')) || {
  type: 'individual',
  displayName: '',
  bio: '',
  pic: '',
  profession: '',
  socialInsta: '',
  socialYouTube: '',
  socialLinkedIn: '',
  industry: '',
  website: '',
  socialTwitter: '',
  socialFacebook: ''
};

// Apply saved data
document.getElementById('displayName').value = profileData.displayName || '';
document.getElementById('bio').value = profileData.bio || '';
if (profileData.pic) profilePic.src = profileData.pic;

if (profileData.type === 'business') {
  businessBtn.classList.add('active');
  individualBtn.classList.remove('active');
  individualFields.style.display = 'none';
  businessFields.style.display = 'block';
} else {
  individualBtn.classList.add('active');
  businessBtn.classList.remove('active');
  individualFields.style.display = 'block';
  businessFields.style.display = 'none';
}

// Toggle Type
individualBtn.addEventListener('click', () => {
  individualBtn.classList.add('active');
  businessBtn.classList.remove('active');
  individualFields.style.display = 'block';
  businessFields.style.display = 'none';
  profileData.type = 'individual';
});

businessBtn.addEventListener('click', () => {
  businessBtn.classList.add('active');
  individualBtn.classList.remove('active');
  businessFields.style.display = 'block';
  individualFields.style.display = 'none';
  profileData.type = 'business';
});

// Upload Image
uploadPic.onchange = e => {
  const reader = new FileReader();
  reader.onload = () => profilePic.src = reader.result;
  reader.readAsDataURL(e.target.files[0]);
};

// Save Profile
document.getElementById('saveProfile').onclick = () => {
  profileData.displayName = document.getElementById('displayName').value;
  profileData.bio = document.getElementById('bio').value;
  profileData.pic = profilePic.src;

  if (profileData.type === 'individual') {
    profileData.profession = document.getElementById('profession').value;
    profileData.socialInsta = document.getElementById('socialInsta').value;
    profileData.socialYouTube = document.getElementById('socialYouTube').value;
    profileData.socialLinkedIn = document.getElementById('socialLinkedIn').value;
  } else {
    profileData.industry = document.getElementById('industry').value;
    profileData.website = document.getElementById('website').value;
    profileData.socialTwitter = document.getElementById('socialTwitter').value;
    profileData.socialFacebook = document.getElementById('socialFacebook').value;
  }

  localStorage.setItem('userProfile', JSON.stringify(profileData));
  alert('✅ Profile saved successfully!');
};
