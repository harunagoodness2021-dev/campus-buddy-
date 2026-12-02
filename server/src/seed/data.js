// Sample data for Nasarawa State University, Keffi.
//
// COORDINATES: lat/lng are WGS84 decimal degrees, the same numbers Google Maps shows when you right-click a spot
// (copy "8.842429, 7.906024": first number = lat, second = lng). OpenStreetMap and Google Maps use the same datum,
// so a pin and its Google Maps link line up exactly. OpenStreetMap lists NSUK at about 8.8432 N, 7.9066 E.
// (Wikipedia/Wikidata list 8.847 N, 7.878 E, which is next to Keffi town centre, about 3 km west of the campus pins here.
//  If your own check in Google Maps shows the campus is there instead, change every building, not just one.)
//
// Most coordinates below were decoded from Google Maps plus codes (see the comment beside each one; the full code is the
// short code plus the area prefix 6FW9). Entries without a plus code comment came from earlier Google Maps pins.
//
// `approximate: true` = the exact spot is not confirmed yet. The map shows an "approximate location" note for it.
// To fix one: right-click the real building in Google Maps, paste the numbers here (or in Admin > Buildings),
// and remove `approximate: true`. Then restart the server (it syncs coordinates and adds new buildings automatically) or run `npm run sync:coords`.
// Phone numbers and emails are placeholders.

