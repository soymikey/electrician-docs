export type PracticeQuestion = {
  id: string;
  number: number;
  section: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  sourcePdfPage?: number;
  answerSource?: string;
};

const fdnyF60Practice: PracticeQuestion[] = [
  {
    "id": "f60-001",
    "number": 1,
    "section": "General Practice",
    "prompt": "What primary hazard necessitates a fire watch during hot work?",
    "options": [
      "Accidental activation of sprinklers",
      "Loud equipment noises disrupting work",
      "Sparks igniting nearby combustibles",
      "Toxic fumes released during operations"
    ],
    "answerIndex": 2,
    "explanation": "Sparks and hot metal can ignite nearby combustibles, so the fire watch monitors exposed areas for ignition.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-002",
    "number": 2,
    "section": "General Practice",
    "prompt": "Who is responsible for designating the \"Responsible Person\" for hot work?",
    "options": [
      "The property owner where work occurs",
      "The Certificate of Fitness holder",
      "The Fire Department inspector",
      "The hot work equipment operator"
    ],
    "answerIndex": 0,
    "explanation": "The premises owner designates the Responsible Person for the hot work program.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-003",
    "number": 3,
    "section": "General Practice",
    "prompt": "What action is required if hot work is performed near sprinkler heads?",
    "options": [
      "Shut off the sprinkler system",
      "Remove the nearby sprinkler heads",
      "Notify the building manager only",
      "Shield heads with noncombustible barriers"
    ],
    "answerIndex": 3,
    "explanation": "Protect nearby sprinkler heads with a noncombustible barrier; do not remove heads or casually shut down the system.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-004",
    "number": 4,
    "section": "General Practice",
    "prompt": "What is the minimum distance required for cutting operations from combustibles?",
    "options": [
      "15 feet without shielding",
      "35 feet without shielding",
      "25 feet without shielding",
      "50 feet without shielding"
    ],
    "answerIndex": 1,
    "explanation": "Cutting and welding must be kept at least 35 feet from combustibles unless adequately shielded.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-005",
    "number": 5,
    "section": "General Practice",
    "prompt": "When must an F-60 fire guard be present for torch operations?",
    "options": [
      "Only when using LPG torches",
      "Only during rooftop operations",
      "At specific sites like construction",
      "Only at residential occupancies"
    ],
    "answerIndex": 2,
    "explanation": "F-60 is required at FDNY-designated locations, including specified construction, rooftop, and citywide-permit torch operations.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-006",
    "number": 6,
    "section": "General Practice",
    "prompt": "Which FDNY Certificate of Fitness is required for fire guards at construction sites?",
    "options": [
      "F-60 for torch fire watch",
      "S-60 for watchperson duty",
      "G-60 for torch operations",
      "F-01 for impairment duty"
    ],
    "answerIndex": 0,
    "explanation": "F-60 is the fire guard certificate for required torch fire watch; G-60 covers torch operators.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-007",
    "number": 7,
    "section": "General Practice",
    "prompt": "What does the acronym P.A.S.S. stand for in fire extinguisher operation?",
    "options": [
      "Point, Activate, Sweep, Secure",
      "Prepare, Alert, Suppress, Stop",
      "Pull, Aim, Squeeze, Sweep",
      "Pass, Assist, Spray, Smother"
    ],
    "answerIndex": 2,
    "explanation": "P.A.S.S. means Pull, Aim, Squeeze, Sweep.",
    "sourcePdfPage": 4,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-008",
    "number": 8,
    "section": "General Practice",
    "prompt": "How long must a fire watch continue after hot work concludes?",
    "options": [
      "For exactly 15 minutes",
      "Until the area feels cool",
      "For at least one hour",
      "For a minimum of 30 minutes"
    ],
    "answerIndex": 3,
    "explanation": "The fire watch continues for at least 30 minutes after hot work; the required period may be extended.",
    "sourcePdfPage": 5,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-009",
    "number": 9,
    "section": "General Practice",
    "prompt": "What action must be taken if combustibles cannot be moved 35 feet away?",
    "options": [
      "Proceed with extra caution",
      "Shield or cover the combustibles",
      "Use a lower temperature torch",
      "Wet down the entire work area"
    ],
    "answerIndex": 1,
    "explanation": "If combustibles cannot be moved, shield them so sparks, slag, and heat cannot ignite them.",
    "sourcePdfPage": 5,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-010",
    "number": 10,
    "section": "General Practice",
    "prompt": "Which type of fire involves flammable liquids like gasoline or oil?",
    "options": [
      "Class A fires",
      "Class C fires",
      "Class D fires",
      "Class B fires"
    ],
    "answerIndex": 3,
    "explanation": "Class B fires involve flammable liquids such as gasoline and oil.",
    "sourcePdfPage": 5,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-011",
    "number": 11,
    "section": "General Practice",
    "prompt": "What rating must a portable fire extinguisher have for most hot work areas?",
    "options": [
      "Minimum 1-A:10-B:C rating",
      "Minimum 3-A:40-B:C rating",
      "Minimum 2-A:20-B:C rating",
      "Minimum 4-A:60-B:C rating"
    ],
    "answerIndex": 2,
    "explanation": "Most hot-work areas require at least a 2-A:20-B:C extinguisher; roofing operations have a higher minimum.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-012",
    "number": 12,
    "section": "General Practice",
    "prompt": "What is the primary purpose of a Fire Guard during torch operations?",
    "options": [
      "Operating the torch equipment",
      "Watching for and controlling fire hazards",
      "Supervising the responsible person",
      "Inspecting gas cylinder conditions"
    ],
    "answerIndex": 1,
    "explanation": "The Fire Guard watches for and controls fire hazards during torch operations.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-013",
    "number": 13,
    "section": "General Practice",
    "prompt": "How often must the Responsible Person inspect the hot work area?",
    "options": [
      "Once before work starts only",
      "Every hour during operations",
      "Only when requested by FDNY",
      "Before work and once per day"
    ],
    "answerIndex": 3,
    "explanation": "The Responsible Person checks before authorization and at least once daily while the authorization is active.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-014",
    "number": 14,
    "section": "General Practice",
    "prompt": "Who is qualified to perform the annual inspection of portable fire extinguishers?",
    "options": [
      "The F-60 Fire Guard on site",
      "The Responsible Person for hot work",
      "A W-96 Certificate holder",
      "An FDNY inspector during checks"
    ],
    "answerIndex": 2,
    "explanation": "A W-96 Certificate holder from an FDNY-approved company performs the annual extinguisher inspection.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-015",
    "number": 15,
    "section": "General Practice",
    "prompt": "What immediate action should be taken if a lithium-ion battery overheats?",
    "options": [
      "Pour water on the battery",
      "Cover it with a blanket",
      "Place it in a metal container",
      "Stop using/charging and call 911"
    ],
    "answerIndex": 3,
    "explanation": "If a lithium-ion battery overheats or changes, stop using or charging it and call 911.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-016",
    "number": 16,
    "section": "General Practice",
    "prompt": "Which document must be issued by the Responsible Person before hot work begins?",
    "options": [
      "FDNY Citywide Permit",
      "Certificate of Fitness F-60",
      "Hot Work Authorization",
      "Building Department Work Permit"
    ],
    "answerIndex": 2,
    "explanation": "The Responsible Person issues the Hot Work Authorization before work begins; it is not an FDNY permit.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-017",
    "number": 17,
    "section": "General Practice",
    "prompt": "How should leaks in gas piping or equipment be tested?",
    "options": [
      "Using a lit match carefully",
      "Using an open torch flame",
      "Using leak detection spray",
      "Using soapy water solution"
    ],
    "answerIndex": 3,
    "explanation": "Use a soapy-water solution to check gas piping for leaks.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-018",
    "number": 18,
    "section": "General Practice",
    "prompt": "It is unlawful to conduct welding operations resting on what?",
    "options": [
      "Wooden support structures",
      "Compressed gas containers",
      "Noncombustible flooring materials",
      "Fire-resistive tarpaulins"
    ],
    "answerIndex": 1,
    "explanation": "Welding or cutting while resting on a compressed gas container is unlawful.",
    "sourcePdfPage": 6,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-019",
    "number": 19,
    "section": "General Practice",
    "prompt": "What must be readily accessible within 30 feet of hot work?",
    "options": [
      "A charged fire hose line",
      "A spare gas cylinder",
      "A portable fire extinguisher",
      "A first aid kit"
    ],
    "answerIndex": 2,
    "explanation": "A portable fire extinguisher must be readily accessible within 30 feet of the hot-work location.",
    "sourcePdfPage": 7,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-020",
    "number": 20,
    "section": "General Practice",
    "prompt": "What information is confirmed by scanning the QR code on a PFE tag?",
    "options": [
      "The extinguisher's pressure level",
      "The date of the last monthly check",
      "Instructions for extinguisher use",
      "The FDNY approved company list"
    ],
    "answerIndex": 3,
    "explanation": "The QR code on the PFE tag should lead to the FDNY-approved company list.",
    "sourcePdfPage": 7,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-021",
    "number": 21,
    "section": "General Practice",
    "prompt": "What type of permit is needed for hot work lasting longer than 30 days at one location?",
    "options": [
      "Citywide permit only",
      "Transportation permit",
      "Site-specific permit",
      "Hot Work Authorization"
    ],
    "answerIndex": 2,
    "explanation": "Hot work lasting more than 30 days at one location needs a site-specific permit.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-022",
    "number": 22,
    "section": "General Practice",
    "prompt": "What material is considered a Class A combustible?",
    "options": [
      "Magnesium shavings",
      "Gasoline fuel",
      "Electrical wiring",
      "Wood and paper"
    ],
    "answerIndex": 3,
    "explanation": "Wood and paper are Class A combustibles.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-023",
    "number": 23,
    "section": "General Practice",
    "prompt": "A fire watch involves continuous surveillance for what purpose?",
    "options": [
      "Preventing unauthorized personnel entry",
      "Monitoring equipment noise levels",
      "Identifying hazards and detecting fire",
      "Documenting work progress speeds"
    ],
    "answerIndex": 2,
    "explanation": "A fire watch continuously looks for hazards and early signs of fire.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-024",
    "number": 24,
    "section": "General Practice",
    "prompt": "How must oxygen cylinders and fittings be kept?",
    "options": [
      "Covered with protective cloths",
      "Stored horizontally on racks",
      "Painted bright safety yellow",
      "Free from oil or grease"
    ],
    "answerIndex": 3,
    "explanation": "Oxygen equipment must be kept free of oil and grease.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-025",
    "number": 25,
    "section": "General Practice",
    "prompt": "Can an F-60 Certificate holder serve as a fire guard for impairment?",
    "options": [
      "Yes, under direct supervision",
      "No, an F-01 COF is required",
      "Yes, if holding a G-60 also",
      "No, only S-60 holders can"
    ],
    "answerIndex": 1,
    "explanation": "F-60 does not cover impairment fire watch; F-01 is required for that duty.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-026",
    "number": 26,
    "section": "General Practice",
    "prompt": "What is required if hot work sparks might fall to lower levels?",
    "options": [
      "Stop work immediately permanently",
      "Increase torch operating pressure",
      "Use water spray constantly",
      "Add fire watch on lower levels"
    ],
    "answerIndex": 3,
    "explanation": "If sparks may fall to lower levels, provide fire watch in affected lower areas when required.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-027",
    "number": 27,
    "section": "General Practice",
    "prompt": "What precaution is needed for automatic fire detection systems during hot work?",
    "options": [
      "Increase system sensitivity levels",
      "Test detectors with smoke frequently",
      "Disable the entire alarm system",
      "Take measures to prevent false alarms"
    ],
    "answerIndex": 3,
    "explanation": "Take approved precautions to prevent hot work from causing false alarms.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-028",
    "number": 28,
    "section": "General Practice",
    "prompt": "When should torch valves be completely shut off?",
    "options": [
      "Every 15 minutes during work",
      "Only at the end of shift",
      "If work stops for 1 hour or more",
      "When changing gas cylinders"
    ],
    "answerIndex": 2,
    "explanation": "If work stops for one hour or more, close torch valves and shut off the gas supply.",
    "sourcePdfPage": 8,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-029",
    "number": 29,
    "section": "General Practice",
    "prompt": "Are fire extinguishers effective against lithium-ion battery fires?",
    "options": [
      "Yes, dry chemical works well",
      "Yes, water extinguishers work",
      "Only foam can work effectively",
      "No, extinguishers are not effective"
    ],
    "answerIndex": 3,
    "explanation": "Standard portable extinguishers are not effective at stopping lithium-ion battery thermal runaway.",
    "sourcePdfPage": 9,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-030",
    "number": 30,
    "section": "General Practice",
    "prompt": "Where should the PFE monthly \"quick check\" record be kept?",
    "options": [
      "In the main office files",
      "With the Responsible Person only",
      "On the back of the PFE tag",
      "Emailed to the FDNY monthly"
    ],
    "answerIndex": 2,
    "explanation": "The monthly quick-check record is kept on the back of the PFE tag or in an approved permanent electronic record.",
    "sourcePdfPage": 9,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-031",
    "number": 31,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "Who designates the Responsible Person for hot work activities?",
    "options": [
      "The Fire Department representative",
      "The owner of the premises",
      "The hot work operator C.O.F holder",
      "The building safety manager"
    ],
    "answerIndex": 1,
    "explanation": "The owner of the premises designates the Responsible Person.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-032",
    "number": 32,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What is the primary duty of the Responsible Person regarding hot work?",
    "options": [
      "Operating the cutting torch",
      "Conducting the fire watch",
      "Transporting gas cylinders",
      "Authorizing the performance of hot work"
    ],
    "answerIndex": 3,
    "explanation": "The Responsible Person authorizes hot work and ensures it follows the permit and fire-safety requirements.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-033",
    "number": 33,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What training must the Responsible Person possess?",
    "options": [
      "Advanced first aid certification",
      "Operation of welding equipment",
      "Training in fire safety hazards",
      "Hazardous materials handling"
    ],
    "answerIndex": 2,
    "explanation": "The Responsible Person must be trained in hot-work fire hazards and ways to reduce them.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-034",
    "number": 34,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What must the Responsible Person ensure about the hot work site?",
    "options": [
      "Proper ventilation is present",
      "Adequate lighting exists",
      "Noise levels are acceptable",
      "It is a fire safe area"
    ],
    "answerIndex": 3,
    "explanation": "The Responsible Person must ensure the site is fire safe before authorizing work.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-035",
    "number": 35,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "When must the Responsible Person conduct the pre-hot work check?",
    "options": [
      "Only after work is completed",
      "Before authorizing and daily",
      "Once a week before work starts",
      "Only if requested by the fire guard"
    ],
    "answerIndex": 1,
    "explanation": "The check is done before authorization and at least once each day while the authorization is active.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-036",
    "number": 36,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "How long must pre-hot work check reports be kept at the site after work?",
    "options": [
      "For at least 12 hours",
      "For at least 24 hours",
      "For at least one week",
      "For a minimum of 48 hours"
    ],
    "answerIndex": 3,
    "explanation": "Keep the pre-hot-work check report on site for at least 48 hours after work is complete.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-037",
    "number": 37,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What document is issued by the Responsible Person to allow hot work?",
    "options": [
      "FDNY Site-Specific Permit",
      "Certificate of Occupancy",
      "Hot Work Authorization",
      "Building Department Approval"
    ],
    "answerIndex": 2,
    "explanation": "The Responsible Person issues the Hot Work Authorization.",
    "sourcePdfPage": 10,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-038",
    "number": 38,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "The pre-hot work check ensures the area is clear of what?",
    "options": [
      "Unnecessary personnel nearby",
      "Standing water puddles",
      "Trip hazards like cables",
      "Combustibles and flammable solids"
    ],
    "answerIndex": 3,
    "explanation": "The pre-check confirms that combustibles and flammable solids are cleared or protected.",
    "sourcePdfPage": 11,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-039",
    "number": 39,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What does the pre-hot work check verify about equipment?",
    "options": [
      "It has the latest software",
      "It is in good working order",
      "It is clean and polished",
      "It is the newest model"
    ],
    "answerIndex": 1,
    "explanation": "The pre-check verifies that hot-work equipment is in good working order.",
    "sourcePdfPage": 11,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-040",
    "number": 40,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "The check verifies that floor openings near hot work are what?",
    "options": [
      "Clearly marked with tape",
      "Used for ventilation flow",
      "Documented in the site log",
      "Protected to stop sparks"
    ],
    "answerIndex": 3,
    "explanation": "Protect floor openings so sparks or slag cannot pass through.",
    "sourcePdfPage": 11,
    "answerSource": "Practice PDF answer key"
  },
  {
    "id": "f60-041",
    "number": 41,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "The pre-check ensures what about fire extinguishers and hoses?",
    "options": [
      "They are newly purchased items",
      "They are painted safety red",
      "They are operable and available",
      "They have instruction manuals"
    ],
    "answerIndex": 2,
    "explanation": "Fire extinguishers and required hoses must be operable and available before work starts.",
    "sourcePdfPage": 12,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-042",
    "number": 42,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "What must be verified about fire watch personnel during the check?",
    "options": [
      "They have communication devices",
      "They have completed first aid",
      "They wear high-visibility vests",
      "They are properly assigned if required"
    ],
    "answerIndex": 3,
    "explanation": "The pre-check confirms that fire-watch personnel are assigned where required.",
    "sourcePdfPage": 12,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-043",
    "number": 43,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "How soon before work must the premises owner be notified in writing (citywide permit)?",
    "options": [
      "At least 12 hours before",
      "At least 48 hours before",
      "At least 24 hours before",
      "At least 72 hours before"
    ],
    "answerIndex": 1,
    "explanation": "For a citywide permit, the premises owner must receive written notice at least 48 hours before work.",
    "sourcePdfPage": 12,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-044",
    "number": 44,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "Who must the Responsible Person notify before starting hot work with a citywide permit?",
    "options": [
      "The local firehouse crew",
      "The insurance company agent",
      "The building occupants nearby",
      "The premises owner in writing"
    ],
    "answerIndex": 3,
    "explanation": "The Responsible Person gives the premises owner written notice before citywide-permit hot work.",
    "sourcePdfPage": 12,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-045",
    "number": 45,
    "section": "Responsible Person and Pre-Hot Work Check",
    "prompt": "The Responsible Person monitors the work periodically to ensure what?",
    "options": [
      "Work progresses on schedule",
      "Operators take regular breaks",
      "No fire safety hazards exist",
      "Equipment is used efficiently"
    ],
    "answerIndex": 2,
    "explanation": "Periodic monitoring checks that hot-work conditions remain free of fire hazards.",
    "sourcePdfPage": 12,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-046",
    "number": 46,
    "section": "Fire Safety Requirements",
    "prompt": "When can an ignited torch be left unattended?",
    "options": [
      "For short breaks under 5 minutes",
      "If placed in a secure holder",
      "If the fire guard is watching",
      "Never, it must not be left unattended"
    ],
    "answerIndex": 3,
    "explanation": "An ignited torch must never be left unattended.",
    "sourcePdfPage": 13,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-047",
    "number": 47,
    "section": "Fire Safety Requirements",
    "prompt": "How many torches is one person allowed to operate simultaneously?",
    "options": [
      "As many as safely possible",
      "Two torches if experienced",
      "Only one torch at a time",
      "Three with assistant help"
    ],
    "answerIndex": 2,
    "explanation": "One person may operate only one torch at a time.",
    "sourcePdfPage": 13,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-048",
    "number": 48,
    "section": "Fire Safety Requirements",
    "prompt": "Misusing torch equipment, like for stunts, could result in what?",
    "options": [
      "Faster completion of the job",
      "Increased operator skill levels",
      "Serious or fatal injuries",
      "Minor equipment surface damage"
    ],
    "answerIndex": 2,
    "explanation": "Misusing torch equipment can cause serious or fatal injuries.",
    "sourcePdfPage": 13,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-049",
    "number": 49,
    "section": "Fire Safety Requirements",
    "prompt": "For what purpose should torch equipment be used?",
    "options": [
      "Heating food during lunch breaks",
      "Only for intended cutting/welding",
      "Performing tricks or stunts safely",
      "Thawing frozen non-pipe items"
    ],
    "answerIndex": 1,
    "explanation": "Use torch equipment only for its intended work.",
    "sourcePdfPage": 13,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-050",
    "number": 50,
    "section": "Fire Safety Requirements",
    "prompt": "How should oxygen containers and apparatus NOT be handled?",
    "options": [
      "With clean, dry leather gloves",
      "Using mechanical lifting aids",
      "Storing them in upright position",
      "With oily hands or greasy tools"
    ],
    "answerIndex": 3,
    "explanation": "Oil or grease on oxygen equipment can ignite violently; keep hands and tools clean.",
    "sourcePdfPage": 13,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-051",
    "number": 51,
    "section": "Fire Safety Requirements",
    "prompt": "What must be kept free from oil or grease on oxygen systems?",
    "options": [
      "Only the cylinder body exterior",
      "Valves, regulators, hoses, fittings",
      "Only the pressure regulator gauge",
      "The torch handle gripping area"
    ],
    "answerIndex": 1,
    "explanation": "Valves, regulators, hoses, and fittings must be free of oil and grease.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-052",
    "number": 52,
    "section": "Fire Safety Requirements",
    "prompt": "What allows for immediate gas shutoff in an emergency?",
    "options": [
      "Keeping valves partially closed",
      "Using automatic shutoff sensors",
      "Storing cylinders far from work",
      "Having valves accessible to operator/guard"
    ],
    "answerIndex": 3,
    "explanation": "Keep cylinder valves accessible so the operator or fire guard can shut off gas immediately.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-053",
    "number": 53,
    "section": "Fire Safety Requirements",
    "prompt": "Where must oxygen and fuel gas containers be located relative to hot work?",
    "options": [
      "Immediately adjacent for quick access",
      "Within 10 feet for efficiency",
      "Sufficient distance to protect from heat/sparks",
      "On a level below the work area"
    ],
    "answerIndex": 2,
    "explanation": "Place gas containers far enough from the work to protect them from heat, sparks, and slag.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-054",
    "number": 54,
    "section": "Fire Safety Requirements",
    "prompt": "Is welding permitted while resting materials on gas cylinders?",
    "options": [
      "Yes, if cylinders are secured",
      "No, it is unlawful practice",
      "Yes, if materials are light",
      "No, unless operator is certified"
    ],
    "answerIndex": 1,
    "explanation": "Do not weld or cut while materials rest on compressed gas containers.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-055",
    "number": 55,
    "section": "Fire Safety Requirements",
    "prompt": "What action is required if hot work stops for 1 hour or more?",
    "options": [
      "Reduce the torch flame setting",
      "Disconnect hoses from cylinders",
      "Cool the torch tip with water",
      "Close torch valve and shut off gas supply"
    ],
    "answerIndex": 3,
    "explanation": "If work stops for an hour or more, close the torch valve and shut off the gas supply.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-056",
    "number": 56,
    "section": "Fire Safety Requirements",
    "prompt": "How must suspected leaks in gas piping be tested?",
    "options": [
      "Using an open torch flame",
      "Listening for hissing sounds",
      "Smelling for gas odor presence",
      "Using soapy water solution"
    ],
    "answerIndex": 3,
    "explanation": "Check suspected gas leaks with soapy water, never with a flame.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-057",
    "number": 57,
    "section": "Fire Safety Requirements",
    "prompt": "Using a flame to test piping systems for leaks is what?",
    "options": [
      "Recommended for quick detection",
      "Allowed only by G-60 holders",
      "Unlawful and prohibited",
      "Acceptable if done carefully"
    ],
    "answerIndex": 2,
    "explanation": "Using a flame to test for leaks is prohibited.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-058",
    "number": 58,
    "section": "Fire Safety Requirements",
    "prompt": "What type of surface should floors have in designated hot work areas?",
    "options": [
      "Thick wooden plank flooring",
      "Rubberized safety matting covers",
      "Carpeted for noise reduction",
      "Noncombustible surface materials"
    ],
    "answerIndex": 3,
    "explanation": "Designated hot-work areas need noncombustible floor surfaces.",
    "sourcePdfPage": 14,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-059",
    "number": 59,
    "section": "Fire Safety Requirements",
    "prompt": "How far must cutting or welding be from combustibles unless shielded?",
    "options": [
      "At least 15 feet away",
      "At least 25 feet away",
      "At least 35 feet away",
      "At least 50 feet away"
    ],
    "answerIndex": 2,
    "explanation": "Cutting and welding require 35 feet of clearance from combustibles unless shielded.",
    "sourcePdfPage": 15,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-060",
    "number": 60,
    "section": "Fire Safety Requirements",
    "prompt": "What are examples of combustible materials mentioned?",
    "options": [
      "Steel beams and metal pipes",
      "Paper, wood shavings, fabric",
      "Concrete blocks and bricks",
      "Glass panels and ceramic tiles"
    ],
    "answerIndex": 1,
    "explanation": "Paper, wood shavings, and fabric are combustible materials.",
    "sourcePdfPage": 15,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-061",
    "number": 61,
    "section": "Fire Safety Requirements",
    "prompt": "What should be done with combustible waste in hot work areas?",
    "options": [
      "Pile it neatly in a corner",
      "Cover it with welding blankets",
      "Use it to absorb spills nearby",
      "Prevent accumulation, remove regularly"
    ],
    "answerIndex": 3,
    "explanation": "Remove combustible waste regularly so it cannot accumulate near hot work.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-062",
    "number": 62,
    "section": "Fire Safety Requirements",
    "prompt": "How far must other hot work (not cutting/welding) be from combustibles unless shielded?",
    "options": [
      "At least 10 feet away",
      "At least 25 feet away",
      "At least 15 feet away",
      "At least 35 feet away"
    ],
    "answerIndex": 1,
    "explanation": "Other hot work, apart from cutting or welding, needs 25 feet of clearance unless shielded.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-063",
    "number": 63,
    "section": "Fire Safety Requirements",
    "prompt": "Ducts and conveyor systems that might carry sparks must be what?",
    "options": [
      "Kept running to clear sparks",
      "Oiled frequently for smooth running",
      "Shielded or shut down",
      "Cleaned after hot work finishes"
    ],
    "answerIndex": 2,
    "explanation": "Shield or shut down ducts and conveyors that could carry sparks.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-064",
    "number": 64,
    "section": "Fire Safety Requirements",
    "prompt": "If combustibles cannot be moved, what must be done to openings/cracks within 35 feet?",
    "options": [
      "Leave them open for ventilation",
      "Mark them with warning tape",
      "Fill them loosely with paper",
      "Tightly cover or shield them"
    ],
    "answerIndex": 3,
    "explanation": "Tightly cover or shield nearby openings and cracks to stop sparks and slag.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-065",
    "number": 65,
    "section": "Fire Safety Requirements",
    "prompt": "Hot work is prohibited on containers that held flammable materials until what?",
    "options": [
      "The container has cooled down",
      "Thoroughly cleaned and purged",
      "The container is filled with water",
      "Inspected by the fire guard"
    ],
    "answerIndex": 1,
    "explanation": "Clean and purge containers that held flammable materials before hot work.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-066",
    "number": 66,
    "section": "Fire Safety Requirements",
    "prompt": "If hot work is near walls or ceilings, what must be prevented?",
    "options": [
      "Discoloration of the surface finish",
      "Noise transmission to other areas",
      "Vibration damage to structure",
      "Ignition of combustibles on other side"
    ],
    "answerIndex": 3,
    "explanation": "Prevent combustibles on the other side of walls, ceilings, or partitions from igniting.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-067",
    "number": 67,
    "section": "Fire Safety Requirements",
    "prompt": "How must partitions be connected to the floor in fixed hot work areas?",
    "options": [
      "Leaving a small gap for airflow",
      "Using temporary adhesive tape",
      "Secured with no gap present",
      "Bolted only at the top edge"
    ],
    "answerIndex": 2,
    "explanation": "Fixed hot-work partitions must be secured to the floor with no gaps.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-068",
    "number": 68,
    "section": "Fire Safety Requirements",
    "prompt": "Partitions separating hot work areas must be of what construction?",
    "options": [
      "Heavy-duty plastic sheeting type",
      "Fire-retardant treated wood type",
      "Standard drywall partition type",
      "Noncombustible construction type"
    ],
    "answerIndex": 3,
    "explanation": "Partitions separating hot-work areas must be noncombustible.",
    "sourcePdfPage": 16,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-069",
    "number": 69,
    "section": "Fire Safety Requirements",
    "prompt": "Partitions used for hot work must prevent the passage of what?",
    "options": [
      "Only visible light flashes",
      "Sparks, slag, and heat",
      "Only loud operational noises",
      "Personnel without permission"
    ],
    "answerIndex": 1,
    "explanation": "Hot-work partitions must stop sparks, slag, and heat from passing through.",
    "sourcePdfPage": 17,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-070",
    "number": 70,
    "section": "Fire Safety Requirements",
    "prompt": "When must visible hazard identification signs be posted for hot work?",
    "options": [
      "Only if work lasts over 8 hours",
      "Only for exterior hot work jobs",
      "If using LPG gas torches",
      "If area is accessible to non-operators"
    ],
    "answerIndex": 3,
    "explanation": "Post visible hazard signs when people other than the operators can access the work area.",
    "sourcePdfPage": 17,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-071",
    "number": 71,
    "section": "Fire Safety Requirements",
    "prompt": "What is the purpose of posting hot work warning signs?",
    "options": [
      "To advertise the work being done",
      "To warn others before entering area",
      "To meet insurance requirements",
      "To designate break locations"
    ],
    "answerIndex": 1,
    "explanation": "Warning signs alert people to the hot-work hazard before they enter.",
    "sourcePdfPage": 18,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-072",
    "number": 72,
    "section": "Fire Safety Requirements",
    "prompt": "Where should hot work warning signs be posted?",
    "options": [
      "At the main building entrance",
      "Inside the operator's toolbox",
      "On the gas cylinders used",
      "In a conspicuous location"
    ],
    "answerIndex": 3,
    "explanation": "Post signs where they are conspicuous and easy to see.",
    "sourcePdfPage": 18,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-073",
    "number": 73,
    "section": "Fire Safety Requirements",
    "prompt": "What must be done with the hot work authorization upon completion of work for the day?",
    "options": [
      "Discard it in the trash bin",
      "Return it to the responsible person",
      "Keep it with the fire guard",
      "Mail it to the FDNY office"
    ],
    "answerIndex": 1,
    "explanation": "Return the completed day's Hot Work Authorization to the Responsible Person.",
    "sourcePdfPage": 18,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-074",
    "number": 74,
    "section": "Fire Safety Requirements",
    "prompt": "What documents should the fire guard keep readily available?",
    "options": [
      "Equipment maintenance logs",
      "Operator's training certificates",
      "Building blueprints nearby",
      "FDNY permit and authorization"
    ],
    "answerIndex": 3,
    "explanation": "Keep copies of the FDNY permit and Hot Work Authorization available.",
    "sourcePdfPage": 18,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-075",
    "number": 75,
    "section": "Fire Safety Requirements",
    "prompt": "The returned hot work authorization is filed with what?",
    "options": [
      "The employee personnel record",
      "The project completion report",
      "The original FDNY permit",
      "The equipment rental agreement"
    ],
    "answerIndex": 2,
    "explanation": "File completed authorizations with the original FDNY permit.",
    "sourcePdfPage": 18,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-076",
    "number": 76,
    "section": "Fire Watch Requirements",
    "prompt": "When must a fire watch be maintained?",
    "options": [
      "Only during welding operations",
      "During any hot work operation",
      "Only when using flammable gas",
      "During breaks in hot work"
    ],
    "answerIndex": 1,
    "explanation": "A fire watch is required during every hot-work operation.",
    "sourcePdfPage": 19,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-077",
    "number": 77,
    "section": "Fire Watch Requirements",
    "prompt": "What area must the fire watch personnel observe?",
    "options": [
      "Only the torch operator's actions",
      "Only the gas cylinder area",
      "The exits and escape routes",
      "The entire hot work area"
    ],
    "answerIndex": 3,
    "explanation": "Fire-watch personnel observe the entire hot-work area and exposed areas.",
    "sourcePdfPage": 19,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-078",
    "number": 78,
    "section": "Fire Watch Requirements",
    "prompt": "Can persons performing fire watch have other duties simultaneously?",
    "options": [
      "Yes, if they are minor tasks",
      "No, they shall not have other duties",
      "Yes, if approved by supervisor",
      "No, unless work area is small"
    ],
    "answerIndex": 1,
    "explanation": "Fire-watch personnel cannot take on other duties while watching for fire.",
    "sourcePdfPage": 19,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-079",
    "number": 79,
    "section": "Fire Watch Requirements",
    "prompt": "When are additional fire watch personnel required?",
    "options": [
      "If work lasts more than 4 hours",
      "If using more than one torch",
      "If working above the ground floor",
      "If exposures are not observable by one person"
    ],
    "answerIndex": 3,
    "explanation": "Add fire-watch personnel when one person cannot observe all exposed areas.",
    "sourcePdfPage": 19,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-080",
    "number": 80,
    "section": "Fire Watch Requirements",
    "prompt": "What is the primary responsibility of persons conducting a fire watch?",
    "options": [
      "Assisting the torch operator",
      "Documenting start and stop times",
      "Keeping constant watch for fires",
      "Checking operator certifications"
    ],
    "answerIndex": 2,
    "explanation": "The fire-watch duty is constant observation for fire and hazards.",
    "sourcePdfPage": 19,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-081",
    "number": 81,
    "section": "Fire Watch Requirements",
    "prompt": "How close must the required fire extinguisher be to the hot work area?",
    "options": [
      "Within 10 feet travel distance",
      "Within 30 feet travel distance",
      "Within 20 feet travel distance",
      "Within 50 feet travel distance"
    ],
    "answerIndex": 1,
    "explanation": "Keep the required extinguisher within a 30-foot travel distance.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-082",
    "number": 82,
    "section": "Fire Watch Requirements",
    "prompt": "If fire hoses are required, what condition must they be in?",
    "options": [
      "Coiled neatly on a rack nearby",
      "Inspected within the last year",
      "Long enough to reach exit doors",
      "Connected, charged, ready for operation"
    ],
    "answerIndex": 3,
    "explanation": "When required, fire hoses must be connected, charged with water, and ready to operate.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-083",
    "number": 83,
    "section": "Fire Watch Requirements",
    "prompt": "What is the minimum rating for the portable fire extinguisher required during hot work?",
    "options": [
      "1-A:10-B:C rating minimum",
      "3-A:40-B:C rating minimum",
      "2-A:20-B:C rating minimum",
      "4-A:60-B:C rating minimum"
    ],
    "answerIndex": 2,
    "explanation": "The usual minimum extinguisher rating for hot work is 2-A:20-B:C.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-084",
    "number": 84,
    "section": "Fire Watch Requirements",
    "prompt": "What is a Fire Guard specifically defined as?",
    "options": [
      "Any worker watching for fire",
      "The Responsible Person designee",
      "An FDNY fire inspector unit",
      "A person holding a C of F for fire watch"
    ],
    "answerIndex": 3,
    "explanation": "A Fire Guard is a person holding the Certificate of Fitness required for the fire-watch duty.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-085",
    "number": 85,
    "section": "Fire Watch Requirements",
    "prompt": "Fire watch for torch operations on any rooftop must be done by whom?",
    "options": [
      "The roofing company foreman",
      "At least one F-60 fire guard",
      "The building security personnel",
      "Any worker present on roof"
    ],
    "answerIndex": 3,
    "explanation": "Torch operations on any rooftop require at least one F-60 Fire Guard.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-086",
    "number": 86,
    "section": "Fire Watch Requirements",
    "prompt": "The fire watch for torch operations at construction sites must be conducted by whom?",
    "options": [
      "Any trained site employee",
      "The site safety manager only",
      "The torch operator himself",
      "At least one F-60 fire guard"
    ],
    "answerIndex": 3,
    "explanation": "At construction sites, the required torch fire watch is performed by an F-60 Fire Guard.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-087",
    "number": 87,
    "section": "Fire Watch Requirements",
    "prompt": "Does every individual maintaining a fire watch need an F-60 certificate?",
    "options": [
      "Yes, all fire watch requires F-60",
      "No, not all require an F-60 C of F",
      "Yes, unless supervised directly",
      "No, only if using flammable gas"
    ],
    "answerIndex": 1,
    "explanation": "Not every fire watch needs F-60; the certificate is required at designated locations and operations.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-088",
    "number": 88,
    "section": "Fire Watch Requirements",
    "prompt": "Torch operations conducted by a citywide permit holder require fire watch by whom?",
    "options": [
      "The permit holder's supervisor",
      "The building maintenance staff",
      "A designated Responsible Person",
      "At least one F-60 fire guard"
    ],
    "answerIndex": 3,
    "explanation": "Torch operations under a citywide permit require an F-60 Fire Guard.",
    "sourcePdfPage": 20,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-089",
    "number": 89,
    "section": "Fire Watch Requirements",
    "prompt": "What must the F-60 Certificate holder keep available for inspection?",
    "options": [
      "Their driver's license ID",
      "Their Certificate of Fitness",
      "The hot work equipment manual",
      "A copy of the building C of O"
    ],
    "answerIndex": 1,
    "explanation": "Keep the F-60 Certificate of Fitness available for inspection.",
    "sourcePdfPage": 21,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-090",
    "number": 90,
    "section": "Fire Watch Requirements",
    "prompt": "An F-60 fire guard is trained and responsible for maintaining what?",
    "options": [
      "Equipment maintenance schedule",
      "Site access control logs",
      "Emergency evacuation plans",
      "A fire watch and fire safety duties"
    ],
    "answerIndex": 3,
    "explanation": "An F-60 holder maintains the fire watch and performs required fire-safety duties.",
    "sourcePdfPage": 21,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-091",
    "number": 91,
    "section": "Fire Watch Requirements",
    "prompt": "Is it lawful to use a torch for roofing on combustible roof construction?",
    "options": [
      "Yes, with extra precautions taken",
      "No, it shall be unlawful",
      "Yes, if fire guard is present",
      "No, unless approved by FDNY"
    ],
    "answerIndex": 1,
    "explanation": "Torch-applied roofing on combustible roof construction is unlawful.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-092",
    "number": 92,
    "section": "Fire Watch Requirements",
    "prompt": "At construction sites, every torch operator must have fire watch performed by whom?",
    "options": [
      "Another torch operator nearby",
      "The site construction foreman",
      "A designated safety spotter",
      "An F-60 fire guard"
    ],
    "answerIndex": 3,
    "explanation": "At construction sites, each torch operator needs fire watch by an F-60 Fire Guard.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-093",
    "number": 93,
    "section": "Fire Watch Requirements",
    "prompt": "What defines a torch-applied roof system?",
    "options": [
      "Roofs installed using electric heaters",
      "Metal roofing welded at seams",
      "Membranes adhered by torch heating",
      "Shingles attached with hot tar"
    ],
    "answerIndex": 2,
    "explanation": "A torch-applied roof system uses a torch to heat and adhere roofing membrane.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-094",
    "number": 94,
    "section": "Fire Watch Requirements",
    "prompt": "When is an additional F-60 fire guard required on floors below torch work?",
    "options": [
      "If work duration exceeds 2 hours",
      "If work is near edge or opening",
      "If using acetylene gas torches",
      "If floor below is occupied space"
    ],
    "answerIndex": 1,
    "explanation": "Provide an additional lower-level fire guard when sparks may fall near an edge or opening.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-095",
    "number": 95,
    "section": "Fire Watch Requirements",
    "prompt": "When must fire guards be on continuous duty during torch operations?",
    "options": [
      "Only during the first hour",
      "Only when operator takes break",
      "During windy weather conditions",
      "During all torch operations on roofs"
    ],
    "answerIndex": 3,
    "explanation": "Fire guards remain on continuous duty during rooftop torch operations.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-096",
    "number": 96,
    "section": "Fire Watch Requirements",
    "prompt": "The additional fire guard below must watch areas within what distance of potential spark exposure?",
    "options": [
      "Within 15 feet horizontally",
      "Within 25 feet horizontally",
      "Within 35 feet horizontally",
      "Within 50 feet horizontally"
    ],
    "answerIndex": 2,
    "explanation": "Monitor the 35-foot area exposed to falling sparks or slag on the level below.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-097",
    "number": 97,
    "section": "Fire Watch Requirements",
    "prompt": "Under what condition may one fire guard watch multiple torch operations?",
    "options": [
      "If operations are within 25 feet",
      "If ops are ≤ 50 ft away & in view",
      "If operations use electric torches",
      "If approved by site manager"
    ],
    "answerIndex": 1,
    "explanation": "One guard may cover multiple operations only when each is within 50 feet of walking distance and all exposed areas remain visible.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-098",
    "number": 98,
    "section": "Fire Watch Requirements",
    "prompt": "What must occur if sparks are observed traveling beyond 35 feet during torch work?",
    "options": [
      "Increase water spray cooling",
      "Add more fire retardant blankets",
      "Notify the responsible person only",
      "Immediately discontinue torch operation"
    ],
    "answerIndex": 3,
    "explanation": "If sparks travel beyond 35 feet, immediately stop torch work and reassess protections.",
    "sourcePdfPage": 22,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-099",
    "number": 99,
    "section": "Fire Watch Requirements",
    "prompt": "For how long must the fire watch continue after hot work concludes?",
    "options": [
      "For exactly 15 minutes only",
      "For at least one full hour",
      "For a minimum of 30 minutes",
      "Until area is completely cool"
    ],
    "answerIndex": 2,
    "explanation": "Continue fire watch for at least 30 minutes after hot work ends.",
    "sourcePdfPage": 23,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-100",
    "number": 100,
    "section": "Fire Watch Requirements",
    "prompt": "Who has the authority to extend the duration of the fire watch past 30 minutes?",
    "options": [
      "Only the torch operator",
      "Commissioner or Responsible Person",
      "Only the F-60 fire guard",
      "The building owner's request"
    ],
    "answerIndex": 1,
    "explanation": "The Commissioner or the Responsible Person may extend the fire-watch period based on the hazard.",
    "sourcePdfPage": 23,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-101",
    "number": 101,
    "section": "Fire Watch Requirements",
    "prompt": "What must fire guards or fire watch personnel complete after their watch?",
    "options": [
      "An equipment condition report form",
      "A timesheet for payroll processing",
      "A signed inspection report or logbook",
      "A hazard assessment checklist form"
    ],
    "answerIndex": 2,
    "explanation": "Fire guards sign an inspection report or logbook after the watch.",
    "sourcePdfPage": 24,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-102",
    "number": 102,
    "section": "Fire Watch Requirements",
    "prompt": "For CNG or LPG torch operations, when are post-work inspections required?",
    "options": [
      "15 mins and 45 mins after",
      "1 hour and 2 hours after",
      "Only one check 30 mins after",
      "30 mins and 1 hour after"
    ],
    "answerIndex": 3,
    "explanation": "CNG or LPG torch work requires checks 30 minutes and one hour after completion.",
    "sourcePdfPage": 24,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-103",
    "number": 103,
    "section": "Fire Watch Requirements",
    "prompt": "How long should the inspection report/logbook be maintained on premises after work?",
    "options": [
      "For at least 12 hours",
      "For 48 hours after work",
      "For at least 24 hours",
      "For at least 7 days"
    ],
    "answerIndex": 1,
    "explanation": "Keep post-work inspection reports on site for at least 48 hours.",
    "sourcePdfPage": 24,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-104",
    "number": 104,
    "section": "Fire Watch Requirements",
    "prompt": "What is the purpose of the second post-work inspection (1 hour after)?",
    "options": [
      "To ensure equipment is stored",
      "To complete the logbook entry",
      "To verify area cleanup status",
      "To check for smoldering fires"
    ],
    "answerIndex": 3,
    "explanation": "The second inspection checks for smoldering fires that may have started during hot work.",
    "sourcePdfPage": 24,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-105",
    "number": 105,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Oxygen containers, valves, and apparatus must be kept free of what substances?",
    "options": [
      "Water and excess moisture",
      "Oil or grease contamination",
      "Dust and surface dirt buildup",
      "Rust and minor corrosion spots"
    ],
    "answerIndex": 1,
    "explanation": "Keep oxygen containers, valves, and apparatus free from oil and grease.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-106",
    "number": 106,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Gas containers must be located sufficient distance from hot work to protect from what?",
    "options": [
      "Accidental impacts from tools",
      "Unauthorized access attempts",
      "Direct sunlight exposure effects",
      "Heat, sparks, or slag exposure"
    ],
    "answerIndex": 3,
    "explanation": "Protect gas containers from heat, sparks, and slag by locating them a safe distance from hot work.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-107",
    "number": 107,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Oxygen equipment should not be handled with what?",
    "options": [
      "Clean, dry cotton gloves on",
      "Standard leather work gloves on",
      "Oily hands or greasy tools",
      "Rubber insulated safety gloves on"
    ],
    "answerIndex": 2,
    "explanation": "Do not handle oxygen equipment with oily hands or greasy tools.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-108",
    "number": 108,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Welding or cutting supported by or resting on gas containers is what?",
    "options": [
      "Permitted if containers are secured",
      "Allowed for small, quick jobs",
      "Acceptable with fire guard watch",
      "Unlawful and strictly prohibited"
    ],
    "answerIndex": 3,
    "explanation": "Welding or cutting while supported by gas containers is unlawful.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-109",
    "number": 109,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Oxygen and fuel gas container valves must be accessible for what reason?",
    "options": [
      "Routine pressure checking needs",
      "Immediate shutoff in emergency",
      "Quick cylinder change operations",
      "Attaching pressure regulators easily"
    ],
    "answerIndex": 1,
    "explanation": "Keep oxygen and fuel-gas valves accessible for emergency shutoff.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-110",
    "number": 110,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Using an acetylene generator for hot work operations is what?",
    "options": [
      "Standard practice on large sites",
      "Allowed if generator is certified",
      "Permitted only outdoors safely",
      "Unlawful and strictly prohibited"
    ],
    "answerIndex": 3,
    "explanation": "Using an acetylene generator for hot work is unlawful.",
    "sourcePdfPage": 25,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-111",
    "number": 111,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Torch-applied roofing on combustible roofs is what?",
    "options": [
      "Allowed with extra fire watch",
      "Unlawful and strictly prohibited",
      "Permitted if roof is wetted",
      "Acceptable if done quickly"
    ],
    "answerIndex": 1,
    "explanation": "Torch-applied roofing on combustible roofs is unlawful.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-112",
    "number": 112,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "How must tests for suspected leaks in piping be performed?",
    "options": [
      "Using pressurized air supply",
      "Applying an open flame source",
      "Listening carefully for sounds",
      "Using soapy water solution"
    ],
    "answerIndex": 3,
    "explanation": "Test suspected piping leaks with soapy water.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-113",
    "number": 113,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Is using a flame permitted to test piping equipment for leaks?",
    "options": [
      "Yes, it is a quick method",
      "No, it is unlawful to do so",
      "Yes, only for low pressure gas",
      "No, unless no soap is available"
    ],
    "answerIndex": 1,
    "explanation": "Never use a flame to test piping for leaks; it is unlawful.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-114",
    "number": 114,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Handling oxygen apparatus with oily gloves can cause what hazard?",
    "options": [
      "Slipping and dropping equipment",
      "Staining the equipment surface",
      "Clogging the regulator valves",
      "Potential fire or explosion risk"
    ],
    "answerIndex": 3,
    "explanation": "Oil on oxygen apparatus can cause a fire or explosion because oxygen accelerates combustion.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-115",
    "number": 115,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "When must the torch valve be closed and gas supply shut off?",
    "options": [
      "Whenever the operator pauses work",
      "Only at the end of the shift",
      "If work discontinues for 1 hour+",
      "Every time a cut is finished"
    ],
    "answerIndex": 3,
    "explanation": "If hot work stops for an hour or more, close the torch valve and shut off the gas supply.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-116",
    "number": 116,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Hot work on containers that held flammables requires what first?",
    "options": [
      "Filling container with inert gas",
      "Cooling container below 100F",
      "Getting FDNY special approval",
      "Thorough cleaning and purging"
    ],
    "answerIndex": 2,
    "explanation": "Thoroughly clean and purge a container that held flammables before hot work.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-117",
    "number": 117,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "What is the reason for locating gas cylinders away from the immediate work zone?",
    "options": [
      "To prevent theft of cylinders",
      "Protect from heat, sparks, slag",
      "To keep them out of way",
      "To allow easier access path"
    ],
    "answerIndex": 1,
    "explanation": "Keep gas cylinders far enough away to protect them from heat, sparks, and slag.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-118",
    "number": 118,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Can hot work equipment be used for unintended purposes like tricks?",
    "options": [
      "Yes, if performed safely away",
      "Yes, for operator amusement",
      "No, unless supervisor approves",
      "No, it should not be misused"
    ],
    "answerIndex": 3,
    "explanation": "Do not misuse hot-work equipment for tricks or other unintended purposes.",
    "sourcePdfPage": 26,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-119",
    "number": 119,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Who needs access to gas cylinder valves for emergency shutoff?",
    "options": [
      "Only the site safety manager",
      "Torch operator or fire guard",
      "Only the Responsible Person",
      "Any certified worker nearby"
    ],
    "answerIndex": 1,
    "explanation": "The torch operator or fire guard must be able to reach cylinder valves for emergency shutoff.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-120",
    "number": 120,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "How many torches can one person operate at the same time?",
    "options": [
      "Two torches if experienced",
      "Depends on the job type",
      "As many as manageable safely",
      "Only one torch maximum"
    ],
    "answerIndex": 3,
    "explanation": "One person may operate only one torch at a time.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-121",
    "number": 121,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Hot work involving heating flammable solids requires approval from whom?",
    "options": [
      "The building owner in charge",
      "The FDNY commissioner",
      "The Responsible Person only",
      "The insurance company first"
    ],
    "answerIndex": 1,
    "explanation": "Heating flammable solids during hot work requires FDNY Commissioner approval.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-122",
    "number": 122,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "What is the safe and approved method for leak testing gas lines?",
    "options": [
      "Using a match or lighter flame",
      "Using electronic gas detectors",
      "Smelling for escaping gas odors",
      "Applying soapy water mixture"
    ],
    "answerIndex": 3,
    "explanation": "Use soapy water to find gas leaks safely.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-123",
    "number": 123,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Should an ignited torch ever be left unattended?",
    "options": [
      "Yes, for very short periods",
      "No, it must not be left alone",
      "Yes, if area is clear nearby",
      "No, unless fire guard watches"
    ],
    "answerIndex": 1,
    "explanation": "Never leave an ignited torch unattended.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-124",
    "number": 124,
    "section": "Gas Welding and Cutting Precautions",
    "prompt": "Are acetylene generators permitted for hot work use in NYC?",
    "options": [
      "Yes, if inspected annually first",
      "Yes, only for outdoor projects",
      "No, unless FDNY permits it",
      "No, their use is unlawful"
    ],
    "answerIndex": 2,
    "explanation": "Acetylene generators are not permitted for hot work in NYC.",
    "sourcePdfPage": 27,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-125",
    "number": 125,
    "section": "Emergency Notifications",
    "prompt": "The fire guard must be familiar with what type of procedures?",
    "options": [
      "Equipment maintenance procedures",
      "Hot work authorization procedures",
      "Emergency notification procedures",
      "Daily work reporting procedures"
    ],
    "answerIndex": 3,
    "explanation": "The fire guard must know the emergency notification procedures.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-126",
    "number": 126,
    "section": "Emergency Notifications",
    "prompt": "What is the most direct and effective way to notify FDNY of an emergency?",
    "options": [
      "Sending an email message request",
      "Using a fire alarm pull station",
      "Contacting building security first",
      "Notifying by phone call"
    ],
    "answerIndex": 1,
    "explanation": "Calling FDNY by phone is the most direct and effective emergency notification.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-127",
    "number": 127,
    "section": "Emergency Notifications",
    "prompt": "What device can a fire guard use for emergency notifications?",
    "options": [
      "A signal mirror device only",
      "A wireless phone device",
      "A loud compressed air horn",
      "A hand-cranked siren tool"
    ],
    "answerIndex": 3,
    "explanation": "A wireless phone can be used, provided it has enough battery charge.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-128",
    "number": 128,
    "section": "Emergency Notifications",
    "prompt": "What information is most critical when calling 911?",
    "options": [
      "The fire guard's name provided",
      "The time the fire started exactly",
      "Type of torch equipment used then",
      "Nature of emergency and address"
    ],
    "answerIndex": 3,
    "explanation": "Give the 911 operator the nature of the emergency and the address.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-129",
    "number": 129,
    "section": "Emergency Notifications",
    "prompt": "What is important if using a wireless phone for notifications?",
    "options": [
      "Phone has latest software updates",
      "Phone has a camera feature",
      "Phone is on silent mode always",
      "Battery has sufficient power"
    ],
    "answerIndex": 3,
    "explanation": "Keep a wireless phone charged enough to last the shift.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-130",
    "number": 130,
    "section": "Emergency Notifications",
    "prompt": "Why is providing the best site entrance information helpful to responders?",
    "options": [
      "Helps them find parking spots",
      "Allows most direct access to emergency",
      "Directs them to the break area",
      "Shows compliance with rules"
    ],
    "answerIndex": 1,
    "explanation": "Give responders the most useful entrance so they can reach the emergency quickly.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-131",
    "number": 131,
    "section": "Emergency Notifications",
    "prompt": "What additional information might the 911 operator ask for?",
    "options": [
      "The weather conditions present",
      "The number of workers on site",
      "The cost of project damage",
      "Nearest cross-street location"
    ],
    "answerIndex": 3,
    "explanation": "The nearest cross street helps responders locate the site.",
    "sourcePdfPage": 29,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-132",
    "number": 132,
    "section": "Emergency Notifications",
    "prompt": "What should the fire guard do when FDNY arrives on scene?",
    "options": [
      "Leave the site immediately safely",
      "Continue the fire watch duties",
      "Secure the hot work equipment",
      "Meet responders and provide info"
    ],
    "answerIndex": 3,
    "explanation": "Meet FDNY responders and provide the incident details and exact location.",
    "sourcePdfPage": 30,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-133",
    "number": 133,
    "section": "Emergency Notifications",
    "prompt": "What should you not do until the 911 operator instructs you to?",
    "options": [
      "Describe the emergency details",
      "Hang up the phone call",
      "Answer the operator's questions",
      "Provide your phone number"
    ],
    "answerIndex": 1,
    "explanation": "Stay on the line until the 911 operator tells you to hang up.",
    "sourcePdfPage": 30,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-134",
    "number": 134,
    "section": "Emergency Notifications",
    "prompt": "Besides location, what details might the 911 operator request?",
    "options": [
      "Your Certificate of Fitness number",
      "The name of the Responsible Person",
      "The type of FDNY permit held",
      "Description of fire or injuries"
    ],
    "answerIndex": 3,
    "explanation": "The operator may ask for a description of the fire or any injuries.",
    "sourcePdfPage": 30,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-135",
    "number": 135,
    "section": "Fire Protection Systems",
    "prompt": "If hose lines are required for hot work, what state must they be in?",
    "options": [
      "Drained and stored neatly nearby",
      "Connected, charged, and ready",
      "Recently pressure tested okay",
      "Clearly marked with signage"
    ],
    "answerIndex": 1,
    "explanation": "Required hose lines must be connected, charged, and ready.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-136",
    "number": 136,
    "section": "Fire Protection Systems",
    "prompt": "Who typically determines if hose lines are required at a hot work site?",
    "options": [
      "The torch operator decides it",
      "The fire guard makes assessment",
      "The Responsible Person decides",
      "FDNY requirements specify it"
    ],
    "answerIndex": 3,
    "explanation": "Follow FDNY requirements to determine whether a hose line is required at the site.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-137",
    "number": 137,
    "section": "Fire Protection Systems",
    "prompt": "Why must required hose lines be ready for immediate operation?",
    "options": [
      "To quickly cool down hot metal",
      "To wet down dusty work areas",
      "For rapid fire suppression need",
      "For cleaning equipment post-job"
    ],
    "answerIndex": 2,
    "explanation": "A ready hose line supports rapid fire suppression when required.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-138",
    "number": 138,
    "section": "Fire Protection Systems",
    "prompt": "What does \"charged\" mean for a fire hose line?",
    "options": [
      "The hose has passed inspection test",
      "The hose is fully pressurized with water",
      "The hose is connected to hydrant",
      "The nozzle is attached securely"
    ],
    "answerIndex": 1,
    "explanation": "A charged hose line is filled and pressurized with water, ready to use.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-139",
    "number": 139,
    "section": "Fire Protection Systems",
    "prompt": "Who is usually responsible for ensuring hose lines are ready if required?",
    "options": [
      "The building maintenance crew chief",
      "The F-60 fire guard personnel",
      "The torch equipment operator",
      "The Responsible Person on site"
    ],
    "answerIndex": 3,
    "explanation": "The Responsible Person ensures required hose lines are ready.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-140",
    "number": 140,
    "section": "Fire Protection Systems",
    "prompt": "Can sprinkler system protection be shut off during hot work?",
    "options": [
      "Yes, if work is brief duration",
      "Not unless approved by Commissioner",
      "Yes, if fire guard is present there",
      "Not if combustibles are nearby"
    ],
    "answerIndex": 1,
    "explanation": "Do not shut off sprinkler protection during hot work unless the Commissioner approves it.",
    "sourcePdfPage": 31,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-141",
    "number": 141,
    "section": "Fire Protection Systems",
    "prompt": "What alternative can be used to shield sprinkler heads besides barriers?",
    "options": [
      "Covering heads with plastic bags",
      "Wrapping heads with dry cloths",
      "Spraying heads with cooling foam",
      "Using damp cloth guards shields"
    ],
    "answerIndex": 3,
    "explanation": "A damp cloth may be used to protect a sprinkler head as allowed by the guidance.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-142",
    "number": 142,
    "section": "Fire Protection Systems",
    "prompt": "What must be done if hot work is performed close to sprinkler heads?",
    "options": [
      "Remove the sprinkler heads nearby",
      "Aim torch flame away from heads",
      "Shield heads with noncombustible barriers",
      "Shut off water supply temporarily"
    ],
    "answerIndex": 2,
    "explanation": "Shield nearby sprinkler heads with noncombustible barriers or a damp cloth.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-143",
    "number": 143,
    "section": "Fire Protection Systems",
    "prompt": "If hot work extends over several days, when should sprinkler shields be removed?",
    "options": [
      "Only at the very end of project",
      "Weekly during the site cleanup",
      "Never, until final inspection pass",
      "At the end of each workday"
    ],
    "answerIndex": 3,
    "explanation": "Remove sprinkler shields at the end of each workday if work spans several days.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-144",
    "number": 144,
    "section": "Fire Protection Systems",
    "prompt": "When must shields or guards on sprinkler heads be removed?",
    "options": [
      "After the torch is extinguished",
      "Only if the alarm activates system",
      "When the work is completed",
      "Before leaving site for break"
    ],
    "answerIndex": 2,
    "explanation": "Remove sprinkler shields when hot work is complete so sprinkler protection is restored.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-145",
    "number": 145,
    "section": "Fire Protection Systems",
    "prompt": "What should be done regarding automatic fire detection systems during hot work?",
    "options": [
      "Increase their overall sensitivity",
      "Test them frequently using smoke",
      "Disable them completely always",
      "Take precautions to avoid false alarms"
    ],
    "answerIndex": 3,
    "explanation": "Use approved measures to prevent false alarms during hot work.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-146",
    "number": 146,
    "section": "Fire Protection Systems",
    "prompt": "If an alarm system is offline, what additional safety measure must be provided?",
    "options": [
      "Increased ventilation in the area",
      "Fire watch for impairment duty",
      "Extra lighting for visibility needs",
      "Constant water mist spraying nearby"
    ],
    "answerIndex": 1,
    "explanation": "If a fire protection system is impaired, provide the required impairment fire guard (F-01).",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-147",
    "number": 147,
    "section": "Fire Protection Systems",
    "prompt": "Why might a fire alarm system (e.g., smoke detectors) need to be taken out of service?",
    "options": [
      "To conserve electrical power use",
      "To perform system maintenance task",
      "To allow testing other systems",
      "To avoid unwarranted alarms"
    ],
    "answerIndex": 3,
    "explanation": "Temporary detector shutdown may be needed to prevent nuisance alarms from hot-work smoke.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-148",
    "number": 148,
    "section": "Fire Protection Systems",
    "prompt": "Who must be notified if a centrally monitored alarm system is taken offline?",
    "options": [
      "The building insurance company agent",
      "The central monitoring station",
      "All occupants on the floor level",
      "The local police department desk"
    ],
    "answerIndex": 1,
    "explanation": "Notify the central monitoring station when a centrally monitored alarm is taken offline.",
    "sourcePdfPage": 32,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-149",
    "number": 149,
    "section": "Fire Protection Systems",
    "prompt": "What information must be logged when an alarm system is taken offline?",
    "options": [
      "Detector model numbers listed",
      "Reason for the hot work needed",
      "Operator's name and time off/on",
      "Location of nearest extinguisher"
    ],
    "answerIndex": 2,
    "explanation": "Log the shutdown date and time, reason, monitoring-station notification details, and restoration time.",
    "sourcePdfPage": 33,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-150",
    "number": 150,
    "section": "Fire Extinguishers",
    "prompt": "All persons conducting hot work or fire watch must be trained in what?",
    "options": [
      "Advanced first aid techniques application",
      "Gas cylinder refueling procedures safely",
      "Use of portable fire extinguishers",
      "Emergency evacuation route planning skill"
    ],
    "answerIndex": 2,
    "explanation": "All hot-work and fire-watch personnel must be trained to use portable fire extinguishers.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-151",
    "number": 151,
    "section": "Fire Extinguishers",
    "prompt": "What should be done first in case of any fire, even a small one?",
    "options": [
      "Attempt to extinguish it quickly",
      "Evacuate the immediate work area",
      "Activate the building fire alarm",
      "Call 911 to notify the FDNY"
    ],
    "answerIndex": 3,
    "explanation": "Report every fire to FDNY by calling 911, even if it appears small or is quickly extinguished.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-152",
    "number": 152,
    "section": "Fire Extinguishers",
    "prompt": "Trained personnel should only attempt to extinguish fires that are what?",
    "options": [
      "Producing large amounts of smoke",
      "Limited in size and spread",
      "Involving energized electrical gear",
      "Located near building exit doors"
    ],
    "answerIndex": 1,
    "explanation": "Only attempt to extinguish a fire that is small and limited in size and spread.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-153",
    "number": 153,
    "section": "Fire Extinguishers",
    "prompt": "What does the 'A' in the P.A.S.S. acronym stand for?",
    "options": [
      "Activate the alarm system nearby",
      "Alert others in the vicinity now",
      "Aim at the base of the fire",
      "Assess the size of the fire first"
    ],
    "answerIndex": 2,
    "explanation": "Aim the extinguisher at the base of the fire.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-154",
    "number": 154,
    "section": "Fire Extinguishers",
    "prompt": "What does the 'P' in the P.A.S.S. acronym stand for?",
    "options": [
      "Point the nozzle at fire",
      "Prepare the extinguisher valve",
      "Position yourself near fire",
      "Pull the safety ring pin"
    ],
    "answerIndex": 3,
    "explanation": "Pull the safety pin before using the extinguisher.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-155",
    "number": 155,
    "section": "Fire Extinguishers",
    "prompt": "What does the 'S' (second S) in P.A.S.S. stand for?",
    "options": [
      "Stop spraying once flames gone",
      "Sweep the stream side to side",
      "Shout for assistance loudly now",
      "Stand back further from fire source"
    ],
    "answerIndex": 1,
    "explanation": "Sweep the agent from side to side across the fire base.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-156",
    "number": 156,
    "section": "Fire Extinguishers",
    "prompt": "What does the 'S' (first S) in P.A.S.S. stand for?",
    "options": [
      "Spray the extinguishing agent out",
      "Sweep the nozzle side to side",
      "Secure the area from others entry",
      "Squeeze the handles together"
    ],
    "answerIndex": 3,
    "explanation": "Squeeze the extinguisher handle to discharge the agent.",
    "sourcePdfPage": 34,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-157",
    "number": 157,
    "section": "Fire Extinguishers",
    "prompt": "If a fire extinguisher is discharged, what must be done before work resumes?",
    "options": [
      "Refill the discharged extinguisher unit",
      "Clean the area where used well",
      "Obtain a fully charged replacement",
      "Document its use in site logbook"
    ],
    "answerIndex": 2,
    "explanation": "Replace a discharged extinguisher with a fully charged one before work resumes.",
    "sourcePdfPage": 35,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-158",
    "number": 158,
    "section": "Fire Extinguishers",
    "prompt": "Class B fires involve what type of materials?",
    "options": [
      "Ordinary combustibles like cloth trash",
      "Live electrical wiring panels switch",
      "Metallic sodium or titanium solids",
      "Flammable liquids and gases"
    ],
    "answerIndex": 3,
    "explanation": "Class B fires involve flammable liquids and gases.",
    "sourcePdfPage": 35,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-159",
    "number": 159,
    "section": "Fire Extinguishers",
    "prompt": "Class A fires involve what type of materials?",
    "options": [
      "Flammable liquids like grease oil",
      "Ordinary combustibles (wood, paper)",
      "Energized electrical components wires",
      "Combustible metals like magnesium dust"
    ],
    "answerIndex": 1,
    "explanation": "Class A fires involve ordinary combustibles such as wood and paper.",
    "sourcePdfPage": 35,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-160",
    "number": 160,
    "section": "Fire Extinguishers",
    "prompt": "Which types of extinguishers must NOT be used on electrical fires (Class C)?",
    "options": [
      "Dry chemical extinguishers type only",
      "Carbon dioxide extinguishers type only",
      "Halon replacement agent extinguishers type",
      "Foam and water type extinguishers"
    ],
    "answerIndex": 3,
    "explanation": "Do not use water or foam extinguishers on energized electrical fires.",
    "sourcePdfPage": 35,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-161",
    "number": 161,
    "section": "Fire Extinguishers",
    "prompt": "Class C fires involve what type of hazard?",
    "options": [
      "Deep fat fryer cooking oils fire",
      "Energized electrical equipment",
      "Combustible metal shavings dust fire",
      "Flammable gas cylinder leak fire"
    ],
    "answerIndex": 1,
    "explanation": "Class C means energized electrical equipment is involved.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-162",
    "number": 162,
    "section": "Fire Extinguishers",
    "prompt": "What does a multi-purpose dry chemical extinguisher typically extinguish?",
    "options": [
      "Class A fires only effectively now",
      "Class B and C fires only well",
      "Class D metal fires primarily use",
      "Class A, B, and C fires"
    ],
    "answerIndex": 3,
    "explanation": "A multipurpose dry-chemical extinguisher is rated for Class A, B, and C fires.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-163",
    "number": 163,
    "section": "Fire Extinguishers",
    "prompt": "Class D fires involve what type of materials?",
    "options": [
      "Flammable liquids spilled on floor",
      "Ignitable or combustible metals",
      "Ordinary trash can contents fire",
      "High voltage transformer equipment fire"
    ],
    "answerIndex": 1,
    "explanation": "Class D fires involve combustible or ignitable metals.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-164",
    "number": 164,
    "section": "Fire Extinguishers",
    "prompt": "What does a symbol with a shaded background and slash indicate on an extinguisher?",
    "options": [
      "The extinguisher is fully charged status",
      "The type of fire it is best for use",
      "The extinguisher requires maintenance soon",
      "The extinguisher must not be used"
    ],
    "answerIndex": 3,
    "explanation": "A shaded-and-slashed symbol means the extinguisher must not be used on that fire class.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-165",
    "number": 165,
    "section": "Fire Extinguishers",
    "prompt": "Where can operation instructions for an extinguisher usually be found?",
    "options": [
      "Only in the manufacturer's manual book",
      "Painted on the side of extinguisher",
      "On a separate instruction card nearby",
      "Inside the carrying handle mechanism part"
    ],
    "answerIndex": 1,
    "explanation": "The extinguisher's operating instructions are printed on its label.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-166",
    "number": 166,
    "section": "Fire Extinguishers",
    "prompt": "What rating extinguisher is required for torch-applied roofing operations?",
    "options": [
      "Minimum 2-A:20-B:C rating unit",
      "Minimum 4-A:60-B:C rating unit",
      "Minimum 10-B:C rating unit only",
      "Minimum 3-A:40-B:C rating unit"
    ],
    "answerIndex": 3,
    "explanation": "Torch-applied roofing requires at least a 3-A:40-B:C extinguisher.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-167",
    "number": 167,
    "section": "Fire Extinguishers",
    "prompt": "What is the minimum clearance required between the floor and extinguisher bottom?",
    "options": [
      "Not less than 2 inches clearance",
      "Not less than 4 in clearance",
      "Not less than 3 inches clearance",
      "Not less than 6 inches clearance"
    ],
    "answerIndex": 1,
    "explanation": "The extinguisher bottom must be at least 4 inches above the floor.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-168",
    "number": 168,
    "section": "Fire Extinguishers",
    "prompt": "Is placing a fire extinguisher directly on the floor acceptable installation?",
    "options": [
      "Yes, if floor is noncombustible type",
      "Yes, if extinguisher is very large size",
      "No, unless it is temporary placement only",
      "No, extinguishers not allowed on floor"
    ],
    "answerIndex": 3,
    "explanation": "Do not install a portable extinguisher directly on the floor.",
    "sourcePdfPage": 36,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-169",
    "number": 169,
    "section": "Fire Extinguishers",
    "prompt": "What is the maximum mounting height for the top of a fire extinguisher?",
    "options": [
      "Not more than 3 feet above floor",
      "Not more than 5 ft above the floor",
      "Not more than 4 feet above floor",
      "Not more than 6 feet above floor"
    ],
    "answerIndex": 1,
    "explanation": "The extinguisher top may be no more than 5 feet above the floor.",
    "sourcePdfPage": 37,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-170",
    "number": 170,
    "section": "Fire Extinguishers",
    "prompt": "How often is the \"quick check\" inspection of portable fire extinguishers required?",
    "options": [
      "Checked daily before work starts each",
      "Checked weekly on Monday morning always",
      "Checked annually by certified company only",
      "Checked monthly by designated person"
    ],
    "answerIndex": 3,
    "explanation": "A designated person performs the portable extinguisher quick check every month.",
    "sourcePdfPage": 37,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-171",
    "number": 171,
    "section": "Fire Extinguishers",
    "prompt": "What does the monthly \"quick check\" verify about the extinguisher's charge?",
    "options": [
      "It needs recharging service soon maybe",
      "The charge level is above 50% mark",
      "It is fully charged pressure okay",
      "The pressure gauge needle moves freely ok"
    ],
    "answerIndex": 2,
    "explanation": "The quick check verifies that the extinguisher is fully charged.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-172",
    "number": 172,
    "section": "Fire Extinguishers",
    "prompt": "How often must portable fire extinguishers be professionally checked?",
    "options": [
      "Every six months is required check",
      "Every two years minimum check needed",
      "Only when monthly check fails inspection",
      "At least annually by approved company"
    ],
    "answerIndex": 3,
    "explanation": "An FDNY-approved company performs professional extinguisher inspection at least once a year.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-173",
    "number": 173,
    "section": "Fire Extinguishers",
    "prompt": "What does the quick check verify regarding tampering or actuation?",
    "options": [
      "The safety seal wire is loose broken",
      "It has not been actuated or tampered",
      "The nozzle shows signs of recent discharge",
      "The handle is difficult to squeeze test"
    ],
    "answerIndex": 1,
    "explanation": "The monthly check confirms the extinguisher has not been actuated or tampered with.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-174",
    "number": 174,
    "section": "Fire Extinguishers",
    "prompt": "Who must perform the annual portable fire extinguisher inspection?",
    "options": [
      "The F-60 Fire Guard holder on site job",
      "The building owner or manager staff now",
      "Any certified fire safety professional nearby",
      "A W-96 C of F holder from FDNY approved co."
    ],
    "answerIndex": 3,
    "explanation": "Annual inspection is performed by a W-96 Certificate holder from an FDNY-approved company.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-175",
    "number": 175,
    "section": "Fire Extinguishers",
    "prompt": "What must be affixed to all installed portable fire extinguishers in NYC?",
    "options": [
      "A brightly colored warning label sticker",
      "The building owner's inventory ID tag",
      "An FDNY standard PFE tag attached",
      "A barcode for scanning inventory check"
    ],
    "answerIndex": 2,
    "explanation": "Each installed portable extinguisher needs an FDNY-standard PFE tag.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-176",
    "number": 176,
    "section": "Fire Extinguishers",
    "prompt": "What feature helps verify the legitimacy of a new PFE tag?",
    "options": [
      "A tamper-proof plastic casing around it",
      "The signature of the FDNY Commissioner print",
      "A unique serial number starting W-96 only",
      "A high-quality silver hologram strip"
    ],
    "answerIndex": 3,
    "explanation": "A genuine current PFE tag has a high-quality silver holographic strip that changes appearance with light.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-177",
    "number": 177,
    "section": "Fire Extinguishers",
    "prompt": "What information is found on the PFE tag?",
    "options": [
      "The original purchase price paid then",
      "Important info about the extinguisher",
      "The location where it should be installed",
      "The fire guard who checked it last time"
    ],
    "answerIndex": 1,
    "explanation": "The PFE tag provides important information about the extinguisher and its inspection.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-178",
    "number": 178,
    "section": "Fire Extinguishers",
    "prompt": "What should you do if you suspect a PFE tag is counterfeit?",
    "options": [
      "Remove the tag from extinguisher unit now",
      "Ignore it if extinguisher looks okay fine",
      "Replace it with a generic label sticker",
      "Contact your supervisor/FDNY"
    ],
    "answerIndex": 3,
    "explanation": "Report a suspected counterfeit PFE tag to a supervisor and FDNY.",
    "sourcePdfPage": 38,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-179",
    "number": 179,
    "section": "Fire Extinguishers",
    "prompt": "Scanning the QR code on a PFE tag should direct you where?",
    "options": [
      "To the extinguisher manufacturer's website page",
      "To online extinguisher operation instructions help",
      "To the FDNY approved company list",
      "To the FDNY main homepage directly now"
    ],
    "answerIndex": 2,
    "explanation": "The QR code should lead to FDNY's approved fire-extinguisher company list.",
    "sourcePdfPage": 39,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-180",
    "number": 180,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "Lithium-ion batteries are commonly found in which devices?",
    "options": [
      "Only in industrial power tools used",
      "Disposable single-use vape pens only",
      "Only in electric vehicles like cars",
      "E-bikes, scooters, laptops, phones"
    ],
    "answerIndex": 3,
    "explanation": "Lithium-ion batteries are found in e-bikes, scooters, laptops, and phones.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-181",
    "number": 181,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "Where should lithium-ion batteries ideally be charged?",
    "options": [
      "Plugged into a power strip safely",
      "Using an extension cord connection wire",
      "Plugged directly into a wall outlet",
      "Under a pillow for convenience quick"
    ],
    "answerIndex": 2,
    "explanation": "Charge lithium-ion batteries directly from a wall outlet, not a power strip or extension cord.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-182",
    "number": 182,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "What should you do immediately if you notice a lithium-ion battery changing shape?",
    "options": [
      "Continue charging it carefully monitor",
      "Stop using/charging and call 911",
      "Place it outside in direct sunlight cool",
      "Wrap it tightly in plastic film wrap"
    ],
    "answerIndex": 1,
    "explanation": "If a battery changes shape, stop using or charging it and call 911.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-183",
    "number": 183,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "Should lithium-ion batteries be left charging overnight or overcharged?",
    "options": [
      "Yes, to ensure a full maximum charge",
      "Yes, if using a smart charger device",
      "No, unless battery is brand new model",
      "No, avoid overcharging/charging overnight"
    ],
    "answerIndex": 3,
    "explanation": "Do not overcharge or leave a lithium-ion battery charging overnight.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-184",
    "number": 184,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "What type of replacement batteries and chargers should be used?",
    "options": [
      "Cheaper aftermarket options available online",
      "Only manufacturer recommended/certified",
      "Any charger with matching voltage okay",
      "Universal chargers designed for all types"
    ],
    "answerIndex": 1,
    "explanation": "Use manufacturer-recommended or certified compatible batteries and chargers.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-185",
    "number": 185,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "What action should be taken in the event of a lithium-ion battery fire?",
    "options": [
      "Attempt to smother it with sand dirt",
      "Use a Class ABC fire extinguisher spray",
      "Pour large amounts of water on fire source",
      "Leave the area, close door, call 911"
    ],
    "answerIndex": 3,
    "explanation": "For a lithium-ion battery fire, leave, close the door, and call 911 from a safe place.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-186",
    "number": 186,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "How should lithium-ion batteries be disposed of?",
    "options": [
      "Place them in regular trash bins okay",
      "Bring to NYC Battery Recycling Center",
      "Put them in household recycling bins fine",
      "Mail them back to the manufacturer site"
    ],
    "answerIndex": 3,
    "explanation": "Take used lithium-ion batteries to a NYC battery recycling center; do not put them in household trash.",
    "sourcePdfPage": 40,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-187",
    "number": 187,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "What is a common characteristic of lithium-ion battery fires after being extinguished?",
    "options": [
      "They produce a very pleasant odor smell",
      "They rarely cause significant damage spread",
      "They are easily put out permanently fast",
      "Unexpected re-ignition can occur"
    ],
    "answerIndex": 3,
    "explanation": "Lithium-ion battery fires can reignite unexpectedly after visible flames are out.",
    "sourcePdfPage": 41,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-188",
    "number": 188,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "Are standard fire extinguishers effective on lithium-ion battery fires?",
    "options": [
      "Yes, especially dry chemical types work",
      "No, extinguishers generally do not work",
      "Yes, water stream works adequately well",
      "No, only specialized foam agents work now"
    ],
    "answerIndex": 1,
    "explanation": "Standard fire extinguishers cannot reliably stop lithium-ion battery thermal runaway.",
    "sourcePdfPage": 41,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-189",
    "number": 189,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "When charging multiple e-bike batteries (over 5), what is required?",
    "options": [
      "Charging them all outdoors only space",
      "Using a dedicated charging power strip",
      "Keeping them within 1 foot spacing close",
      "A dedicated room with ventilation"
    ],
    "answerIndex": 3,
    "explanation": "Charging more than five e-bike batteries requires a dedicated room with ventilation and an automatically closing door.",
    "sourcePdfPage": 41,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  },
  {
    "id": "f60-190",
    "number": 190,
    "section": "Lithium-Ion Battery Safety",
    "prompt": "What state can lithium-ion batteries enter, leading to fire or explosion?",
    "options": [
      "A deep discharge hibernation state mode",
      "A fully inert and stable condition always",
      "An uncontrollable self-heating state",
      "A state of increased energy efficiency flow"
    ],
    "answerIndex": 2,
    "explanation": "Thermal runaway is uncontrolled self-heating that can lead to fire or explosion.",
    "sourcePdfPage": 41,
    "answerSource": "Cross-checked against the FDNY F-60 study guide"
  }
];

export default fdnyF60Practice;
