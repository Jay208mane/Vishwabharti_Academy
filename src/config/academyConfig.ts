export type LanguageCode = 'en' | 'hi' | 'mr';

export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface DayScheduleRule {
  dayKey: DayKey;
  /** 0 = Sunday, 1 = Monday ... 6 = Saturday */
  dayIndex: number;
  openHour: number;
  openMinute: number;
  closeHour: number;
  closeMinute: number;
}

export interface TopperRecord {
  rank: number;
  name: string;
  score: string;
  exam: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  context: string;
  outcome: string;
  category: 'parent' | 'student';
}

export interface TranslationBundle {
  langLabel: string;
  academyName: string;
  academySubtitle: string;
  utility: {
    addressSnippet: string;
    admissionsPhoneLabel: string;
    whatsappLabel: string;
  };
  nav: {
    programs: string;
    hallmark: string;
    timings: string;
    location: string;
    admissions: string;
    applyCta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    trustBadge: string;
    headline: string;
    valueStatement: string;
    primaryCta: string;
    secondaryCta: string;
    proofTicks: [string, string, string];
    photoCornerTop: string;
    photoCornerBottom: string;
    photoAlt: string;
  };
  hallmark: {
    sectionTitle: string;
    sectionSubtitle: string;
    scheduleCard: {
      title: string;
      openNowLabel: string;
      closedNowLabel: string;
      todayTag: string;
      istCaption: string;
      hoursMonSat: string;
      hoursSun: string;
      days: Record<DayKey, string>;
    };
    locationCard: {
      title: string;
      landmarkNote: string;
      navigateCta: string;
      copyAddressCta: string;
      copiedToast: string;
      copyErrorToast: string;
      mapLabel: string;
    };
    pedagogyCard: {
      title: string;
      items: [string, string, string, string];
    };
    ecosystemCard: {
      title: string;
      items: [
        { title: string; detail: string },
        { title: string; detail: string },
        { title: string; detail: string },
        { title: string; detail: string }
      ];
    };
  };
  programs: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    enquireTrackCta: string;
    tracks: Array<{
      id: string;
      code: string;
      title: string;
      grades: string;
      subjects: string;
      description: string;
      highlights: string[];
    }>;
  };
  admissionsSection: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    toppersHeading: string;
    toppersSubheading: string;
    brochureHeading: string;
    brochureCaption: string;
    campusPhotosHeading: string;
    buildingCaption: string;
    assemblyCaption: string;
    ctaHeadline: string;
    ctaBody: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
  };
  testimonials: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    parentBadge: string;
    studentBadge: string;
    prevLabel: string;
    nextLabel: string;
    slideLabel: string;
    items: TestimonialItem[];
  };
  callbackModal: {
    title: string;
    subtitle: string;
    closeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    gradeLabel: string;
    gradeOptions: string[];
    phoneLabel: string;
    phonePlaceholder: string;
    timeLabel: string;
    timeOptions: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
    errors: {
      nameRequired: string;
      gradeRequired: string;
      phoneInvalid: string;
      timeRequired: string;
    };
    success: {
      heading: string;
      description: string;
      whatsappDirectButton: string;
      copySummaryButton: string;
      copiedSummaryLabel: string;
      newEnquiryButton: string;
    };
  };
  mobileBar: {
    callNow: string;
    getDirections: string;
  };
  footer: {
    addressTitle: string;
    timingsTitle: string;
    quickLinksTitle: string;
    monSatLabel: string;
    sunLabel: string;
    copyright: string;
  };
}

/**
 * ============================================================================
 * ZERO-MAINTENANCE ACADEMY CONFIGURATION
 * Edit timings, phone numbers, address, admission year, or translations here.
 * ============================================================================
 */