export const buildings = [
  {
    name: 'NSUK Main Gate',
    category: 'admin',
    description: 'Main entrance to the Keffi campus, with a security post and visitor registration.',
    lat: 8.847688, lng: 7.909172, // plus code 6FW9RWX5+3MF (Main Gate / Security Unit)
    phone: '+234 800 000 0001', email: 'security@nsuk.edu.ng',
    hours: 'Open 24 hours',
    facilities: ['Security post', 'Visitor registration', 'Taxi and shuttle stop'],
    aliases: ['gate', 'main gate', 'entrance'],
  },
  {
    name: 'Senate Building',
    category: 'admin',
    description: "Home of the Vice-Chancellor's office, the Senate chamber and central administration.",
    lat: 8.842438, lng: 7.906016, // plus code 6FW9RWR4+XCC (Senate Building)
    phone: '+234 800 000 0002', email: 'registry@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 4:00 PM',
    facilities: ["Vice-Chancellor's office", 'Senate chamber', 'Council room'],
    aliases: ['senate', 'admin block', 'administration', 'vice chancellor', 'vc office'],
  },
  {
    name: 'Registry and Bursary',
    category: 'admin',
    description: 'Student records, course registration support, fee payment and clearance.',
    lat: 8.842638, lng: 7.907172, // plus code 6FW9RWV4+3V3 (Administrative Block)
    phone: '+234 800 000 0003', email: 'bursary@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 3:30 PM',
    facilities: ['Student records', 'Fee payment desk', 'Clearance office', 'Transcript requests'],
    aliases: ['registry', 'bursary', 'fees', 'student affairs'],
  },
  {
    name: 'NSUK Library',
    category: 'library',
    description: 'The main university library with reading halls, an e-library and a reference section.',
    lat: 8.847113, lng: 7.877609, // plus code 6FW9RVWH+R2X (University Library)
    phone: '+234 800 000 0004', email: 'library@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 10:00 PM, Sat 9:00 AM - 6:00 PM, Sun closed',
    facilities: ['Reading halls', 'E-library and computers', 'Reference section', 'Group study rooms', 'Free Wi-Fi'],
    aliases: ['library', 'nsuk library', 'e-library', 'reading room'],
  },
  {
    name: 'Faculty of Natural and Applied Sciences',
    category: 'faculty',
    description: 'Computer Science, Mathematics, Physics, Chemistry, Biology and Microbiology departments.',
    lat: 8.841770, lng: 7.906425, // Google Maps pin
    phone: '+234 800 000 0005', email: 'nas@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Lecture theatres', 'Science laboratories', 'Computer Science labs', 'Dean office'],
    aliases: ['nas', 'sciences', 'science faculty', 'computer science', 'faculty of science'],
  },
  {
    name: 'Faculty of Social Sciences',
    category: 'faculty',
    description: 'Economics, Political Science, Sociology, Geography and Mass Communication.',
    lat: 8.839613, lng: 7.901484, // plus code 6FW9RWQ2+RHX (Faculty of Social Sciences)
    phone: '+234 800 000 0006', email: 'socialsciences@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Lecture theatres', 'Seminar rooms', 'Mass Communication studio'],
    aliases: ['social sciences', 'social science', 'economics', 'mass communication'],
  },
  {
    name: 'Faculty of Arts',
    category: 'faculty',
    description: 'English, History, Languages, Religious Studies and Theatre Arts.',
    lat: 8.841834, lng: 7.902337, // Google Maps pin
    phone: '+234 800 000 0007', email: 'arts@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Lecture halls', 'Language laboratory', 'Theatre studio'],
    aliases: ['arts', 'faculty of arts', 'english department'],
  },
  {
    name: 'Faculty of Administration',
    category: 'faculty',
    description: 'Accounting, Business Administration, Public Administration and Banking and Finance.',
    lat: 8.841263, lng: 7.901234, // plus code 6FW9RWR2+GF5 (Faculty of Administration)
    phone: '+234 800 000 0008', email: 'administration@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Lecture theatres', 'Accounting lab', 'Dean office'],
    aliases: ['administration faculty', 'accounting', 'business administration'],
  },
  {
    name: 'Faculty of Law',
    category: 'faculty',
    description: 'Law programmes, moot court and the law library.',
    lat: 8.840538, lng: 7.902984, // plus code 6FW9RWR3+659 (Faculty of Law)
    phone: '+234 800 000 0009', email: 'law@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Moot court', 'Law library', 'Lecture halls'],
    aliases: ['law', 'law faculty', 'moot court'],
  },
  {
    name: 'Faculty of Environmental Sciences',
    category: 'faculty',
    description: 'Architecture, Estate Management, Surveying and Geoinformatics, and Urban Planning.',
    lat: 8.840312, lng: 7.899109, // plus code 6FW9RVRX+4JH (Faculty of Environmental Sciences)
    phone: '+234 800 000 0010', email: 'environmental@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Design studios', 'GIS laboratory', 'Lecture halls'],
    aliases: ['environmental sciences', 'architecture', 'estate management'],
  },
  {
    name: 'Faculty of Education',
    category: 'faculty',
    description: 'Education programmes across arts, sciences and educational management.',
    lat: 8.842237, lng: 7.906641, // plus code 6FW9RWR4+VMR (Faculty of Education)
    phone: '+234 800 000 0011', email: 'education@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    facilities: ['Lecture halls', 'Micro-teaching lab'],
    aliases: ['education', 'faculty of education'],
  },
  {
    name: 'Engineering Auditorium',
    category: 'faculty',
    description: 'Large auditorium used for guest lectures, tech talks and faculty events.',
    lat: 8.842263, lng: 7.906672, // plus code 6FW9RWR4+WM3 (Auditorium)
    phone: '+234 800 000 0012', email: 'events@nsuk.edu.ng',
    hours: 'Open during scheduled events',
    facilities: ['500-seat auditorium', 'Projector and sound system', 'Air conditioning'],
    aliases: ['engineering auditorium', 'auditorium', 'engineering'],
  },
  {
    name: 'TETFund Hall',
    category: 'other',
    description: 'Multi-purpose TETFund-built hall for workshops, hackathons, exams and conferences.',
    lat: 8.848675, lng: 7.905018, // Google Maps pin
    phone: '+234 800 000 0013', email: 'events@nsuk.edu.ng',
    hours: 'Open during scheduled events',
    facilities: ['Conference seating', 'Power backup', 'Free Wi-Fi'],
    aliases: ['tetfund', 'tetfund hall', 'hackathon venue'],
  },
  {
    name: 'ICT Centre',
    category: 'other',
    description: 'Campus network operations, student portal support and computer labs.',
    lat: 8.843538, lng: 7.903422, // plus code 6FW9RWV3+C97 (ICT Unit)
    phone: '+234 800 000 0014', email: 'ict@nsuk.edu.ng',
    hours: 'Mon-Fri 8:00 AM - 8:00 PM',
    facilities: ['Computer labs', 'Student portal support', 'Printing and scanning', 'Free Wi-Fi'],
    aliases: ['ict', 'ict centre', 'computer lab', 'portal support'],
  },
  {
    name: 'NSUK Medical Centre',
    category: 'medical',
    description: 'Campus health centre offering consultation, first aid, laboratory tests and a pharmacy.',
    lat: 8.842088, lng: 7.899516, // plus code 6FW9RVRX+RRJ (NSUK Clinic)
    phone: '+234 800 000 0015', email: 'health@nsuk.edu.ng',
    hours: 'Open 24 hours (emergencies), clinic Mon-Fri 8:00 AM - 4:00 PM',
    facilities: ['Doctor consultation', 'Emergency room', 'Laboratory', 'Pharmacy', 'Ambulance'],
    aliases: ['medical centre', 'medical center', 'clinic', 'hospital', 'health centre', 'sick bay'],
  },
  {
    name: 'Male Hostel Complex',
    category: 'hostel',
    description: 'Undergraduate male student accommodation.',
    lat: 8.842892, lng: 7.907086, // Google Maps pin
    phone: '+234 800 000 0016', email: 'hostels@nsuk.edu.ng',
    hours: 'Gate closes 11:00 PM',
    facilities: ['Rooms and common rooms', 'Reading room', 'Water and power backup'],
    aliases: ['male hostel', 'boys hostel', 'hostel a'],
  },
  {
    name: 'Female Hostel Complex',
    category: 'hostel',
    description: 'Undergraduate female student accommodation.',
    lat: 8.8421, lng: 7.9038, // TODO: placeholder, not found on Google Maps. Set the real coordinates
    approximate: true,
    phone: '+234 800 000 0017', email: 'hostels@nsuk.edu.ng',
    hours: 'Gate closes 10:00 PM',
    facilities: ['Rooms and common rooms', 'Reading room', 'Water and power backup'],
    aliases: ['female hostel', 'girls hostel', 'hostel b'],
  },
  {
    name: 'NSUK Sports Complex and Arena',
    category: 'sports',
    description:
      'Multi-sport complex hosting inter-faculty competitions, training sessions and campus fitness activities.',
    lat: 8.846160, lng: 7.907482, // Google Maps pin
    phone: '+234 800 000 0018', email: 'sports@nsuk.edu.ng',
    hours: 'Daily 6:00 AM - 8:00 PM',
    facilities: ['Football pitch', 'Basketball court', 'Indoor gymnasium', 'Athletics track'],
    aliases: ['sports complex', 'stadium', 'arena', 'gym', 'football pitch', 'sports'],
  },
  {
    name: 'Campus Cafeteria',
    category: 'food',
    description: 'Student cafeteria and food court with breakfast, lunch and snacks.',
    lat: 8.8427, lng: 7.9044, // TODO: placeholder, not found on Google Maps. Set the real coordinates
    approximate: true,
    phone: '+234 800 000 0019', email: 'services@nsuk.edu.ng',
    hours: 'Daily 7:00 AM - 9:00 PM',
    facilities: ['Food court', 'Snack bar', 'Seating area'],
    aliases: ['cafeteria', 'canteen', 'food court', 'restaurant', 'eat'],
  },
  {
    name: 'University Mosque',
    category: 'worship',
    description: 'Central mosque for daily prayers and Jumu\'ah.',
    lat: 8.846444, lng: 7.909632, // Google Maps pin
    phone: '', email: 'chaplaincy@nsuk.edu.ng',
    hours: 'Open for all daily prayers',
    facilities: ['Ablution area', 'Prayer hall'],
    aliases: ['mosque', 'masjid', 'prayer'],
  },
  {
    name: 'University Chapel',
    category: 'worship',
    description: 'Interdenominational chapel for services and fellowship.',
    lat: 8.842864, lng: 7.904441,
    phone: '', email: 'chaplaincy@nsuk.edu.ng',
    hours: 'Services Sundays 8:00 AM',
    facilities: ['Main sanctuary', 'Fellowship hall'],
    aliases: ['chapel', 'church'],
  },
  {
    name: 'Assembly Hall',
    category: 'other',
    description: 'Assembly hall on the main campus.',
    lat: 8.841913, lng: 7.908703, // plus code 6FW9RWR5+QF8
    facilities: [],
    aliases: ['assembly hall', 'assembly'],
  },
  {
    name: 'Law Library',
    category: 'library',
    description: 'Library of the Faculty of Law.',
    lat: 8.840138, lng: 7.903859, // plus code 6FW9RWR3+3G5
    facilities: [],
    aliases: ['law library'],
  },
  {
    name: 'Social Sciences Lecture Theatre',
    category: 'faculty',
    description: 'Lecture theatre of the Faculty of Social Sciences.',
    lat: 8.839688, lng: 7.900578, // plus code 6FW9RWQ2+V6G
    facilities: [],
    aliases: ['social sciences lecture theatre', 'ss lecture theatre'],
  },
];

