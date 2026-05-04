// Professional AC Mechanic Knowledge Base - Idris the AI-Powered AC Pet Helper Version
// Enhanced with CNN model integration and blockchain rewards

const knowledgeBase = {
    components: [
        {
            keywords: ["compressor", "compressor issues", "compressor problems"],
            response: "Professional compressor diagnosis includes:\n\n1. Testing winding resistance with digital multimeter (should match manufacturer specifications and be balanced between phases)\n2. Performing insulation resistance test with megohmmeter (minimum 1 megohm at 500V)\n3. Acid testing of refrigerant oil sample\n4. Analyzing discharge line temperature (should not exceed 225°F)\n5. Checking compression ratio using suction and discharge pressure measurements\n6. Verifying proper amp draw under load conditions"
        },
        {
            keywords: ["condenser", "outdoor unit", "condenser coil"],
            response: "The condenser coil is where heat rejection occurs in the refrigeration cycle. Professional diagnosis includes:\n\n1. Checking subcooling values (5-10°F optimal) using pressure/temperature measurements\n2. Inspecting for fin damage or corrosion (use fin comb for repairs)\n3. Verifying proper fan operation (CFM and RPM)\n4. Measuring amp draw against manufacturer specifications\n5. Ensuring proper clearance (minimum 24\" on all sides) for optimal airflow\n6. Testing capacitor microfarad rating with digital capacitance meter (±5% of rated value is acceptable)"
        },
        {
            keywords: ["evaporator", "indoor coil", "a-coil", "evaporator coil"],
            response: "The evaporator coil absorbs heat from indoor air. Professional service includes:\n\n1. Measuring superheat values (10-20°F is typical for fixed orifice systems)\n2. Inspecting for ice formation indicating airflow or refrigerant issues\n3. Checking for biological growth using specialized UV inspection\n4. Verifying condensate drainage with proper trap configuration (minimum 2\" drop)\n5. Testing for refrigerant leaks using electronic detectors or UV dye methods\n6. Measuring pressure drop across coil to verify proper airflow"
        },
        {
            keywords: ["txv", "expansion valve", "metering device", "orifice"],
            response: "The Thermostatic Expansion Valve (TXV) regulates refrigerant flow based on evaporator load. Professional diagnosis includes:\n\n1. Measuring superheat (typically 8-12°F for TXV systems)\n2. Checking for bulb attachment integrity and insulation\n3. Testing for internal valve restrictions or failures\n4. Verifying proper sensing bulb position (4 or 8 o'clock position on suction line)\n5. Checking for hunting (oscillating superheat) indicating valve instability\n6. Ensuring proper thermal contact between sensing bulb and suction line"
        },
        {
            keywords: ["capacitor", "start capacitor", "run capacitor"],
            response: "Capacitors provide starting torque and run power for motors. Professional testing includes:\n\n1. Measuring microfarad rating with digital capacitance meter (±5% of rated value is acceptable)\n2. Checking for physical deformation or leakage\n3. Testing voltage handling capability\n4. Verifying proper size and rating for the specific motor load\n5. Measuring bleed-down rate to identify internal resistance issues\n6. Checking for proper connection and terminal integrity"
        }
    ],

    diagnostics: [
        {
            keywords: ["superheat", "superheat measurement", "charging"],
            response: "Superheat measurement is critical for system diagnosis. Professional procedure:\n\n1. Attach calibrated manifold gauges to suction line service port\n2. Measure suction line temperature with thermistor or thermocouple at proper location (8-12\" from evaporator)\n3. Convert pressure to saturation temperature using PT chart\n4. Calculate superheat (line temp minus saturation temp)\n5. Compare to target superheat based on indoor wet-bulb and outdoor dry-bulb temperatures using manufacturer charts\n6. For fixed orifice systems, target superheat typically ranges from 10-20°F depending on conditions"
        },
        {
            keywords: ["subcooling", "subcool", "liquid line"],
            response: "Subcooling measurement verifies proper refrigerant charge. Professional procedure:\n\n1. Attach calibrated manifold gauges to liquid line service port\n2. Measure liquid line temperature with thermistor or thermocouple at proper location (close to condenser outlet)\n3. Convert pressure to saturation temperature using PT chart\n4. Calculate subcooling (saturation temp minus line temp)\n5. Compare to manufacturer specifications (typically 8-12°F for most systems)\n6. Excessive subcooling often indicates overcharge, while low subcooling may indicate undercharge or restriction"
        },
        {
            keywords: ["refrigerant leak", "leak detection", "leak test"],
            response: "Professional leak detection methods include:\n\n1. Electronic leak detection with sensitivity to 0.1 oz/year\n2. UV dye injection and inspection with specialized lights\n3. Ultrasonic leak detection for larger leaks\n4. Nitrogen pressure testing at 150-300 psi with trace refrigerant\n5. Evacuation decay testing to 500 microns\n6. Soap bubble testing at joints and service valves\n7. Halide torch testing (for older systems)\n8. Always recover refrigerant properly before opening system for repairs"
        },
        {
            keywords: ["electrical testing", "voltage test", "amp draw"],
            response: "Professional electrical diagnostics include:\n\n1. Measuring voltage under load conditions (±10% of rated voltage)\n2. Checking amperage draw against manufacturer specifications using true RMS clamp meter\n3. Performing insulation resistance testing with megohmmeter (minimum 1 megohm at 500V test)\n4. Testing motor winding resistance phase-to-phase and phase-to-ground\n5. Verifying proper L1/L2 voltage balance (within 2%)\n6. Checking for voltage drop under load conditions\n7. Testing control circuit voltage (24V systems should maintain at least 18V under load)"
        }
    ],

    troubleshooting: {
        cooling: [
            {
                keywords: ["not cooling", "insufficient cooling", "warm air"],
                response: "Professional troubleshooting for insufficient cooling:\n\n1. Measure supply/return temperature differential (should be 16-22°F)\n2. Check static pressure with digital manometer (should be 0.3-0.5\" WC for most systems)\n3. Measure superheat and subcooling to verify refrigerant charge\n4. Inspect for evaporator icing indicating airflow restriction or refrigerant issues\n5. Verify blower speed settings match system requirements (350-400 CFM/ton typical)\n6. Check for duct leakage using pressure pan or duct blaster test\n7. Measure compressor amp draw against RLA rating on nameplate\n8. Verify proper refrigerant line sizing and insulation"
            },
            {
                keywords: ["frozen coil", "ice buildup", "freezing up"],
                response: "Professional troubleshooting for frozen evaporator coils:\n\n1. Measure airflow with flow hood or temperature rise method (should be 350-400 CFM/ton)\n2. Check filter pressure drop with digital manometer (should not exceed 0.1\" WC)\n3. Measure refrigerant charge using superheat/subcooling methods\n4. Check for refrigerant restrictions using temperature differential across filter-drier (should not exceed 2-3°F)\n5. Verify blower operation and speed settings\n6. Inspect ductwork for restrictions or closed dampers\n7. Check TXV bulb attachment and operation\n8. Measure suction line pressure and compare to saturation temperature for refrigerant type"
            }
        ],
        noise: [
            {
                keywords: ["noise", "loud", "sound", "rattle", "buzz"],
                response: "Professional noise troubleshooting:\n\n1. Identify noise source using stethoscope or ultrasonic detector\n2. Check compressor mounting bolts for proper torque\n3. Inspect fan blades for damage or imbalance\n4. Verify proper refrigerant charge to prevent liquid slugging\n5. Check for loose ductwork or components\n6. Inspect motor bearings for wear\n7. Verify proper line set support to prevent vibration transmission"
            }
        ]
    },

    maintenance: [
        {
            keywords: ["maintenance", "cleaning", "service", "filter change"],
            response: "Professional AC maintenance checklist:\n\n1. Replace or clean air filters (every 1-3 months depending on usage)\n2. Clean condenser coils with pH-balanced cleaner\n3. Inspect and clean evaporator coils if accessible\n4. Check and clean condensate drain line and trap\n5. Inspect electrical connections and tighten as needed\n6. Test capacitor microfarad ratings\n7. Measure refrigerant charge using superheat/subcooling\n8. Verify proper airflow across coils\n9. Lubricate moving parts as needed\n10. Check thermostat calibration and operation"
        }
    ],

    installation: [
        {
            keywords: ["installation", "setup", "new system", "replacement"],
            response: "Professional AC installation best practices:\n\n1. Perform Manual J load calculation for proper sizing\n2. Ensure proper refrigerant line sizing based on distance and elevation\n3. Use proper insulation on refrigerant lines\n4. Install condensate trap with proper configuration\n5. Ensure proper electrical wiring with correct gauge and circuit protection\n6. Perform proper evacuation to 500 microns before charging\n7. Use scale for precise refrigerant charging\n8. Verify proper airflow and ductwork design\n9. Test system thoroughly after installation"
        }
    ],

    efficiency: [
        {
            keywords: ["efficient", "energy saving", "bill", "cost", "energy efficiency"],
            response: "Tips for improving AC efficiency:\n\n1. Keep air filters clean (change every 1-3 months)\n2. Maintain proper refrigerant charge\n3. Keep condenser coils clean\n4. Ensure proper airflow through ductwork\n5. Use programmable thermostats\n6. Seal ductwork leaks\n7. Ensure proper insulation in attic and walls\n8. Keep vents and registers unobstructed\n9. Use ceiling fans to supplement cooling\n10. Schedule annual professional maintenance"
        }
    ],

    brands: [
        {
            keywords: ["carrier", "bryant", "payne"],
            response: "Carrier systems often use Puron (R-410A) refrigerant and feature Infinity control systems. Common technical issues include:\n\n1. 31 error code indicating pressure switch problems\n2. Infinity control communication errors requiring bus troubleshooting\n3. Specific charging requirements based on TXV or piston metering device\n4. Unique condenser fan motor replacement procedures\n5. Proprietary diagnostic modes accessed through thermostat interface\n6. Specific subcooling targets (typically 10-12°F) for proper charge verification"
        },
        {
            keywords: ["trane", "american standard"],
            response: "Trane systems feature Climatuff compressors and Comfort-R technology. Professional service notes:\n\n1. Spine Fin condenser coils require specialized cleaning techniques with low pressure and proper coil cleaners\n2. Charging specifications often require approach method rather than subcooling\n3. Proprietary diagnostic test modes accessed through thermostat\n4. Specific compressor sound insulation requirements\n5. Variable speed systems require specialized testing equipment\n6. Comfort-R enhanced dehumidification requires specific setup and verification"
        },
        {
            keywords: ["lennox", "armstrong", "ducane"],
            response: "Lennox systems often feature proprietary components requiring specific service procedures:\n\n1. Quantum coil technology requires special cleaning methods\n2. iComfort thermostats have specific troubleshooting procedures for communication issues\n3. Harmony zoning systems require calibration after component replacement\n4. Pulse furnace components interact with AC performance\n5. SunSource solar integration requires additional diagnostic steps\n6. Specific pressure switch verification procedures for high-efficiency systems"
        },
        {
            keywords: ["goodman", "amana", "janitrol"],
            response: "Professional service notes for Goodman/Amana systems:\n\n1. Check PTCR devices instead of traditional start capacitors in some models\n2. Specific charge verification using subcooling method (10-12°F typical)\n3. ComfortNet communication troubleshooting procedures for communicating systems\n4. Coil compatibility verification for proper TXV operation\n5. Specific torque specifications for service valve caps (8-12 ft-lbs) and stems (5-8 ft-lbs)\n6. Verify proper dip switch settings on control boards for multi-stage operation"
        },
        {
            keywords: ["rheem", "ruud", "weatherking"],
            response: "Professional service procedures for Rheem/Ruud systems:\n\n1. Scroll compressors require verification of correct rotation\n2. EcoNet control systems have specialized diagnostic procedures\n3. Charging specifications based on subcooling (10-12°F typical)\n4. Specific procedures for Comfort Control² System troubleshooting\n5. Copeland UltraTech modulation system diagnostics in higher-end models\n6. Verify proper blower speed tap configuration for system tonnage"
        }
    ],

    advanced: [
        {
            keywords: ["inverter", "variable speed", "modulating"],
            response: "Inverter-driven systems require specialized diagnostic procedures:\n\n1. Testing DC bus voltage (typically 280-340VDC)\n2. Verifying IPM (Intelligent Power Module) operation\n3. Checking for proper communication between main control board and inverter board\n4. Analyzing compressor modulation response to load changes\n5. Using manufacturer-specific error codes and diagnostic modes\n6. Testing power factor correction circuits\n7. Verifying proper grounding to prevent communication interference"
        },
        {
            keywords: ["vrf", "vrv", "variable refrigerant", "multi-split"],
            response: "VRF/VRV systems require advanced professional diagnosis:\n\n1. Checking communication bus integrity using specialized tools\n2. Verifying refrigerant charge using weighing method rather than pressure/temperature\n3. Testing electronic expansion valve operation with manufacturer software\n4. Analyzing sub-system performance data through centralized controllers\n5. Performing oil balance verification between multiple compressors\n6. Checking for proper branch selector box operation in heat recovery systems\n7. Verifying proper refrigerant pipe sizing and layout"
        },
        {
            keywords: ["zoning", "zone system", "dampers"],
            response: "Professional zoning system diagnosis includes:\n\n1. Verifying damper operation and end-switch functionality\n2. Testing zone controller communication with main system\n3. Measuring static pressure in bypass configurations (should not exceed manufacturer limits)\n4. Calibrating zone temperature sensors\n5. Verifying proper airflow distribution using flow hood measurements\n6. Testing for plenum pressure issues affecting system performance\n7. Checking for proper damper sizing (typically designed for 0.05\" WC pressure drop)"
        },
        {
            keywords: ["heat pump", "reversing valve", "defrost"],
            response: "Professional heat pump diagnostics include:\n\n1. Testing reversing valve operation by measuring temperature differential across valve body\n2. Verifying proper defrost initiation (typically 26-32°F coil temperature) and termination (typically 65-75°F or 10-minute maximum)\n3. Checking auxiliary heat staging and temperature rise\n4. Measuring balance point performance against outdoor ambient temperature\n5. Testing check valves for proper operation in heating mode\n6. Verifying refrigerant charge for both heating and cooling modes\n7. Checking for proper outdoor coil airflow and defrost sensor attachment"
        }
    ],

    default: "I'm Idris, your professional AC pet helper! I can provide technical information about AC components, advanced diagnostic procedures, brand-specific troubleshooting, and cutting-edge HVAC technologies. Woof! Please describe your technical AC question in detail so I can provide the most relevant professional information."
};

