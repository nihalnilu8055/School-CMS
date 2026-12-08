export type SchoolRuleSection = {
  id: string;
  title: string;
  items: string[];
  notes?: string[];
};

/** Official school rules for the public Rules and Regulations page. */
export const SCHOOL_RULES_SECTIONS: SchoolRuleSection[] = [
  {
    id: 'timings',
    title: '1. School Timings',
    items: [
      'School starts at 8:00 a.m. and closes at 2:30 p.m. (Monday to Thursday). Timings may change as per SPEA.',
      'The entrance gates will be closed at 8:15 a.m. The gates will again be closed from 1:30 p.m. to 2:30 p.m. to discourage parents from intruding into classrooms.',
      'Parents who pick their children at 1:30 p.m. from the primary block will pick the siblings only when the senior school gate opens at 2:40 p.m.',
      'The school gate will open from 7:30 a.m. and will close at 3:00 p.m. The school is not responsible for any mishap before 7:30 a.m. and after 3:00 p.m. The school nurse and other assistance will be available only up to 3:00 p.m.',
      'Male guardians are only allowed till the 2nd gate at all times. They will be allowed in the school only on Parent Teacher days.',
      'Male guardians are requested not to insist on entering the school premises, as this will result in an unwelcome scene.',
      'FS2 & YR1 students may go home at 1:30 p.m. with their registered guardians from the Primary Gate (Gate No. 2). The Primary section gate is open only to Primary Block students until 8:15 a.m. in the morning and reopens at 1:30 p.m. during dispersal.',
      'Students from Year 4 onwards are not allowed to use the Primary gate after 8:00 a.m. The linking gate will be locked.',
      'If there is a change in the person picking a child from the authorisation card, the parent must email the class teacher of this change well in advance, and the concerned person must carry a hard copy of this email.',
      'If parents do not have the authorisation card, they must wait in the reception and the student will be brought down at 2:55 p.m.',
    ],
  },
  {
    id: 'attendance',
    title: '2. Attendance',
    items: [
      'Students must attend 80% of the classes held in each year, failing which they must repeat the class.',
      'Students absenting themselves for a valid reason must bring a leave letter signed by the guardian on the day after their absence, or email it to the class teachers. Average marks will not be given for class assessments where a student is absent but has not furnished a leave letter. For midterm and final exams, absence will NOT result in average marks unless a health certificate is produced signed by the MOE authority, or the management agrees that the reasons were unavoidable.',
      'When a student is absent, the parent will receive an SMS on their registered number.',
      'As per MOE rules, the name of any student absenting himself from school for any reason for more than 30 days will be removed from the School Roll.',
      'Parents who want to take their ward from school before the end of the school day must email the request to the class teacher. No student will be allowed to go before the final bell unless a note was submitted in the first period or an email was sent the previous day.',
      'Absence from the midterm or final exams will be calculated as per school policy, only if the absence is certified as a medical reason by a U.A.E. government doctor. If a student is absent for both exams for any reason whatsoever, he will not be promoted to the next class.',
    ],
  },
  {
    id: 'student-information',
    title: '3. Student Information',
    items: [
      'Parents should fill the information page in the school portal as directed by the class teacher. They may communicate with the school via registered email. Any change in phone numbers should be updated on the portal. Please read the rules and regulations. Changes in rules and current information will be provided on the website and may be sent through the portal.',
      'Please fill in all the particulars asked for in the portal within a week of joining. It is the responsibility of the parent to fill in / update the correct details in the portal. Please fill in the particulars of the students on Daleel within seven days of the start of each academic year.',
      'Please check the school website and school portal daily.',
      'Please give your correct phone number and email to the class teacher for use in case of an emergency. Only the authorised email address will be accepted for communication.',
      'Register any major health issues of your child with the school nurse along with relevant medical documents, and give a copy of this information to the class teacher too.',
      'In case your child is allergic to anything, please inform the class teacher in writing.',
    ],
  },
  {
    id: 'school-fees',
    title: '4. School Fees',
    items: [
      'The office accepts fees on all working days from 8:10 a.m. to 1:30 p.m. Modes of payment: Cash, CDC Cheques, Credit Card, Online Fee Payment (Skiply App), and Tabby.',
      'On term report card day the office does not accept any fees; neither is fees accepted one day before the report card day.',
      'Parents who have not paid the fees may obtain the report card after making full payment. It takes 3 working days before the portal can be reopened.',
      'Please do not send any cheque or cash through your ward or through bus staff.',
      'Names of students who have not cleared the previous year’s fees will be deleted on 15 July, before the academic year. To obtain re-admission, a student must obtain a Transfer Certificate (T.C.) and apply afresh. The school may, if it deems it necessary, organise an admission test. Each academic year students are admitted afresh to the new session when they pay the first semester fee of the new academic year, and only then can they attend the class. Admission to the new academic year is at the discretion of the management.',
      'Transportation fees must be cleared along with school fees if the student is using the school bus, or transportation fees can be paid for the whole term. Non-payment of bus fees will instantly result in stopping the transport facility.',
      'Those who pay their tuition fee yearly will have to pay the bus fee in the same mode. All fees are paid in advance.',
      'No post-dated cheque will be accepted. Term 1 fees and all overdue fees will only be accepted in cash. For other months too, PDC or cheques are not accepted.',
      'Parents are requested to pay their ward’s fee as per this schedule: before 15 August (for September to December); before 10 January (for January and March); before 10 April (for April and June). Fee defaulter’s sibling will not be admitted to school. If fees are not paid before the dates, siblings will not be considered for admission. Late payment for 2 years consecutively will not be kept on the roll; they will have to apply for re-admission.',
      'School fees will be charged till the date on which TC has been applied for.',
      'There are no discounts on tuition fees / bus fees.',
      'The only proof of payment is the receipt. Please keep it securely.',
      'Please check our school website regularly for any changes in the fee payment schedule.',
      'Please check the school portal every day.',
    ],
  },
  {
    id: 'transport',
    title: '5. Transport',
    items: [
      'Bus users must be in the bus latest by 2:35 p.m. sharp. No student is allowed to enter after that. Buses will leave school by 2:40 p.m. Similarly, the bus user must be at the bus stop at the time given by the driver.',
      'Misbehaviour in the bus distracts the driver; therefore students who misbehave or disobey the conductor will be disallowed the use of the bus.',
      'Seats and routes available are limited; please check with the transport administrator for further details. Once a seat is allotted, as per SPEA, no movement is allowed in the bus.',
      'Transport is not available to all students and is subject to availability and area of residence.',
      'All buses have RTA cameras and miscreants will be punished. Though the school takes all precautions, it cannot be held responsible for any accident or damage done to the student in any eventuality.',
      'If a student misses the bus and is brought to school by a parent, a letter must be given to the class teacher, who will convey his presence to the bus driver.',
      'If the parent wants to pick the child early, the parent should give an early leaving form (available at reception) and the driver will be informed of the same.',
    ],
  },
  {
    id: 'discipline',
    title: '6. Discipline',
    items: [
      'Three warning letters will be issued for acts of minor indiscipline.',
      'Frequent rule breaking or acts of serious indiscipline will result in suspension from one to seven days.',
      'In rare cases, when it is felt that the student does not respond to correction and is having an adverse effect on the other students, he/she will be expelled from school.',
    ],
  },
  {
    id: 'examination',
    title: '7. Examination Rules',
    items: [
      'If the pupil is attentive in class and completes assignments satisfactorily and regularly, he/she will have little difficulty in obtaining good results at the examination. Parents are requested to encourage children to revise the day’s work every day. The school advises against private tuitions, which we believe is harmful to learning. Parents are requested not to teach, but to supervise the student’s study time.',
      'For the purpose of evaluating the pupil’s progress during the year there are formative and summative assessments.',
      'Pupils absent from any assessment will not be re-examined.',
      'The marks obtained in all the assessments/examinations will be taken into consideration for promotion.',
      'Students are not allowed to absent themselves from any semester examinations. However, in a medical emergency, a student may submit a medical certificate countersigned by the UAE medical authority for the consideration of the Management. The decision of the management will be final.',
      'Students will be allowed absence for one monthly assessment each year with a Government-stamped medical report. Monthly assessments are done on all work done in class. There are no test dates and “tests”. Teachers are prohibited from announcing test dates.',
      'If a student is absent for more than 10 working days in a month, there will be no report card for him and his progress report will show “Absent”, which means a zero in that month when calculated for promotion.',
      'All matters regarding promotions are left entirely to the discretion of the Head of the school and his/her decision shall be final.',
      'The final results cannot be reconsidered.',
      'Students found copying or using unfair means during the examination will be punished with expulsion from a part of or the whole examination and will be awarded a zero in that paper.',
      'Students who fail twice in the same class will be removed from the school roll.',
      'Minimum passing marks as per the British Curriculum: 50% up to YR9; 60% for YR10 and above.',
      'Students are given retests at the end of the year on the basis of Ministry of Education approved rules. A minimum of 35% marks is needed for a retest.',
      'Retest information will be given on the registered mobile phone and on the email provided by the parent. Please be aware that retests are held within 20 days of the end of the annual exam.',
      'Students are required to present themselves on the scheduled days of the re-examination. Absence, for any reason whatsoever, will result in failure.',
      'Students need to be present in school for all examinations.',
    ],
  },
  {
    id: 'o-levels',
    title: '8. Selection of Subjects for O Levels',
    items: [
      'Students have to choose their subjects for O Levels according to the school list after YR9.',
      'For Chemistry and Biology, 30 students each with the highest marks in Maths & English will be chosen from the boys and the girls sections. Students will not be allowed to drop any subject for O Levels. Students will appear for the IGCSE ‘O’ Level in Yr11.',
      'For students appearing in the Edexcel exams, school fee clearance up to April, and the total Board fees (currently about AED 7,500) should be paid by 10 February of that year. The actual date will be given on the website and portal.',
      'A Level course is completed in two years with three subjects (AS Level in Year 12 & A2 Level in Year 13).',
      'Applications will be accepted for AS Level in three subjects from students who are appearing for ‘O’ Levels. In September, if their grades are 6 and above in the chosen subject. However, final admission for AS Level depends on: fee paid up for the first term by 15 September; at least 5 students registered in the subjects chosen; and girls only.',
    ],
  },
  {
    id: 'ptm',
    title: '9. Parent Teacher Meeting',
    items: [
      'Held on the last Saturday of each month from 9:00 a.m. to 10:00 a.m., unless informed otherwise.',
      'Parents who wish to contact teachers on other days may communicate through the portal, giving clear reasons.',
      'Parents are requested not to take up more than 5 minutes of a teacher’s time during PTM. If there is a larger issue, please ask for an appointment, clearly stating the issue so that the teacher brings relevant copies and papers to the meeting. The teacher will give the parent a time during her free period in the week. For a larger issue, please include all relevant details and proof that may support the discussion.',
      'In an emergency, the school may be approached on the school hotline number or the portal.',
      'Parents are not allowed to enter classrooms except during parent teacher meetings.',
      'The PTM meetings will be held virtually in case of any health alert. Any changes/updates will be notified on the school website.',
    ],
  },
  {
    id: 'mobile',
    title: '10. Mobile Phones and Smart Watches',
    items: [
      'Mobile phones and smart watches are not allowed in school. In special cases, parents may request that their wards be allowed a mobile phone.',
      'If permitted, students may carry a phone without a camera, internet capabilities, or calculator.',
      'If a mobile phone is found with a student without written permission, it will be confiscated and returned only to the father after he takes an undertaking that it will never happen again.',
    ],
  },
  {
    id: 'leaving-certificate',
    title: '11. School Leaving Certificate',
    items: [
      'A school leaving certificate may be obtained during the academic year by filling out an application form 15 days in advance. Then the school can give access to download from Daleel.',
      'School leaving certificates for O’ & A’ Level students must be applied for in June and will be given in the fourth week of September, after the Ministry accepts the Edexcel/Pearson results.',
    ],
  },
  {
    id: 'sundry',
    title: '12. Sundry',
    items: [
      'No student is allowed to drop a subject at the O Levels or A Level.',
      'The school academic section will remain closed for all the approved vacations and holidays.',
      'All holidays declared by the ministry will be observed by the school.',
      'Every student must have an electronic device at home for online learning.',
      'While the school will take every precaution during excursions and picnics, it cannot be held responsible for any mishaps.',
      'Any damage to school property will not only render the student liable to make good the loss but can also result in expulsion.',
      'All school fees must be paid in advance, as per the rules on the website.',
    ],
  },
];

export const SCHOOL_RULES_FOOTER = [
  'Participation in all school activities and school sports is compulsory for all students.',
  'Please check the school website for all notices during the academic year.',
  'For the safety of all, only vaccinated staff and parents are allowed inside the school premises.',
];