// day: 0 = Sunday ... 6 = Saturday. `building` is matched by name.
export const courses = [
  { code: 'CSC 401', title: 'Software Engineering', lecturer: 'Dr. A. Musa', credits: 3, day: 1, startTime: '10:00', endTime: '12:00', room: 'LT 1', building: 'Faculty of Natural and Applied Sciences' },
  { code: 'CSC 403', title: 'Artificial Intelligence', lecturer: 'Prof. B. Danjuma', credits: 3, day: 1, startTime: '14:00', endTime: '16:00', room: 'Lab 2', building: 'ICT Centre' },
  { code: 'CSC 405', title: 'Computer Networks', lecturer: 'Dr. C. Ibrahim', credits: 3, day: 2, startTime: '08:00', endTime: '10:00', room: 'LT 2', building: 'Faculty of Natural and Applied Sciences' },
  { code: 'CSC 407', title: 'Database Systems', lecturer: 'Dr. F. Yusuf', credits: 3, day: 2, startTime: '12:00', endTime: '14:00', room: 'Lab 1', building: 'ICT Centre' },
  { code: 'MTH 411', title: 'Numerical Analysis', lecturer: 'Dr. G. Salihu', credits: 2, day: 3, startTime: '10:00', endTime: '12:00', room: 'LT 3', building: 'Faculty of Natural and Applied Sciences' },
  { code: 'CSC 409', title: 'Compiler Construction', lecturer: 'Dr. A. Musa', credits: 3, day: 3, startTime: '14:00', endTime: '16:00', room: 'LT 1', building: 'Faculty of Natural and Applied Sciences' },
  { code: 'GST 401', title: 'Entrepreneurship Studies', lecturer: 'Mr. H. Abubakar', credits: 2, day: 4, startTime: '09:00', endTime: '11:00', room: 'Hall A', building: 'Faculty of Administration' },
  { code: 'CSC 499', title: 'Project Seminar', lecturer: 'Prof. B. Danjuma', credits: 2, day: 4, startTime: '13:00', endTime: '15:00', room: 'Seminar Room', building: 'Faculty of Natural and Applied Sciences' },
  { code: 'CSC 411', title: 'Cyber Security', lecturer: 'Dr. K. Ahmed', credits: 3, day: 5, startTime: '08:00', endTime: '10:00', room: 'Lab 2', building: 'ICT Centre' },
  { code: 'CSC 413', title: 'Human-Computer Interaction', lecturer: 'Dr. C. Ibrahim', credits: 2, day: 5, startTime: '11:00', endTime: '13:00', room: 'LT 2', building: 'Faculty of Natural and Applied Sciences' },
];

