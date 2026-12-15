export type EngineeredLineType =
  | 'bridgesBoardwalks'
  | 'curbGutter'
  | 'deskRaisedPlatforms'
  | 'openSpaceStructures'
  | 'pads'
  | 'retainingStructures'
  | 'roads'
  | 'stairs'
  | 'trails'

export type InfraAttributeField = {
  fieldKey?: string
  label: string
  options?: string[]
  kind?: 'text' | 'textarea' | 'number'
  unit?: string
  helperText?: string
  required?: boolean
}

export type InfraDistressField = {
  fieldKey: string
  label: string
  options?: string[]
  kind?: 'severity' | 'text'
  materials?: string[]
  materialField?: string
  alwaysVisible?: boolean
  helperText?: string
}

export type InfraQuestionGroup = {
  id: string
  title: string
  questions: {
    fieldKey: string
    label: string
    options: string[]
    helperText?: string
  }[]
}

export type OpenSpaceConditionOption = {
  rating: 1 | 2 | 3 | 4 | 5
  levelLabel: string
  riskLabel: string
  value: string
  description: string
}

export type OpenSpaceConditionCategory = {
  fieldKey: string
  observationKey: string
  label: string
  weight: number
  weightLabel: string
  criterion: string
  observationPlaceholder: string
  required?: boolean
  options: OpenSpaceConditionOption[]
}

export const infraSeverityOptions = [
  'Minor',
  'Major - NOT Affecting Stability',
  'Major - Affecting Stability',
]

export const curbMaterialOptions = [
  'Asphalt',
  'Composite',
  'Concrete',
  'Paving Stone',
  'Plastic',
  'Rubber',
  'Unknown',
  'Wood',
]

export const bridgeMaterialOptions = [
  'Wood and Metal',
  'Wood',
  'Concrete',
  'Concrete and Metal',
  'Metal',
  'Asphalt',
  'Wood and Concrete',
  'Composite',
  'Unknown',
]

export const deckMaterialOptions = [
  'Asphalt',
  'Brick',
  'Composite',
  'Concrete',
  'Concrete and Paving Stone',
  'Gravel',
  'Natural',
  'Paving Stone',
  'Plastic',
  'Unknown',
  'Wood',
]

export const retainingMaterialOptions = [
  'Blocks / Bricks',
  'Concrete',
  'Metal',
  'Stone',
  'Tires',
  'Unknown',
  'Wood',
]

export const roadSurfaceTypeOptions = [
  'Asphalt',
  'Concrete',
  'Concrete and Paving Stone',
  'Concrete with Exposed Aggregate',
  'Gravel',
  'Limestone',
  'Mulch',
  'Natural',
  'Paving Stone',
  'Poured In Place Rubber',
  'Rubber Tile',
  'Shale',
  'Skate Tile',
  'Unknown',
  'Stabilized Gravel',
]

export const padTypeOptions = [
  'Pad',
  'Plaza',
  'Parking Lot',
  'Curb Access Ramp',
]

export const infraDistressOrder = [
  'Pushed Outward or Bulged',
  'Chipping',
  'Cracking',
  'Splitting',
  'Rotting',
  'Rusting',
  'Deformation (Bent)',
  'Paint Peeling',
  'Worn',
  'Distortion',
  'Loose Connections / Missing Parts',
  'Leaning',
  'Loose Base',
  'Flooring Gaps of 25mm or More?',
  'Other Distress',
]

export function getInfraDistressOrder(label: string): number {
  const idx = infraDistressOrder.findIndex((item) => label.startsWith(item))
  return idx === -1 ? infraDistressOrder.length : idx
}

export const stairsPrimaryFields: InfraAttributeField[] = [
  {
    label: 'Type',
    options: ['Staircase', 'Steps', 'Terraced Steps'],
    helperText: '3 steps or fewer the asset type is "Steps"',
    required: true,
  },
  {
    label: 'Material',
    options: ['Block', 'Combo', 'Concrete', 'Metal', 'Stone', 'Unknown', 'Wood'],
    helperText: '"Combo" is 2 or 3 combinations of Metal, Wood, Stone/Concrete',
    required: true,
  },
  { label: 'Width', kind: 'text', unit: 'm', required: true },
  { label: 'Riser_Height', kind: 'text', unit: 'mm', required: true },
  { label: 'Tread_Depth', kind: 'text', unit: 'mm', required: true },
  { label: 'Physical_Length', kind: 'text', unit: 'm' },
  {
    label: 'Number_Of_Stairs',
    kind: 'text',
    helperText: 'Do not count the ground, count each artificial step',
    required: true,
  },
  { label: 'Rest_Stops', kind: 'text', required: true },
  { label: 'Hand_Rail', options: ['N/A', 'No', 'Yes'], required: true },
  { label: 'Bike_Ramp_Type', options: ['None', 'Single', 'Double', 'Unknown'], required: true },
  { label: 'Tag_Num', kind: 'text', helperText: 'Put "N/A" if not present.' },
]

export const curbPrimaryFields: InfraAttributeField[] = [
  { label: 'Material', options: curbMaterialOptions, required: true },
  {
    label: 'Type',
    options: ['Bed Enclosure', 'Curb', 'Curb and Gutter'],
    helperText: 'Change Type to "Bed Enclosure" IF asset is only for the Hort Bed (DONT change Concrete curbing around parking lot island etc)',
    required: true,
  },
  { label: 'Height', kind: 'text', unit: 'm', required: true },
  { label: 'Configuration', options: ['Straight-Face', 'Rolled'], required: true },
]

export const curbConditionFields: InfraAttributeField[] = [
  { fieldKey: 'Condition Material', label: 'Material', options: curbMaterialOptions, required: true },
  { label: 'Length', kind: 'text', unit: 'm', required: true },
  { label: 'Width', kind: 'text', unit: 'm', required: true },
  { label: 'Drop Curb', options: ['Yes', 'No'], required: true },
]

