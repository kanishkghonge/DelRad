// HotSeat@22 – course schedule & highlights (from the organiser layout PDF, Feb 2027).
// Any element with data-schedule gets the 3-day schedule; data-highlights gets the highlight cards;
// data-faculty gets the faculty list. The brochure (brochure/brochure.html) uses this file too.
(function () {
    const SCHEDULE = [
        {
            day: 'Day 1', date: 'Friday, 19th February 2027',
            themes: ['Tips & Tricks – A primer on Exam Preparations', 'HOT SEAT Reviews – Chest & Cardiovascular Radiology', 'Demo Sessions – Interventional Radiology for Exams', 'Teaching Session – Pearls & Pitfalls | OSCE & Spotter Sessions'],
            rows: [
                ['8:00 – 9:00 am', 'Registration.', 'break'],
                ['9:00 – 9:30 am', 'Preparing for Radiology examinations: Tips & tricks for success in Radiology Exams.', 'teach'],
                ['9:30 – 10:00 am', 'Pearls & Pitfalls in Chest Radiology.', 'teach'],
                ['10:00 – 10:30 am', 'Inauguration, followed by Tea / Coffee / Snacks break.', 'break'],
                ['10:30 am – 1:00 pm', '‘Hot Seat’ Reviews – Chest & Cardiovascular Radiology.', 'hot'],
                ['1:00 – 2:00 pm', 'Lunch.', 'break'],
                ['2:00 – 4:00 pm', 'Demo Session 1 – Drugs & Devices in IR [6 Stations]. Exam-based demonstration of IR drugs & devices.', 'demo'],
                ['4:00 – 4:30 pm', 'OSCE Session 1 [10]: Self-Assessment format with discussion.', 'osce'],
                ['4:30 – 5:30 pm', 'OSCE Session 2 [20]: ‘Exam-format’ with Faculty Assessment.', 'osce'],
                ['5:30 – 6:00 pm', 'Tea / Coffee / Snacks break.', 'break'],
                ['6:00 – 7:00 pm', 'Spotter Sessions 1: Self-Assessment format with discussion.', 'spot'],
                ['7:00 – 8:00 pm', 'Spotter Sessions 2: Self-Assessment format with discussion.', 'spot']
            ],
            notes: ['HOT SEAT sessions provide an interactive interface for participants and observers for active learning.', 'Demo Session 1 has student groups rotating between six stations for hands-on learning of IR devices.', 'OSCE Sessions 1 & 2 provide a wide range of questions and related discussions for active learning.', 'Spotter Sessions include 100+ spotters of varying difficulty with related discussions.']
        },
        {
            day: 'Day 2', date: 'Saturday, 20th February 2027',
            themes: ['HOT SEAT Reviews – Pediatric Radiology', 'HOT SEAT Reviews – Abdominal Radiology', 'Demo Sessions – General Radiology', 'Teaching Sessions – Pearls & Pitfalls | OSCE & Spotter Sessions'],
            rows: [
                ['8:00 – 8:30 am', 'Registration.', 'break'],
                ['8:30 – 10:00 am', '‘Hot Seat’ Reviews – Pediatric Radiology.', 'hot'],
                ['10:00 – 10:30 am', 'Tea / Coffee / Snacks break.', 'break'],
                ['10:30 – 11:00 am', 'Pearls & Pitfalls: Abdominal Radiology.', 'teach'],
                ['11:00 am – 1:00 pm', '‘Hot Seat’ Reviews – Abdominal Radiology.', 'hot'],
                ['1:00 – 2:00 pm', 'Lunch.', 'break'],
                ['2:00 – 4:00 pm', 'Demo Sessions 2: General Radiology.|Session 1: Barium studies – image interpretation and reporting [25 min].|Session 2: Radiological Contrast Media and Patient Safety [25 min].|Session 3: Radiology procedures – HSG & MCU / RGU [25 min].|Session 4: Radiology Physics / Radiation Equipment [25 min].', 'demo'],
                ['4:00 – 5:00 pm', 'OSCE Session 3 [10]: Self-Assessment format with discussion.', 'osce'],
                ['5:00 – 5:20 pm', 'Tea / Coffee / Snacks break.', 'break'],
                ['5:20 – 6:00 pm', 'Pearls & Pitfalls in Neuro-Radiology.', 'teach'],
                ['6:00 – 7:00 pm', 'Spotter Sessions 3: Self-Assessment format with discussion.', 'spot'],
                ['7:00 – 8:00 pm', 'Spotter Sessions 4: ‘Exam-format’ & Faculty Assessment.', 'spot']
            ],
            notes: ['HOT SEAT sessions provide an interactive interface for participants and observers for active learning.', 'Demo Sessions 2 provide hands-on learning with important examination questions on these topics.', 'OSCE sessions provide a wide range of questions and related discussions for active learning.', 'Spotter sessions include 100+ spotters of varying difficulty with related discussions.']
        },
        {
            day: 'Day 3', date: 'Sunday, 21st February 2027',
            themes: ['Teaching Session – Radiological Anatomy and Pearls & Pitfalls', 'HOT SEAT Reviews – Neuro / Head & Neck Radiology', 'HOT SEAT Reviews – Musculo-Skeletal Radiology', 'Recent Advances & Quiz – Multi-System Film Reading Sessions'],
            rows: [
                ['8:00 am', 'Registration.', 'break'],
                ['8:00 – 8:30 am', 'Radiological Anatomy: Brain / Skull base / Neck.', 'teach'],
                ['8:30 – 10:00 am', '‘Hot Seat’ Reviews – Neuro-Radiology.', 'hot'],
                ['10:00 – 10:30 am', 'Tea / Coffee / Snacks break.', 'break'],
                ['10:30 – 11:00 am', 'Pearls & Pitfalls in MSK Radiology.', 'teach'],
                ['11:00 am – 1:00 pm', '‘Hot Seat’ Reviews – Musculo-Skeletal Radiology.', 'hot'],
                ['1:00 – 2:00 pm', 'Lunch.', 'break'],
                ['2:00 – 2:30 pm', 'Radiology Quiz: AI in Radiology.', 'quiz'],
                ['2:30 – 3:00 pm', 'Radiology Quiz: Recent Advancements.', 'quiz'],
                ['3:00 – 6:00 pm', 'Film Reading Session – Multi-System Cases:|Unknown cases on OsiriX DICOM Viewer & view box – all systems.|Select students [18] based on performance in HOT SEAT Reviews.|Three students in each group face viva; total 30 minutes at each station.|Remaining students will also participate.', 'film'],
                ['6:00 – 6:15 pm', 'Queries / Comments & submission of Resident feedback forms.', 'teach'],
                ['6:15 – 6:30 pm', 'Prize / Certificate Distribution & Faculty feedback:|Certificate of Distinction.|Certificate of Appreciation.|OSCE / Spotters / Quiz Top Scorers.', 'award'],
                ['6:30 – 7:00 pm', 'Tea / Coffee / Snacks.', 'break']
            ],
            notes: ['Interactive HOT SEAT reviews for participants and observers.', 'Recent Advances focuses on table-viva questions.', 'Students rotate through six stations for viva on exam-like cases.']
        }
    ];

    const TAGS = {
        hot: ['HOT SEAT', 'fa-fire'], demo: ['Demo', 'fa-flask'], osce: ['OSCE', 'fa-clipboard-check'],
        spot: ['Spotters', 'fa-bullseye'], teach: ['Teaching', 'fa-chalkboard-teacher'], quiz: ['Quiz', 'fa-brain'],
        film: ['Film Reading', 'fa-film'], award: ['Awards', 'fa-award'], break: ['', 'fa-mug-hot']
    };

    const HIGHLIGHTS = [
        ['fa-hospital-user', 'ONSITE course', 'New updated format with active ‘real-time’ learning.'],
        ['fa-project-diagram', 'Multi-System, Multi-Modality', 'Curriculum covering MD, DNB & Diploma syllabus.'],
        ['fa-fire', 'Case-based HOT SEAT Reviews', 'Chest & CVS, Pediatric, Abdominal, Neuro and MSK — as volunteer or observer.'],
        ['fa-film', 'Film Reading Session', 'Mixed unknown ‘exam-like’ cases at 6 stations on Day 3.'],
        ['fa-clipboard-check', 'OSCE Sessions', 'Exam-format practice with faculty assessment & scoring.'],
        ['fa-bullseye', 'Spotter Sessions', '100+ spotters of varying difficulty every evening.'],
        ['fa-syringe', 'Demo 1: Drugs & Devices in IR', '6 hands-on stations on Day 1.'],
        ['fa-x-ray', 'Demo 2: General Radiology', 'Barium studies, Contrast Media, HSG & MCU / RGU, Physics & Radiation Equipment.'],
        ['fa-gem', 'Short Teaching Sessions', 'Rad’ Pearls & Pitfalls and Radiological Anatomy (Brain / Skull base / Neck).'],
        ['fa-lightbulb', 'Recent Advances & Quiz', 'AI in Radiology and rapid-fire must-know points.'],
        ['fa-award', 'Certificates & Prizes', 'Distinction for top 3, Appreciation for 18, top-scorer awards.'],
        ['fa-file-pdf', 'Course Material', 'PDFs of select presentations mailed after the course.'],
        ['fa-clock', 'Extended 8 AM – 8 PM', 'Intermittent breaks for focus and maximum value.'],
        ['fa-comments', 'Personalized Feedback', 'Faculty interaction to understand strengths & weaknesses.']
    ];

    const FACULTY = [
        ['Dr. Anjali Prakash', 'LNJP Hospital & Maulana Azad Medical College, New Delhi'],
        ['Dr. Shibani Mehra', 'RML Hospital & ABVIMS, New Delhi'],
        ['Dr. Rohini Gupta', 'Safdarjung Hospital & VMMC, New Delhi'],
        ['Dr. Sapna Singh', 'LNJP Hospital & Maulana Azad Medical College, New Delhi'],
        ['Dr. Devasenathipathy K', 'AIIMS, New Delhi'],
        ['Dr. Atin Kumar', 'AIIMS, New Delhi'],
        ['Dr. Swapnil Seth', 'Sir Gangaram Hospital, New Delhi'],
        ['Dr. Amit Sahu', 'Max Superspeciality Hospital, Saket, New Delhi'],
        ['Dr. Abhishek Bansal', 'Aakash Hospital, Dwarka, New Delhi'],
        ['Dr. Sundeep Malla', 'Amrita Hospital, Faridabad, Delhi NCR'],
        ['Dr. Shelly Sharma', 'Indraprastha Apollo Hospital, New Delhi'],
        ['Dr. Malvika Gulati', 'Indraprastha Apollo Hospital, New Delhi'],
        ['Dr. Surabhi Gupta', 'Indraprastha Apollo Hospital, New Delhi'],
        ['Dr. Sandeep Vohra', 'Indraprastha Apollo Hospital, New Delhi'],
        ['Dr. Nidhi Goyal', 'Indraprastha Apollo Hospital, New Delhi'],
        ['Dr. Nitin P. Ghonge', 'Indraprastha Apollo Hospital, New Delhi']
    ];

    const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

    function topic(text) {
        const [head, ...items] = text.split('|');
        return esc(head) + (items.length ? '<ul>' + items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul>' : '');
    }

    function renderSchedule(root) {
        const tabs = SCHEDULE.map((d, i) =>
            `<button type="button" role="tab" class="sch-tab${i ? '' : ' active'}" data-i="${i}" aria-selected="${!i}"><span>${d.day}</span><small>${d.date.split(',')[0]}, ${d.date.split(' ')[1]} Feb</small></button>`).join('');
        const panels = SCHEDULE.map((d, i) => `
            <div class="sch-panel${i ? '' : ' active'}" data-i="${i}" role="tabpanel">
                <div class="sch-head"><i class="fas fa-calendar-day"></i> ${d.day} &nbsp;|&nbsp; ${d.date}</div>
                <div class="sch-themes">${d.themes.map(t => `<span>${esc(t)}</span>`).join('')}</div>
                <div class="sch-rows">
                    ${d.rows.map(([time, text, kind]) => `
                    <div class="sch-row ${kind}">
                        <div class="sch-time">${time}</div>
                        <div class="sch-topic">${TAGS[kind][0] ? `<span class="sch-tag"><i class="fas ${TAGS[kind][1]}"></i> ${TAGS[kind][0]}</span>` : `<i class="fas ${TAGS[kind][1]} sch-break-ico"></i>`}${topic(text)}</div>
                    </div>`).join('')}
                </div>
                <ul class="sch-notes">${d.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
            </div>`).join('');
        root.innerHTML = `<div class="sch-tabs" role="tablist">${tabs}</div>${panels}`;
        root.querySelectorAll('.sch-tab').forEach(btn => btn.addEventListener('click', () => {
            root.querySelectorAll('.sch-tab').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
            root.querySelectorAll('.sch-panel').forEach(p => p.classList.toggle('active', p.dataset.i === btn.dataset.i));
        }));
    }

    function renderHighlights(root) {
        root.innerHTML = HIGHLIGHTS.map(([ico, title, desc]) => `
            <div class="hl-card">
                <div class="hl-ico"><i class="fas ${ico}"></i></div>
                <div><h4>${esc(title)}</h4><p>${esc(desc)}</p></div>
            </div>`).join('');
    }

    function renderFaculty(root) {
        root.innerHTML = FACULTY.map(([name, place]) => `<li><strong>${esc(name)}</strong><span>${esc(place)}</span></li>`).join('');
    }

    document.querySelectorAll('[data-faculty]').forEach(renderFaculty);
    document.querySelectorAll('[data-schedule]').forEach(renderSchedule);
    document.querySelectorAll('[data-highlights]').forEach(renderHighlights);
})();
