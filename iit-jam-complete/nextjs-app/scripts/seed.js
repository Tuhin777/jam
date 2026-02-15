// ══════════════════════════════════════════════════════════
// IIT JAM Chemistry — Supabase Seed Script
// Run: node scripts/seed.js
// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
// ══════════════════════════════════════════════════════════

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY  // service role for admin insert
);

const SYLLABUS = [
  {
    "subject": "Basic Mathematics",
    "chapter_name": "Basic Mathematical Concepts",
    "topics": [
      {
        "topic_name": "Functions",
        "description": "Functions, maxima and minima",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Integrals",
        "description": "Integration techniques and applications",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ordinary Differential Equations",
        "description": "ODEs and their solutions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Vectors and Matrices",
        "description": "Vector operations and matrix algebra",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Determinants",
        "description": "Properties and applications of determinants",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Elementary Statistics",
        "description": "Basic statistical concepts and probability",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Atomic and Molecular Structure",
    "topics": [
      {
        "topic_name": "Quantum Theory Basics",
        "description": "Planck's black body radiation, Photoelectric effect, Bohr's theory, de Broglie postulate",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Quantum Mechanics",
        "description": "Heisenberg's Uncertainty Principle, Schr\u00f6dinger's wave equation, postulates of quantum mechanics",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Wave Functions and Operators",
        "description": "Normalized and orthogonal wave functions, complex conjugates, significance of \u03a8\u00b2, Operators",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Particle in a Box",
        "description": "One-dimensional box problem",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Hydrogen Atom",
        "description": "Radial and angular wave functions, radial probability distribution, energy spectrum",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Atomic Orbitals",
        "description": "Shapes of s, p, d and f orbitals",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Electronic Configuration",
        "description": "Pauli's Exclusion Principle, Hund's rule of maximum multiplicity",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Gaseous State",
    "topics": [
      {
        "topic_name": "Kinetic Molecular Theory",
        "description": "Collision frequency, collision diameter, mean free path, viscosity of gases",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Maxwell-Boltzmann Distribution",
        "description": "Molecular velocities, law of equipartition of energy, molecular basis of heat capacities",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ideal and Real Gases",
        "description": "Ideal gases, deviations from ideal behavior, van der Waals equation of state",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Critical State",
        "description": "Critical state, law of corresponding states",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Liquid State",
    "topics": [
      {
        "topic_name": "Properties of Liquids",
        "description": "Vapor pressure, surface tension, coefficient of viscosity and their applications",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Effect of Concentration and Temperature",
        "description": "Effect of solute concentration on surface tension and viscosity; effect of temperature on viscosity",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Solid State",
    "topics": [
      {
        "topic_name": "Crystal Systems",
        "description": "Unit cells, Miller indices, crystal systems and Bravais Lattices",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "X-ray Diffraction",
        "description": "X-ray diffraction, Bragg's Law",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Crystal Structures",
        "description": "Structure of NaCl, CsCl, KCl, diamond, and graphite",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Close Packing",
        "description": "Close packing in metals and metal compounds, semiconductors, insulators",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Crystal Defects",
        "description": "Defects in crystals, lattice energy, isomorphism, heat capacity of solids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Chemical Thermodynamics",
    "topics": [
      {
        "topic_name": "Mathematical Treatment",
        "description": "Exact and inexact differentials, partial derivatives, Euler's reciprocity, cyclic rule",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Laws of Thermodynamics",
        "description": "Reversible and irreversible processes, Laws of thermodynamics, thermochemistry",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Thermodynamic Functions",
        "description": "Enthalpy, entropy, Gibbs free energy, their properties and applications",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Partial Molar Quantities",
        "description": "Partial molar quantities, dependence on composition, Gibbs Duhem equation, chemical potential",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Chemical and Phase Equilibria",
    "topics": [
      {
        "topic_name": "Law of Mass Action",
        "description": "Law of mass action, Kp, Kc, Kx and Kn, effect of temperature on K, Le-Chatelier principle",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ionic Equilibria",
        "description": "Ionic equilibria in solutions, pH and buffer solutions, salt hydrolysis",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Solubility Equilibria",
        "description": "Solubility and solubility product, acid-base titration curves, indicators",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Dilute Solutions",
        "description": "Raoult's and Henry's Laws, colligative properties",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Phase Equilibria",
        "description": "Gibbs phase rule, phase equilibria, single and two-component phase diagrams",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Electrochemistry",
    "topics": [
      {
        "topic_name": "Conductivity",
        "description": "Conductivity, equivalent and molar conductivity, Kohlrausch law, Debye-H\u00fcckel-Onsager equation",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ionic Transport",
        "description": "Ionic velocities, mobilities, transference numbers, applications of conductance measurement",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Electrolysis",
        "description": "Faraday's laws of electrolysis, applications in metallurgy and industry",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Electrochemical Cells",
        "description": "EMF of a cell, Nernst equation, standard electrode potential, electrochemical series",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Concentration Cells",
        "description": "Concentration cells with and without transference, applications of EMF measurements",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Chemical Kinetics",
    "topics": [
      {
        "topic_name": "Rate Laws",
        "description": "Order and molecularity, differential and integrated rate expressions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Complex Reactions",
        "description": "Opposing, parallel, and consecutive reactions, steady state approximation, chain reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Unimolecular Reactions",
        "description": "Lindemann mechanism for unimolecular reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Temperature Dependence",
        "description": "Arrhenius equation, activation energy, collision theory of reaction rates",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Catalysis",
        "description": "Types of catalysts, mechanisms at solid surfaces, enzyme catalysis (Michaelis-Menten), acid-base catalysis",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Adsorption",
    "topics": [
      {
        "topic_name": "Adsorption Phenomena",
        "description": "Gibbs adsorption equation, adsorption isotherms, types of adsorption",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Surface Chemistry",
        "description": "Surface area of adsorbents, surface films on liquids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Physical Chemistry",
    "chapter_name": "Spectroscopy",
    "topics": [
      {
        "topic_name": "Beer-Lambert's Law",
        "description": "Beer-Lambert's law and applications",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Spectroscopic Techniques",
        "description": "Fundamental concepts of rotational, vibrational, electronic and magnetic resonance spectroscopy",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Organic Chemistry",
    "chapter_name": "Basic Concepts in Organic Chemistry and Stereochemistry",
    "topics": [
      {
        "topic_name": "Electronic Effects",
        "description": "Resonance, inductive, hyperconjugation and steric effects, applications to acid/base properties",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Optical Isomerism",
        "description": "Optical isomerism with and without stereocenters (allenes, biphenyls)",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Conformational Analysis",
        "description": "Conformation of acyclic systems (ethane/n-propane/n-butane) and cyclic systems (cyclohexanes, decalins)",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Organic Chemistry",
    "chapter_name": "Organic Reaction Mechanism and Synthetic Applications",
    "topics": [
      {
        "topic_name": "Reactive Intermediates",
        "description": "Chemistry of carbocations, carbanions, free radicals, carbenes, nitrenes, benzynes",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Substitution and Elimination",
        "description": "Nucleophilic substitution and elimination reactions and mechanisms",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Named Reactions - I",
        "description": "Hofmann-Curtius-Lossen rearrangement, Wolff rearrangement, Simmons-Smith reaction",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Named Reactions - II",
        "description": "Reimer-Tiemann, Michael, Darzens, Wittig and McMurry reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Rearrangements",
        "description": "Pinacol-pinacolone, Favorskii, benzilic acid rearrangement, Baeyer-Villiger reaction",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Redox Reactions",
        "description": "Oxidation and reduction reactions in organic chemistry",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Organometallic Reagents",
        "description": "Grignard, organolithium, organocopper and organozinc (Reformatsky) reagents",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Pericyclic Reactions",
        "description": "Diels-Alder, electrocyclic and sigmatropic reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Functional Group Transformations",
        "description": "Functional group inter-conversions and structural problems using chemical reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Organic Chemistry",
    "chapter_name": "Qualitative Organic Analysis",
    "topics": [
      {
        "topic_name": "Chemical Tests",
        "description": "Identification of functional groups by chemical tests",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Spectroscopic Analysis",
        "description": "Elementary UV, IR and \u00b9H NMR spectroscopic techniques for structural elucidation",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Organic Chemistry",
    "chapter_name": "Natural Products Chemistry",
    "topics": [
      {
        "topic_name": "Alkaloids",
        "description": "Chemistry of alkaloids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Steroids",
        "description": "Chemistry of steroids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Terpenes",
        "description": "Chemistry of terpenes",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Carbohydrates",
        "description": "Chemistry of carbohydrates",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Amino Acids and Peptides",
        "description": "Chemistry of amino acids and peptides",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Nucleic Acids",
        "description": "Chemistry of nucleic acids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Organic Chemistry",
    "chapter_name": "Aromatic and Heterocyclic Chemistry",
    "topics": [
      {
        "topic_name": "Aromatic Hydrocarbons",
        "description": "Monocyclic, bicyclic and tricyclic aromatic hydrocarbons, aromaticity",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Heterocyclic Compounds",
        "description": "Monocyclic compounds with one hetero atom: synthesis, reactivity and properties",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Aromatic Substitution",
        "description": "Electrophilic and nucleophilic aromatic substitution reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Periodic Table",
    "topics": [
      {
        "topic_name": "Periodic Classification",
        "description": "Periodic classification, Aufbau's principle, periodicity",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Periodic Trends",
        "description": "Variations of orbital energy, effective nuclear charge, atomic/covalent/ionic radii, ionization enthalpy, electron gain enthalpy, electronegativity",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Molecular Electronic Configuration",
        "description": "Electronic configuration of diatomic molecules (first and second row elements)",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Extractions of Metals",
    "topics": [
      {
        "topic_name": "Metallurgy",
        "description": "General methods of isolation and purification of elements",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ellingham Diagram",
        "description": "Principles and applications of Ellingham diagram",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Chemical Bonding and Shapes of Molecules",
    "topics": [
      {
        "topic_name": "Ionic Bonding",
        "description": "Packing of ions, radius ratio rule, Born-Land\u00e9 equation, Kapustinskii expression, Madelung constant, Born-Haber cycle",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Ionic Interactions",
        "description": "Solvation energy, polarizing power and polarizability, Fajan's rules",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Covalent Bonding",
        "description": "Lewis structure, valence bond theory, hybridization, molecular orbital theory",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Molecular Orbitals",
        "description": "MO diagrams of diatomic and polyatomic molecules, multiple bonding (\u03c3 and \u03c0 bonds), bond lengths",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Intermolecular Forces",
        "description": "van der Waals forces, ion-dipole, dipole-dipole interactions, hydrogen bonding",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Molecular Properties",
        "description": "Effect of intermolecular forces on melting/boiling points, solubility, bond dipole, dipole moment, polarizabilities",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "VSEPR Theory",
        "description": "VSEPR theory and shapes of molecules, ionic solids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Main Group Elements (s and p blocks)",
    "topics": [
      {
        "topic_name": "Alkali and Alkaline Earth Metals",
        "description": "Reactions with oxygen, hydrogen and water; metals in liquid ammonia; gradation in properties",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Group 13-14 Chemistry",
        "description": "Inert pair effect, synthesis and properties of diborane, silane; allotropes of carbon",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Group 15-16 Chemistry",
        "description": "Ammonia, phosphine, hydrogen sulphide; oxides of nitrogen, phosphorus and sulphur; oxoacids",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Group 17 Chemistry and Noble Gases",
        "description": "Oxoacids of chlorine, halides of silicon and phosphorus; synthesis of xenon fluorides",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Inorganic Polymers",
        "description": "Synthesis and properties of borazine, silicone and phosphazene",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Transition Metals (d block)",
    "topics": [
      {
        "topic_name": "d-Block Element Characteristics",
        "description": "Characteristics of d-block elements, oxides, hydroxides and salts of first row metals",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Coordination Complexes",
        "description": "Structure, isomerism, reaction mechanism and electronic spectra of coordination complexes",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Bonding Theories",
        "description": "VB, MO and crystal field theory for structure, color and magnetic properties",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Organometallic Compounds",
        "description": "Metal carbonyls, metal nitrosyls and metallocenes",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Homogeneous Catalysis",
        "description": "Homogeneous catalysis involving Wilkinson's catalyst",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Bioinorganic Chemistry",
    "topics": [
      {
        "topic_name": "Essential Elements",
        "description": "Essential and trace elements of life, basic reactions in biological systems, role of metal ions (Fe\u00b2\u207a, Zn\u00b2\u207a)",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Metalloproteins",
        "description": "Structure and function of myoglobin, hemoglobin and carbonic anhydrase",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Instrumental Methods of Analysis",
    "topics": [
      {
        "topic_name": "Electroanalytical Techniques",
        "description": "Basic principles and applications of conductometry, potentiometry",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Spectrophotometry",
        "description": "UV-vis spectrophotometry principles and applications",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Environmental Analysis",
        "description": "Analysis of water, air and soil samples",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  },
  {
    "subject": "Inorganic Chemistry",
    "chapter_name": "Analytical Chemistry",
    "topics": [
      {
        "topic_name": "Qualitative and Quantitative Analysis",
        "description": "Principles of qualitative and quantitative analysis",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Titrations",
        "description": "Acid-base, oxidation-reduction and complexometric titrations using EDTA, precipitation reactions",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Indicators and Reagents",
        "description": "Use and types of indicators, organic reagents in inorganic analysis",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Radioactivity and Isotopes",
        "description": "Radioactivity, nuclear reactions, applications of isotopes",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      },
      {
        "topic_name": "Error Analysis",
        "description": "Mathematical treatment in error analysis, elementary statistics and probability theory",
        "youtube_video_id": "",
        "drive_pdf_link": ""
      }
    ]
  }
];

async function seed() {
  console.log('🌱 Seeding syllabus...');
  let order = 0;
  const rows = [];

  for (const chapter of SYLLABUS) {
    for (const topic of chapter.topics) {
      rows.push({
        subject: chapter.subject,
        chapter_name: chapter.chapter_name,
        topic_name: topic.topic_name,
        description: topic.description || null,
        youtube_video_id: topic.youtube_video_id || null,
        drive_pdf_link: topic.drive_pdf_link || null,
        display_order: order++,
      });
    }
  }

  const { error } = await supabase
    .from('syllabus')
    .upsert(rows, { onConflict: 'subject,chapter_name,topic_name' });

  if (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }

  console.log(`✅ Seeded ${rows.length} topics across ${SYLLABUS.length} chapters.`);
}

seed();
