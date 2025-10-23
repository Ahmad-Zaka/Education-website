
/* Global scripts for slider, interactive cards, calendar, back-to-top */
document.addEventListener('DOMContentLoaded', function(){

  // Hero slider (vanilla JS)
  const slides = document.querySelectorAll('.slide');
  let current = 0;
  function showSlide(idx){
    slides.forEach((s,i)=> s.classList.toggle('active', i===idx));
  }
  showSlide(0);
  let slideInterval = setInterval(()=>{
    current = (current + 1) % slides.length;
    showSlide(current);
  },5000);

  // Buttons to navigate slides (if present)
  document.querySelectorAll('.slide-nav-btn').forEach((btn)=>{
    btn.addEventListener('click', (e)=>{
      clearInterval(slideInterval);
      current = Number(btn.dataset.idx);
      showSlide(current);
      slideInterval = setInterval(()=>{ current = (current + 1) % slides.length; showSlide(current); },5000);
    });
  });

  // Interactive course cards expand on hover
  document.querySelectorAll('.course-card').forEach(card=>{
    card.addEventListener('mouseenter', ()=> card.classList.add('expanded'));
    card.addEventListener('mouseleave', ()=> card.classList.remove('expanded'));
    card.addEventListener('focus', ()=> card.classList.add('expanded'));
    card.addEventListener('blur', ()=> card.classList.remove('expanded'));
  });

  // Back to top
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 250) backBtn.style.display = 'block'; else backBtn.style.display = 'none';
  });
  backBtn.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

  // Newsletter subscribe (demo)
  document.querySelectorAll('.newsletter-form').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      if(email && email.includes('@')){
        alert('Thanks — you are subscribed with ' + email);
        form.reset();
      } else {
        alert('Please enter a valid email.');
      }
    });
  });

  // Events calendar
  const events = {
    "2025-10-15": "Semester Start",
    "2025-10-25": "Parent Meeting",
    "2025-11-05": "Sports Day",
    "2025-11-20": "Guest Lecture: AI in Education",
    "2025-12-10": "Winter Showcase"
  };
  let now = new Date();
  let calMonth = now.getMonth();
  let calYear = now.getFullYear();

  function renderCalendar(month, year){
    const body = document.getElementById('calendar-body');
    const monthYear = document.getElementById('month-year');
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    monthYear.textContent = monthNames[month] + ' ' + year;
    body.innerHTML = '';
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();
    let date = 1;
    for(let i=0;i<6;i++){
      const row = document.createElement('tr');
      for(let j=0;j<7;j++){
        const cell = document.createElement('td');
        if(i===0 && j<firstDay){
          // empty
        } else if(date > daysInMonth){
          // done
        } else {
          const span = document.createElement('div');
          span.textContent = date;
          span.style.fontWeight = '700';
          cell.appendChild(span);
          const key = year + '-' + String(month+1).padStart(2,'0') + '-' + String(date).padStart(2,'0');
          if(events[key]){
            const ev = document.createElement('div');
            ev.className = 'event-pill';
            ev.textContent = events[key];
            cell.appendChild(ev);
          }
          date++;
        }
        row.appendChild(cell);
      }
      body.appendChild(row);
      if(date>daysInMonth) break;
    }
  }

  document.getElementById('prevMonth')?.addEventListener('click', ()=>{
    calMonth--; if(calMonth<0){ calMonth=11; calYear--; }
    renderCalendar(calMonth, calYear);
  });
  document.getElementById('nextMonth')?.addEventListener('click', ()=>{
    calMonth++; if(calMonth>11){ calMonth=0; calYear++; }
    renderCalendar(calMonth, calYear);
  });

  renderCalendar(calMonth, calYear);

});