const daysFromNow = (d, hour = 10, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + d);
  date.setHours(hour, minute, 0, 0);
  return date;
};

// Dates are relative to the moment the seed runs so "upcoming" always has content.
export const events = () => [
  {
    title: 'Tech Talk: Future of AI',
    description: 'Guest speakers discuss how AI is changing education, research and careers.',
    startsAt: daysFromNow(7, 10), endsAt: daysFromNow(7, 12),
    venue: 'Engineering Auditorium', building: 'Engineering Auditorium', category: 'academic',
  },
  {
    title: 'Hackathon 2026',
    description: 'Three-day student hackathon with mentors, prizes and demo day.',
    startsAt: daysFromNow(13, 9), endsAt: daysFromNow(15, 17),
    venue: 'TETFund Hall', building: 'TETFund Hall', category: 'tech',
  },
  {
    title: 'Career Fair',
    description: 'Meet employers, drop your CV and attend short career workshops.',
    startsAt: daysFromNow(20, 9), endsAt: daysFromNow(20, 16),
    venue: 'TETFund Hall', building: 'TETFund Hall', category: 'career',
  },
  {
    title: 'Inter-Faculty Sports Day',
    description: 'Football, athletics and relay races between faculties.',
    startsAt: daysFromNow(27, 8), endsAt: daysFromNow(27, 17),
    venue: 'NSUK Sports Complex and Arena', building: 'NSUK Sports Complex and Arena', category: 'sports',
  },
];

export const announcements = () => [
  {
    title: 'Final Academic Registration Deadline Extension',
    body: 'The Senate of Nasarawa State University, Keffi has extended the course registration portal for all 400-level students till Friday.',
    publishedAt: daysFromNow(-1, 9),
    pinned: true,
  },
  {
    title: 'Mid-Semester Continuous Assessment Timetable',
    body: 'Continuous Assessment test schedules for the Faculty of Natural and Applied Sciences have been published.',
    publishedAt: daysFromNow(-2, 14),
  },
  {
    title: 'Library Extended Hours During Examinations',
    body: 'The NSUK Library will stay open until midnight during the examination period.',
    publishedAt: daysFromNow(-4, 11),
  },
  {
    title: 'Hostel Maintenance Notice',
    body: 'Water supply to the hostel complexes will be interrupted on Saturday between 9:00 AM and 1:00 PM for maintenance.',
    publishedAt: daysFromNow(-6, 16),
  },
];

export const demoUser = {
  name: 'Johnson Okafor',
  email: 'johnson@nsuk.edu.ng',
  password: 'campus123',
  department: 'Computer Science',
  level: '400',
  role: 'student',
};
