import type { SymptomReferenceItem } from '../types';

export const SYMPTOM_REFERENCES: SymptomReferenceItem[] = [
  {
    id: 'fever',
    category: 'common',
    title: { en: 'Fever & Chills', te: 'జ్వరం & చలి' },
    summary: {
      en: 'Temporary rise in body temperature often seen during seasonal viral or bacterial infections.',
      te: 'సీజనల్ వైరల్ లేదా ఇన్ఫెక్షన్ల సమయంలో శరీర ఉష్ణోగ్రత తాత్కాలికంగా పెరగడం.',
    },
    warningSigns: {
      en: [
        'Fever above 103°F (39.4°C) or lasting more than 3 days',
        'Confusion, stiff neck, severe headache, or breathing trouble',
      ],
      te: [
        '103°F (39.4°C) కంటే ఎక్కువ లేదా 3 రోజులకు మించి జ్వరం ఉండటం',
        'గందరగోళం, మెడ బిగుతు, తీవ్ర తలనొప్పి లేదా శ్వాస ఇబ్బంది',
      ],
    },
  },
  {
    id: 'cough',
    category: 'respiratory',
    title: { en: 'Cough & Sore Throat', te: 'దగ్గు & గొంతు నొప్పి' },
    summary: {
      en: 'Airway irritation commonly linked to colds, dust, seasonal allergies, or throat inflammation.',
      te: 'జలుబు, దుమ్ము, అలెర్జీలు లేదా గొంతు వాపు వల్ల వచ్చే శ్వాసకోశ చికాకు.',
    },
    warningSigns: {
      en: [
        'Cough lasting longer than 2–3 weeks or coughing up blood',
        'Wheezing, bluish lips, or difficulty swallowing liquids',
      ],
      te: [
        '2–3 వారాలు దాటినా తగ్గని దగ్గు లేదా దగ్గులో రక్తం రావడం',
        'ఈల శబ్దం, పెదవులు నీలంగా మారడం లేదా నీరు మింగడం కష్టం',
      ],
    },
  },
  {
    id: 'stomach',
    category: 'digestive',
    title: { en: 'Stomach Ache & Acidity', te: 'కడుపు నొప్పి & ఎసిడిటీ' },
    summary: {
      en: 'Digestive discomfort related to gas, reflux, mild food sensitivity, or stomach bugs.',
      te: 'గ్యాస్, ఎసిడిటీ, ఆహార అసహనం లేదా కడుపు ఇన్ఫెక్షన్ వల్ల కలిగే అసౌకర్యం.',
    },
    warningSigns: {
      en: [
        'Sharp lower-right abdominal pain or rigid abdomen',
        'Vomiting blood, black stools, or inability to keep fluids down',
      ],
      te: [
        'కుడివైపు కింది కడుపులో తీవ్ర నొప్పి లేదా కడుపు గట్టిగా మారడం',
        'రక్తపు వాంతులు, నల్లని మలం లేదా నీరు కూడా నిలవకపోవడం',
      ],
    },
  },
  {
    id: 'chest-breathing',
    category: 'urgent',
    title: { en: 'Chest Pain or Breathing Difficulty', te: 'ఛాతీ నొప్పి లేదా శ్వాస ఆడకపోవడం' },
    summary: {
      en: 'Requires immediate medical evaluation—never attempt to wait out unexplained chest pressure or breathlessness.',
      te: 'తక్షణ వైద్య పరీక్ష అవసరం—కారణం తెలియని ఛాతీ నొప్పి లేదా శ్వాస ఇబ్బందిని ఎప్పుడూ నిర్లక్ష్యం చేయవద్దు.',
    },
    warningSigns: {
      en: [
        'Squeezing chest pressure spreading to arm, jaw, or back',
        'Unable to speak full sentences, cold sweats, or fainting — Call 112',
      ],
      te: [
        'చేయి, దవడ లేదా వీపుకు పాకే ఛాతీ ఒత్తిడి',
        'మాట్లాడలేకపోవడం, చల్లని చెమటలు లేదా మూర్ఛ — వెంటనే 112 కు కాల్ చేయండి',
      ],
    },
  },
];

export const INDIA_EMERGENCY_NUMBERS = [
  { label: { en: 'National Emergency (All-in-One)', te: 'జాతీయ అత్యవసర నంబర్' }, number: '112' },
  { label: { en: 'Medical Ambulance', te: 'వైద్య అంబులెన్స్' }, number: '108' },
  { label: { en: 'Maternal & Child Health Ambulance', te: 'మాతా శిశు అంబులెన్స్' }, number: '102' },
];
