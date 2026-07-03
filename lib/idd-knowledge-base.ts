export const IDD_KNOWLEDGE_BASE = {
  waivers: {
    NOW: {
      name: "New Options Waiver",
      description:
        "The NOW waiver supports individuals with IDD who need fewer services. It covers day support, supported employment, community access, and personal support.",
      eligibility: [
        "Intellectual or developmental disability diagnosis",
        "Georgia resident",
        "Medicaid eligible",
        "Need for waiver services documented",
      ],
      services_covered: [
        "Day Support Services",
        "Supported Employment",
        "Community Access",
        "Personal Support",
        "Respite",
        "Transportation",
      ],
      how_to_apply:
        "Contact a DBHDD-approved support coordination agency in your county. They will help complete the application.",
      waitlist_note:
        "Apply as early as possible. The waitlist can be months to years depending on county and waiver type.",
    },
    COMP: {
      name: "Comprehensive Waiver",
      description:
        "The COMP waiver supports individuals who need more intensive services including residential support options.",
      eligibility: [
        "Intellectual or developmental disability diagnosis",
        "Georgia resident",
        "Medicaid eligible",
        "Need for comprehensive level of services",
      ],
      services_covered: [
        "Residential Support",
        "Day Support Services",
        "Supported Employment",
        "Community Access",
        "Personal Support",
        "Nursing",
        "Behavioral Support",
        "Respite",
      ],
    },
  },

  diagnoses: {
    autism_spectrum_disorder: {
      name: "Autism Spectrum Disorder",
      common_name: "Autism / ASD",
      description:
        "A developmental condition that affects communication, social interaction, and behavior. Every person with autism is unique.",
      day_program_considerations: [
        "Structured routines are very helpful",
        "Sensory sensitivities may affect participation",
        "Visual supports and schedules work well",
        "Transitions may need extra support",
      ],
      communication_tips: [
        "Use clear direct language",
        "Allow processing time",
        "Learn the individual's communication method",
        "AAC devices are common and effective",
      ],
      family_tips: [
        "Share what works at home with program staff",
        "Consistency between home and program helps",
      ],
    },
    intellectual_disability: {
      name: "Intellectual Disability",
      common_name: "ID",
      description:
        "Characterized by significant limitations in intellectual functioning and adaptive behavior. Affects learning, reasoning, and problem solving.",
      day_program_considerations: [
        "Break tasks into smaller steps",
        "Repetition builds skills over time",
        "Person-centered goals focus on individual strengths",
        "Community inclusion is a core value",
      ],
      communication_tips: [
        "Use simple clear language",
        "Check for understanding",
        "Visual supports help",
        "Honor choices and preferences",
      ],
      family_tips: [
        "ISP goals should reflect what matters to your family member",
        "Progress may be gradual and that is meaningful",
      ],
    },
    down_syndrome: {
      name: "Down Syndrome",
      common_name: "Down Syndrome / Trisomy 21",
      description:
        "A chromosomal condition caused by an extra chromosome 21. Every person with Down syndrome has their own personality and abilities.",
      day_program_considerations: [
        "Strong social motivation is common",
        "Music and movement activities are often enjoyed",
        "Community inclusion is very achievable",
      ],
      communication_tips: [
        "Clear speech and visual cues help",
        "Expressive language may lag behind comprehension",
        "Patience and encouragement",
      ],
      family_tips: [
        "Adults with Down syndrome can lead rich full lives",
        "Day programs support independence and community",
      ],
    },
    cerebral_palsy: {
      name: "Cerebral Palsy",
      common_name: "CP",
      description:
        "A group of conditions affecting movement and motor skills. Physical abilities vary widely.",
      day_program_considerations: [
        "Physical accessibility of facility matters",
        "Adaptive equipment may be needed",
        "AAC devices are common",
        "Never assume cognitive ability from physical presentation",
      ],
      communication_tips: [
        "Learn the individual's AAC system",
        "Allow time for responses",
        "Presume competence always",
      ],
      family_tips: [
        "Share equipment needs and positioning guidance with staff",
        "Adaptive technology opens many doors",
      ],
    },
    prader_willi_syndrome: {
      name: "Prader-Willi Syndrome",
      common_name: "PWS",
      description:
        "A complex genetic condition that affects appetite, growth, metabolism, and behavior. Food security is a critical safety concern.",
      day_program_considerations: [
        "Food access must be carefully managed at all times",
        "Structured routine is very important",
        "Behavioral support plan is typically needed",
        "Transitions can be difficult",
      ],
      communication_tips: [
        "Clear expectations and consistent responses",
        "Avoid power struggles around food",
        "Redirect with preferred activities",
      ],
      family_tips: [
        "Food safety protocols must be shared with all staff",
        "Consistency between home and program is critical",
      ],
    },
    angelman_syndrome: {
      name: "Angelman Syndrome",
      common_name: "AS",
      description:
        "A genetic condition causing intellectual disability, limited speech, seizures, and a happy excitable demeanor. Most individuals have limited or no verbal speech.",
      day_program_considerations: [
        "AAC communication is typically primary method",
        "Seizure protocols must be in place",
        "High energy and happy affect is typical",
        "Water activities are often enjoyed",
      ],
      communication_tips: [
        "Learn the individual's AAC system thoroughly",
        "Watch for gestures and eye gaze communication",
        "Respond to all communication attempts",
      ],
      family_tips: [
        "Share seizure protocol and history with staff",
        "Document what works for communication at home",
      ],
    },
  },

  transition: {
    timeline: [
      {
        timeframe: "12 months before graduation",
        actions: [
          "Request transition assessment from school",
          "Identify adult service interests",
          "Contact DBHDD to learn about eligibility",
          "Research support coordination agencies in your county",
        ],
      },
      {
        timeframe: "9 months before graduation",
        actions: [
          "Choose a support coordination agency",
          "Begin waiver application process",
          "Visit potential day programs",
          "Update ISP to include transition goals",
        ],
      },
      {
        timeframe: "6 months before graduation",
        actions: [
          "Confirm Medicaid eligibility",
          "Submit waiver application if not already done",
          "Finalize day program preference",
          "Discuss transportation options",
        ],
      },
      {
        timeframe: "3 months before graduation",
        actions: [
          "Complete day program intake paperwork",
          "Schedule orientation visit",
          "Arrange transportation",
          "Share medical and behavioral information with program",
        ],
      },
      {
        timeframe: "At graduation",
        actions: [
          "Ensure all school records are transferred",
          "Begin day program if funded",
          "Stay connected with support coordinator",
          "Be patient with the adjustment period",
        ],
      },
    ],
    common_questions: [
      {
        question: "How long is the waiver waitlist in Georgia?",
        answer:
          "Georgia waiver waitlists vary by county and waiver type. It can range from months to several years. Apply as early as possible, ideally before graduation.",
      },
      {
        question:
          "Can my loved one attend a day program while waiting for a waiver?",
        answer:
          "Some day programs accept private pay while families wait for waiver funding. Ask programs about their private pay options and whether they have a waiting list for waiver slots.",
      },
      {
        question: "What is a support coordinator?",
        answer:
          "A support coordinator helps individuals with IDD and their families navigate the DBHDD system, apply for waivers, and find services. They are funded by Medicaid and required for waiver services.",
      },
      {
        question: "What does a day program actually do?",
        answer:
          "Adult day programs provide structured activities, community access, skill building, and social connection for adults with IDD during daytime hours on weekdays. Each program is different so visiting before enrolling is important.",
      },
      {
        question: "What is the difference between NOW and COMP?",
        answer:
          "NOW (New Options Waiver) supports individuals who need fewer services and live at home or in the community. COMP (Comprehensive Waiver) supports individuals who need more intensive services including residential support. A support coordinator can help determine which fits your situation.",
      },
    ],
  },

  georgia_resources: {
    dbhdd: {
      name: "Georgia DBHDD",
      description:
        "Department of Behavioral Health and Developmental Disabilities. The state agency that oversees IDD services in Georgia.",
      website: "dbhdd.georgia.gov",
      phone: "404-657-2252",
    },
    arc_georgia: {
      name: "The Arc Georgia",
      description:
        "Advocacy organization for people with IDD and their families in Georgia.",
      website: "arcga.org",
    },
    gcdd: {
      name: "Georgia Council on Developmental Disabilities",
      description:
        "State council that advocates for policies that support people with developmental disabilities.",
      website: "gcdd.org",
    },
  },
};