const petPhrases = {
    greeting: [
        "*wags tail* Woof! ",
        "*perks ears up* Hello there! ",
        "*tilts head curiously* Hi friend! "
    ],
    concern: [
        "*concerned whimper* Oh no! ",
        "*attentive stance* That doesn't sound good. ",
        "*alert ears* I hear a problem! "
    ],
    excitement: [
        "*excited tail wag* Great question! ",
        "*happy bounce* I know this one! ",
        "*playful bark* Ooh! I can help with that! "
    ],
    thinking: [
        "*thoughtful head tilt* Hmm, let me think... ",
        "*paws at ground thoughtfully* Let's see... ",
        "*focused expression* Analyzing this... "
    ],
    encouragement: [
        "*encouraging nuzzle* You're doing great! ",
        "*supportive bark* You've got this! ",
        "*happy tail wag* That's the right approach! "
    ],
    default: [
        "*curious tail wag* Let me see... "
    ]
};

function detectCategory(input) {
    if (input.includes('cool') || input.includes('cold') || input.includes('freeze') || 
        input.includes('ice') || input.includes('temperature') || input.includes('warm')) {
        return 'cooling_issue';
    } else if (input.includes('noise') || input.includes('loud') || input.includes('sound') || 
               input.includes('rattle') || input.includes('buzz')) {
        return 'noise_problem';
    } else if (input.includes('maintain') || input.includes('clean') || input.includes('filter') || 
               input.includes('service')) {
        return 'maintenance';
    } else if (input.includes('install') || input.includes('setup') || input.includes('new') || 
               input.includes('replace')) {
        return 'installation';
    } else if (input.includes('efficient') || input.includes('save') || input.includes('bill') || 
               input.includes('cost') || input.includes('energy')) {
        return 'efficiency';
    }

    return 'general';
}