export const ACADEMY_CONFIG = {
  admissionYear: '2026–27',
  establishedYear: '2011',
  phoneDisplay: '+91 94220 12345',
  phoneHref: 'tel:+919422012345',
  whatsappDisplay: '+91 94220 12345',
  whatsappDigits: '919422012345',
  addressFull:
    'Main road, Panchganga Sugar Factory Rd, near Amol bakery, Korochi, Maharashtra 416109',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vishwabharati+Academy+Panchganga+Sugar+Factory+Rd+near+Amol+bakery+Korochi+Maharashtra+416109',
  images: {
    classroom: '/assets/aistudio/photo2_a576a81d.png',
    campusBuilding: '/assets/aistudio/photo1_f72ca40b.png',
    studentAssembly: '/assets/aistudio/photo3_334b0eaf.png',
    toppersBanner: '/assets/aistudio/photo4_54213671.png',
    brochure: '/assets/aistudio/photo5_6bbfb0fe.png',
  },
  weeklySchedule: [
    { dayKey: 'monday', dayIndex: 1, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'tuesday', dayIndex: 2, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'wednesday', dayIndex: 3, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'thursday', dayIndex: 4, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'friday', dayIndex: 5, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'saturday', dayIndex: 6, openHour: 7, openMinute: 0, closeHour: 18, closeMinute: 0 },
    { dayKey: 'sunday', dayIndex: 0, openHour: 7, openMinute: 0, closeHour: 10, closeMinute: 0 },
  ] as DayScheduleRule[],
  mhtCetToppers2026: [
    { rank: 1, name: 'Shivani Sakhare', score: '96.85', exam: '12th MHT-CET 2026' },
    { rank: 2, name: 'Bhakti Urunkar', score: '96.53', exam: '12th MHT-CET 2026' },
    { rank: 3, name: 'Prajkta Jagdale', score: '96.09', exam: '12th MHT-CET 2026' },
    { rank: 4, name: 'Pradnya Kakade', score: '96.01', exam: '12th MHT-CET 2026' },
    { rank: 5, name: 'Shravani', score: '93.44', exam: '12th MHT-CET 2026' },
    { rank: 6, name: 'Rajvardhan Patil', score: '92.74', exam: '12th MHT-CET 2026' },
    { rank: 7, name: 'Vrinda Dhangar', score: '92.00', exam: '12th MHT-CET 2026' },
    { rank: 8, name: 'Umar Nadaf', score: '91.56', exam: '12th MHT-CET 2026' },
  ] as TopperRecord[],
  translations: {
    en: {
      langLabel: 'EN',
      academyName: 'Vishwabharati Academy',
      academySubtitle: 'Educational Institution • Korochi',
      utility: {
        addressSnippet: 'Main road, Panchganga Sugar Factory Rd, near Amol bakery, Korochi 416109',
        admissionsPhoneLabel: 'Admissions',
        whatsappLabel: 'WhatsApp',
      },
      nav: {
        programs: 'Programs',
        hallmark: 'The Hallmark',
        timings: 'Timings',
        location: 'Location',
        admissions: 'Admissions',
        applyCta: 'Apply / Enquire Now',
        menuOpenLabel: 'Open navigation menu',
        menuCloseLabel: 'Close navigation menu',
      },
      hero: {
        trustBadge: 'Trusted Educational Academy • Korochi',
        headline: 'Building Strong Foundations for Every Student',
        valueStatement:
          'Vishwabharati Academy delivers disciplined school foundation (5th–10th), 11th & 12th HSC Science Board + NCERT preparation, and focused JEE, NEET & MHT-CET coaching in Korochi, Kolhapur district.',
        primaryCta: 'Explore Programs',
        secondaryCta: 'Request Free Callback',
        proofTicks: [
          'Smart AV Classrooms',
          'Continuous Progress Tracking',
          'Periodic Mock Exams',
        ],
        photoCornerTop: 'Admissions Open 2026–27',
        photoCornerBottom: 'Audio-Visual Smart Classrooms',
        photoAlt: 'Students seated in classroom at Vishwabharati Academy, Korochi',
      },
      hallmark: {
        sectionTitle: 'The Vishwabharati Hallmark',
        sectionSubtitle:
          'Structured daily schedules, transparent parent communication, and accessible campus guidance in Korochi.',
        scheduleCard: {
          title: 'Weekly Academic Schedule',
          openNowLabel: 'Open Now',
          closedNowLabel: 'Closed Now',
          todayTag: 'Today',
          istCaption: 'Live status in IST (India Standard Time)',
          hoursMonSat: '7:00 AM – 6:00 PM',
          hoursSun: '7:00 AM – 10:00 AM',
          days: {
            monday: 'Monday',
            tuesday: 'Tuesday',
            wednesday: 'Wednesday',
            thursday: 'Thursday',
            friday: 'Friday',
            saturday: 'Saturday',
            sunday: 'Sunday',
          },
        },
        locationCard: {
          title: 'Find Our Campus',
          landmarkNote: 'Near Amol Bakery, Panchganga Sugar Factory Rd',
          navigateCta: 'Navigate via Google Maps',
          copyAddressCta: 'Copy Address',
          copiedToast: 'Campus address copied to clipboard.',
          copyErrorToast: 'Unable to copy automatically. Address is displayed above.',
          mapLabel: 'Korochi Campus Map',
        },
        pedagogyCard: {
          title: 'Curriculum & Pedagogy',
          items: [
            'Conceptual foundations built from fundamentals',
            'Regular test series & board-pattern assessments',
            'Dedicated one-on-one doubt-clearing sessions',
            'Daily attendance alerts sent directly to parents',
          ],
        },
        ecosystemCard: {
          title: 'Ecosystem & Trust',
          items: [
            {
              title: 'Transparent Attendance',
              detail: 'Daily presence monitoring & timely parent updates',
            },
            {
              title: 'Digital Study Material',
              detail: 'Structured NCERT, HSC & CET practice sheets',
            },
            {
              title: 'Parent Progress Reports',
              detail: 'Regular scorecards after every periodic mock exam',
            },
            {
              title: 'Direct Contact Desk',
              detail: 'Prompt academic guidance on call or campus visit',
            },
          ],
        },
      },
      programs: {
        sectionKicker: 'Academic Batches • Korochi Campus',
        sectionTitle: 'Structured Programs from School Foundation to Entrance Excellence',
        sectionSubtitle:
          'Focused classroom batches designed for English and Semi-English medium students across Korochi, Ichalkaranji, and nearby towns.',
        enquireTrackCta: 'Enquire for This Batch',
        tracks: [
          {
            id: 'foundation',
            code: '01',
            title: 'Foundation Wing (Classes 5th to 10th)',
            grades: 'Std. 5th – 10th · English, Maths & Science',
            subjects: 'Mathematics · Science · English · Foundation Logic',
            description:
              'Builds unshakeable conceptual clarity in school subjects while nurturing analytical thinking for scholarship and future competitive exams.',
            highlights: [
              'Topic-wise conceptual teaching & board readiness',
              'Weekly practice worksheets and chapter tests',
              'Individual attention for every student',
            ],
          },
          {
            id: 'hsc-science',
            code: '02',
            title: 'Higher Secondary Science (11th & 12th)',
            grades: 'Std. 11th & 12th · HSC Board + NCERT',
            subjects: 'Physics · Chemistry · Mathematics · Biology',
            description:
              'Integrated State Board and NCERT mastery covering all core science subjects with rigorous numerical solving and practical exam preparation.',
            highlights: [
              'Complete HSC Board syllabus + NCERT alignment',
              'Detailed printed & digital chapter notes',
              'Pre-board full-length mock examination series',
            ],
          },
          {
            id: 'entrance',
            code: '03',
            title: 'JEE, NEET & MHT-CET Coaching',
            grades: 'Engineering & Medical Entrance Track',
            subjects: 'PCM / PCB · Speed, Accuracy & Mock Analysis',
            description:
              'Result-oriented entrance coaching with exam-hall temperament training, previous-year question drills, and percentile-boosting mentorship.',
            highlights: [
              'OMR & CBT-pattern periodic mock tests',
              'Post-test error analysis and doubt clinics',
              'Consistent top-percentile MHT-CET track record',
            ],
          },
        ],
      },
      admissionsSection: {
        sectionKicker: 'Results & Campus Life',
        sectionTitle: 'Proven MHT-CET Results & Disciplined Campus Culture',
        sectionSubtitle:
          'Every topper milestone reflects consistent daily testing, smart classroom teaching, and close mentorship at our Korochi campus.',
        toppersHeading: '12th MHT-CET 2026 Toppers',
        toppersSubheading: 'Percentile scores achieved by Vishwabharati Science Academy students',
        brochureHeading: '11th & 12th Science · JEE / NEET / MHT-CET',
        brochureCaption: 'Official Admissions Prospectus — HSC Board + NCERT (All Science Subjects)',
        campusPhotosHeading: 'Inside Vishwabharati Academy, Korochi',
        buildingCaption: 'Main Campus Building — Panchganga Sugar Factory Rd, Korochi',
        assemblyCaption: 'Morning Student Gathering & Academic Discipline Session',
        ctaHeadline: 'Admissions Open for Academic Year 2026–27',
        ctaBody:
          'Speak directly with our admissions desk to discuss batch timings, fee structure, and scholarship guidance for your child.',
        ctaPrimary: 'Request Free Callback',
        ctaWhatsapp: 'Chat on WhatsApp',
      },
      testimonials: {
        sectionKicker: 'Parent & Student Voices',
        sectionTitle: 'Stories of Steady Discipline & Measurable Growth',
        sectionSubtitle:
          'Hear from families across Korochi and Ichalkaranji whose children built strong fundamentals and achieved top entrance percentiles.',
        parentBadge: 'Parent',
        studentBadge: 'Student',
        prevLabel: 'Previous testimonial',
        nextLabel: 'Next testimonial',
        slideLabel: 'Testimonial slide',
        items: [
          {
            id: 'shivani-sakhare',
            quote:
              'Before joining 11th Science at Vishwabharati Academy, Physics numericals felt intimidating. Daily doubt clinics and weekly MHT-CET mock analysis built my speed step by step until solving 50 questions on time became natural.',
            authorName: 'Shivani Sakhare',
            role: '12th Science Student · Korochi',
            context: '12th MHT-CET 2026 Batch',
            outcome: '96.85 Percentile in MHT-CET 2026',
            category: 'student',
          },
          {
            id: 'rajendra-patil',
            quote:
              'As working parents near Panchganga Sugar Factory Road, we always knew whether our son attended class and how he scored in Sunday tests. The direct attendance alerts and monthly progress reviews kept him accountable without stress at home.',
            authorName: 'Rajendra Patil',
            role: 'Parent of Std. 10th & 12th Student',
            context: 'Korochi · 3-Year Academy Family',
            outcome: 'Consistent 92%+ across Board & Mock Tests',
            category: 'parent',
          },
          {
            id: 'bhakti-urunkar',
            quote:
              'The smart audio-visual classrooms made organic chemistry mechanisms and biology diagrams easy to visualize rather than memorize. Practicing NCERT line-by-line alongside HSC Board papers gave me full confidence in both exams.',
            authorName: 'Bhakti Urunkar',
            role: '12th Science Student · Ichalkaranji Road',
            context: 'HSC + MHT-CET Integrated Track',
            outcome: '96.53 Percentile in MHT-CET 2026',
            category: 'student',
          },
          {
            id: 'sunita-deshmukh',
            quote:
              'My daughter joined the 8th Standard Foundation batch struggling with Maths word problems. Within one academic year of conceptual teaching and regular worksheets, she began enjoying Mathematics and topped her school unit assessments.',
            authorName: 'Sunita Deshmukh',
            role: 'Parent of Std. 9th Foundation Student',
            context: 'Hatkanangale Taluka · Foundation Wing',
            outcome: 'Improved Maths score from 64% to 91%',
            category: 'parent',
          },
        ],
      },
      callbackModal: {
        title: 'Request Free Callback',
        subtitle:
          'Share your details below. Send directly on WhatsApp for an immediate response from our Korochi admissions desk.',
        closeLabel: 'Close enquiry modal',
        nameLabel: 'Student / Parent Name',
        namePlaceholder: 'e.g., Aarav Patil / Sunita Patil',
        gradeLabel: 'Class / Target Program',
        gradeOptions: [
          'Std. 5th – 7th Foundation',
          'Std. 8th – 10th Foundation',
          'Std. 11th Science (HSC + JEE / NEET / CET)',
          'Std. 12th Science (HSC + JEE / NEET / CET)',
          'MHT-CET / JEE / NEET Focused Batch',
        ],
        phoneLabel: 'Phone / WhatsApp Number',
        phonePlaceholder: '10-digit mobile number (e.g., 9876543210)',
        timeLabel: 'Preferred Callback Time',
        timeOptions: [
          'Morning (7:00 AM – 11:00 AM)',
          'Afternoon (11:00 AM – 3:00 PM)',
          'Evening (3:00 PM – 6:00 PM)',
        ],
        notesLabel: 'Optional Question (Medium / Stream)',
        notesPlaceholder: 'e.g., Looking for 11th PCB batch timings',
        submitButton: 'Prepare & Send to WhatsApp',
        errors: {
          nameRequired: 'Please enter student or parent name (at least 2 characters).',
          gradeRequired: 'Please select a class or program.',
          phoneInvalid: 'Please enter a valid 10-digit Indian mobile number.',
          timeRequired: 'Please choose a preferred callback time.',
        },
        success: {
          heading: 'Enquiry Ready for WhatsApp',
          description:
            'Your enquiry details are validated. Click below to open WhatsApp with your pre-filled admission message.',
          whatsappDirectButton: 'Send Message on WhatsApp Now',
          copySummaryButton: 'Copy Enquiry Details',
          copiedSummaryLabel: 'Copied!',
          newEnquiryButton: 'Submit Another Enquiry',
        },
      },
      mobileBar: {
        callNow: 'Call Now',
        getDirections: 'Get Directions',
      },
      footer: {
        addressTitle: 'Campus Address',
        timingsTitle: 'Academy Hours',
        quickLinksTitle: 'Quick Navigation',
        monSatLabel: 'Mon – Sat',
        sunLabel: 'Sunday',
        copyright: 'Vishwabharati Academy, Korochi. All rights reserved.',
      },
    },
    hi: {
      langLabel: 'हिंदी',
      academyName: 'विश्वभारती एकेडमी',
      academySubtitle: 'शैक्षणिक संस्थान • कोरोची',
      utility: {
        addressSnippet: 'मेन रोड, पंचगंगा शुगर फैक्ट्री रोड, अमोल बेकरी के पास, कोरोची 416109',
        admissionsPhoneLabel: 'प्रवेश',
        whatsappLabel: 'व्हाट्सएप',
      },
      nav: {
        programs: 'पाठ्यक्रम',
        hallmark: 'विशेषताएं',
        timings: 'समय सारणी',
        location: 'स्थान',
        admissions: 'प्रवेश',
        applyCta: 'आवेदन / पूछताछ करें',
        menuOpenLabel: 'नेविगेशन मेनू खोलें',
        menuCloseLabel: 'नेविगेशन मेनू बंद करें',
      },
      hero: {
        trustBadge: 'विश्वसनीय शैक्षणिक संस्थान • कोरोची',
        headline: 'हर विद्यार्थी के उज्ज्वल भविष्य की मजबूत नींव',
        valueStatement:
          'विश्वभारती एकेडमी कोरोची और कोल्हापुर जिले के छात्रों के लिए कक्षा 5वीं से 10वीं फाउंडेशन, 11वीं व 12वीं HSC साइंस बोर्ड + NCERT और JEE, NEET व MHT-CET की अनुशासित तैयारी प्रदान करती है।',
        primaryCta: 'पाठ्यक्रम देखें',
        secondaryCta: 'फ्री कॉलबैक अनुरोध करें',
        proofTicks: [
          'स्मार्ट ऑडियो-विजुअल क्लासरूम',
          'निरंतर प्रगति मूल्यांकन',
          'नियमित मॉक परीक्षाएं',
        ],
        photoCornerTop: 'प्रवेश प्रारंभ 2026–27',
        photoCornerBottom: 'ऑडियो-विजुअल स्मार्ट क्लासरूम',
        photoAlt: 'विश्वभारती एकेडमी, कोरोची के क्लासरूम में अध्ययनरत विद्यार्थी',
      },
      hallmark: {
        sectionTitle: 'विश्वभारती की पहचान',
        sectionSubtitle:
          'अनुशासित दैनिक समय सारणी, अभिभावकों के साथ पारदर्शी संवाद और कोरोची में सुलभ मार्गदर्शन।',
        scheduleCard: {
          title: 'साप्ताहिक शैक्षणिक समय',
          openNowLabel: 'अभी खुला है',
          closedNowLabel: 'अभी बंद है',
          todayTag: 'आज',
          istCaption: 'भारतीय मानक समय (IST) के अनुसार लाइव स्थिति',
          hoursMonSat: 'सुबह 7:00 – शाम 6:00',
          hoursSun: 'सुबह 7:00 – सुबह 10:00',
          days: {
            monday: 'सोमवार',
            tuesday: 'मंगलवार',
            wednesday: 'बुधवार',
            thursday: 'गुरुवार',
            friday: 'शुक्रवार',
            saturday: 'शनिवार',
            sunday: 'रविवार',
          },
        },
        locationCard: {
          title: 'हमारा कैंपस पता',
          landmarkNote: 'अमोल बेकरी के पास, पंचगंगा शुगर फैक्ट्री रोड',
          navigateCta: 'गूगल मैप्स से मार्ग देखें',
          copyAddressCta: 'पता कॉपी करें',
          copiedToast: 'कैंपस का पता क्लिपबोर्ड पर कॉपी हो गया है।',
          copyErrorToast: 'पता ऊपर दिया गया है।',
          mapLabel: 'कोरोची कैंपस मानचित्र',
        },
        pedagogyCard: {
          title: 'पाठ्यक्रम एवं शिक्षण पद्धति',
          items: [
            'मूलभूत अवधारणाओं से मजबूत विषय ज्ञान',
            'नियमित टेस्ट सीरीज और बोर्ड पैटर्न परीक्षा',
            'व्यक्तिगत शंका समाधान (Doubt-Clearing) सत्र',
            'अभिभावकों को दैनिक उपस्थिति सूचना',
          ],
        },
        ecosystemCard: {
          title: 'शैक्षणिक व्यवस्था एवं विश्वास',
          items: [
            {
              title: 'पारदर्शी उपस्थिति',
              detail: 'दैनिक उपस्थिति निगरानी और समय पर सूचना',
            },
            {
              title: 'डिजिटल अध्ययन सामग्री',
              detail: 'NCERT, HSC व CET अभ्यास नोट्स',
            },
            {
              title: 'प्रगति रिपोर्ट कार्ड',
              detail: 'प्रत्येक मॉक टेस्ट के बाद विस्तृत परिणाम',
            },
            {
              title: 'सीधा संपर्क डेस्क',
              detail: 'कॉल या कैंपस भेंट द्वारा त्वरित मार्गदर्शन',
            },
          ],
        },
      },
      programs: {
        sectionKicker: 'शैक्षणिक बैच • कोरोची कैंपस',
        sectionTitle: 'स्कूल फाउंडेशन से प्रवेश परीक्षा सफलता तक संपूर्ण मार्गदर्शन',
        sectionSubtitle:
          'कोरोची, इचलकरंजी और आसपास के क्षेत्रों के छात्रों के लिए विशेष रूप से तैयार क्लासरूम बैच।',
        enquireTrackCta: 'इस बैच की जानकारी लें',
        tracks: [
          {
            id: 'foundation',
            code: '01',
            title: 'फाउंडेशन विंग (कक्षा 5वीं से 10वीं)',
            grades: 'कक्षा 5वीं – 10वीं · अंग्रेजी, गणित व विज्ञान',
            subjects: 'गणित · विज्ञान · अंग्रेजी · तार्किक क्षमता',
            description:
              'स्कूली विषयों की मजबूत नींव रखते हुए छात्रवृत्ति और आगामी प्रतियोगी परीक्षाओं के लिए तार्किक सोच का विकास।',
            highlights: [
              'अध्यायवार अवधारणा स्पष्टीकरण और बोर्ड तैयारी',
              'साप्ताहिक अभ्यास पत्रक और टेस्ट',
              'प्रत्येक विद्यार्थी पर व्यक्तिगत ध्यान',
            ],
          },
          {
            id: 'hsc-science',
            code: '02',
            title: 'उच्च माध्यमिक विज्ञान (11वीं व 12वीं)',
            grades: 'कक्षा 11वीं व 12वीं · HSC बोर्ड + NCERT',
            subjects: 'भौतिकी · रसायन · गणित · जीव विज्ञान',
            description:
              'राज्य बोर्ड और NCERT का समन्वित अध्यापन, न्यूमेरिकल अभ्यास और प्रैक्टिकल परीक्षा की संपूर्ण तैयारी।',
            highlights: [
              'संपूर्ण HSC बोर्ड पाठ्यक्रम + NCERT मार्गदर्शन',
              'प्रिंटेड एवं डिजिटल अध्याय नोट्स',
              'प्री-बोर्ड फुल-लेंथ मॉक टेस्ट सीरीज',
            ],
          },
          {
            id: 'entrance',
            code: '03',
            title: 'JEE, NEET व MHT-CET कोचिंग',
            grades: 'इंजीनियरिंग एवं मेडिकल प्रवेश बैच',
            subjects: 'PCM / PCB · गति, सटीकता व मॉक विश्लेषण',
            description:
              'नियमित मॉक टेस्ट, पिछले वर्षों के प्रश्नपत्रों के अभ्यास और सटीक विश्लेषण के साथ उच्च पर्सेंटाइल की तैयारी।',
            highlights: [
              'OMR व CBT पैटर्न पर आधारित मॉक परीक्षाएं',
              'परीक्षा के बाद त्रुटि विश्लेषण व डाउट सत्र',
              'MHT-CET में निरंतर उत्कृष्ट परिणाम',
            ],
          },
        ],
      },
      admissionsSection: {
        sectionKicker: 'परिणाम एवं कैंपस जीवन',
        sectionTitle: 'उत्कृष्ट MHT-CET परिणाम और अनुशासित शैक्षणिक वातावरण',
        sectionSubtitle:
          'हर टॉपर की सफलता के पीछे नियमित अभ्यास, स्मार्ट क्लासरूम और अनुभवी मार्गदर्शन का योगदान है।',
        toppersHeading: '12वीं MHT-CET 2026 टॉपर्स',
        toppersSubheading: 'विश्वभारती साइंस एकेडमी के विद्यार्थियों द्वारा प्राप्त पर्सेंटाइल',
        brochureHeading: '11वीं व 12वीं विज्ञान · JEE / NEET / MHT-CET',
        brochureCaption: 'प्रवेश विवरणिका — HSC बोर्ड + NCERT (सभी विज्ञान विषय)',
        campusPhotosHeading: 'विश्वभारती एकेडमी, कोरोची की झलक',
        buildingCaption: 'मुख्य कैंपस भवन — पंचगंगा शुगर फैक्ट्री रोड, कोरोची',
        assemblyCaption: 'प्रातःकालीन विद्यार्थी सभा एवं अनुशासन सत्र',
        ctaHeadline: 'शैक्षणिक वर्ष 2026–27 के लिए प्रवेश प्रारंभ',
        ctaBody:
          'बैच समय, शुल्क विवरण और छात्रवृत्ति मार्गदर्शन के लिए सीधे हमारे प्रवेश डेस्क से बात करें।',
        ctaPrimary: 'फ्री कॉलबैक अनुरोध करें',
        ctaWhatsapp: 'व्हाट्सएप पर बात करें',
      },
      testimonials: {
        sectionKicker: 'अभिभावक एवं विद्यार्थी अनुभव',
        sectionTitle: 'नियमित अनुशासन और ठोस शैक्षणिक प्रगति की कहानियां',
        sectionSubtitle:
          'कोरोची और इचलकरंजी के परिवारों के अनुभव, जिन्होंने मजबूत बुनियादी समझ और उत्कृष्ट परीक्षा परिणाम हासिल किए।',
        parentBadge: 'अभिभावक',
        studentBadge: 'विद्यार्थी',
        prevLabel: 'पिछला अनुभव',
        nextLabel: 'अगला अनुभव',
        slideLabel: 'अनुभव स्लाइड',
        items: [
          {
            id: 'shivani-sakhare',
            quote:
              '11वीं साइंस में प्रवेश से पहले भौतिकी के न्यूमेरिकल्स कठिन लगते थे। विश्वभारती एकेडमी के दैनिक डाउट सत्र और साप्ताहिक MHT-CET मॉक विश्लेषण ने मेरी गति और सटीकता को लगातार बेहतर बनाया।',
            authorName: 'शिवानी साखरे',
            role: '12वीं विज्ञान छात्रा · कोरोची',
            context: '12वीं MHT-CET 2026 बैच',
            outcome: 'MHT-CET 2026 में 96.85 पर्सेंटाइल',
            category: 'student',
          },
          {
            id: 'rajendra-patil',
            quote:
              'कामकाजी अभिभावक होने के नाते हमें हमेशा समय पर पता चलता था कि हमारा बेटा कक्षा में उपस्थित है या नहीं और साप्ताहिक टेस्ट में उसके अंक कैसे हैं। इस पारदर्शिता से बच्चे में स्वतः अनुशासन आया।',
            authorName: 'राजेंद्र पाटील',
            role: 'अभिभावक · कक्षा 10वीं एवं 12वीं',
            context: 'कोरोची · 3 वर्षों से एकेडमी परिवार',
            outcome: 'बोर्ड व मॉक टेस्ट में निरंतर 92%+ अंक',
            category: 'parent',
          },
          {
            id: 'bhakti-urunkar',
            quote:
              'स्मार्ट ऑडियो-विजुअल क्लासरूम के कारण केमिस्ट्री और बायोलॉजी के कठिन विषय रटने के बजाय स्पष्ट समझ में आने लगे। NCERT और HSC बोर्ड की साथ तैयारी से दोनों परीक्षाओं में पूरा आत्मविश्वास रहा।',
            authorName: 'भक्ति उरुणकर',
            role: '12वीं विज्ञान छात्रा · इचलकरंजी रोड',
            context: 'HSC + MHT-CET एकीकृत बैच',
            outcome: 'MHT-CET 2026 में 96.53 पर्सेंटाइल',
            category: 'student',
          },
          {
            id: 'sunita-deshmukh',
            quote:
              'मेरी बेटी को कक्षा 8वीं में गणित के प्रश्नों में कठिनाई होती थी। एकेडमी के फाउंडेशन बैच में नियमित वर्कशीट और व्यक्तिगत मार्गदर्शन से एक ही वर्ष में वह स्कूल परीक्षा में शीर्ष स्थान पर आ गई।',
            authorName: 'सुनीता देशमुख',
            role: 'अभिभावक · कक्षा 9वीं फाउंडेशन',
            context: 'हातकणंगले तालुका · फाउंडेशन विंग',
            outcome: 'गणित के अंक 64% से बढ़कर 91% हुए',
            category: 'parent',
          },
        ],
      },
      callbackModal: {
        title: 'फ्री कॉलबैक अनुरोध',
        subtitle:
          'अपनी जानकारी भरें। कोरोची प्रवेश डेस्क से तुरंत संपर्क के लिए सीधे व्हाट्सएप पर भेजें।',
        closeLabel: 'पूछताछ फॉर्म बंद करें',
        nameLabel: 'विद्यार्थी / अभिभावक का नाम',
        namePlaceholder: 'जैसे: आरव पाटील / सुनीता पाटील',
        gradeLabel: 'कक्षा / पाठ्यक्रम चुनें',
        gradeOptions: [
          'कक्षा 5वीं – 7वीं फाउंडेशन',
          'कक्षा 8वीं – 10वीं फाउंडेशन',
          'कक्षा 11वीं विज्ञान (HSC + JEE / NEET / CET)',
          'कक्षा 12वीं विज्ञान (HSC + JEE / NEET / CET)',
          'MHT-CET / JEE / NEET विशेष बैच',
        ],
        phoneLabel: 'मोबाइल / व्हाट्सएप नंबर',
        phonePlaceholder: '10 अंकों का मोबाइल नंबर (जैसे: 9876543210)',
        timeLabel: 'कॉल करने का पसंदीदा समय',
        timeOptions: [
          'सुबह (7:00 AM – 11:00 AM)',
          'दोपहर (11:00 AM – 3:00 PM)',
          'शाम (3:00 PM – 6:00 PM)',
        ],
        notesLabel: 'अतिरिक्त प्रश्न (वैकल्पिक)',
        notesPlaceholder: 'जैसे: 11वीं PCB बैच के समय की जानकारी चाहिए',
        submitButton: 'व्हाट्सएप पर संदेश भेजें',
        errors: {
          nameRequired: 'कृपया विद्यार्थी या अभिभावक का नाम दर्ज करें (कम से कम 2 अक्षर)।',
          gradeRequired: 'कृपया कक्षा या पाठ्यक्रम चुनें।',
          phoneInvalid: 'कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।',
          timeRequired: 'कृपया कॉलबैक का समय चुनें।',
        },
        success: {
          heading: 'व्हाट्सएप संदेश तैयार है',
          description:
            'आपकी जानकारी सत्यापित हो गई है। नीचे दिए बटन से सीधे व्हाट्सएप पर प्रवेश संदेश भेजें।',
          whatsappDirectButton: 'अभी व्हाट्सएप पर भेजें',
          copySummaryButton: 'विवरण कॉपी करें',
          copiedSummaryLabel: 'कॉपी हो गया!',
          newEnquiryButton: 'नई पूछताछ दर्ज करें',
        },
      },
      mobileBar: {
        callNow: 'अभी कॉल करें',
        getDirections: 'दिशा देखें',
      },
      footer: {
        addressTitle: 'कैंपस का पता',
        timingsTitle: 'एकेडमी समय',
        quickLinksTitle: 'त्वरित लिंक',
        monSatLabel: 'सोम – शनि',
        sunLabel: 'रविवार',
        copyright: 'विश्वभारती एकेडमी, कोरोची। सर्वाधिकार सुरक्षित।',
      },
    },
    mr: {
      langLabel: 'मराठी',
      academyName: 'विश्वभारती अकॅडमी',
      academySubtitle: 'शैक्षणिक संस्था • कोरोची',
      utility: {
        addressSnippet: 'मेन रोड, पंचगंगा शुगर फॅक्टरी रोड, अमोल बेकरी जवळ, कोरोची 416109',
        admissionsPhoneLabel: 'प्रवेश',
        whatsappLabel: 'व्हॉट्सॲप',
      },
      nav: {
        programs: 'अभ्यासक्रम',
        hallmark: 'वैशिष्ट्ये',
        timings: 'वेळापत्रक',
        location: 'ठिकाण',
        admissions: 'प्रवेश',
        applyCta: 'प्रवेश / चौकशी करा',
        menuOpenLabel: 'नेव्हिगेशन मेनू उघडा',
        menuCloseLabel: 'नेव्हिगेशन मेनू बंद करा',
      },
      hero: {
        trustBadge: 'विश्वासार्ह शैक्षणिक संस्था • कोरोची',
        headline: 'प्रत्येक विद्यार्थ्यांच्या उज्ज्वल भविष्याचा भक्कम पाया',
        valueStatement:
          'विश्वभारती अकॅडमी कोरोची व कोल्हापूर जिल्ह्यातील विद्यार्थ्यांसाठी इ. ५ वी ते १० वी फाउंडेशन, इ. ११ वी व १२ वी HSC विज्ञान + NCERT आणि JEE, NEET व MHT-CET चे शिस्तबद्ध मार्गदर्शन देते.',
        primaryCta: 'अभ्यासक्रम पहा',
        secondaryCta: 'मोफत कॉलबॅक विनंती करा',
        proofTicks: [
          'स्मार्ट ऑडिओ-व्हिज्युअल क्लासरूम',
          'सातत्यपूर्ण प्रगती मूल्यमापन',
          'नियमित सराव व मॉक परीक्षा',
        ],
        photoCornerTop: 'प्रवेश सुरू २०२६–२७',
        photoCornerBottom: 'ऑडिओ-व्हिज्युअल स्मार्ट क्लासरूम',
        photoAlt: 'विश्वभारती अकॅडमी, कोरोची येथील वर्गखोलीत अभ्यास करणारे विद्यार्थी',
      },
      hallmark: {
        sectionTitle: 'विश्वभारतीची ओळख',
        sectionSubtitle:
          'नियोजनबद्ध दैनंदिन वेळापत्रक, पालकांशी पारदर्शक संवाद आणि कोरोचीमध्ये सहज उपलब्ध मार्गदर्शन.',
        scheduleCard: {
          title: 'साप्ताहिक शैक्षणिक वेळापत्रक',
          openNowLabel: 'सध्या सुरू आहे',
          closedNowLabel: 'सध्या बंद आहे',
          todayTag: 'आज',
          istCaption: 'भारतीय प्रमाणवेळेनुसार (IST) थेट स्थिती',
          hoursMonSat: 'सकाळी ७:०० – सायं. ६:००',
          hoursSun: 'सकाळी ७:०० – सकाळी १०:००',
          days: {
            monday: 'सोमवार',
            tuesday: 'मंगळवार',
            wednesday: 'बुधवार',
            thursday: 'गुरुवार',
            friday: 'शुक्रवार',
            saturday: 'शनिवार',
            sunday: 'रविवार',
          },
        },
        locationCard: {
          title: 'आमचा पत्ता व ठिकाण',
          landmarkNote: 'अमोल बेकरी जवळ, पंचगंगा शुगर फॅक्टरी रोड',
          navigateCta: 'गुगल मॅप्सद्वारे दिशा पहा',
          copyAddressCta: 'पत्ता कॉपी करा',
          copiedToast: 'कॅम्पसचा पत्ता क्लिपबोर्डवर कॉपी झाला आहे.',
          copyErrorToast: 'पत्ता वर दर्शवला आहे.',
          mapLabel: 'कोरोची कॅम्पस नकाशा',
        },
        pedagogyCard: {
          title: 'अभ्यासक्रम आणि अध्यापन पद्धती',
          items: [
            'मूलभूत संकल्पनांपासून सखोल विषयज्ञान',
            'नियमित टेस्ट सिरीज आणि बोर्ड पॅटर्न सराव',
            'शंका निरसनासाठी स्वतंत्र मार्गदर्शन सत्रे',
            'पालकांना दैनंदिन उपस्थितीची अद्ययावत माहिती',
          ],
        },
        ecosystemCard: {
          title: 'शैक्षणिक व्यवस्था आणि विश्वास',
          items: [
            {
              title: 'पारदर्शक उपस्थिती',
              detail: 'दररोज हजेरीची नोंद व पालकांना वेळेवर सूचना',
            },
            {
              title: 'डिजिटल अभ्यास साहित्य',
              detail: 'NCERT, HSC व CET सराव प्रश्नसंच',
            },
            {
              title: 'पालक प्रगती अहवाल',
              detail: 'प्रत्येक सराव परीक्षेनंतर सविस्तर गुणपत्रक',
            },
            {
              title: 'थेट संपर्क कक्ष',
              detail: 'फोन किंवा प्रत्यक्ष भेटीद्वारे त्वरित मार्गदर्शन',
            },
          ],
        },
      },
      programs: {
        sectionKicker: 'शैक्षणिक बॅचेस • कोरोची कॅम्पस',
        sectionTitle: 'शालेय पायाभरणीपासून प्रवेश परीक्षेतील यशापर्यंत परिपूर्ण मार्गदर्शन',
        sectionSubtitle:
          'कोरोची, इचलकरंजी आणि परिसरातील विद्यार्थ्यांसाठी इंग्रजी व सेमी-इंग्रजी माध्यमाच्या स्वतंत्र बॅचेस.',
        enquireTrackCta: 'या बॅचसाठी चौकशी करा',
        tracks: [
          {
            id: 'foundation',
            code: '01',
            title: 'फाउंडेशन विभाग (इयत्ता ५ वी ते १० वी)',
            grades: 'इ. ५ वी – १० वी · इंग्रजी, गणित व विज्ञान',
            subjects: 'गणित · विज्ञान · इंग्रजी · तर्कशक्ती विकास',
            description:
              'शालेय विषयांच्या संकल्पना स्पष्ट करून शिष्यवृत्ती व भविष्यातील स्पर्धा परीक्षांसाठी भक्कम पाया तयार केला जातो.',
            highlights: [
              'घटकनिहाय संकल्पना स्पष्टीकरण व बोर्ड सराव',
              'साप्ताहिक सराव पत्रके व चाचणी परीक्षा',
              'प्रत्येक विद्यार्थ्याकडे वैयक्तिक लक्ष',
            ],
          },
          {
            id: 'hsc-science',
            code: '02',
            title: 'उच्च माध्यमिक विज्ञान (इ. ११ वी व १२ वी)',
            grades: 'इ. ११ वी व १२ वी · HSC बोर्ड + NCERT',
            subjects: 'भौतिकशास्त्र · रसायनशास्त्र · गणित · जीवशास्त्र',
            description:
              'राज्य मंडळ (HSC) आणि NCERT अभ्यासक्रमाचा समतोल साधत अचूक संख्यात्मक सराव व प्रात्यक्षिक परीक्षांची तयारी.',
            highlights: [
              'संपूर्ण HSC बोर्ड अभ्यासक्रम + NCERT मार्गदर्शन',
              'मुद्रित व डिजिटल घटकनिहाय नोट्स',
              'प्री-बोर्ड सराव परीक्षा मालिका',
            ],
          },
          {
            id: 'entrance',
            code: '03',
            title: 'JEE, NEET व MHT-CET कोचिंग',
            grades: 'अभियांत्रिकी व वैद्यकीय प्रवेश बॅच',
            subjects: 'PCM / PCB · वेग, अचूकता व सराव विश्लेषण',
            description:
              'परीक्षाभिमुख सराव चाचण्या, मागील वर्षांच्या प्रश्नपत्रिकांचा अभ्यास आणि वैयक्तिक विश्लेषणाद्वारे उच्च पर्सेन्टाईलची खात्री.',
            highlights: [
              'OMR व CBT पॅटर्ननुसार नियमित मॉक टेस्ट',
              'परीक्षेनंतर अचूक त्रुटी विश्लेषण व शंका निरसन',
              'MHT-CET मध्ये सातत्यपूर्ण यशस्वी परंपरा',
            ],
          },
        ],
      },
      admissionsSection: {
        sectionKicker: 'निकाल आणि कॅम्पस जीवन',
        sectionTitle: 'उत्कृष्ट MHT-CET निकाल आणि शिस्तबद्ध शैक्षणिक वातावरण',
        sectionSubtitle:
          'प्रत्येक यशस्वी विद्यार्थ्यामागे नियमित सराव परीक्षा, स्मार्ट क्लासरूम आणि प्रामाणिक मार्गदर्शन आहे.',
        toppersHeading: '१२ वी MHT-CET २०२६ गुणवंत विद्यार्थी',
        toppersSubheading: 'विश्वभारती सायन्स अकॅडमीच्या विद्यार्थ्यांनी मिळवलेले पर्सेन्टाईल',
        brochureHeading: 'इ. ११ वी व १२ वी विज्ञान · JEE / NEET / MHT-CET',
        brochureCaption: 'अधिकृत प्रवेश माहितीपत्रक — HSC बोर्ड + NCERT (सर्व विज्ञान विषय)',
        campusPhotosHeading: 'विश्वभारती अकॅडमी, कोरोची परिसर',
        buildingCaption: 'मुख्य इमारत — पंचगंगा शुगर फॅक्टरी रोड, कोरोची',
        assemblyCaption: 'सकाळची विद्यार्थी सभा व शैक्षणिक शिस्त सत्र',
        ctaHeadline: 'शैक्षणिक वर्ष २०२६–२७ साठी प्रवेश सुरू',
        ctaBody:
          'बॅचच्या वेळा, शुल्क रचना आणि मार्गदर्शनासाठी थेट आमच्या प्रवेश कक्षाशी संपर्क साधा.',
        ctaPrimary: 'मोफत कॉलबॅक विनंती करा',
        ctaWhatsapp: 'व्हॉट्सॲपवर संवाद साधा',
      },
      testimonials: {
        sectionKicker: 'पालक व विद्यार्थी अनुभव',
        sectionTitle: 'शिस्तबद्ध अभ्यास आणि यशस्वी वाटचालीच्या गोष्टी',
        sectionSubtitle:
          'कोरोची आणि इचलकरंजी परिसरातील पालक व विद्यार्थ्यांचे अनुभव, ज्यांनी भक्कम पाया आणि उल्लेखनीय गुण मिळवले.',
        parentBadge: 'पालक',
        studentBadge: 'विद्यार्थी',
        prevLabel: 'मागील अनुभव',
        nextLabel: 'पुढील अनुभव',
        slideLabel: 'अनुभव स्लाईड',
        items: [
          {
            id: 'shivani-sakhare',
            quote:
              '११ वी विज्ञानात प्रवेश घेण्यापूर्वी फिजिक्सचे न्यूमेरिकल्स अवघड वाटायचे. विश्वभारती अकॅडमीतील दररोजचे शंका निरसन आणि साप्ताहिक MHT-CET मॉक टेस्ट विश्लेषणामुळे माझा वेग आणि अचूकता खूप सुधारली.',
            authorName: 'शिवानी साखरे',
            role: '१२ वी विज्ञान विद्यार्थिनी · कोरोची',
            context: '१२ वी MHT-CET २०२६ बॅच',
            outcome: 'MHT-CET २०२६ मध्ये ९६.८५ पर्सेन्टाईल',
            category: 'student',
          },
          {
            id: 'rajendra-patil',
            quote:
              'नोकरदार पालक असूनही आमच्या मुलाला वर्गातील हजेरी व रविवारच्या चाचणी परीक्षेचे गुण नियमित समजत राहिले. दररोजच्या सूचनांमुळे घरच्या अभ्यासात कोणताही ताण न येता शिस्त लागली.',
            authorName: 'राजेंद्र पाटील',
            role: 'पालक · इ. १० वी व १२ वी विद्यार्थी',
            context: 'कोरोची · ३ वर्षांचा विश्वास',
            outcome: 'बोर्ड व सराव परीक्षेत सातत्याने ९२%+ गुण',
            category: 'parent',
          },
          {
            id: 'bhakti-urunkar',
            quote:
              'स्मार्ट ऑडिओ-व्हिज्युअल क्लासरूममुळे केमिस्ट्री आणि बायोलॉजीच्या संकल्पना पाठ करण्याऐवजी नीट समजल्या. HSC बोर्ड आणि NCERT यांचा एकत्रित सराव केल्यामुळे परीक्षेत पूर्ण आत्मविश्वास होता.',
            authorName: 'भक्ती उरुणकर',
            role: '१२ वी विज्ञान विद्यार्थिनी · इचलकरंजी रोड',
            context: 'HSC + MHT-CET एकात्मिक बॅच',
            outcome: 'MHT-CET २०२६ मध्ये ९६.५३ पर्सेन्टाईल',
            category: 'student',
          },
          {
            id: 'sunita-deshmukh',
            quote:
              'माझ्या मुलीला ८ वीत गणितातील शाब्दिक उदाहरणे अवघड जायची. फाउंडेशन बॅचमधील संकल्पनाधारित शिक्षण व साप्ताहिक सराव पत्रकांमुळे एकाच वर्षात तिने वर्गात अव्वल क्रमांक मिळवला.',
            authorName: 'सुनीता देशमुख',
            role: 'पालक · इ. ९ वी फाउंडेशन विद्यार्थिनी',
            context: 'हातकणंगले तालुका · फाउंडेशन विभाग',
            outcome: 'गणिताचे गुण ६४% वरून ९१% पर्यंत सुधारले',
            category: 'parent',
          },
        ],
      },
      callbackModal: {
        title: 'मोफत कॉलबॅक विनंती',
        subtitle:
          'खालील माहिती भरा. कोरोची प्रवेश कक्षाकडून त्वरित प्रतिसादासाठी थेट व्हॉट्सॲपवर पाठवा.',
        closeLabel: 'चौकशी फॉर्म बंद करा',
        nameLabel: 'विद्यार्थ्याचे / पालकांचे नाव',
        namePlaceholder: 'उदा. आरव पाटील / सुनीता पाटील',
        gradeLabel: 'इयत्ता / अभ्यासक्रम निवडा',
        gradeOptions: [
          'इयत्ता ५ वी – ७ वी फाउंडेशन',
          'इयत्ता ८ वी – १० वी फाउंडेशन',
          'इयत्ता ११ वी विज्ञान (HSC + JEE / NEET / CET)',
          'इयत्ता १२ वी विज्ञान (HSC + JEE / NEET / CET)',
          'MHT-CET / JEE / NEET विशेष बॅच',
        ],
        phoneLabel: 'मोबाईल / व्हॉट्सॲप क्रमांक',
        phonePlaceholder: '१० अंकी मोबाईल क्रमांक (उदा. 9876543210)',
        timeLabel: 'संपर्कासाठी योग्य वेळ',
        timeOptions: [
          'सकाळ (७:०० AM – ११:०० AM)',
          'दुपार (११:०० AM – ३:०० PM)',
          'संध्याकाळ (३:०० PM – ६:०० PM)',
        ],
        notesLabel: 'इतर माहिती / प्रश्न (ऐच्छिक)',
        notesPlaceholder: 'उदा. ११ वी PCB बॅचच्या वेळेबद्दल माहिती हवी आहे',
        submitButton: 'व्हॉट्सॲपवर संदेश पाठवा',
        errors: {
          nameRequired: 'कृपया विद्यार्थ्याचे किंवा पालकांचे नाव प्रविष्ट करा (किमान २ अक्षरे).',
          gradeRequired: 'कृपया इयत्ता किंवा अभ्यासक्रम निवडा.',
          phoneInvalid: 'कृपया वैध १० अंकी भारतीय मोबाईल क्रमांक प्रविष्ट करा.',
          timeRequired: 'कृपया संपर्काची योग्य वेळ निवडा.',
        },
        success: {
          heading: 'व्हॉट्सॲप संदेश तयार आहे',
          description:
            'तुमची माहिती तपासली गेली आहे. खालील बटणावर क्लिक करून थेट व्हॉट्सॲपवर प्रवेश संदेश पाठवा.',
          whatsappDirectButton: 'आता व्हॉट्सॲपवर पाठवा',
          copySummaryButton: 'माहिती कॉपी करा',
          copiedSummaryLabel: 'कॉपी झाले!',
          newEnquiryButton: 'नवीन चौकशी नोंदवा',
        },
      },
      mobileBar: {
        callNow: 'आता कॉल करा',
        getDirections: 'दिशा पहा',
      },
      footer: {
        addressTitle: 'कॅम्पस पत्ता',
        timingsTitle: 'अकॅडमी वेळ',
        quickLinksTitle: 'द्रुत दुवे',
        monSatLabel: 'सोम – शनि',
        sunLabel: 'रविवार',
        copyright: 'विश्वभारती अकॅडमी, कोरोची. सर्व हक्क राखीव.',
      },
    },
  } satisfies Record<LanguageCode, TranslationBundle>,
};
