import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    ...(process.env.DOCUSAURUS_CURRENT_LOCALE === 'zh-Hans'
      ? [{
          type: 'category' as const,
          label: 'FDNY 消防证书',
          link: {type: 'doc' as const, id: 'fdny/index'},
          items: [
            {type: 'category' as const, label: 'F-60 动火消防监护', items: [
              'fdny/f60/introduction', 'fdny/f60/hot-work',
              'fdny/f60/emergency', 'fdny/f60/battery',
            ]},
            {type: 'category' as const, label: 'G-60 燃气动火操作', items: [
              'fdny/g60/introduction', 'fdny/g60/hot-work',
              'fdny/g60/equipment', 'fdny/g60/cylinders',
              'fdny/g60/extinguishers', 'fdny/g60/battery',
            ]},
            'fdny/review', 'fdny/practice', 'fdny/forms',
          ],
        }]
      : []),
    ...(process.env.DOCUSAURUS_CURRENT_LOCALE === 'zh-Hans'
      ? []
      : [{
          type: 'category' as const,
          label: 'FDNY Practice',
          items: ['practice/fdny-f60-first-10', 'practice/fdny-g60-first-180'],
        }]),
    {
      type: 'category',
      label: 'Getting Started',
      items: ['getting-started/quick-start'],
    },
    {
      type: 'category',
      label: 'NCCER Core 6th Edition',
      items: [
        'nccer-core/index',
        'nccer-core/build-your-future-in-construction',
        'nccer-core/basic-safety',
        'nccer-core/construction-math',
        'nccer-core/hand-tools',
        'nccer-core/power-tools',
        'nccer-core/construction-drawings',
        'nccer-core/basic-rigging',
        'nccer-core/communication-skills',
        'nccer-core/employability-skills',
        'nccer-core/material-handling',
        'nccer-core/glossary',
      ],
    },
    {
      type: 'category',
      label: 'Electrical',
      items: [
        {
          type: 'category',
          label: 'Electrical Level 1 — 12th Edition',
          items: [
            'electrical/level-1/26101-occupational-overview-the-electrical-industry',
            'electrical/level-1/26102-safety-for-electricians',
            'electrical/level-1/26105-introduction-to-the-national-electrical-code',
            'electrical/level-1/26108-wireways-raceways-and-fittings',
            'electrical/level-1/26109-conductors-and-cables',
            'electrical/level-1/26110-basic-electrical-construction-documents',
            'electrical/level-1/26111-dwelling-wiring',
            'electrical/level-1/26112-electrical-test-equipment',
            'electrical/level-1/26113-electrical-theory-and-circuits',
            'electrical/level-1/26114-outlet-device-pull-and-junction-boxes',
            'electrical/level-1/26115-conduit-preparation-and-bending',
            'electrical/level-1/module-review',
            'electrical/level-1/glossary',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'HVACR',
      items: [
        {
          type: 'category',
          label: 'HVACR Level 1 — 6th Edition',
          items: [
            'hvacr/level-1/03101-introduction-to-hvacr',
            'hvacr/level-1/03102-trade-mathematics',
            'hvacr/level-1/03103-basic-copper-and-plastic-piping-practices',
            'hvacr/level-1/03104-soldering-and-brazing',
            'hvacr/level-1/03105-basic-carbon-steel-piping-practices',
            'hvacr/level-1/03106-basic-electricity',
            'hvacr/level-1/03107-introduction-to-cooling',
            'hvacr/level-1/03108-introduction-to-heating',
            'hvacr/level-1/03109-air-distribution-systems',
            'hvacr/level-1/module-review',
            'hvacr/level-1/glossary',
          ],
        },
        {
          type: 'category',
          label: 'EPA 608 Preparatory Manual',
          items: [
            'hvacr/epa-608/introduction',
            'hvacr/epa-608/core',
            'hvacr/epa-608/type-i',
            'hvacr/epa-608/type-ii',
            'hvacr/epa-608/type-iii',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Field Trip',
      link: {type: 'doc', id: 'field-trip/index'},
      items: [
        {
          type: 'category',
          label: 'Government Building · HVACR',
          link: {type: 'doc', id: 'field-trip/government-building/index'},
          items: [
            'field-trip/government-building/group-a',
            'field-trip/government-building/group-b',
            'field-trip/government-building/group-c',
            'field-trip/government-building/group-d',
            'field-trip/government-building/group-e',
            'field-trip/government-building/group-f',
            'field-trip/government-building/unassigned',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Jobsite English',
      items: ['spoken-english/main-panel-phrases'],
    },
    {
      type: 'category',
      label: 'YouTube Supplementary Learning',
      items: [
        {
          type: 'category',
          label: 'Core Concepts',
          items: [
            'core-concepts/mental-model',
            'videos/01-how-electricity-works-working-principle',
            'videos/03-voltage-explained-what-is-voltage-basic-electricity-pot',
            'videos/05-conventional-current-v-electron-flow-electricity-explai',
            'videos/04-ohms-law-explained-the-basics-circuit-theory',
            'videos/06-dc-series-circuits-explained-the-basics-working-princip',
            'videos/07-dc-parallel-circuits-explained-the-basics-how-parallel-',
            'videos/19-what-is-a-kwh-kilowatt-hour-calculations-energy-bill',
          ],
        },
        {
          type: 'category',
          label: 'US Residential Circuits',
          items: [
            'us-residential/split-phase',
            'wiring-patterns/switches-and-receptacles',
            'videos/24-120v-240v-electricity-explained-split-phase-3-wire-elec',
            'videos/25-ground-neutral-and-hot-wires-explained-electrical-engin',
            'videos/23-single-phase-electricity-explained-wiring-diagram-energ',
            'videos/17-how-receptacles-work-the-basic-working-principle-explai',
            'videos/35-how-do-power-outlets-work',
            'videos/15-3-way-switches-explained-how-to-wire-3-way-light-switch',
            'videos/18-four-way-switching-explained-how-to-wire-4-way-intermed',
          ],
        },
        {
          type: 'category',
          label: 'Safety and Tools',
          items: [
            'safety/electrical-safety',
            'tools/meters',
            'videos/02-electrical-current-explained-ac-dc-fuses-circuit-breake',
            'videos/38-why-circuit-breakers-don-t-protect-people-electric-shoc',
            'videos/41-i-touched-a-hot-wire-to-ground-here-s-what-happened',
            'videos/43-why-this-doesn-t-keep-you-safe',
            'videos/40-clamp-meter-skills-that-make-you-look-like-a-pro',
          ],
        },
        {
          type: 'category',
          label: 'Motors and Transformers',
          items: [
            'motors-transformers/overview',
            'videos/16-ac-basics-learn-all-about-alternating-current',
            'videos/34-ac-electrical-generator-basics-how-electricity-is-gener',
            'videos/14-transformers-explained-how-transformers-work',
            'videos/10-how-batteries-work-battery-electricity-working-principl',
            'videos/21-how-a-car-battery-works-basic-working-principle',
            'videos/20-how-alternators-work-automotive-electricity-generator',
            'videos/11-how-does-an-electric-motor-work-dc-motor-explained',
            'videos/13-how-electric-motors-work-3-phase-ac-induction-motors-ac',
          ],
        },
        {
          type: 'category',
          label: 'Three-Phase and Industrial',
          items: [
            'three-phase/industrial-basics',
            'videos/26-how-three-phase-electricity-works-the-basics-explained',
            'videos/27-three-phase-electricity-basics-and-calculations-electri',
            'videos/22-power-factor-explained-the-basics-what-is-power-factor-',
            'videos/39-how-3-phase-transformers-work-why-we-need-them',
            'videos/28-variable-frequency-drives-explained-vfd-basics-igbt-inv',
            'videos/29-star-delta-starter-explained-working-principle',
          ],
        },
        {
          type: 'category',
          label: 'Low-Voltage Electronics',
          items: [
            'low-voltage-electronics/electronics-primer',
            'videos/08-diodes-explained-the-basics-how-diodes-work-working-pri',
            'videos/31-full-wave-bridge-rectifier-capacitor-filters-half-wave-',
            'videos/33-capacitor-calculations-basic-calculations-for-capacitor',
            'videos/36-how-led-works-unravel-the-mysteries-of-how-leds-work',
            'videos/42-the-strange-discovery-that-made-computers-possible',
            'videos/32-how-optocouplers-work-opto-isolator-solid-state-relays-',
            'videos/37-how-potentiometer-works-unravel-the-mysteries-of-how-po',
            'videos/09-inductors-explained-the-basics-how-inductors-work-worki',
            'videos/12-how-relays-work-basic-working-principle-electronics-eng',
            'videos/30-time-delay-relays-explained-how-timing-relays-work-hvac',
          ],
        },
        {
          type: 'category',
          label: 'Stage Quizzes',
          items: [
            'quizzes/core-concepts',
            'quizzes/us-residential',
            'quizzes/safety-tools',
            'quizzes/motors-transformers',
            'quizzes/three-phase-industrial',
            'quizzes/low-voltage-electronics',
          ],
        },
        'video-index',
      ],
    },
    {
      type: 'category',
      label: 'Learning Reference',
      items: ['formula-reference', 'glossary'],
    },
  ],
};

export default sidebars;
