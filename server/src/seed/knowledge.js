// =============================================================================
// SCHOOL KNOWLEDGE BASE: what CampusBuddy AI knows about NSUK, for new students and visitors.
// The assistant answers from THIS file and the buildings/timetable in the database. It does not
// search the internet. If something is not here, it says it does not have that detail yet.
//
// HOW TO EDIT: each entry has
//   q        - the question it answers (a short title)
//   keywords - words a student might type (lowercase). A match is used by the offline fallback.
//   a        - the answer. Be exact: names, offices, amounts, dates, steps. Short and plain.
// Only put facts you have CONFIRMED. Anything wrong here will be repeated to students.
// See the TEMPLATE at the bottom for the topics worth adding (fees, hostel rules, contacts...).
// =============================================================================
export const UNIVERSITY_FAQ = [
  {
    q: 'What is NSUK and where is it?',
    keywords: ['what is nsuk', 'about nsuk', 'about the university', 'where is nsuk', 'location', 'located', 'history', 'established', 'founded', 'motto'],
    a: 'Nasarawa State University, Keffi (NSUK) is the Nasarawa State Government\'s university, in Keffi, Nasarawa State, north-central Nigeria. It was set up under Nasarawa State Law No. 2 of 2001 and started in 2002 at the former College of Arts, Science and Technology (CAST), Keffi. The main campus is along the Akwanga-Keffi Road. Its motto is "Knowledge for Development".',
  },
  {
    q: 'What campuses does NSUK have?',
    keywords: ['campus', 'campuses', 'lafia', 'shabu', 'gudi', 'pyanku', 'main campus'],
    a: 'NSUK has four campuses: Keffi (main campus, where the administration, Senate, Vice-Chancellor\'s office and most faculties are), Lafia (Shabu-Lafia campus, which includes the Faculty of Agriculture), Gudi, and Pyanku (the Centre for Continuing Studies, remedial/IJMB programmes). This app maps the Keffi main campus.',
  },
  {
    q: 'What faculties are on the Keffi campus?',
    keywords: ['faculty', 'faculties', 'departments', 'what can i study'],
    a: 'Faculties on the Keffi campus include Administration, Arts, Education, Environmental Sciences, Law, Natural and Applied Sciences, Social Sciences and Engineering. Tap any faculty on the map to see where it is.',
  },
  {
    q: 'What departments are in the Faculty of Administration?',
    keywords: ['administration', 'accounting', 'business administration', 'public administration', 'banking', 'taxation', 'entrepreneurial'],
    a: 'The Faculty of Administration has the departments of Business Administration, Public Administration, Accounting, Banking and Finance, Taxation, and Entrepreneurial Studies.',
  },
  {
    q: 'What departments are in the Faculty of Arts?',
    keywords: ['arts', 'arabic', 'english', 'french', 'hausa', 'history', 'islamic studies'],
    a: 'The Faculty of Arts offers Arabic Studies, English, French, Hausa, History and Islamic Studies.',
  },
  {
    q: 'How do I get admission into NSUK?',
    keywords: ['admission', 'apply', 'application', 'jamb', 'utme', 'post utme', 'post-utme', 'screening', 'admission list', 'caps', 'first choice', 'olevel', "o'level"],
    a: 'Choose NSUK as your FIRST choice institution in JAMB UTME, and upload your O\'Level results to your JAMB profile. You need at least five O\'Level credits including English and Mathematics (plus the subjects your course requires), in not more than two sittings. Then register for the NSUK Post-UTME screening online on the undergraduate portal (ug.nsuk.edu.ng). Admission is announced on the NSUK portal and JAMB CAPS. Cut-off marks differ by course and by year, so ask the Admissions Office at the Registry for your course.',
  },
  {
    q: 'What are the Direct Entry requirements?',
    keywords: ['direct entry', 'de ', 'nd', 'nce', 'ijmb', 'diploma'],
    a: 'For Direct Entry, choose NSUK as your first choice in JAMB and have at least five O\'Level credits (including English and Mathematics) plus one of: a Lower Credit in ND, the NSUK Diploma, Merit in NCE, or 8 points in IJMB. Then register for the DE screening on the undergraduate portal (ug.nsuk.edu.ng).',
  },
  {
    q: 'Does NSUK have part-time or distance-learning programmes?',
    keywords: ['part time', 'part-time', 'distance', 'odel', 'e-learning', 'online degree', 'blended'],
    a: 'Yes. NSUK runs Part-Time degree programmes, and has approval for Open Distance e-Learning (ODeL) programmes, including a B.Sc. in Public Administration. Part-time and ODeL admissions use their own online application, not the full-time Post-UTME. Ask the Admissions Office at the Registry for current openings.',
  },
  {
    q: 'What is the NSUK student portal and what can I do on it?',
    keywords: ['portal', 'student portal', 'login', 'log in', 'password', 'matric number', 'ug.nsuk'],
    a: 'The NSUK student portal (undergraduate portal at ug.nsuk.edu.ng) is where you register for screening, check your admission status, pay fees, register courses, reprint receipts and check results. Freshers log in with their JAMB registration number, returning students with their matriculation number. If you cannot log in or the portal misbehaves, go to the ICT Centre.',
  },
  {
    q: 'How do I pay school fees?',
    keywords: ['school fees', 'fees', 'pay fees', 'payment', 'remita', 'invoice', 'receipt', 'acceptance fee', 'how much'],
    a: 'Log in to the portal, choose Pay School Fees, and generate your invoice. You can pay online on Remita (card) or take the invoice with its RRR code to a bank. After paying, return to the portal to confirm and print your receipt. Keep the receipt, you need it for course registration and clearance. Fee amounts change every session and differ by programme, so check the invoice on the portal, or ask the Registry and Bursary for the current figure. Pay school fees BEFORE applying for a hostel.',
  },
  {
    q: 'How do I register my courses?',
    keywords: ['course registration', 'register courses', 'register my courses', 'register course', 'registration', 'student information form', 'sif', 'clearance'],
    a: 'After paying fees, log in to the portal, open My Course Registration, and select Current Session Course Registration to register your courses. Download your Student Information Form from the My Downloads tab, and reprint receipts from the My Fee tab. Newly admitted students also go to their department with original certificates for screening and verification. If you are stuck, ask your department office or course adviser.',
  },
  {
    q: 'How do I get a hostel?',
    keywords: ['hostel', 'accommodation', 'room', 'bed space', 'hostel allocation', 'hostel fee', 'where will i stay', 'live on campus'],
    a: 'Hostels are optional. First pay your school fees, then log in to the portal and open the Accommodation (Hostel) tab, fill in your details and pay online, confirm the payment on the portal and print the hostel receipt. Allocation is handled by the Student Affairs Division. Hostel fees differ by hostel and change each session, so check the portal. The campus has the Male Hostel Complex and the Female Hostel Complex, which you can find on the Map. For allocation problems, go to the Student Affairs Division.',
  },
  {
    q: 'How do I contact the university?',
    keywords: ['contact', 'email', 'phone', 'call', 'address', 'enquiry', 'enquiries'],
    a: 'General enquiries email: info@nsuk.edu.ng. In person: the main campus is along the Keffi-Akwanga Road, Keffi. For admissions, fees or documents go to the Registry and Bursary (use the Map to find it).',
  },
  {
    q: 'Who do I ask about something this app does not cover?',
    keywords: ['who do i ask', 'who should i ask', 'where do i go', 'who handles', 'office', 'complaint', 'lost', 'security', 'visitor', 'visiting', 'transport', 'keke', 'bus', 'parking', 'id card', 'result', 'transcript', 'deferment', 'change of course'],
    a: 'Who to ask: fees, receipts and payment problems: Registry and Bursary. Admission, documents, results, transcripts, deferment and change of course: Registry (Admissions/Records), and your department office for course matters. Portal or login problems: ICT Centre. Hostel and student welfare: Student Affairs Division. Health: NSUK Medical Centre. Books and study space: NSUK Library. Security, visiting hours and directions at the entrance: the security staff at the NSUK Main Gate. Tap any of these buildings on the Map and press Get Directions.',
  },
];

// -----------------------------------------------------------------------------
// TEMPLATE: copy a block, fill in your confirmed facts, and paste it into the list above.
// Good topics for first-year students and visitors:
//   - School fees: amounts per faculty/level and exactly how and where to pay
//   - Course registration: portal steps, who approves, deadlines
//   - Hostel: how to apply, cost, rules, curfew
//   - Resumption and orientation dates, matriculation, clearance steps
//   - Visitors: visiting hours, gate/security procedure, parking, where to report
//   - Transport: how to reach Keffi and the campus, keke/bus routes, typical fares
//   - Key offices and phone numbers: Admissions, Registry, Bursary, Student Affairs, Security, Medical Centre
//
// {
//   q: 'How do I pay school fees?',
//   keywords: ['school fees', 'fees', 'pay fees', 'bursary'],
//   a: 'Write the exact, confirmed steps and amounts here.',
// },
// -----------------------------------------------------------------------------
