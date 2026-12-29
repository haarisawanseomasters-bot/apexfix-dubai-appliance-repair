import {
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Flame,
  Gauge,
  Lock,
  PhoneCall,
  RefreshCw,
  Search,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
  Utensils,
  Volume2,
  WashingMachine,
  Wrench,
  Zap,
} from 'lucide-react';

export const SERVICE_PAGES = {
  'washing-machine-repair': {
    id: 'washing-machine-repair',
    serviceTitle: 'Washing Machine Repair',
    route: '#/washing-machine-repair',
    seo: {
      title: 'Washing Machine Repair in Dubai — Same-Day Doorstep Fix | ApexFix',
      description:
        'Book certified washing machine repair in Dubai. We fix drainage, spin, leak, door-lock, and PCB faults for Bosch, Siemens, LG, Samsung, and Miele with a 90-day warranty.',
    },
    sectionOrder: ['hero', 'overview', 'faults', 'types', 'process', 'closing'],
    hero: {
      icon: WashingMachine,
      eyebrow: 'Washing Machine Repair in Dubai • Same-Day Dispatch',
      titleLine1: 'Washing Machine Repair',
      titleLine2: 'Fast Dubai Doorstep Fix',
      subtitle:
        'From Dubai Marina and Downtown to JVC and Arabian Ranches — our uniformed technicians arrive within 30–45 minutes with genuine OEM parts and a clear upfront quote before work begins.',
      image: './images/service-washing-machine.jpg',
      alt: 'ApexFix Dubai technician inspecting a front-load washing machine in a Dubai home',
      imgTitle: 'Washing Machine Repair Specialist in Dubai — ApexFix Dubai',
      badgeTitle: 'Upfront Assessment',
      badgeSub: 'Review diagnostic findings & fixed quote first',
      checklist: [
        'Average reach 32 mins',
        'Quote before work begins',
        'Certified Dubai technicians',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'ON-SITE DIAGNOSTICS',
      title: 'Reliable Washing Machine Service Dubai: Fast On-Site Diagnostics',
      lead: 'Whether you live in Palm Jumeirah, Business Bay, or Dubai Marina, we diagnose both mechanical and electronic faults cleanly at your doorstep with zero surprise charges.',
      image: './images/hero-technician.jpg',
      alt: 'Certified ApexFix Dubai engineer reviewing washing machine diagnostics on a digital tablet',
      imgTitle: 'Fast On-Site Washing Machine Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Targeted Diagnostics',
          desc: 'Precision testing of the motor drive, drainage pump, drum bearings, and electronic PCB control boards.',
        },
        {
          icon: ClipboardCheck,
          title: 'Clear Upfront Quote',
          desc: 'Review the exact mechanical solution and fixed AED price in writing before any repair begins.',
        },
        {
          icon: CheckCircle2,
          title: 'Live Function Testing',
          desc: 'Full wash, rinse, drain, and high-speed spin cycle verification inside your home before handover.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Washer Faults',
      titlePre: 'Common Washer Faults We',
      titleAccent: 'Repair Across Dubai',
      subtitle:
        'Every van carries OEM pumps, bearings, door interlocks, and control modules to solve these 6 most common Dubai washer breakdowns in a single visit.',
      safetyText:
        'If your washing machine is leaking or tripping power in JVC, JVT, or any Dubai community, switch off the wall isolator and call our emergency dispatch team immediately.',
      items: [
        {
          num: '01',
          icon: Droplets,
          title: 'Washing Machine Not Draining Repair',
          notice: 'Standing water left inside the drum, slow drainage, or OE/E24 error codes mid-cycle.',
          response: 'We clear blocked coin traps, flush drain hoses, and replace faulty drain pumps on-site.',
        },
        {
          num: '02',
          icon: RefreshCw,
          title: "Won't Spin Fix & Drum Not Turning",
          notice: 'Clothes come out soaking wet, drum stalls during spin, or belt slips under load.',
          response: 'We inspect drive belts, carbon brushes, inverter motors, and tachometers to restore full spin.',
        },
        {
          num: '03',
          icon: Droplets,
          title: 'Leaking Water From Bottom',
          notice: 'Puddles forming under the washer in your laundry room during fill or rinse cycles.',
          response: 'We pressure-test inlet valves, replace torn rubber door gaskets, and reseal sump hoses.',
        },
        {
          num: '04',
          icon: Zap,
          title: 'Tripping Power & Control Board Repair',
          notice: 'Breaker trips when heating starts or display panel blinks erratically.',
          response: 'We isolate shorted heating elements, EMI filters, and repair electronic PCB control boards.',
        },
        {
          num: '05',
          icon: Volume2,
          title: 'Motor Repair & Loud Bearing Noise',
          notice: 'Heavy rumbling, grinding, or violent shaking during high-RPM spin cycles.',
          response: 'We replace worn drum bearings, spider shafts, and shock absorbers for whisper-quiet operation.',
        },
        {
          num: '06',
          icon: Lock,
          title: 'Stopped Working & Door Locked Shut',
          notice: 'Machine powers off unexpectedly or door latch stays jammed with laundry inside.',
          response: 'We safely release locked doors, replace thermal door interlocks, and restore power modules.',
        },
      ],
    },
    types: {
      eyebrow: 'Residential Appliance Care',
      titlePre: 'Washing Machine Repair',
      titleAccent: 'By Machine Type',
      subtitle:
        'Specialized tools and factory spare parts for every residential washing machine configuration across Arabian Ranches and premier Dubai communities.',
      items: [
        {
          title: 'Front Load Washing Machine Repair',
          image: './images/service-washing-machine.jpg',
          alt: 'Front load washing machine repair by ApexFix Dubai technician',
          imgTitle: 'Front Load Washing Machine Repair Dubai — ApexFix',
          desc: 'Expert care for Bosch Serie 6/8, Siemens iQ500/700, Miele, and Samsung front-load drums.',
        },
        {
          title: 'Top Load Washing Machine Repair',
          image: './images/hero-technician.jpg',
          alt: 'Top load washing machine repair technician in Dubai',
          imgTitle: 'Top Load Washing Machine Repair Dubai — ApexFix',
          desc: 'Agitator gearboxes, water level pressure switches, spin balance rods, and lid lock repairs.',
        },
        {
          title: 'Automatic Washer Dryer Repair',
          image: './images/service-fridge.jpg',
          alt: 'Automatic washer dryer combination repair specialist in Dubai',
          imgTitle: 'Automatic Washer Dryer Repair Dubai — ApexFix',
          desc: 'Specialized repair for Miele W1/TwinDos, LG Direct Drive, and Samsung EcoBubble combos.',
        },
      ],
    },
    process: {
      titlePre: 'Fast Same-Day Washing Machine',
      titleAccent: 'Repair in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'Contact Our Local Team',
          desc: 'Call or book online. Our nearest van in Dubai Marina, Downtown, or Al Quoz dispatches immediately.',
        },
        {
          num: '02',
          icon: Search,
          title: 'In-Home Diagnostic Check',
          desc: 'Our uniformed engineer pinpoints the exact fault and gives you a clear upfront AED quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'On-Site Repair & Testing',
          desc: 'We fit genuine OEM parts, run a full test cycle, and hand over your 90-day warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Speak With a Local Washer Specialist Near You',
      urgentDesc:
        'Our Dubai dispatch engineers are ready to inspect your washing machine today with zero hidden fees.',
      ctaLabel: 'Book Washing Machine Repair in Dubai',
      faqs: [
        {
          q: 'Which brands do you service for washing machine repair in Dubai?',
          a: 'We repair all major European, American, and Asian brands including Bosch, Siemens, Miele, LG Direct Drive, Samsung EcoBubble, Whirlpool, Teka, Smeg, Ariston, and Electrolux.',
        },
        {
          q: 'How fast can a washing machine technician reach my area in Dubai?',
          a: 'Our mobile workshops are stationed in Al Quoz, Dubai Marina, and Deira. Average arrival across Dubai communities is 30 to 60 minutes.',
        },
        {
          q: 'Can I book emergency or same-day washing machine repair?',
          a: 'Yes! We offer 7-day-a-week same-day dispatch across Dubai, including urgent leak and locked-door callouts.',
        },
        {
          q: 'Will I receive an upfront price before the repair begins?',
          a: 'Always. After digital diagnostics, you receive a transparent fixed AED quote before any wrench turns.',
        },
      ],
    },
  },

  'washer-dryer-repair': {
    id: 'washer-dryer-repair',
    serviceTitle: 'Washer Dryer Repair',
    route: '#/washer-dryer-repair',
    seo: {
      title: 'Washer Dryer Repair in Dubai — Combo & Heat-Pump Experts | ApexFix',
      description:
        'Same-day washer dryer repair across Dubai. Solving no-heat, damp clothes, condenser clogs, and thermal sensor faults with genuine OEM parts and a 90-day warranty.',
    },
    sectionOrder: ['hero', 'types', 'overview', 'process', 'faults', 'closing'],
    hero: {
      icon: RefreshCw,
      eyebrow: 'Washer Dryer Repair in Dubai • Same-Day Dispatch',
      titleLine1: 'Washer Dryer Repair',
      titleLine2: 'Fast Dubai Doorstep Fix',
      subtitle:
        'Combo and heat-pump washer dryers serviced at your doorstep across Dubai Marina, Palm Jumeirah, and Downtown — upfront AED quote and 90-day warranty.',
      image: './images/service-washing-machine.jpg',
      alt: 'ApexFix Dubai technician servicing a washer dryer combination unit',
      imgTitle: 'Washer Dryer Repair Specialist in Dubai — ApexFix Dubai',
      badgeTitle: 'Heat & Airflow Test',
      badgeSub: 'Thermal & condenser calibration verified on-site',
      checklist: [
        'Heat-pump & condenser care',
        'Quote before work begins',
        'Certified Dubai technicians',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'COMBO & HEAT-PUMP DIAGNOSTICS',
      title: 'Expert Washer Dryer Service Dubai: Airflow & Heating Precision',
      lead: 'Stacked and built-in washer dryers require specialized thermal, condenser, and moisture-sensor testing to prevent overheating and damp laundry cycles.',
      image: './images/hero-technician.jpg',
      alt: 'Certified ApexFix Dubai engineer inspecting washer dryer diagnostics',
      imgTitle: 'On-Site Washer Dryer Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Thermal & Sensor Checks',
          desc: 'Testing heating elements, NTC thermistors, condenser fans, and moisture probes.',
        },
        {
          icon: ClipboardCheck,
          title: 'Clear Upfront Quote',
          desc: 'Review the exact mechanical solution and fixed AED price in writing before starting.',
        },
        {
          icon: CheckCircle2,
          title: 'Full Dry-Cycle Verification',
          desc: 'Live wash-to-dry cycle temperature and airflow testing before handover.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Washer Dryer Faults',
      titlePre: 'Common Washer Dryer Faults We',
      titleAccent: 'Fix Across Dubai',
      subtitle:
        'From damp clothes and condenser clogs to overheating shutoffs, we carry genuine OEM heating and sensor parts on every van.',
      safetyText:
        'If your washer dryer smells burnt or trips your breaker in Dubai Marina or JLT, switch off the isolator and call our dispatch desk immediately.',
      items: [
        {
          num: '01',
          icon: Flame,
          title: 'Washer Dryer Not Heating',
          notice: 'Clothes finish the drying cycle completely cold and damp.',
          response: 'We test thermal fuses, heating elements, and inverter heat-pump compressors.',
        },
        {
          num: '02',
          icon: RefreshCw,
          title: 'Condenser & Lint Blockage',
          notice: 'Drying cycles take twice as long or stop with error codes.',
          response: 'We deep-clean internal condenser ducts, blowers, and drainage pumps.',
        },
        {
          num: '03',
          icon: Droplets,
          title: 'Water Leaking During Dry Cycle',
          notice: 'Moisture pooling beneath stacked units or steam escaping door seals.',
          response: 'We reseal condenser chambers, drain hoses, and heat-resistant door gaskets.',
        },
        {
          num: '04',
          icon: Zap,
          title: 'Overheating & Breaker Tripping',
          notice: 'Unit shuts down mid-dry or trips apartment power.',
          response: 'We replace shorted heater coils, high-limit thermostats, and relay boards.',
        },
        {
          num: '05',
          icon: Volume2,
          title: 'Loud Blower & Drum Vibration',
          notice: 'Rattling fan blades or thumping drum rollers during spin-dry.',
          response: 'We balance drum rollers, replace blower bearings, and align drive belts.',
        },
        {
          num: '06',
          icon: Lock,
          title: 'Door Locked After Hot Cycle',
          notice: 'Door stays locked even after cooldown completes.',
          response: 'We safely release thermal interlocks and calibrate door sensors.',
        },
      ],
    },
    types: {
      eyebrow: 'Combo & Stacked Care',
      titlePre: 'Washer Dryer Repair',
      titleAccent: 'By Configuration',
      subtitle:
        'Factory-calibrated repair for freestanding, stacked, and integrated luxury washer dryers across Dubai.',
      items: [
        {
          title: 'All-in-One Washer Dryer Combos',
          image: './images/service-washing-machine.jpg',
          alt: 'All-in-one washer dryer combo repair in Dubai',
          imgTitle: 'Washer Dryer Combo Repair Dubai — ApexFix',
          desc: 'Complete wash-and-dry diagnostics for LG, Samsung, Bosch, and Siemens combos.',
        },
        {
          title: 'Heat-Pump Dryer Units',
          image: './images/hero-technician.jpg',
          alt: 'Heat-pump dryer repair technician in Dubai',
          imgTitle: 'Heat-Pump Dryer Repair Dubai — ApexFix',
          desc: 'Evaporator cleaning, compressor checks, and eco-sensor calibration.',
        },
        {
          title: 'Built-In Laundry Towers',
          image: './images/service-fridge.jpg',
          alt: 'Built-in laundry tower repair in Dubai',
          imgTitle: 'Built-In Washer Dryer Repair Dubai — ApexFix',
          desc: 'Safe extraction, servicing, and re-leveling inside tight apartment cabinetry.',
        },
      ],
    },
    process: {
      titlePre: 'Fast Same-Day Washer Dryer',
      titleAccent: 'Repair in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'Book Your Dubai Slot',
          desc: 'Call or book online for 30–60 minute arrival in your Dubai neighborhood.',
        },
        {
          num: '02',
          icon: Search,
          title: 'Thermal & PCB Check',
          desc: 'Our technician tests airflow, heating coils, and control boards with an upfront quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'OEM Repair & Warranty',
          desc: 'We fit genuine OEM parts, verify dry-cycle heat, and issue a 90-day warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Speak With a Washer Dryer Specialist Near You',
      urgentDesc:
        'Restore your combo or heat-pump washer dryer today with transparent AED pricing.',
      ctaLabel: 'Book Washer Dryer Repair in Dubai',
      faqs: [
        {
          q: 'Why does my washer dryer wash fine but leave clothes wet?',
          a: 'This is usually caused by a clogged condenser duct, faulty NTC heat sensor, or failed heating element — all fixable in one visit.',
        },
        {
          q: 'Do you service stacked Bosch and Miele washer dryers in tight cabinets?',
          a: 'Yes, our two-person teams safely unstack and service built-in laundry towers without marking your cabinetry.',
        },
        {
          q: 'How quickly can you arrive in Dubai?',
          a: 'Same-day dispatch reaches most Dubai areas within 45 to 60 minutes.',
        },
        {
          q: 'Is there a warranty on heating elements and sensors?',
          a: 'Yes, every replaced part and labor carries our written 90-day Dubai warranty.',
        },
      ],
    },
  },

  'cooking-range-repair': {
    id: 'cooking-range-repair',
    serviceTitle: 'Cooking Range Repair',
    route: '#/cooking-range-repair',
    seo: {
      title: 'Cooking Range & Gas Oven Repair in Dubai — Safety Certified | ApexFix',
      description:
        'Trusted gas, electric, and induction cooking range repair in Dubai. Ignition, thermocouple, thermostat, and hob diagnostics for Smeg, Teka, Elba, and Bosch.',
    },
    sectionOrder: ['hero', 'faults', 'process', 'overview', 'types', 'closing'],
    hero: {
      icon: Flame,
      eyebrow: 'Cooking Range & Oven Repair in Dubai • Safety Certified',
      titleLine1: 'Cooking Range Repair',
      titleLine2: 'Gas, Electric & Induction',
      subtitle:
        'Safe gas ignition repair, oven thermostat calibration, and induction coil diagnostics across Dubai villas and apartments with 90-day warranty.',
      image: './images/hero-technician.jpg',
      alt: 'ApexFix Dubai technician calibrating a stainless steel cooking range',
      imgTitle: 'Cooking Range & Oven Repair Dubai — ApexFix Dubai',
      badgeTitle: 'Gas Safety Verified',
      badgeSub: 'Leak & ignition pressure tested before handover',
      checklist: [
        'Gas leak & valve safety',
        'Quote before work begins',
        'Certified Dubai engineers',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'GAS & THERMAL CALIBRATION',
      title: 'Safe Cooking Range Service Dubai: Gas & Electric Precision',
      lead: 'From luxury 90cm Smeg and Teka ranges to built-in induction hobs, our engineers test gas valves, thermocouples, and high-voltage heating elements safely.',
      image: './images/service-fridge.jpg',
      alt: 'Technician testing cooking range electrical components in Dubai',
      imgTitle: 'Cooking Range Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Gas & Ignition Testing',
          desc: 'Checking spark modules, thermocouples, gas regulators, and burner jets.',
        },
        {
          icon: ClipboardCheck,
          title: 'Clear Upfront Quote',
          desc: 'Transparent AED pricing provided before any component replacement.',
        },
        {
          icon: CheckCircle2,
          title: 'Temperature Calibration',
          desc: 'Oven cavity thermometer verification and gas leak safety check.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Cooking Range Faults',
      titlePre: 'Cooking Range Faults We',
      titleAccent: 'Repair Across Dubai',
      subtitle:
        'Fast, safety-certified repair for gas burners, electric ovens, and glass induction cooktops.',
      safetyText:
        'If you smell gas near your cooking range in Dubai, shut off the main gas valve, open windows, and call our emergency line immediately.',
      items: [
        {
          num: '01',
          icon: Flame,
          title: 'Gas Burner Not Igniting',
          notice: 'Continuous clicking with no flame or burner goes out when knob is released.',
          response: 'We replace faulty spark electrodes, ignition switches, and thermocouples.',
        },
        {
          num: '02',
          icon: Zap,
          title: 'Electric Oven Not Heating',
          notice: 'Oven fan runs or lights turn on, but cavity stays cold.',
          response: 'We test and replace bake/grill heating elements and thermal cut-out fuses.',
        },
        {
          num: '03',
          icon: Gauge,
          title: 'Uneven Baking & Thermostat Drift',
          notice: 'Food burns on one side or oven temperature exceeds dial setting.',
          response: 'We recalibrate oven thermostats, temperature probes, and convection fans.',
        },
        {
          num: '04',
          icon: Zap,
          title: 'Induction Hob Error Codes',
          notice: 'Touch controls unresponsive or zones flash E-codes without heating.',
          response: 'We repair induction power inverter boards and cooling fans.',
        },
        {
          num: '05',
          icon: Lock,
          title: 'Oven Door Hinges & Glass Seal',
          notice: 'Oven door hangs loose, won’t close flush, or leaks heat.',
          response: 'We fit OEM door hinges, rollers, and heat-resistant perimeter seals.',
        },
        {
          num: '06',
          icon: Volume2,
          title: 'Noisy Convection Fan Motor',
          notice: 'Grinding or humming sound when oven fan mode is active.',
          response: 'We replace worn rear fan motors and balance impeller blades.',
        },
      ],
    },
    types: {
      eyebrow: 'Kitchen Suite Expertise',
      titlePre: 'Cooking Range Repair',
      titleAccent: 'By Appliance Type',
      subtitle:
        'Specialized care for freestanding ranges, built-in wall ovens, and ceramic/induction hobs.',
      items: [
        {
          title: 'Freestanding Gas & Dual-Fuel Ranges',
          image: './images/hero-technician.jpg',
          alt: 'Freestanding gas cooking range repair in Dubai',
          imgTitle: 'Gas Cooking Range Repair Dubai — ApexFix',
          desc: 'Smeg, Teka, Elba, Ariston, and La Germania 60cm–120cm ranges.',
        },
        {
          title: 'Built-In Electric & Steam Ovens',
          image: './images/service-fridge.jpg',
          alt: 'Built-in electric oven repair in Dubai',
          imgTitle: 'Built-In Oven Repair Dubai — ApexFix',
          desc: 'Bosch, Siemens, Miele, and Gaggenau built-in oven calibration & repair.',
        },
        {
          title: 'Induction & Ceramic Cooktops',
          image: './images/service-washing-machine.jpg',
          alt: 'Induction cooktop repair in Dubai',
          imgTitle: 'Induction Hob Repair Dubai — ApexFix',
          desc: 'Touch glass control modules, power boards, and coil replacements.',
        },
      ],
    },
    process: {
      titlePre: 'Safe Cooking Range',
      titleAccent: 'Repair in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'Call or Book Online',
          desc: 'Immediate dispatch across Dubai villas and apartments.',
        },
        {
          num: '02',
          icon: Search,
          title: 'Safety & Fault Check',
          desc: 'Gas pressure, electrical load, and thermostat check with upfront quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'Repair & Test',
          desc: 'OEM part installation, leak verification, and 90-day warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Speak With a Dubai Cooking Range Specialist',
      urgentDesc:
        'Safe, certified gas and electric range repair at your doorstep today.',
      ctaLabel: 'Book Cooking Range Repair in Dubai',
      faqs: [
        {
          q: 'Do you repair both gas and electric cooking ranges?',
          a: 'Yes, our engineers are certified for gas, electric, dual-fuel, and induction cooking appliances.',
        },
        {
          q: 'Why does my gas burner click but not stay lit?',
          a: 'A worn thermocouple or dirty burner port usually prevents the safety gas valve from staying open — we fix this in one visit.',
        },
        {
          q: 'Do you carry Teka, Smeg, and Bosch oven heating elements?',
          a: 'Yes, common elements, igniters, and thermostats are stocked directly on our Dubai vans.',
        },
        {
          q: 'Are gas repairs safety tested?',
          a: 'Every gas repair includes a digital gas-leak and flame-stability check before handover.',
        },
      ],
    },
  },

  'dishwasher-repair': {
    id: 'dishwasher-repair',
    serviceTitle: 'Dishwasher Repair',
    route: '#/dishwasher-repair',
    seo: {
      title: 'Dishwasher Repair in Dubai — Built-In & Freestanding Service | ApexFix',
      description:
        'Fast dishwasher repair in Dubai for E15/E24 errors, drainage blockages, leaks, and heating pump faults across Bosch, Siemens, Miele, and Teka.',
    },
    sectionOrder: ['hero', 'process', 'types', 'faults', 'overview', 'closing'],
    hero: {
      icon: Utensils,
      eyebrow: 'Dishwasher Repair in Dubai • Built-In & Freestanding',
      titleLine1: 'Dishwasher Repair',
      titleLine2: 'Spotless Cycle Restored',
      subtitle:
        'Water inlet valves, spray-arm pressure, leak sealing, and heater pump repair across Dubai — upfront AED quote and 90-day warranty.',
      image: './images/service-fridge.jpg',
      alt: 'ApexFix Dubai technician repairing a built-in stainless steel dishwasher',
      imgTitle: 'Dishwasher Repair Specialist in Dubai — ApexFix Dubai',
      badgeTitle: 'Leak-Free Guarantee',
      badgeSub: 'Full wash & drain pressure check on-site',
      checklist: [
        '60-min Dubai dispatch',
        'Quote before work begins',
        'Built-in cabinet specialists',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'HYDRAULIC & HEATER DIAGNOSTICS',
      title: 'Dishwasher Service Dubai: Circulation & Drainage Precision',
      lead: 'We diagnose circulation pumps, turbidity sensors, heating elements, and aqua-stop inlet hoses cleanly without damaging kitchen flooring.',
      image: './images/hero-technician.jpg',
      alt: 'Certified ApexFix Dubai engineer inspecting dishwasher diagnostics',
      imgTitle: 'On-Site Dishwasher Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Pump & Valve Checks',
          desc: 'Testing aqua-stop hoses, circulation motors, and drain impellers.',
        },
        {
          icon: ClipboardCheck,
          title: 'Clear Upfront Quote',
          desc: 'Fixed AED quote provided after inspection before any work starts.',
        },
        {
          icon: CheckCircle2,
          title: 'Hot Rinse & Dry Test',
          desc: 'Verifying water temperature, spray pressure, and leak-free drainage.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Dishwasher Faults',
      titlePre: 'Dishwasher Faults We',
      titleAccent: 'Fix Across Dubai',
      subtitle:
        'Fast single-visit resolution for standing water, cloudy dishes, and E15/E24 error codes.',
      safetyText:
        'If your dishwasher triggers an E15 flood error or leaks onto wooden kitchen flooring, turn off the water angle valve and call us right away.',
      items: [
        {
          num: '01',
          icon: Droplets,
          title: 'Dishwasher Not Draining',
          notice: 'Dirty water pooling at the bottom sump after cycle finishes.',
          response: 'We clear drain impellers, check non-return valves, and replace drain pumps.',
        },
        {
          num: '02',
          icon: Droplets,
          title: 'Leaking & E15 Flood Sensor',
          notice: 'Water dripping under cabinet kickplate or flood error flashing.',
          response: 'We dry the base tray, replace sump seals, and fix leaking inlet valves.',
        },
        {
          num: '03',
          icon: Flame,
          title: 'Dishes Cold & Not Drying',
          notice: 'Plates come out wet and greasy with detergent tablet undissolved.',
          response: 'We replace failed heat-pumps, NTC sensors, and detergent dispensers.',
        },
        {
          num: '04',
          icon: RefreshCw,
          title: 'Weak Spray Arm Pressure',
          notice: 'Top rack glasses remain dirty after full wash cycle.',
          response: 'We descale spray nozzles, repair diverter valves, and test wash motors.',
        },
        {
          num: '05',
          icon: Zap,
          title: 'Not Starting / Power Fault',
          notice: 'Control panel dead or cycle stops mid-wash.',
          response: 'We repair door microswitches, power boards, and main wiring harnesses.',
        },
        {
          num: '06',
          icon: Volume2,
          title: 'Loud Grinding Wash Noise',
          notice: 'Whining or rattling noise during water circulation.',
          response: 'We clear glass debris from pump housings and replace worn motor bearings.',
        },
      ],
    },
    types: {
      eyebrow: 'Kitchen Dishwasher Care',
      titlePre: 'Dishwasher Repair',
      titleAccent: 'By Installation Type',
      subtitle:
        'Expert service for integrated, semi-integrated, and freestanding dishwashers across Dubai.',
      items: [
        {
          title: 'Fully Integrated Built-In Dishwashers',
          image: './images/service-fridge.jpg',
          alt: 'Built-in integrated dishwasher repair in Dubai',
          imgTitle: 'Built-In Dishwasher Repair Dubai — ApexFix',
          desc: 'Careful removal and re-alignment for Bosch, Siemens, Miele, and Teka units.',
        },
        {
          title: 'Freestanding 60cm & Slimline Units',
          image: './images/hero-technician.jpg',
          alt: 'Freestanding dishwasher repair technician in Dubai',
          imgTitle: 'Freestanding Dishwasher Repair Dubai — ApexFix',
          desc: 'LG, Samsung, Whirlpool, and Beko freestanding dishwashers.',
        },
        {
          title: 'Drawer & Compact Dishwashers',
          image: './images/service-washing-machine.jpg',
          alt: 'Compact drawer dishwasher repair in Dubai',
          imgTitle: 'Compact Dishwasher Repair Dubai — ApexFix',
          desc: 'Fisher & Paykel DishDrawer and tabletop unit specialists.',
        },
      ],
    },
    process: {
      titlePre: 'Fast Same-Day Dishwasher',
      titleAccent: 'Repair in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'Book Your Visit',
          desc: 'Same-day dispatch across every Dubai residential community.',
        },
        {
          num: '02',
          icon: Search,
          title: 'Sump & Pump Check',
          desc: 'Thorough hydraulic and heater diagnostics with upfront AED quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'Clean Repair & Test',
          desc: 'OEM parts fitted cleanly with a 90-day written warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Speak With a Dubai Dishwasher Specialist',
      urgentDesc:
        'Get your built-in or freestanding dishwasher running spotless again today.',
      ctaLabel: 'Book Dishwasher Repair in Dubai',
      faqs: [
        {
          q: 'How do you fix Bosch/Siemens E15 or E24 dishwasher errors?',
          a: 'E15 indicates water in the basepan and E24 indicates a drainage blockage — we resolve both on-site with OEM seals and pumps.',
        },
        {
          q: 'Can you repair integrated dishwashers without damaging custom kitchen doors?',
          a: 'Yes, our technicians use protective floor mats and precision alignment tools for built-in cabinetry.',
        },
        {
          q: 'Why is my dishwasher not dissolving the tablet?',
          a: 'Usually caused by a jammed dispenser latch, blocked spray arm, or faulty heater pump.',
        },
        {
          q: 'Do you cover all Dubai areas?',
          a: 'Yes, including Dubai Marina, Downtown, Palm Jumeirah, JVC, and Arabian Ranches.',
        },
      ],
    },
  },

  'fridge-repair': {
    id: 'fridge-repair',
    serviceTitle: 'Fridge Repair',
    route: '#/fridge-repair',
    seo: {
      title: '24/7 Fridge & Freezer Repair in Dubai — Rapid Cooling Fix | ApexFix',
      description:
        'Emergency 24/7 refrigerator repair in Dubai. Inverter compressor testing, eco R600a/R134a gas refilling, and thermostat repair with a 90-day written warranty.',
    },
    sectionOrder: ['hero', 'overview', 'types', 'faults', 'process', 'closing'],
    hero: {
      icon: Snowflake,
      eyebrow: '24/7 Emergency Fridge Repair in Dubai • Rapid Cooling Fix',
      titleLine1: 'Fridge & Freezer Repair',
      titleLine2: '24/7 Dubai Emergency Fix',
      subtitle:
        'Compressor diagnostics, eco-friendly refrigerant recharge, and thermostat board repair across Dubai before your groceries spoil.',
      image: './images/service-fridge.jpg',
      alt: 'ApexFix Dubai technician testing a French-door refrigerator with a multimeter',
      imgTitle: 'Fridge & Freezer Repair Specialist in Dubai — ApexFix Dubai',
      badgeTitle: 'Emergency Cooling',
      badgeSub: 'Priority 60-min dispatch for warm fridges',
      checklist: [
        '24/7 emergency fridge dispatch',
        'Eco-friendly R600a/R134a gas',
        'Inverter compressor experts',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'COOLING & COMPRESSOR DIAGNOSTICS',
      title: 'Precision Fridge Service Dubai: Keep Cooling Locked In',
      lead: 'In Dubai’s climate, a warm fridge is an emergency. Our vans carry digital manifold gauges, inverter testers, and genuine thermostats for rapid cooling restoration.',
      image: './images/hero-technician.jpg',
      alt: 'Certified ApexFix Dubai engineer inspecting refrigerator cooling system',
      imgTitle: 'On-Site Refrigerator Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Compressor & Gas Checks',
          desc: 'Testing inverter compressors, start relays, and refrigerant pressure.',
        },
        {
          icon: ClipboardCheck,
          title: 'Clear Upfront Quote',
          desc: 'Transparent fixed AED pricing before any regas or part replacement.',
        },
        {
          icon: CheckCircle2,
          title: 'Thermal Recovery Check',
          desc: 'Verifying steady fridge (3°C) and freezer (-18°C) drop before handover.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Refrigerator Faults',
      titlePre: 'Fridge & Freezer Faults We',
      titleAccent: 'Fix Across Dubai',
      subtitle:
        'Single-visit solutions for warm fridge compartments, frost buildup, and ice maker failures.',
      safetyText:
        'Keep fridge doors closed while waiting for our technician so internal cold air is preserved until arrival.',
      items: [
        {
          num: '01',
          icon: ThermometerSnowflake,
          title: 'Fridge Warm / Freezer Cold',
          notice: 'Freezer works fine, but fresh food compartment feels warm.',
          response: 'We clear iced evaporator coils, replace defrost heaters, and test damper motors.',
        },
        {
          num: '02',
          icon: Snowflake,
          title: 'Not Cooling & Gas Recharge',
          notice: 'Both compartments warm while compressor runs continuously.',
          response: 'We nitrogen pressure-test for leaks, braze joints, and recharge eco refrigerant.',
        },
        {
          num: '03',
          icon: Droplets,
          title: 'Water Leaking Inside Fridge',
          notice: 'Puddles under crisper drawers or ice sheets on freezer floor.',
          response: 'We flush blocked defrost drain lines and replace heated drain tubes.',
        },
        {
          num: '04',
          icon: Zap,
          title: 'Inverter Board & Clicking Relay',
          notice: 'Clicking sound from rear every few minutes with no cooling.',
          response: 'We test inverter PCB boards, overload relays, and compressor windings.',
        },
        {
          num: '05',
          icon: Volume2,
          title: 'Loud Evaporator Fan Noise',
          notice: 'Buzzing or scraping noise whenever fridge door closes.',
          response: 'We defrost fan housings and replace worn DC evaporator fan motors.',
        },
        {
          num: '06',
          icon: Lock,
          title: 'Door Gasket & Ice Maker Jam',
          notice: 'Condensation around door frame or dispenser stopped making ice.',
          response: 'We replace magnetic door seals, water inlet valves, and ice maker augers.',
        },
      ],
    },
    types: {
      eyebrow: 'Residential & Built-In Cooling',
      titlePre: 'Refrigerator Repair',
      titleAccent: 'By Model Type',
      subtitle:
        'Certified care for built-in column fridges, French-door units, and wine coolers across Dubai.',
      items: [
        {
          title: 'French-Door & Side-by-Side Fridges',
          image: './images/service-fridge.jpg',
          alt: 'French-door refrigerator repair in Dubai',
          imgTitle: 'French-Door Fridge Repair Dubai — ApexFix',
          desc: 'LG InstaView, Samsung Family Hub, Bosch, and Whirlpool dual-cooling units.',
        },
        {
          title: 'Built-In Luxury Column Fridges',
          image: './images/hero-technician.jpg',
          alt: 'Built-in luxury fridge repair in Dubai',
          imgTitle: 'Built-In Fridge Repair Dubai — ApexFix',
          desc: 'Siemens, Miele, Sub-Zero, and Gaggenau integrated cabinetry units.',
        },
        {
          title: 'Deep Freezers & Wine Coolers',
          image: './images/service-washing-machine.jpg',
          alt: 'Deep freezer and wine cooler repair in Dubai',
          imgTitle: 'Freezer & Wine Cooler Repair Dubai — ApexFix',
          desc: 'Precision thermostat, fan, and compressor care for beverage & storage coolers.',
        },
      ],
    },
    process: {
      titlePre: '24/7 Emergency Fridge',
      titleAccent: 'Repair in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'Priority Dispatch',
          desc: 'Emergency fridge callouts prioritized within 60 minutes across Dubai.',
        },
        {
          num: '02',
          icon: Search,
          title: 'Pressure & PCB Check',
          desc: 'Digital manifold and multimeter diagnostics with upfront AED quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'Cooling Restored',
          desc: 'Genuine OEM repair, temperature check, and 90-day warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Need Emergency Fridge Repair in Dubai?',
      urgentDesc:
        'Save your groceries — our 24/7 Dubai cooling technicians are ready to dispatch now.',
      ctaLabel: 'Book Emergency Fridge Repair',
      faqs: [
        {
          q: 'Do you do fridge gas refilling at home in Dubai?',
          a: 'Yes, we perform nitrogen leak testing, vacuuming, and eco-friendly R600a/R134a refrigerant recharging on-site.',
        },
        {
          q: 'Can you repair built-in Siemens and Miele refrigerators?',
          a: 'Yes, we specialize in integrated European refrigerators without damaging surrounding kitchen panels.',
        },
        {
          q: 'How fast can you reach for a fridge emergency?',
          a: 'Warm fridge calls are prioritized for 45–60 minute arrival across Dubai.',
        },
        {
          q: 'Is compressor and PCB work covered by warranty?',
          a: 'Yes, all replaced components and workmanship include our 90-day written warranty.',
        },
      ],
    },
  },

  'home-appliances-repair': {
    id: 'home-appliances-repair',
    serviceTitle: 'Home Appliances Repair',
    route: '#/home-appliances-repair',
    seo: {
      title: 'Home Appliances Repair in Dubai — Built-In Kitchen Suite Care | ApexFix',
      description:
        'Complete home appliance repair in Dubai for built-in microwaves, coffee machines, cooker hoods, and wine coolers. One trusted visit with a 90-day warranty.',
    },
    sectionOrder: ['hero', 'types', 'faults', 'overview', 'process', 'closing'],
    hero: {
      icon: Wrench,
      eyebrow: 'Complete Home Appliances Repair in Dubai • One-Stop Care',
      titleLine1: 'Home Appliances Repair',
      titleLine2: 'Complete Dubai Suite Care',
      subtitle:
        'Built-in coffee machines, microwaves, range hoods, wine coolers, and smart kitchen appliances serviced at your doorstep with 90-day warranty.',
      image: './images/hero-technician.jpg',
      alt: 'ApexFix Dubai technician inspecting built-in smart home kitchen appliances',
      imgTitle: 'Complete Home Appliances Repair in Dubai — ApexFix Dubai',
      badgeTitle: 'Multi-Appliance Care',
      badgeSub: 'Single visit for multiple kitchen appliances',
      checklist: [
        'Built-in coffee & microwaves',
        'Range hoods & wine coolers',
        'Annual villa maintenance',
        '90-Day workmanship guarantee',
      ],
    },
    overview: {
      eyebrow: 'COMPLETE KITCHEN SUITE CARE',
      title: 'All-In-One Home Appliance Service for Dubai Villas & Apartments',
      lead: 'From property handovers to multi-appliance checkups, our engineers restore your entire kitchen and laundry suite in a single coordinated visit.',
      image: './images/service-fridge.jpg',
      alt: 'ApexFix Dubai engineer servicing modern kitchen appliances',
      imgTitle: 'Multi-Appliance Diagnostics in Dubai',
      points: [
        {
          icon: Search,
          title: 'Multi-Unit Diagnostics',
          desc: 'Inspecting built-in microwaves, hoods, coffee systems, and coolers in one visit.',
        },
        {
          icon: ClipboardCheck,
          title: 'Upfront Bundled Quote',
          desc: 'Transparent AED pricing for single repairs or multi-appliance servicing.',
        },
        {
          icon: CheckCircle2,
          title: 'Safety & Load Verified',
          desc: 'Electrical insulation and performance testing across every repaired unit.',
        },
      ],
    },
    faults: {
      eyebrow: 'Common Kitchen & Home Faults',
      titlePre: 'Home Appliance Faults We',
      titleAccent: 'Fix Across Dubai',
      subtitle:
        'Specialized repair for luxury built-in appliances often turned away by general handymen.',
      safetyText:
        'Built-in microwaves contain high-voltage capacitors — never open the outer casing yourself; book a certified ApexFix technician.',
      items: [
        {
          num: '01',
          icon: Zap,
          title: 'Built-In Microwave Not Heating',
          notice: 'Turntable spins and light turns on, but food remains cold.',
          response: 'We test and replace magnetrons, high-voltage diodes, and door interlocks.',
        },
        {
          num: '02',
          icon: RefreshCw,
          title: 'Built-In Coffee Machine Errors',
          notice: 'Brew unit jammed, weak pressure, or descaling fault persists.',
          response: 'We service grinders, thermoblocks, water pumps, and brew groups.',
        },
        {
          num: '03',
          icon: Volume2,
          title: 'Cooker Hood Suction & Motor',
          notice: 'Kitchen smoke not clearing or extractor fan rattles loudly.',
          response: 'We clean grease-locked blowers, replace fan motors, and fix touch panels.',
        },
        {
          num: '04',
          icon: Snowflake,
          title: 'Wine Cooler Temperature Drift',
          notice: 'Display flashes warm alarm or Peltier/compressor fan fails.',
          response: 'We replace Peltier modules, thermistors, and cooling fans.',
        },
        {
          num: '05',
          icon: Flame,
          title: 'Warming Drawer & Steamer Faults',
          notice: 'Built-in warming drawer or steam oven fails to reach temp.',
          response: 'We repair heating elements, steam generators, and thermostat probes.',
        },
        {
          num: '06',
          icon: Lock,
          title: 'Smart Display & Touch Control',
          notice: 'Unresponsive glass touch panels or power surge damage.',
          response: 'We repair PCB power supplies and replace OEM touch control modules.',
        },
      ],
    },
    types: {
      eyebrow: 'Luxury & Smart Appliances',
      titlePre: 'Home Appliances We',
      titleAccent: 'Service Across Dubai',
      subtitle:
        'Dedicated diagnostics for integrated European kitchen suites and residential appliances.',
      items: [
        {
          title: 'Built-In Microwaves & Steam Ovens',
          image: './images/hero-technician.jpg',
          alt: 'Built-in microwave repair in Dubai',
          imgTitle: 'Built-In Microwave Repair Dubai — ApexFix',
          desc: 'Bosch, Siemens, Miele, and Teka integrated microwave & combi-steam units.',
        },
        {
          title: 'Integrated Coffee & Beverage Systems',
          image: './images/service-fridge.jpg',
          alt: 'Built-in coffee machine repair in Dubai',
          imgTitle: 'Built-In Coffee Machine Repair Dubai — ApexFix',
          desc: 'Miele, Gaggenau, Siemens, and Smeg plumbed and tank coffee systems.',
        },
        {
          title: 'Range Hoods & Wine Coolers',
          image: './images/service-washing-machine.jpg',
          alt: 'Range hood and wine cooler repair in Dubai',
          imgTitle: 'Range Hood & Wine Cooler Repair Dubai — ApexFix',
          desc: 'Island extractors, downdraft hoods, and dual-zone wine chillers.',
        },
      ],
    },
    process: {
      titlePre: 'Complete Home Appliance',
      titleAccent: 'Care in 3 Steps',
      steps: [
        {
          num: '01',
          icon: PhoneCall,
          title: 'List Your Appliances',
          desc: 'Tell us which built-in or freestanding units need attention in Dubai.',
        },
        {
          num: '02',
          icon: Search,
          title: 'Full Suite Inspection',
          desc: 'One engineer inspects all listed appliances and provides an upfront quote.',
        },
        {
          num: '03',
          icon: ShieldCheck,
          title: 'OEM Repair & Warranty',
          desc: 'Clean, factory-grade restoration backed by our 90-day warranty.',
        },
      ],
    },
    closing: {
      urgentTitle: 'Book Multi-Appliance Care in Dubai',
      urgentDesc:
        'One trusted engineering visit for your built-in kitchen and laundry appliances.',
      ctaLabel: 'Book Home Appliances Repair',
      faqs: [
        {
          q: 'Can one technician check multiple appliances in the same visit?',
          a: 'Yes! You can combine washing machine, fridge, microwave, and hood checks in one scheduled Dubai visit.',
        },
        {
          q: 'Do you repair built-in Miele and Siemens coffee machines?',
          a: 'Yes, we service built-in coffee systems including brew units, pumps, grinders, and heaters.',
        },
        {
          q: 'Do you offer annual maintenance for Dubai landlords and villas?',
          a: 'Yes, we partner with homeowners and property managers for preventive appliance servicing.',
        },
        {
          q: 'Are parts covered under warranty?',
          a: 'All genuine OEM parts and labor carry our 90-day written guarantee.',
        },
      ],
    },
  },
};