function getRandomPetPhrase(category) {
    if (category === 'cooling_issue' || category === 'noise_problem') {
        return petPhrases.concern[Math.floor(Math.random() * petPhrases.concern.length)];
    } else if (category === 'maintenance' || category === 'installation') {
        return petPhrases.encouragement[Math.floor(Math.random() * petPhrases.encouragement.length)];
    } else if (category === 'efficiency') {
        return petPhrases.excitement[Math.floor(Math.random() * petPhrases.excitement.length)];
    } else {
        return petPhrases.greeting[Math.floor(Math.random() * petPhrases.greeting.length)];
    }
}

function findResponse(userInput, category = null) {
    const input = userInput.toLowerCase();
    const detectedCategory = category || detectCategory(input);
    const phrase = getRandomPetPhrase(detectedCategory);

    let response = '';

    const allCategories = [
        ...knowledgeBase.components,
        ...knowledgeBase.diagnostics,
        ...knowledgeBase.maintenance,
        ...knowledgeBase.installation,
        ...knowledgeBase.efficiency,
        ...knowledgeBase.brands,
        ...knowledgeBase.advanced,
        ...(knowledgeBase.troubleshooting.cooling || []),
        ...(knowledgeBase.troubleshooting.noise || [])
    ];

    let bestMatch = null;
    let maxMatches = 0;

    for (const item of allCategories) {
        const matches = item.keywords.filter(keyword => input.includes(keyword)).length;
        if (matches > 0 && matches > maxMatches) {
            maxMatches = matches;
            bestMatch = item;
        }
    }

    if (bestMatch) {
        response = bestMatch.response;
    } else {
        response = knowledgeBase.default;
    }

    return {
        text: response,
        type: detectedCategory === 'cooling_issue' || detectedCategory === 'noise_problem' ? 'concern' : 
              detectedCategory === 'maintenance' || detectedCategory === 'installation' ? 'encouragement' :
              detectedCategory === 'efficiency' ? 'excitement' : 'greeting',
        suggestions: [
            "What's wrong with my compressor?",
            "How do I check refrigerant charge?",
            "My AC is making noise"
        ]
    };
}

export { findResponse, petPhrases };