export const curbDistressFields: InfraDistressField[] = [
  {
    fieldKey: 'Curb: Pushed Outward or Bulged',
    label: 'Pushed Outward or Bulged',
    materialField: 'Condition Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Curb: Chipping',
    label: 'Chipping',
    materialField: 'Condition Material',
    materials: ['Concrete', 'Paving Stone', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Cracking',
    label: 'Cracking',
    materialField: 'Condition Material',
    materials: ['Concrete', 'Paving Stone', 'Asphalt', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Splitting',
    label: 'Splitting',
    materialField: 'Condition Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Rotting',
    label: 'Rotting',
    materialField: 'Condition Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Rusting',
    label: 'Rusting',
    materialField: 'Condition Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Curb: Deformation (Bent)',
    label: 'Deformation (Bent)',
    materialField: 'Condition Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Curb: Paint Peeling',
    label: 'Paint Peeling',
    materialField: 'Condition Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Worn',
    label: 'Worn',
    materialField: 'Condition Material',
    materials: ['Composite', 'Plastic', 'Rubber', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Distortion',
    label: 'Distortion',
    materialField: 'Condition Material',
    materials: ['Composite', 'Plastic', 'Rubber', 'Unknown'],
  },
  {
    fieldKey: 'Curb: Loose Connections / Missing Parts',
    label: 'Loose Connections / Missing Parts',
    materialField: 'Condition Material',
    materials: curbMaterialOptions,
  },
  {
    fieldKey: 'Curb: Leaning',
    label: 'Leaning',
    materialField: 'Condition Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Curb: Loose Base',
    label: 'Loose Base',
    materialField: 'Condition Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Curb: Other Distress',
    label: 'Other Distress',
    materialField: 'Condition Material',
    materials: curbMaterialOptions,
  },
]

export const bridgePrimaryFields: InfraAttributeField[] = [
  {
    label: 'Type',
    options: ['Major Pedestrian', 'Minor Pedestrian', 'Boardwalk - Non-Structural', 'Boardwalk - Structural'],
    required: true,
  },
  { label: 'Material', options: bridgeMaterialOptions, required: true },
  { label: 'Bridge_Handrail', options: ['None', 'Single', 'Double', 'Unknown'], required: true },
  { label: 'Bridge Number', kind: 'text', helperText: 'Put "N/A" if not present', required: true },
]

export const bridgeSecondaryFields: InfraAttributeField[] = [
  { label: 'Walkway and Railing Material', options: bridgeMaterialOptions },
]

const woodBridgeMaterials = ['Wood', 'Wood and Metal', 'Wood and Concrete', 'Unknown']
const metalBridgeMaterials = ['Metal', 'Wood and Metal', 'Concrete and Metal', 'Unknown']
const concreteBridgeMaterials = ['Concrete', 'Concrete and Metal', 'Wood and Concrete', 'Asphalt', 'Unknown']
const compositeBridgeMaterials = ['Composite', 'Unknown']

export function buildBridgeDistressFields(prefix: 'Base Support' | 'Walkway', materialField: string, includeFlooringGaps: boolean): InfraDistressField[] {
  const fields: InfraDistressField[] = [
    { fieldKey: `${prefix}: Chipping`, label: 'Chipping', materialField, materials: concreteBridgeMaterials },
    { fieldKey: `${prefix}: Cracking`, label: 'Cracking', materialField, materials: concreteBridgeMaterials },
    { fieldKey: `${prefix}: Splitting`, label: 'Splitting', materialField, materials: woodBridgeMaterials },
    { fieldKey: `${prefix}: Rotting`, label: 'Rotting', materialField, materials: woodBridgeMaterials },
    { fieldKey: `${prefix}: Rusting`, label: 'Rusting', materialField, materials: metalBridgeMaterials },
    { fieldKey: `${prefix}: Deformation (Bent)`, label: 'Deformation (Bent)', materialField, materials: metalBridgeMaterials },
    { fieldKey: `${prefix}: Paint Peeling`, label: 'Paint Peeling', materialField, materials: [...new Set([...woodBridgeMaterials, ...metalBridgeMaterials])] },
    { fieldKey: `${prefix}: Worn`, label: 'Worn', materialField, materials: compositeBridgeMaterials },
    { fieldKey: `${prefix}: Distortion`, label: 'Distortion', materialField, materials: compositeBridgeMaterials },
    { fieldKey: `${prefix}: Loose Connections / Missing Parts`, label: 'Loose Connections / Missing Parts', alwaysVisible: true },
    { fieldKey: `${prefix}: Other Distress`, label: 'Other Distress', alwaysVisible: true },
  ]
  if (prefix === 'Base Support') {
    fields.push({ fieldKey: `${prefix}: Leaning`, label: 'Leaning', alwaysVisible: true })
  }
  if (includeFlooringGaps) {
    fields.push({
      fieldKey: `${prefix}: Flooring Gaps of 25mm or More?`,
      label: 'Flooring Gaps of 25mm or More?',
      options: ['Yes', 'No'],
      alwaysVisible: true,
    })
  }
  return fields
}

export const bridgePrimaryDistressFields = buildBridgeDistressFields('Base Support', 'Material', false)
export const bridgeSecondaryDistressFields = buildBridgeDistressFields('Walkway', 'Walkway and Railing Material', true)

export const deckPrimaryFields: InfraAttributeField[] = [
  {
    label: 'Type',
    options: ['Boat Launch', 'Deck', 'Dock', 'Lookout - Structural', 'Unknown', 'Viewpoint'],
    required: true,
  },
  {
    label: 'Does it have Structural Fundation ?',
    options: ['Yes', 'No'],
    required: true,
  },
  {
    label: 'Material',
    options: deckMaterialOptions,
    required: true,
  },
  {
    label: 'TAG NUMBER',
    kind: 'text',
    helperText: 'Put "N/A" if not applicable.',
    required: true,
  },
]

export const deckSecondaryFields: InfraAttributeField[] = [
  {
    label: 'Railing',
    options: ['Yes', 'No'],
    required: true,
  },
  {
    label: 'Railing Material',
    options: bridgeMaterialOptions,
    required: true,
  },
]

export const deckPrimaryDistressFields: InfraDistressField[] = [
  {
    fieldKey: 'Deck Floor: Chipping',
    label: 'Chipping',
    materialField: 'Material',
    materials: ['Brick', 'Concrete', 'Concrete and Paving Stone', 'Paving Stone', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Cracking',
    label: 'Cracking',
    materialField: 'Material',
    materials: ['Asphalt', 'Brick', 'Concrete', 'Concrete and Paving Stone', 'Paving Stone', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Splitting',
    label: 'Splitting',
    materialField: 'Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Rotting',
    label: 'Rotting',
    materialField: 'Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Rusting',
    label: 'Rusting',
    materialField: 'Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Deformation (Bent)',
    label: 'Deformation (Bent)',
    materialField: 'Material',
    materials: ['Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Paint Peeling',
    label: 'Paint Peeling',
    materialField: 'Material',
    materials: ['Wood', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Worn',
    label: 'Worn',
    materialField: 'Material',
    materials: ['Composite', 'Plastic', 'Gravel', 'Natural', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Distortion',
    label: 'Distortion',
    materialField: 'Material',
    materials: ['Composite', 'Plastic', 'Unknown'],
  },
  {
    fieldKey: 'Deck Floor: Loose Connections / Missing Parts',
    label: 'Loose Connections / Missing Parts',
    alwaysVisible: true,
  },
  {
    fieldKey: 'Deck Floor: Leaning',
    label: 'Leaning',
    alwaysVisible: true,
  },
  {
    fieldKey: 'Deck Floor: Loose Base',
    label: 'Loose Base',
    alwaysVisible: true,
  },
  {
    fieldKey: 'Deck Floor: Other Distress',
    label: 'Other Distress',
    alwaysVisible: true,
  },
]

export const deckSecondaryDistressFields = buildBridgeDistressFields('Walkway', 'Railing Material', false).map((field) => ({
  ...field,
  fieldKey: field.fieldKey.replace('Walkway:', 'Deck Railing:'),
}))

export const padPrimaryFields: InfraAttributeField[] = [
  {
    label: 'Type',
    options: padTypeOptions,
    required: true,
  },
  {
    label: 'Material',
    options: roadSurfaceTypeOptions,
    required: true,
  },
  {
    label: 'Number of Parking Spaces',
    kind: 'text',
    helperText: 'Put "N/A" if not applicable.',
    required: true,
  },
]

export const openSpaceStructuresPrimaryFields: InfraAttributeField[] = [
  {
    label: 'Structure Sub-Type',
    options: [
      'Picnic Shelter',
      'Gazebo',
      'Pergola',
      'Arch',
      'Sunshade',
      'Dugout Shelter',
      'Animal Shelter',
      'Stage',
      'Pavilion',
      'Other',
    ],
    required: true,
  },
  {
    label: 'Roof Cladding',
    options: [
      'Standing Seam Metal',
      'Metal',
      'Wood',
      'Composite',
      'Asphalt Shingles',
      'Other',
      'Not Applicable',
    ],
    required: true,
  },
  {
    label: 'Footprint Dimensions',
    kind: 'text',
    unit: 'm²',
    helperText: 'Approximate footprint area (m²) or length × width',
    required: true,
  },
  {
    label: 'Power / Lighting Present',
    options: [
      'None / Unserviced',
      'LED Perimeter & Interior Lighting',
      'Interior Lighting Only',
      'Electrical Receptacles & Lighting',
      'Solar Lighting',
    ],
    required: true,
  },
  {
    label: 'Weather / Season Conditions',
    options: [
      'Dry / Clear (Spring–Fall)',
      'Overcast / Cool (Spring–Fall)',
      'Wet / Rainy',
      'Winter / Snow & Ice',
    ],
  },
]

export const openSpaceRatingScale: {
  rating: 1 | 2 | 3 | 4 | 5
  shortLabel: string
  riskLabel: string
  toneClass: string
}[] = [
  { rating: 1, shortLabel: '1 · VERY POOR', riskLabel: 'Critical', toneClass: 'rate-1' },
  { rating: 2, shortLabel: '2 · POOR', riskLabel: 'High', toneClass: 'rate-2' },
  { rating: 3, shortLabel: '3 · FAIR', riskLabel: 'Moderate', toneClass: 'rate-3' },
  { rating: 4, shortLabel: '4 · GOOD', riskLabel: 'Low', toneClass: 'rate-4' },
  { rating: 5, shortLabel: '5 · VERY GOOD', riskLabel: 'Minimal', toneClass: 'rate-5' },
]

export const openSpaceConditionCategories: OpenSpaceConditionCategory[] = [
  {
    fieldKey: 'Structural Integrity Rating',
    observationKey: 'Structural Integrity Observations',
    label: 'Structural Integrity',
    weight: 0.3,
    weightLabel: '30%',
    criterion: 'Posts, columns, foundation piers, roof framing (rafters/trusses/beams), and hardware connections',
    observationPlaceholder: 'Enter structural observations, plumb measurements, post base oxidation, anchor bolt checks...',
    required: true,
    options: [
      {
        rating: 1,
        levelLabel: '1 - Very Poor',
        riskLabel: 'Critical',
        value: '1 - Very Poor | Critical',
        description:
          'Active structural collapse/leaning (>5° out of plumb); severe post footings displacement/settlement (>50mm); primary roof trusses, beams, or columns snapped or >50% decayed; widespread shear/corrosion of structural gusset plates/bolts.',
      },
      {
        rating: 2,
        levelLabel: '2 - Poor',
        riskLabel: 'High',
        value: '2 - Poor | High',
        description:
          'Major structural deflection/leaning (2°–5° out of plumb); footing displacement (20–50mm); primary member decay on 25–50% of structural frames; visible fastener corrosion with loose connection joints.',
      },
      {
        rating: 3,
        levelLabel: '3 - Fair',
        riskLabel: 'Moderate',
        value: '3 - Fair | Moderate',
        description:
          'Minor structural movement or settlement (<20mm); decay limited to 10–25% of beams; surface corrosion on metal brackets with no missing hardware; post bases showing mild surface checking.',
      },
      {
        rating: 4,
        levelLabel: '4 - Good',
        riskLabel: 'Low',
        value: '4 - Good | Low',
        description:
          'No significant displacement or lean; negligible decay in frame (<10%); surface rust on metal post shoes; post-to-footing connections sound.',
      },
      {
        rating: 5,
        levelLabel: '5 - Very Good',
        riskLabel: 'Minimal',
        value: '5 - Very Good | Minimal',
        description:
          'Structural members fully plumb and intact; zero foundation settlement; no decay or rot in timber/steel; hardware and connections in near-new condition.',
      },
    ],
  },
  {
    fieldKey: 'Roof Envelope & Enclosure Rating',
    observationKey: 'Roof Envelope & Enclosure Observations',
    label: 'Roof Envelope & Enclosure',
    weight: 0.2,
    weightLabel: '20%',
    criterion: 'Roof cladding (shingles/metal), decking/sheathing, fascia, gutters, and ceiling liner',
    observationPlaceholder: 'Enter roof cladding, fascia, gutter, soffit, or water leak observations...',
    required: true,
    options: [
      {
        rating: 1,
        levelLabel: '1 - Very Poor',
        riskLabel: 'Critical',
        value: '1 - Very Poor | Critical',
        description:
          '>50% roof decking/cladding need replacement; active water penetration causing structural rot; major section of roof membrane/shingles missing; collapsed or missing gutters creating severe foundation washouts.',
      },
      {
        rating: 2,
        levelLabel: '2 - Poor',
        riskLabel: 'High',
        value: '2 - Poor | High',
        description:
          '25–50% roof repair needed; extensive shingle loss or major rust perforation on metal panels; persistent water leaks threatening interior ceiling/framing; damaged fascia and overflowing gutters.',
      },
      {
        rating: 3,
        levelLabel: '3 - Fair',
        riskLabel: 'Moderate',
        value: '3 - Fair | Moderate',
        description:
          '10–25% roof repair needed; localized shingle curling, granule loss, or surface rust on metal roof; minor leak spots during heavy rainfall; gutters sagging or slightly clogged.',
      },
      {
        rating: 4,
        levelLabel: '4 - Good',
        riskLabel: 'Low',
        value: '4 - Good | Low',
        description:
          '<10% minor roof maintenance needed; superficial weathering on cladding/fascia; no active water leaks; gutters fully functional and clean.',
      },
      {
        rating: 5,
        levelLabel: '5 - Very Good',
        riskLabel: 'Minimal',
        value: '5 - Very Good | Minimal',
        description:
          'Roof envelope completely watertight and intact; zero cladding damage or rust; clean fascia and fully functional drainage/gutter system.',
      },
    ],
  },
  {
    fieldKey: 'Material Degradation & Amenities Rating',
    observationKey: 'Material Degradation & Amenities Observations',
    label: 'Material Degradation & Amenities',
    weight: 0.15,
    weightLabel: '15%',
    criterion: 'Decking/flooring, bench seating, decorative railings, millwork, and protective coatings',
    observationPlaceholder: 'Enter flooring, seating, railing, millwork, and coating wear observations...',
    required: true,
    options: [
      {
        rating: 1,
        levelLabel: '1 - Very Poor',
        riskLabel: 'Critical',
        value: '1 - Very Poor | Critical',
        description:
          '>50% floor board or amenity replacement needed; severe rot, splintering, or fungal decay across seating/tables; unsafe sharp edges; complete finish failure with exposed weathered timber/steel.',
      },
      {
        rating: 2,
        levelLabel: '2 - Poor',
        riskLabel: 'High',
        value: '2 - Poor | High',
        description:
          '25–50% replacement needed; deep splits or localized soft-rot (>15mm depth) on seating or railings; noticeable insect damage; major paint/stain peeling (>50% area).',
      },
      {
        rating: 3,
        levelLabel: '3 - Fair',
        riskLabel: 'Moderate',
        value: '3 - Fair | Moderate',
        description:
          '10–25% repair needed; superficial surface checking/splitting along timber grain; worn finish (20–50% peeled); minor splintering on handrails or bench seats.',
      },
      {
        rating: 4,
        levelLabel: '4 - Good',
        riskLabel: 'Low',
        value: '4 - Good | Low',
        description:
          '<10% minor repair needed; superficial weathering; minor wood splinters; protective coat intact with slight fading/chalking.',
      },
      {
        rating: 5,
        levelLabel: '5 - Very Good',
        riskLabel: 'Minimal',
        value: '5 - Very Good | Minimal',
        description:
          'Negligible wear; zero rot, splintering, or insect damage; timber/metal well-sealed with smooth, intact surfaces and finish.',
      },
    ],
  },
  {
    fieldKey: 'Safety, Compliance & Accessibility Rating',
    observationKey: 'Safety, Compliance & Accessibility Observations',
    label: 'Safety, Compliance & Accessibility',
    weight: 0.2,
    weightLabel: '20%',
    criterion: 'Head clearance, barrier railings, slip resistance, ADA/barrier-free access paths, lighting, and site drainage',
    observationPlaceholder: 'Enter head clearance, guardrail, trip hazard, accessibility, or drainage measurements...',
    required: true,
    options: [
      {
        rating: 1,
        levelLabel: '1 - Very Poor',
        riskLabel: 'Critical',
        value: '1 - Very Poor | Critical',
        description:
          'High hazard & non-compliant; low head clearance (<2.0m); guardrails missing or broken; severe floor lip/trip hazard (>25mm); structure inaccessible; standing water pooling beneath shelter; sharp structural protrusions.',
      },
      {
        rating: 2,
        levelLabel: '2 - Poor',
        riskLabel: 'High',
        value: '2 - Poor | High',
        description:
          'Major non-compliance; loose guardrails with continuous gaps; floor elevation drop without required guard/ramp; trip hazards 13–25mm; poor drainage causing localized soil saturation under posts.',
      },
      {
        rating: 3,
        levelLabel: '3 - Fair',
        riskLabel: 'Moderate',
        value: '3 - Fair | Moderate',
        description:
          'Partial compliance; guardrail continuous but slightly loose; trip hazards 6–12mm at entrance; minor water pooling clears within 24 hrs after rain; compliance path slightly restricted.',
      },
      {
        rating: 4,
        levelLabel: '4 - Good',
        riskLabel: 'Low',
        value: '4 - Good | Low',
        description:
          'Mostly compliant; secure guardrails; floor transitions is <6mm variance; + slope drainage to shed water away from structure; barrier-free access maintained.',
      },
      {
        rating: 5,
        levelLabel: '5 - Very Good',
        riskLabel: 'Minimal',
        value: '5 - Very Good | Minimal',
        description:
          'Fully compliant with standards (NBC-AE & accessibility guidelines); uniform head clearance; high-traction flooring; optimal perimeter drainage; safe & hazard-free.',
      },
    ],
  },
  {
    fieldKey: 'Operational & Maintenance Impact Rating',
    observationKey: 'Operational & Maintenance Impact Observations',
    label: 'Operational & Maintenance Impact',
    weight: 0.15,
    weightLabel: '15%',
    criterion: 'Vandalism resistance, ongoing maintenance cost, graffiti, fire risk, and user comfort',
    observationPlaceholder: 'Enter vandalism, graffiti, burn damage, or maintenance burden notes...',
    required: true,
    options: [
      {
        rating: 1,
        levelLabel: '1 - Very Poor',
        riskLabel: 'Critical',
        value: '1 - Very Poor | Critical',
        description:
          'Severe, unmanageable maintenance burden; extensive burn/fire damage; structural graffiti; widespread vandalism; structure frequently subjected to misuse or safety incidents.',
      },
      {
        rating: 2,
        levelLabel: '2 - Poor',
        riskLabel: 'High',
        value: '2 - Poor | High',
        description:
          'High maintenance frequency; recurring graffiti or light burn marks; missing hardware due to vandalism; high annual repair costs relative to asset value.',
      },
      {
        rating: 3,
        levelLabel: '3 - Fair',
        riskLabel: 'Moderate',
        value: '3 - Fair | Moderate',
        description:
          'Moderate maintenance needs; minor graffiti/tagging; occasional minor repairs required for benches or millwork; standard maintenance budget adequate.',
      },
      {
        rating: 4,
        levelLabel: '4 - Good',
        riskLabel: 'Low',
        value: '4 - Good | Low',
        description:
          'Low maintenance burden; rare occurrences of vandalism; easy-to-clean surfaces; minimal annual upkeep required.',
      },
      {
        rating: 5,
        levelLabel: '5 - Very Good',
        riskLabel: 'Minimal',
        value: '5 - Very Good | Minimal',
        description:
          'Vandal-resistant finish; zero graffiti or intentional damage; negligible annual maintenance required beyond routine cleaning.',
      },
    ],
  },
]

export const retainingPrimaryFields: InfraAttributeField[] = [
  { label: 'Type', options: ['Wall', 'Gabion Basket', 'Riprap', 'Unknown'], required: true },
  { label: 'Material', options: retainingMaterialOptions, required: true },
  {
    label: 'Height',
    kind: 'text',
    unit: 'm',
    helperText: 'DONT trust existing value, double check - Record Tallest portion, NOT average. 1.2m or higher we Do NOT condition',
    required: true,
  },
  {
    label: 'Width',
    kind: 'text',
    unit: 'm',
    helperText: 'Depth of the retaining wall - if not possible to measure, estimate. DO NOT leave blank or 0',
    required: true,
  },
]

export const retainingDistressFields: InfraDistressField[] = [
  { fieldKey: 'Retaining: Pushed Outward or Bulged', label: 'Pushed Outward or Bulged', alwaysVisible: true },
  { fieldKey: 'Retaining: Chipping', label: 'Chipping', materialField: 'Material', materials: ['Blocks / Bricks', 'Concrete', 'Stone', 'Unknown'] },
  { fieldKey: 'Retaining: Cracking', label: 'Cracking', materialField: 'Material', materials: ['Blocks / Bricks', 'Concrete', 'Stone', 'Unknown'] },
  { fieldKey: 'Retaining: Splitting', label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Unknown'] },
  { fieldKey: 'Retaining: Rotting', label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Unknown'] },
  { fieldKey: 'Retaining: Rusting', label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Unknown'] },
  { fieldKey: 'Retaining: Deformation (Bent)', label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Unknown'] },
  { fieldKey: 'Retaining: Paint Peeling', label: 'Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Unknown'] },
  { fieldKey: 'Retaining: Worn', label: 'Worn', materialField: 'Material', materials: ['Tires', 'Unknown'] },
  { fieldKey: 'Retaining: Distortion', label: 'Distortion', materialField: 'Material', materials: ['Tires', 'Unknown'] },
  { fieldKey: 'Retaining: Loose Connections / Missing Parts', label: 'Loose Connections / Missing Parts', alwaysVisible: true },
  { fieldKey: 'Retaining: Leaning', label: 'Leaning', alwaysVisible: true },
  { fieldKey: 'Retaining: Other Distress', label: 'Other Distress', alwaysVisible: true },
]

export const roadPrimaryFields: InfraAttributeField[] = [
  { label: 'Surface Type', options: roadSurfaceTypeOptions, required: true },
]

export const trailPrimaryFields: InfraAttributeField[] = [
  {
    label: 'Surface_Type',
    options: [
      'Asphalt',
      'Concrete',
      'Concrete and Paving Stone',
      'Concrete with Exposed Aggregate',
      'Flagstone',
      'Gravel',
      'Limestone',
      'Mulch',
      'Natural',
      'Paving Stone',
      'Rubber Tile',
      'Sand',
      'Shale',
      'Skate Tile',
      'Unknown',
      'Stabilized Gravel',
    ],
    required: true,
  },
  { label: 'Type', options: ['Maintained', 'Unmaintained', 'Unknown'], required: true },
  { label: 'Width', kind: 'text', unit: 'm', required: true },
  { label: 'Panel/Slab Length', kind: 'text', required: true },
]

export const trailDistressSurfaceOptions = [
  'Asphalt',
  'Concrete',
  'Gravel/Shale/Crushed Rock',
  'Paving Stone/Brick',
  'Graffiti/Drainage/Hazard Issues',
]

export const asphaltDistressCategoryOptions = [
  'Cracking',
  'Patches & Potholes',
  'Surface Deformations',
  'Surface Defects',
  'ALL Distress',
]

export const asphaltCrackingFields: InfraDistressField[] = [
  {
    fieldKey: 'Asphalt: Alligator Cracking',
    label: 'Alligator Cracking',
    options: [
      'L - Fine cracks running parallel with no/few interconnecting cracks',
      'M - Obvious pattern or network of cracks, lightly spalled',
      'H - Advanced network cracks, well-defined and spalled pieces',
    ],
  },
  {
    fieldKey: 'Asphalt: Block Cracking',
    label: 'Block Cracking',
    options: [
      'L - (1) Non-filled crack width < 10 mm or filled crack of any width',
      'M - (1) Non-filled crack width > 10 mm and <= 75 mm or (2) Non-filled crack < 75 mm width surrounded by light and random cracks OR (3) Filled cracks of any width surrounded by light random cracks',
      'H - (1) Filled or non-filled surrounded by medium or high severity random cracking OR (2) Non-filled crack greater than 75 mm or (3) Crack, any width with 100 mm of pavement around is severely broken',
    ],
  },
  {
    fieldKey: 'Asphalt: Longitudinal or Centerline Cracking',
    label: 'Longitudinal or Centerline Cracking',
    options: [
      'L - Width under 6 mm OR sealed crack in good condition',
      'M - over 6 mm, under 25 mm Width with or without low severity random cracks within 0.3 m of the primary crack',
      'H - Width over 25 mm or any medium severity crack width with medium to high severity random cracks within 0.3 m of the primary cracks',
    ],
  },
  {
    fieldKey: 'Asphalt: Transverse Cracking',
    label: 'Transverse Cracking',
    options: [
      'L - Width under 6 mm or Sealed crack in good condition',
      'M - over 6 mm, under 25 mm Width with or without low severity random cracks with 0.3 m of the primary crack',
      'H - Width over 25 mm or any medium severity crack width with medium to high severity random cracks within 0.3 m of the primary cracks',
    ],
  },
  {
    fieldKey: 'Asphalt: Edge Cracking',
    label: 'Edge Cracking',
    helperText: 'Can also be broken off edge or many cracks within edge boundary',
    options: [
      'L - Low or medium cracks with no break-up or raveling',
      'M - Medium cracks with some break-up and raveling',
      'H - Considerable breakup or raveling',
    ],
  },
  {
    fieldKey: 'Asphalt: Joint Reflection Cracking',
    label: 'Joint Reflection Cracking',
    helperText: 'Used for transverse and longitudinal cracking for Asphalt laid over Concrete Panels',
    options: [
      'L - Low or medium cracks with no break-up or raveling',
      'M - medium cracks with some break-up and raveling',
      'H - considerable breakup or raveling',
    ],
  },
]

export const asphaltCrackingQuestions: InfraQuestionGroup = {
  id: 'asphalt-cracking-questions',
  title: 'Asphalt Cracking Questions',
  questions: [
    { fieldKey: 'Cracking Q: Interconnected Cracks?', label: 'Interconnected Cracks?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Cracking Q: Traffic Loading caused?', label: 'Traffic Loading (such as wheel path) caused?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Cracking Q: Laid over Concrete slabs?', label: 'Asphalt surface laid over Concrete slabs?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Cracking Q: Under 0.3m from edge?', label: 'Crack(s) under 0.3m from pavement edge', options: ['Yes', 'No', 'N/A'] },
  ],
}

export const asphaltPatchesPotholesFields: InfraDistressField[] = [
  {
    fieldKey: 'Asphalt: Pothole',
    label: 'Pothole',
    options: ['13 to 25mm deep', 'over 25 to 50mm deep', 'over 50mm deep'],
  },
  {
    fieldKey: 'Asphalt: Patching and Utility Cut Patching',
    label: 'Patching and Utility Cut Patching',
    helperText: "'Good' / No Distress Patched areas are recorded as \"Low\" severity",
    options: [
      'L - Good condition and satisfactory',
      'M - Moderately deteriorated (showing some cracks, and other distresses)',
      'H - Badly deteriorated distress includes cracking and spalling',
    ],
  },
]

export const asphaltSurfaceDeformationFields: InfraDistressField[] = [
  {
    fieldKey: 'Asphalt: Bumps and Sags',
    label: 'Bumps and Sags',
    helperText: 'Any Cracking (Longitudinal) caused by "Bumps & Sags" must be recorded separately',
    options: [
      'L - Bump/sag is less than 25 mm at random location',
      'M - Bump/sag is 25 mm to 50 mm at few locations',
      'H - Bump/sag is greater than 50 mm at few locations',
    ],
  },
  {
    fieldKey: 'Asphalt: Swelling',
    label: 'Swelling',
    options: ['L - 25mm to 50mm deep', 'M - over 50mm to 100mm deep', 'H - over 100mm deep'],
  },
  {
    fieldKey: 'Asphalt: Depression',
    label: 'Depression',
    options: ['L - 13 to 25 mm deep', 'M - 25 to 50mm deep', 'H - greater than 50mm deep'],
  },
  {
    fieldKey: 'Asphalt: Rutting',
    label: 'Rutting',
    helperText: 'More narrow than depressions',
    options: ['6 to 13mm deep', 'over 14mm to 25mm deep', 'over 25mm deep'],
  },
  {
    fieldKey: 'Asphalt: Corrugations',
    label: 'Corrugations',
    options: [
      'L - produces low severity ride quality',
      'M - produces medium severity ride quality',
      'H - produces high-severity ride quality',
    ],
  },
  {
    fieldKey: 'Asphalt: Lane/Shoulder Drop-off',
    label: 'Lane/Shoulder Drop-off',
    options: ['L - 25mm to 50mm', 'M - 50mm to 100mm', 'H - over 100mm'],
  },
]

export const asphaltSurfaceDeformationQuestions: InfraQuestionGroup = {
  id: 'asphalt-deformation-questions',
  title: 'Asphalt Surface Deformation Questions',
  questions: [
    { fieldKey: 'Deformation Q: Narrow linear heave or sag?', label: 'Narrow linear heave or sag?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Deformation Q: Caused by Tree Root encroachment?', label: 'Caused by Tree Root encroachment?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Deformation Q: Gradual wave like heaves?', label: 'Gradual "wave" like heaves?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Deformation Q: On wheel path and moderate width?', label: 'On wheel path and moderate width?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Deformation Q: Series of Ripples?', label: 'Series of "Ripples", commonly around braking areas?', options: ['Yes', 'No', 'N/A'] },
  ],
}

export const asphaltSurfaceDefectFields: InfraDistressField[] = [
  {
    fieldKey: 'Asphalt: Weathering',
    label: 'Weathering',
    helperText: "If weathering overlaps Raveling, don't record if possible. Binder & fine aggregate loss",
    options: [
      'L - Aggregate or binder has started to wear away. In some areas, the surface is starting to pit',
      'M - Aggregate or binder has worn away. The surface texture is moderately rough and pitted',
      'H - Aggregate or binder has been worn away considerably. The surface texture is very rough and severely pitted. The pitted areas are less than 10 mm in diameter and less than 13 mm deep (areas larger than this are recorded as potholes)',
    ],
  },
  {
    fieldKey: 'Asphalt: Raveling',
    label: 'Raveling',
    helperText: '"Low" severity not recorded',
    options: [
      'M - Considerable loss of coarse aggregates (>20 pieces/m2) and/or in cluster',
    ],
  },
  {
    fieldKey: 'Asphalt: Bleeding',
    label: 'Bleeding',
    options: [
      'L - Very slight, noticeable only when temperatures are very high. Asphalt does not stick to shoes.',
      'M - Binder sticks to shoes and vehicles',
      'H - Extensive and considerable asphalt sticks to shoes and vehicles',
    ],
  },
  {
    fieldKey: 'Asphalt: Polished Aggregate',
    label: 'Polished Aggregate',
    helperText: 'Do Not record IF "Bleeding" is present',
    options: ['Significant Amount Present'],
  },
  {
    fieldKey: 'Asphalt: Segregation',
    label: 'Segregation',
    helperText: 'Freshly asphalted area, newer or re-surfaced. Becomes Raveling over time.',
    options: [
      'L - The matrix of binder and fine aggregate is in place, however there are more stones in comparison to the surrounding asphalt mix',
      'M - Significantly more stones than the surrounding mix',
      'H - Very Stony mix, stone against stone, with very little to no fine',
    ],
  },
  {
    fieldKey: 'Asphalt: Slippage Cracks',
    label: 'Slippage Cracks',
    helperText: 'More common on asphalt re-surfaced areas (ie new surface with older asphalt base). Shallow short surface cracks',
    options: ['Distress Present (M Assumed)'],
  },
]

export const asphaltSurfaceDefectQuestions: InfraQuestionGroup = {
  id: 'asphalt-defects-questions',
  title: 'Asphalt Surface Defects Questions',
  questions: [
    { fieldKey: 'Defects Q: Uniformly throughout feature?', label: 'Uniformly throughout the feature?', options: ['Yes', 'No', 'N/A'] },
    { fieldKey: 'Defects Q: Re-surfaced or Fresh Asphalt Surface?', label: 'Re-surfaced or Fresh Asphalt Surface?', options: ['Yes', 'No', 'N/A'] },
  ],
}

export const concreteDistressCategoryOptions = [
  'Deep Cracking',
  'Patches & Spalling',
  'Surface Defects/Shallow Cracks',
  'Surface Deformations',
  'ALL Distress',
]

export const concreteDeepCrackingFields: InfraDistressField[] = [
  {
    fieldKey: 'Concrete: Linear Cracking',
    label: 'Linear Cracking',
    helperText: "Cracks under 3mm wide 'hairline', not counted in slab division",
    options: [
      'L - Crack width less than 13 mm or any width with satisfactory filler',
      'M - Nonfilled crack width over 13 mm and under 50 mm OR Nonfilled crack width below 50mm with faulting over 10 mm OR Any filled crack width with faulting under 10 mm',
      'H - Nonfilled crack width over 50 mm OR Any filled or nonfilled crack with faulting over 10 mm',
    ],
  },
  {
    fieldKey: 'Concrete: Corner Breaks',
    label: 'Corner Breaks',
    options: [
      'L - Crack width less than 13 mm or any width with satisfactory filler',
      'M - Nonfilled crack width over 13 mm and under 50 mm OR Nonfilled crack width below 50 mm with faulting over 10 mm OR Any filled crack width with faulting under 10 mm',
      'H - Nonfilled crack width over 50 mm OR Any filled or nonfilled crack with faulting over 10 mm',
    ],
  },
  {
    fieldKey: 'Concrete: Punchout',
    label: 'Punchout',
    helperText: 'Single panel with two or more "Punchouts" area is Divided Slab. Single punchout with surrounding Linear or Corner break? - record both',
    options: [
      'L - Crack width less than 13 mm or any width with satisfactory filler',
      'M - Nonfilled crack width over 13 mm and under 50 mm OR Nonfilled crack width below 50 mm with faulting over 10 mm OR Any filled crack width with faulting under 10 mm',
      'H - Nonfilled crack width over 50 mm OR Any filled or nonfilled crack with faulting over 10 mm',
    ],
  },
  {
    fieldKey: 'Concrete: Divided Slabs',
    label: 'Divided Slabs',
    helperText: 'Severity based on Most Frequent crack severity',
    options: [
      'L - Crack width less than 13 mm or any width with satisfactory filler',
      'M - Nonfilled crack width over 13 mm and under 50 mm OR Nonfilled crack width below 50 mm with faulting over 10 mm OR Any filled crack width with faulting under 10 mm',
      'H - Nonfilled crack width over 50 mm OR Any filled or nonfilled crack with faulting over 10 mm',
    ],
  },
  {
    fieldKey: 'Concrete: Durability Cracking',
    label: 'Durability Cracking',
    helperText: 'Dark Coloured deposits can be found around "D" cracks, parallel-patterned cracks (not common)',
    options: [
      'L - Cracks below 15% of slab area, most cracks are tight',
      'M - Cracks below 15% slab area, most pieces are loose or missing',
      'H - Cracks above 15% slab area, most pieces could be removed easily',
    ],
  },
]

export const concreteDeepCrackingQuestions: InfraQuestionGroup = {
  id: 'concrete-deep-cracking-questions',
  title: 'Concrete Deep Cracking Questions',
  questions: [
    {
      fieldKey: 'Concrete Deep Cracking Q: Shallow Cracks?',
      label: 'Shallow Cracks?',
      options: ['Yes', 'No', 'N/A'],
      helperText: 'Cracks are shallow and do not penetrate to full depth of panel/slab',
    },
    {
      fieldKey: 'Concrete Deep Cracking Q: Deep Cracks contained in corners?',
      label: 'Deep Cracks contained in corners?',
      options: ['Yes', 'No', 'N/A'],
    },
    {
      fieldKey: 'Concrete Deep Cracking Q: Panel divided into 4 or more pieces?',
      label: 'Panel divided into 4 or more pieces?',
      options: ['Yes', 'No', 'N/A'],
      helperText: 'Single panel with two or more "Punchouts" area is Divided Slab',
    },
  ],
}

export const concretePatchesSpallingFields: InfraDistressField[] = [
  {
    fieldKey: 'Concrete: Patching',
    label: 'Patching',
    options: [
      'L - Patch has little or no deterioration',
      'M - Patch material can be dislodged with considerable effort',
      'H - Patch is badly deteriorated and requires replacement',
    ],
  },
  {
    fieldKey: 'Concrete: Spalling, corner',
    label: 'Spalling, corner',
    helperText: 'Extreme scaling/surface breakdown, tapering into corner or panel edge/joint. Can cause "Holes" into base/subbase or panel structure',
    options: ['Under 25 mm deep', '25 mm to 50 mm deep', 'over 50 mm deep'],
  },
  {
    fieldKey: 'Concrete: Spalling, joint or crack',
    label: 'Spalling, joint or crack',
    helperText: 'Extreme scaling/surface breakdown, tapering into corner or panel edge/joint. Can cause "Holes" into base/subbase or panel structure',
    options: [
      'L - Tight - cannot be removed easily, few pieces missing',
      'M - Loose - can be removed and some pieces missing, spall is shallow (under 25 mm) with all pieces missing',
      'H - Missing most or all pieces are missing OR deeper than 25 mm',
    ],
  },
]

export const concreteSurfaceDefectsFields: InfraDistressField[] = [
  {
    fieldKey: 'Concrete: Polished Aggregate',
    label: 'Polished Aggregate',
    options: ['Distress present in significant amount'],
  },
  {
    fieldKey: 'Concrete: Joint Seal Damage',
    label: 'Joint Seal Damage',
    helperText: 'Joint sealant damage, lack of joint sealant, OR weed overgrowth at joint gaps is common causes',
    options: [
      'L - Sealant(s) in good condition with minor damage',
      'M - Sealant(s) in fair condition with moderate damage',
      'H - Sealant(s) in poor condition with severe damage or missing',
    ],
  },
  {
    fieldKey: 'Concrete: Popouts',
    label: 'Popouts',
    helperText: 'Significant amount = minimum 3 per square meter. Few aggregate (gravel stones) popping out.',
    options: ['Distress present in significant amount'],
  },
  {
    fieldKey: 'Concrete: Map Cracking, Scaling',
    label: 'Map Cracking, Scaling',
    helperText: 'Map Cracking - "network of shallow, fine hairline cracks". This leads to Scaling - "Breakdown of panel surface depth 6 mm to 13 mm"',
    options: [
      'L - Crazing/map cracking over most of the slab area and minor scaling',
      'M - Scaling in less than 15% of the slab area',
      'H - Scaling in over 15% of the slab area',
    ],
  },
  {
    fieldKey: 'Concrete: Shrinkage Cracks',
    label: 'Shrinkage Cracks',
    helperText: 'Short hairline cracks that are not across entire panel',
    options: ['Distress present, short surface hairline cracks'],
  },
  {
    fieldKey: 'Concrete: Weathering',
    label: 'Weathering',
    helperText: 'Usually across multiple panels or whole feature',
    options: [
      'L - The surface and tine started to wear away, the surface is starting to pit',
      'M - The surface tine is worn out and the texture is moderately rough and pitted',
      'H - The pitted areas are less than 10 mm in diameter and less than 13 mm deep (areas larger than this are recorded as popouts)',
    ],
  },
]

export const concreteSurfaceDefectsQuestions: InfraQuestionGroup = {
  id: 'concrete-surface-defects-questions',
  title: 'Concrete Surface Defects/Shallow Cracks Questions',
  questions: [
    {
      fieldKey: 'Concrete Surface Defects Q: Cracking across whole slab?',
      label: 'Cracking across whole slab?',
      options: ['Yes', 'No', 'N/A'],
    },
  ],
}

export const concreteSurfaceDeformationFields: InfraDistressField[] = [
  {
    fieldKey: 'Concrete: Faulting/Vertical Displacements',
    label: 'Faulting/Vertical Displacements',
    helperText: 'ONLY recorded when not part of crack distress, by joint/panel seams',
    options: [
      'L - over 3 mm to 10 mm Vertical Displacement',
      'M - over 10 mm to 25 mm Vertical Displacement',
      'H - over 25 mm Vertical Displacement',
    ],
  },
  {
    fieldKey: 'Concrete: Lane/Shoulder Drop-off',
    label: 'Lane/Shoulder Drop-off',
    helperText: 'Use average drop across a panel for severity. Breakup count when severity changes',
    options: [
      'L - drop of over 25 mm to 50 mm',
      'M - drop of over 50 mm to 100 mm',
      'H - drop of over 100 mm',
    ],
  },
]

export const gravelDistressCategoryOptions = [
  'Surface Deformations',
  'Surface Defects',
  'Drainage',
  'ALL Distress',
]

export const gravelSurfaceDeformationFields: InfraDistressField[] = [
  {
    fieldKey: 'Gravel: Potholes',
    label: 'Potholes',
    options: ['L - 12 to 50 mm deep', 'M - over 50 mm to 100 mm deep', 'H - over 100 mm deep'],
  },
  {
    fieldKey: 'Gravel: Corrugations',
    label: 'Corrugations',
    helperText: 'Closely spaced ridges & valleys at fairly regular intervals',
    options: ['L - under 25 mm deep', 'M - 25 mm to 75 mm deep', 'H - over 75 mm deep'],
  },
  {
    fieldKey: 'Gravel: Ruts',
    label: 'Ruts',
    helperText: 'Can be part of / overlap Potholes or Corrugation',
    options: ['L - Under 25 mm deep', 'M - 25 to 75 mm deep', 'H - over 75 mm deep'],
  },
  {
    fieldKey: 'Gravel: Bumps and Sags - Tree Roots',
    label: 'Bumps and Sags - Tree Roots',
    helperText: 'Commonly found along river valley gravel trails',
    options: [
      'L - under 25 mm narrow rise or fall',
      'M - 25 mm to 50 mm narrow rise or fall',
      'H - over 50 mm narrow rise or fall',
    ],
  },
]

export const gravelSurfaceDeformationQuestions: InfraQuestionGroup = {
  id: 'gravel-surface-deformation-questions',
  title: 'Gravel Surface Deformation Questions',
  questions: [
    {
      fieldKey: 'Gravel Deformation Q: Small cluster of holes?',
      label: 'Small cluster of holes?',
      options: ['Yes', 'No', 'N/A'],
    },
  ],
}

export const gravelSurfaceDefectFields: InfraDistressField[] = [
  {
    fieldKey: 'Gravel: Loose Aggregate',
    label: 'Loose Aggregate',
    options: ['L - under 50 mm deep', 'M - 50 mm to 100 mm deep', 'H - over 100 mm deep'],
  },
  {
    fieldKey: 'Gravel: Weed Encroachment',
    label: 'Weed Encroachment',
    options: [
      'L - Few at random locations',
      'M - moderate amounts throughout',
      'H - Large amounts, more weed than gravel',
    ],
  },
  {
    fieldKey: 'Gravel: Dust',
    label: 'Dust',
    options: [
      'L - thin, does not obstruct visibility',
      'M - moderately thick cloud that partially obstruct visibility and slows traffic',
      'H - Very thick cloud that severely obstruct visibility and cause traffic to slow significant or stop',
    ],
  },
]

export const gravelDrainageFields: InfraDistressField[] = [
  {
    fieldKey: 'Gravel: Insufficient Crown or Cross Slope',
    label: 'Insufficient Crown or Cross Slope',
    helperText: 'Can be designed to shed water to a single side, both sides or to a catch-basin within structure',
    options: [
      'L - Road or trail is almost flat and there is evidence of random ponding water in small amount',
      'M - Road or trail is bowl-shaped, with evidence of moderate amounts of ponding water or evidence of ponding water',
      'H - Severe depressions are present with large amounts of ponding water or evidence of ponding water',
    ],
  },
  {
    fieldKey: 'Gravel: Surrounding Drainage',
    label: 'Surrounding Drainage',
    helperText: 'There may be no ditch or swale along shoulders of road/trail (or edges of parking lot), but at least one side of the surrounding area should be going down in elevation from gravel structure for drainage',
    options: [
      'L - Small amounts of ponding water OR Trail Elevation same as surrounding area',
      'M - Moderate ponding water OR Trail Elevation lower than surrounding',
      'H - Large ponding water OR Water Running across road OR Trail much lower than surrounding',
    ],
  },
]

export const pavingStoneDistressCategoryOptions = [
  'Block Deficiencies',
  'Surface Defects and Deformations',
  'Joint Deficiencies',
  'ALL Distress',
]

export const pavingBlockDeficiencyFields: InfraDistressField[] = [
  {
    fieldKey: 'Paving: Damage Pavers',
    label: 'Damage Pavers',
    helperText: 'Includes distresses such as cracking, chipping, spalling, etc.',
    options: [
      'L - Individual cracks, light weathering, NO separations or spalling',
      'M - Advanced cracking, spalling or weathering, but NOT disintegrated',
      'H - Blocks are in multiple pieces or disintegrated',
    ],
  },
  {
    fieldKey: 'Paving: Missing Pavers',
    label: 'Missing Pavers',
    options: [
      'L - Random individual missing paver',
      'M - Missing 2 or more in one area, ride quality unaffected (filled in partially)',
      'H - Missing 2 or more in one area, ride quality affected',
    ],
  },
  {
    fieldKey: 'Paving: Faulting/Vertical Displacements',
    label: 'Faulting/Vertical Displacements',
    options: [
      'L - over 3 mm to 10 mm Vertical Displacement',
      'M - over 10 mm to 25 mm Vertical Displacement',
      'H - over 25 mm Vertical Displacement',
    ],
  },
]

export const pavingSurfaceDefectDeformationFields: InfraDistressField[] = [
  {
    fieldKey: 'Paving: Depressions',
    label: 'Depressions',
    options: ['L - 5 to 15 mm depth', 'M - over 15 mm to 30 mm depth', 'H - over 30 mm depth'],
  },
  {
    fieldKey: 'Paving: Rutting',
    label: 'Rutting',
    helperText: 'Worst depth in area/cluster determines severity',
    options: ['L - 5 to 15 mm depth', 'M - over 15 mm to 30 mm depth', 'H - over 30 mm depth'],
  },
  {
    fieldKey: 'Paving: Heave',
    label: 'Heave',
    helperText: 'Maximum Height used for severity determination',
    options: ['L - 5 to 15 mm depth', 'M - over 15 mm to 30 mm depth', 'H - over 30 mm depth'],
  },
  {
    fieldKey: 'Paving: Patching',
    label: 'Patching',
    helperText: "MUST be dissimilar material from Paving Block. Asphalt or Concrete Patch etc. Indicate 'Concrete Patching', 'Asphalt Patching' etc in FIELD NOTES.",
    options: [
      'L - Good condition and ride quality is unaffected',
      'M - Good to fair condition and ride quality is starting to deteriorate',
      'H - Poor condition and ride quality is badly deteriorated',
    ],
  },
]

export const pavingSurfaceDeformationQuestions: InfraQuestionGroup = {
  id: 'paving-surface-deformation-questions',
  title: 'Paving Stone/Brick Surface Deformation Questions',
  questions: [
    {
      fieldKey: 'Paving Deformation Q: Traffic Loading caused?',
      label: 'Traffic Loading (such as wheel path) caused?',
      options: ['Yes', 'No', 'N/A'],
    },
  ],
}

export const pavingJointDeficiencyFields: InfraDistressField[] = [
  {
    fieldKey: 'Paving: Edge Restraint',
    label: 'Edge Restraint',
    options: [
      'L - Increase joint width (6-10 mm), no evidence of paver/curb rotation',
      'M - Increased joint width (11-15 mm), evidence of paver/curb rotation',
      'H - Increased joint width (over 15 mm), noticeable paver/curb rotation',
    ],
  },
  {
    fieldKey: 'Paving: Excessive Joint Width',
    label: 'Excessive Joint Width',
    options: [
      'L - Increased joint width (6-10 mm)',
      'M - Increased joint width (11-15 mm)',
      'H - Increased joint width (over 15 mm)',
    ],
  },
  {
    fieldKey: 'Paving: Joint Sand Loss/Pumping',
    label: 'Joint Sand Loss/Pumping',
    options: [
      'L - under 10 mm sand depth gap',
      'M - 10 mm to 25 mm sand depth gap',
      'H - over 25 mm sand depth gap',
    ],
  },
]

export const trailHazardGraffitiFields: InfraDistressField[] = [
  {
    fieldKey: 'Trail Issue: Graffiti - General or Offensive',
    label: 'Graffiti - General or Offensive',
    options: ['General', 'Offensive - Report 311'],
  },
  {
    fieldKey: 'Trail Issue: Drainage Issue',
    label: 'Drainage Issue',
    helperText: 'Use for Gravel/Shale IF different causes from "Surrounding Drainage". Report drainage issue to 311 IF catch basin is backed up OR creating unsafe condition.',
    options: [
      'Raised Turf',
      'Depressions',
      'Drainage Swale Not Working',
      'Catch Basin Elevated or Backed Up',
      'Other',
    ],
  },
  {
    fieldKey: 'Trail Issue: Safety Hazard/Trip Hazard',
    label: 'Safety Hazard/Trip Hazard',
    helperText: 'Take this photo BEFORE spray paint',
    options: [
      'Trip Hazard (50mm+ Sudden Elev Change)',
      'Protruding Parts',
      'Other',
      'Unstable Surface/Structure',
    ],
  },
]

export function getMissingInfraMandatoryFields(
  type: EngineeredLineType,
  assessment: Record<string, string>
): { label: string; key: string }[] {
  const missing: { label: string; key: string }[] = []

  const assetPresent = assessment['Asset Present'] ?? ''
  if (!assetPresent.trim()) {
    missing.push({ label: 'Asset Present', key: 'Asset Present' })
    return missing
  }

  if (assetPresent !== 'Yes') {
    return missing
  }

  const checkField = (key: string, label: string) => {
    if (!(assessment[key] ?? '').trim()) {
      missing.push({ key, label })
    }
  }

  const checkSurfaceDistressFields = () => {
    checkField('Surface Type or Hazards/Graffiti', 'Surface Type or Hazards/Graffiti')

    const selectedSurface = (assessment['Surface Type or Hazards/Graffiti'] ?? '').trim()
    if (selectedSurface === 'Asphalt') {
      checkField('Asphalt Distress Category', 'Asphalt Distress Category')
    } else if (selectedSurface === 'Concrete') {
      checkField('Concrete Distress Category', 'Concrete Distress Category')
    } else if (selectedSurface === 'Gravel/Shale/Crushed Rock') {
      checkField('Gravel/Shale/Crushed Rock Distress Category', 'Gravel/Shale/Crushed Rock Distress Category')
    } else if (selectedSurface === 'Paving Stone/Brick') {
      checkField('Paving Stone/Brick Distress Category', 'Paving Stone/Brick Distress Category')
    }
  }

  if (type === 'stairs') {
    stairsPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
  } else if (type === 'curbGutter') {
    curbPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    curbConditionFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.fieldKey ?? f.label)
    })
    checkField('Any Distress?', 'Any Distress?')
  } else if (type === 'bridgesBoardwalks') {
    bridgePrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkField('Any Distress? (support)', 'Any Distress? (Base Support)')
    checkField('Any Distress? (walkway)', 'Any Distress? (Walkway & Railing)')
  } else if (type === 'deskRaisedPlatforms') {
    deckPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkField('Any Distress? (floor)', 'Any Distress? (Floor/Structures)')
    deckSecondaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkField('Any Distress? (railing)', 'Any Distress? (Railing)')
  } else if (type === 'openSpaceStructures') {
    openSpaceStructuresPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    openSpaceConditionCategories.forEach((cat) => {
      if (cat.required) checkField(cat.fieldKey, `${cat.label} (${cat.weightLabel})`)
    })
  } else if (type === 'pads') {
    padPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkField('Any Distress?', 'Any Distress?')
    if ((assessment['Any Distress?'] ?? '').trim() === 'Yes') {
      checkSurfaceDistressFields()
    }
  } else if (type === 'retainingStructures') {
    retainingPrimaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkField('Any Distress?', 'Any Distress?')
  } else if (type === 'trails' || type === 'roads') {
    const primaryFields = type === 'trails' ? trailPrimaryFields : roadPrimaryFields
    primaryFields.forEach((f) => {
      if (f.required) checkField(f.fieldKey ?? f.label, f.label)
    })
    checkSurfaceDistressFields()
  }

  checkField('Any Safety Hazards', 'Any Safety Hazards')
  checkField('Graffiti Present', 'Graffiti Present')

  return missing
}