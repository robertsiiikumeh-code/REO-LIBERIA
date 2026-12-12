/**
 * REO-LIBERIA — Official Course & Cohort Registration Google Form Generator
 *
 * HOW TO RUN (takes ~15 seconds):
 * 1. Sign into Google as robertsiiikumeh@gmail.com and open https://script.google.com
 * 2. Click "New Project", paste this entire file, and save.
 * 3. Select "createReoRegistrationForm" in the top toolbar and click "Run".
 * 4. Approve the Google Forms / Sheets / Mail permissions when prompted.
 * 5. Open "Execution Log" to copy:
 *    - Published Form URL (share directly with students)
 *    - Embed URL (optional: paste into GOOGLE_FORM_EMBED_URL in src/pages/RegisterPage.tsx)
 *    - Linked Google Sheet URL (tracks every applicant automatically)
 *
 * Every new submission will also automatically email robertsiiikumeh@gmail.com!
 */

var TRACKING_EMAIL = 'robertsiiikumeh@gmail.com';

function createReoRegistrationForm() {
  var form = FormApp.create('REO-LIBERIA — Course & Cohort Registration Form');
  form.setDescription(
    'Official student and applicant registration form for The Revealers Educating Organization (REO-LIBERIA). ' +
      'Complete all required sections to enroll in CRITISAP, WASSCE/WAEC Tutorials, CEMP, PIB, M&E, or Youth Leadership cohorts.'
  );
  form.setCollectEmail(true);
  form.setProgressBar(true);
  form.setConfirmationMessage(
    'Thank you for applying to REO-LIBERIA! Your registration has been recorded and sent to our admissions team (' +
      TRACKING_EMAIL +
      '). We will contact you via email or WhatsApp with your cohort placement details.'
  );

  // Section 1: Applicant Personal Information
  form.addSectionHeaderItem().setTitle('Section 1: Applicant Personal Information');
  form.addTextItem().setTitle('Full Legal Name').setRequired(true);
  form.addTextItem().setTitle('Phone / WhatsApp Number (e.g., 0880 123 456)').setRequired(true);
  form
    .addMultipleChoiceItem()
    .setTitle('Gender')
    .setChoiceValues(['Female', 'Male', 'Prefer not to say'])
    .setRequired(true);
  form.addDateItem().setTitle('Date of Birth').setRequired(true);
  form
    .addListItem()
    .setTitle('County of Residence')
    .setChoiceValues([
      'Montserrado',
      'Margibi',
      'Bong',
      'Grand Bassa',
      'Nimba',
      'Lofa',
      'Rivercess',
      'Bomi',
      'Grand Cape Mount',
      'Grand Gedeh',
      'Grand Kru',
      'Gbarpolu',
      'Maryland',
      'River Gee',
      'Sinoe',
      'Diaspora / International (Virtual)',
    ])
    .setRequired(true);
  form.addTextItem().setTitle('Community / Neighborhood Address').setRequired(true);

  // Section 2: Academic Background, Course & Cohort Selection
  form.addPageBreakItem().setTitle('Section 2: Academic Background, Course & Cohort Selection');
  form.addTextItem().setTitle('School / University / Organization').setRequired(true);
  form
    .addListItem()
    .setTitle('Current Education Level / Participant Role')
    .setChoiceValues([
      'Junior High School (Grades 7–9)',
      'Senior High School (Grades 10–12 / WASSCE Candidate)',
      'High School Graduate / Gap Year',
      'Undergraduate / College Student',
      'Classroom Teacher / Educator',
      'Early-Career Professional / Volunteer',
    ])
    .setRequired(true);
  form
    .addListItem()
    .setTitle('Course / Program Applying For')
    .setChoiceValues([
      'CRITISAP — Critical Thinking Students Advancement Program',
      'WASSCE / WAEC — National Examination Tutorial Program',
      'CEMP — Career Expertise Motivation Program',
      'MPP / PIB — Professional Image & Personal Branding (Online)',
      'M&E / MEAL — Monitoring, Evaluation & Learning Training',
      'YCLA — Youth Civic & Ethical Leadership Academy',
      'CEI — Constructivist Educator & Pedagogy Institute',
      'DRLL — Digital & Applied Research Literacy Lab',
    ])
    .setRequired(true);
  form
    .addListItem()
    .setTitle('Preferred Cohort Cycle')
    .setChoiceValues([
      'Cohort 1 — January 2027 (Opening Jan 16, 2027)',
      'Cohort 2 — February 2027 (WASSCE / WAEC Intensive)',
      'Cohort 3 — Q2 2027 (April – June)',
      'Cohort 4 — Q3 2027 (July – September)',
      'Rolling / Virtual Online Cohort',
    ])
    .setRequired(true);
  form
    .addMultipleChoiceItem()
    .setTitle('Preferred Learning Mode')
    .setChoiceValues([
      'In-Person — Paynesville Learning Hub (Police Academy Rd)',
      'In-Person — Partner School Campus (Kakata / Bong / Counties)',
      'Virtual / Online Session',
      'Hybrid (In-Person + Online)',
    ])
    .setRequired(true);

  // Section 3: Parent / Guardian or Emergency Contact
  form.addPageBreakItem().setTitle('Section 3: Parent / Guardian or Emergency Contact');
  form.addTextItem().setTitle('Emergency Contact Full Name').setRequired(true);
  form.addTextItem().setTitle('Relationship to Applicant (e.g., Mother, Father, Guardian)').setRequired(true);
  form.addTextItem().setTitle('Emergency Contact Phone Number').setRequired(true);

  // Section 4: Motivation & Safeguarding Declaration
  form.addPageBreakItem().setTitle('Section 4: Statement of Interest & Safeguarding Consent');
  form
    .addListItem()
    .setTitle('How did you hear about REO-LIBERIA?')
    .setChoiceValues([
      'School Teacher / Principal',
      'Facebook (Revealers Educating Organization)',
      'WhatsApp / Friend Referral',
      'REO-LIBERIA Website',
      'Community Outreach / Giveaway Event',
      'Other',
    ])
    .setRequired(true);
  form
    .addParagraphTextItem()
    .setTitle('Why do you want to join this course and cohort? What are your learning goals?')
    .setRequired(true);
  form
    .addCheckboxItem()
    .setTitle('Applicant Declaration & Safeguarding Consent')
    .setChoiceValues([
      'I confirm the information provided is accurate, agree to REO-LIBERIA student safeguarding standards, and consent to be contacted regarding cohort placement.',
    ])
    .setRequired(true);

  // Create & Link Applicant Tracking Google Sheet
  var sheet = SpreadsheetApp.create('REO-LIBERIA Cohort Applicants Tracker');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // Install automatic email notification trigger to robertsiiikumeh@gmail.com
  ScriptApp.newTrigger('onApplicantSubmit').forForm(form).onFormSubmit().create();

  var publishedUrl = form.getPublishedUrl();
  var embedUrl = publishedUrl + '?embedded=true';

  Logger.log('=== REO-LIBERIA GOOGLE FORM CREATED ===');
  Logger.log('Shareable Form URL: ' + publishedUrl);
  Logger.log('Website Embed URL:  ' + embedUrl);
  Logger.log('Applicant Tracker Sheet: ' + sheet.getUrl());
  Logger.log('Tracking Email: ' + TRACKING_EMAIL);
}

function onApplicantSubmit(e) {
  var response = e.response;
  var email = response.getRespondentEmail() || 'Not provided';
  var itemResponses = response.getItemResponses();
  var lines = [
    'New REO-LIBERIA Course & Cohort Application Received',
    'Respondent Email: ' + email,
    'Submitted: ' + response.getTimestamp(),
    '--------------------------------------------------',
  ];

  for (var i = 0; i < itemResponses.length; i++) {
    lines.push(itemResponses[i].getItem().getTitle() + ': ' + itemResponses[i].getResponse());
  }

  MailApp.sendEmail({
    to: TRACKING_EMAIL,
    subject: '[REO-LIBERIA] New Course & Cohort Applicant — ' + email,
    body: lines.join('\n'),
  });
}
