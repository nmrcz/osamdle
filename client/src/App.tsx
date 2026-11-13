import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import './App.css'

type AssetType =
  | 'bench'
  | 'bikeRack'
  | 'bollard'
  | 'drinkingFountain'
  | 'fireFixture'
  | 'flagPole'
  | 'light'
  | 'litterContainer'
  | 'phone'
  | 'plaque'
  | 'prefabCurbing'
  | 'sign'
  | 'sportsFixture'
  | 'statueArt'
  | 'table'
  | 'utilityPoint'
  | 'fenceLine'
  | 'sportsFixtureLine'
  | 'utilityLine'
  | 'bedsPolygon'
  | 'bleachersPolygon'
  | 'hydroFeaturesPolygon'
  | 'playgroundsPolygon'
  | 'sportsFixturesPolygon'

type Asset = {
  id: string
  type: AssetType
  name: string
  x: number
  y: number
  coordinates: string
}

const assetTypes: { id: AssetType; label: string; short: string; color: string; icon: string }[] = [
  { id: 'bench', label: 'Benches', short: 'BE', color: '#00a884', icon: '/assets/bench.png' },
  { id: 'bikeRack', label: 'Bike Racks', short: 'BR', color: '#8a2be2', icon: '/assets/bike-racks.png' },
  { id: 'bollard', label: 'Bollards', short: 'BO', color: '#ffac00', icon: '/assets/bollard.png' },
  { id: 'drinkingFountain', label: 'Drinking Fountains', short: 'DF', color: '#087bea', icon: '/assets/drinking-fountain.png' },
  { id: 'fireFixture', label: 'Fire Fixtures', short: 'FF', color: '#ff0000', icon: '/assets/fire-fixture.png' },
  { id: 'flagPole', label: 'Flag Poles', short: 'FP', color: '#0878ed', icon: '/assets/flag-pole.png' },
  { id: 'light', label: 'Light Fixtures', short: 'LI', color: '#b600f2', icon: '/assets/light-fixture.png' },
  { id: 'litterContainer', label: 'Litter Containers', short: 'LC', color: '#41ef00', icon: '/assets/litter-container.png' },
  { id: 'phone', label: 'Phones', short: 'PH', color: '#4d5960', icon: '/assets/phones.png' },
  { id: 'plaque', label: 'Plaques', short: 'PL', color: '#ed00bd', icon: '/assets/plaques.png' },
  { id: 'prefabCurbing', label: 'Prefab Curbing', short: 'PC', color: '#ef00bd', icon: '/assets/prefab-curbing.png' },
  { id: 'sign', label: 'Signs', short: 'SI', color: '#ffed00', icon: '/assets/signs.png' },
  { id: 'sportsFixture', label: 'Sports Fixtures', short: 'SF', color: '#ff0000', icon: '/assets/sports-fixture.png' },
  { id: 'statueArt', label: 'Statue Art', short: 'SA', color: '#ed00bd', icon: '/assets/statues-art.png' },
  { id: 'table', label: 'Tables', short: 'TA', color: '#41df00', icon: '/assets/tables.png' },
  { id: 'utilityPoint', label: 'Utility Points', short: 'UP', color: '#ff0000', icon: '/assets/utility-point.png' },
  { id: 'fenceLine', label: 'Fence (Line)', short: 'FE', color: '#a855c4', icon: '/assets/fence-line.svg' },
  { id: 'sportsFixtureLine', label: 'Sports Fixtures (Line)', short: 'SL', color: '#ff7800', icon: '/assets/sports-fixture-line.svg' },
  { id: 'utilityLine', label: 'Utility Lines (Line)', short: 'UL', color: '#ff0000', icon: '/assets/utility-line.svg' },
  { id: 'bedsPolygon', label: 'Beds (Polygon)', short: 'BD', color: '#00a884', icon: '/assets/beds-polygon.svg' },
  { id: 'bleachersPolygon', label: 'Bleachers (Polygon)', short: 'BL', color: '#ffb400', icon: '/assets/bleachers.png' },
  { id: 'hydroFeaturesPolygon', label: 'Hydro Features (Polygon)', short: 'HY', color: '#69c5df', icon: '/assets/hydro-features-polygon.svg' },
  { id: 'playgroundsPolygon', label: 'Playgrounds (Polygon)', short: 'PG', color: '#f05acb', icon: '/assets/playgrounds-polygon.svg' },
  { id: 'sportsFixturesPolygon', label: 'Sports Fixtures (Polygon)', short: 'SP', color: '#0058b8', icon: '/assets/sports-fixtures-polygon.svg' },
]

const pinIconScales: Partial<Record<AssetType, number>> = {
  bench: 1.22,
  bikeRack: 1.23,
  bollard: 1.23,
  drinkingFountain: 1.22,
  fireFixture: 1.22,
  flagPole: 1.22,
  light: 1.21,
  litterContainer: 1.21,
  phone: 1.22,
  plaque: 1.22,
  prefabCurbing: 1.23,
  sign: 1.26,
  sportsFixture: 1.23,
  statueArt: 1.22,
  table: 1.23,
  utilityPoint: 1.21,
  bleachersPolygon: 1.46,
}

const demoAssets: Asset[] = [
  { id: 'BE-001', type: 'bench', name: 'Park bench', x: 53.77, y: 42.97, coordinates: '53.631024°N 113.556041°W' },
  { id: 'BR-001', type: 'bikeRack', name: 'Trail bike rack', x: 68.693692, y: 13.095238, coordinates: '53.630941°N 113.555822°W' },
  { id: 'BO-001', type: 'bollard', name: 'Pathway bollard', x: 42.905407, y: 60.60606, coordinates: '53.631127°N 113.555603°W' },
  { id: 'DF-001', type: 'drinkingFountain', name: 'Park drinking fountain', x: 36.62, y: 46.35, coordinates: '53.630785°N 113.555957°W' },
  { id: 'FF-001', type: 'fireFixture', name: 'Fire fixture', x: 76.745495, y: 86.363638, coordinates: '53.631103°N 113.555279°W' },
  { id: 'FP-001', type: 'flagPole', name: 'Park flag pole', x: 49.38, y: 63.28, coordinates: '53.630895°N 113.556171°W' },
  { id: 'LI-001', type: 'light', name: 'Path light fixture', x: 49.92, y: 31.38, coordinates: '53.631066°N 113.556317°W' },
  { id: 'LC-001', type: 'litterContainer', name: 'Park litter container', x: 52.77, y: 61.07, coordinates: '53.630707°N 113.556520°W' },
  { id: 'PH-001', type: 'phone', name: 'Emergency phone', x: 86.036035, y: 34.415585, coordinates: '53.630962°N 113.556686°W' },
  { id: 'PL-001', type: 'plaque', name: 'Park information plaque', x: 54.3, y: 80.6, coordinates: '53.631059°N 113.556832°W' },
  { id: 'PC-001', type: 'prefabCurbing', name: 'Garden prefab curbing', x: 58.783783, y: 16.774891, coordinates: '53.630831°N 113.557037°W' },
  { id: 'SI-001', type: 'sign', name: 'Pathway direction sign', x: 78.69, y: 22.14, coordinates: '53.630623°N 113.555541°W' },
  { id: 'SF-001', type: 'sportsFixture', name: 'Court sports fixture', x: 70.38, y: 47, coordinates: '53.630840°N 113.555196°W' },
  { id: 'SA-001', type: 'statueArt', name: 'Garden statue art', x: 46.62, y: 41.67, coordinates: '53.631232°N 113.555843°W' },
  { id: 'TA-001', type: 'table', name: 'Picnic table', x: 66.15, y: 90.23, coordinates: '53.631151°N 113.557118°W' },
  { id: 'UP-001', type: 'utilityPoint', name: 'Utility access point', x: 58.952703, y: 45.887447, coordinates: '53.631025°N 113.555081°W' },
  { id: 'FE-001', type: 'fenceLine', name: 'Garden fence line', x: 5.62, y: 14.06, coordinates: '53.630613°N 113.556411°W' },
  { id: 'SL-001', type: 'sportsFixtureLine', name: 'Court fixture line', x: 72.3, y: 47.9, coordinates: '53.630526°N 113.556755°W' },
  { id: 'UL-001', type: 'utilityLine', name: 'Underground utility line', x: 55.38, y: 89.2, coordinates: '53.631258°N 113.556172°W' },
  { id: 'BD-001', type: 'bedsPolygon', name: 'Flower bed', x: 57.77, y: 63.8, coordinates: '53.630858°N 113.555645°W' },
  { id: 'BL-001', type: 'bleachersPolygon', name: 'Sports field bleachers', x: 68.130628, y: 55.73593, coordinates: '53.630685°N 113.556926°W' },
  { id: 'HY-001', type: 'hydroFeaturesPolygon', name: 'Pond feature', x: 34.2, y: 48.5, coordinates: '53.630576°N 113.555245°W' },
  { id: 'PG-001', type: 'playgroundsPolygon', name: 'Playground area', x: 70.6, y: 67.5, coordinates: '53.631251°N 113.556568°W' },
  { id: 'SP-001', type: 'sportsFixturesPolygon', name: 'Sports fixture area', x: 57.9, y: 65, coordinates: '53.631012°N 113.557002°W' },
]

const geometryTypes: AssetType[] = [
  'fenceLine',
  'sportsFixtureLine',
  'utilityLine',
  'bedsPolygon',
  'hydroFeaturesPolygon',
  'playgroundsPolygon',
  'sportsFixturesPolygon',
]

type GeometryPoint = { x: number; y: number }
type MapGeometry = { kind: 'line' | 'polygon'; shapes: GeometryPoint[][] }
type MapGeometries = Partial<Record<AssetType, MapGeometry>>

const defaultGeometries: MapGeometries = {
  fenceLine: { kind: 'line', shapes: [[
    { x: 1065.033747, y: 152.103903 }, { x: 1024.042825, y: 217.766237 }, { x: 1002, y: 278 }, { x: 993, y: 328 },
    { x: 1001, y: 376 }, { x: 1010.867127, y: 426.389597 }, { x: 1010.867127, y: 470.44157 }, { x: 998.423456, y: 505.350635 },
    { x: 984.515732, y: 533.610419 }, { x: 960.360305, y: 560.207796 }, { x: 947.916634, y: 585.974016 }, { x: 937.668931, y: 610.909081 },
    { x: 930.349056, y: 633.350677 }, { x: 918.637356, y: 657.454522 }, { x: 912.049507, y: 682.389586 }, { x: 898.873865, y: 702.337651 },
  ]] },
  utilityLine: { kind: 'line', shapes: [[
    { x: 655.855822, y: 93.922078 }, { x: 695.382859, y: 74.805194 }, { x: 759.065323, y: 55.688313 },
    { x: 809.572033, y: 52.363637 }, { x: 882.770229, y: 54.025973 },
  ]] },
  sportsFixtureLine: { kind: 'line', shapes: [[
    { x: 984.515732, y: 399.79222 }, { x: 964.752241, y: 448.000005 }, { x: 917.905385, y: 445.506505 },
  ]] },
  bedsPolygon: { kind: 'polygon', shapes: [[
    { x: 718.806315, y: 471.272726 }, { x: 715.878376, y: 453.818193 }, { x: 729.054018, y: 441.350661 },
    { x: 768.581055, y: 438.025973 }, { x: 793.468452, y: 463.792194 }, { x: 775.900874, y: 513.662323 },
    { x: 752.477474, y: 531.116887 }, { x: 710.022498, y: 551.064951 }, { x: 687.331069, y: 551.896107 },
    { x: 690.259007, y: 533.610419 }, { x: 715.146405, y: 518.649355 }, { x: 725.394108, y: 487.896102 },
  ]] },
  hydroFeaturesPolygon: { kind: 'polygon', shapes: [[
    { x: 341.835579, y: 160.415591 }, { x: 358.671159, y: 147.116887 }, { x: 381, y: 137 }, { x: 415.765746, y: 135.480527 },
    { x: 455.292783, y: 135.480527 }, { x: 499.211728, y: 152.103903 }, { x: 525.563067, y: 172.051952 }, { x: 554.842346, y: 192 },
    { x: 569, y: 218 }, { x: 576.801804, y: 256.000005 }, { x: 565.090104, y: 290.909086 }, { x: 542.398619, y: 314.181807 },
    { x: 507.995489, y: 325.818183 }, { x: 468.468452, y: 329.142871 }, { x: 446.508994, y: 357.402592 }, { x: 448.704934, y: 403.116876 },
    { x: 467.004483, y: 451.324662 }, { x: 497.747731, y: 485.402602 }, { x: 548.254497, y: 505.350635 }, { x: 575.337807, y: 515.324667 },
    { x: 592.905385, y: 539.428575 }, { x: 594, y: 570 }, { x: 578, y: 601 }, { x: 547, y: 614 }, { x: 509, y: 610 },
    { x: 469, y: 606 }, { x: 440, y: 589 }, { x: 415.033775, y: 572.675328 }, { x: 400.394136, y: 552.727264 },
    { x: 385.754497, y: 532.779199 }, { x: 368.918917, y: 499.532478 }, { x: 358.671159, y: 467.948038 }, { x: 346.959459, y: 438.025973 },
    { x: 333.783789, y: 413.090909 }, { x: 321, y: 376 }, { x: 312.556301, y: 344.935059 }, { x: 310, y: 308 },
    { x: 308.164421, y: 273.454554 }, { x: 310.360361, y: 237.714285 }, { x: 314.020271, y: 218.597408 }, { x: 321.34009, y: 190.337656 },
    { x: 330.123879, y: 172.051952 },
  ]] },
  playgroundsPolygon: { kind: 'polygon', shapes: [[
    { x: 895.213956, y: 502.025978 }, { x: 929.617085, y: 476.259726 }, { x: 958.164449, y: 476.259726 },
    { x: 974.268029, y: 489.558446 }, { x: 972.072061, y: 533.610419 }, { x: 947.184719, y: 558.545483 },
    { x: 925.957175, y: 559.37664 }, { x: 904.729687, y: 564.36364 }, { x: 887.894136, y: 551.064951 },
    { x: 882.770229, y: 543.584419 }, { x: 882.770229, y: 531.116887 }, { x: 883.502255, y: 521.142855 },
  ]] },
  sportsFixturesPolygon: { kind: 'polygon', shapes: [[
    { x: 911.317536, y: 401.454532 }, { x: 822.01576, y: 397.298688 }, { x: 812.499972, y: 379.013 },
    { x: 812.499972, y: 349.090903 }, { x: 815.427911, y: 318.337651 }, { x: 824.211672, y: 289.246742 },
    { x: 842.511221, y: 263.480521 }, { x: 869.594587, y: 252.675317 }, { x: 897.409868, y: 246.857145 },
    { x: 919.369327, y: 246.857145 }, { x: 942.792783, y: 254.337661 }, { x: 950.112602, y: 266.805209 },
    { x: 949.380576, y: 375.688312 }, { x: 971.340034, y: 402.28572 }, { x: 960.360305, y: 435.532473 },
    { x: 925.225205, y: 433.038973 },
  ]] },
}

type AssessmentField = {
  label: string
  options?: string[]
  kind?: 'severity' | 'text' | 'number'
  min?: number
  max?: number
  step?: number
  materialField?: string
  materials?: string[]
}

type AssetAttributeField = {
  label: string
  options?: string[]
  kind?: 'text' | 'textarea' | 'number' | 'tel'
  displayOnly?: boolean
  unit?: string
  min?: number
  max?: number
  step?: number
  helperText?: string
  description?: string
}

type SmartFormComponent = {
  id: string
  label: string
  distressPrefix: string
  attributeLabels: string[]
}

const smartFormComponents: Partial<Record<AssetType, SmartFormComponent[]>> = {
  bench: [
    { id: 'support', label: 'Support', distressPrefix: 'Base / Support:', attributeLabels: ['Surface Material'] },
    { id: 'auxiliary', label: 'Plank / Slab', distressPrefix: 'Plank / Slab:', attributeLabels: ['Surface Material'] },
  ],
  fireFixture: [
    { id: 'top', label: 'Fire Fixture', distressPrefix: 'Top:', attributeLabels: [] },
    { id: 'basePole', label: 'Base / Pole', distressPrefix: 'Base / Pole:', attributeLabels: [] },
  ],
  light: [
    { id: 'post', label: 'Post', distressPrefix: 'Post:', attributeLabels: [] },
    { id: 'luminaire', label: 'Luminaire', distressPrefix: 'Luminaire:', attributeLabels: ['LUMINAIRE_TYPE'] },
  ],
  plaque: [
    { id: 'plate', label: 'Plaque Plates', distressPrefix: 'Plate:', attributeLabels: [] },
    { id: 'basePole', label: 'Base/Pole', distressPrefix: 'Base/Pole:', attributeLabels: ['Base_Structure', 'Base Material'] },
  ],
  sign: [
    { id: 'auxiliary', label: 'Sign Plate', distressPrefix: 'Auxiliary:', attributeLabels: ['Type', 'Material', 'Sign Number'] },
    { id: 'support', label: 'Base/Pole', distressPrefix: 'Support:', attributeLabels: ['Structure', 'Structure Material'] },
  ],
  sportsFixture: [
    { id: 'support', label: 'Support', distressPrefix: 'Support:', attributeLabels: [] },
    { id: 'auxiliary', label: 'Auxiliary', distressPrefix: 'Auxiliary:', attributeLabels: [] },
  ],
  table: [
    { id: 'support', label: 'Support', distressPrefix: 'Support:', attributeLabels: ['Structure Material'] },
    { id: 'auxiliary', label: 'Auxiliary', distressPrefix: 'Auxiliary:', attributeLabels: ['Surface Material'] },
  ],
  sportsFixtureLine: [
    { id: 'support', label: 'Support', distressPrefix: 'Support:', attributeLabels: [] },
    { id: 'auxiliary', label: 'Auxiliary', distressPrefix: 'Auxiliary:', attributeLabels: [] },
  ],
  bleachersPolygon: [
    { id: 'support', label: 'Support', distressPrefix: 'Support:', attributeLabels: [] },
    { id: 'auxiliary', label: 'Seat / Back Rest', distressPrefix: 'Auxiliary:', attributeLabels: ['Seat and/or Back Rest Material'] },
  ],
}

const severityOptions = ['Minor', 'Major - Not Affecting', 'Major - Affecting']
const drinkingFountainSeverityOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affect Stability']
const phoneSeverityOptions = ['Minor', 'Major - Non Affect Stability', 'Major - Affect Stability']
const assetPresenceOptions = ['Yes', 'No / Missing', 'Removed', 'Abandoned in Place', 'Yes - Not Assessed']
const anyDistressOptions = ['Yes', 'No']
const assetsWithoutAnyDistress: AssetType[] = ['hydroFeaturesPolygon', 'playgroundsPolygon', 'sportsFixturesPolygon']
const bedCoverageOptions = ['Less than 2/3', '2/3 to full']
const normalizeMaterial = (material: string) => material.trim().toLowerCase().replace(/\s*\/\s*/g, '/')
const distressOrder = [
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
  'Other Distress',
]
const getDistressOrder = (label: string) => {
  const distress = label.split(':').pop()?.trim() ?? label
  const matchedDistress = distressOrder.findIndex((item) => distress.startsWith(item))
  return matchedDistress === -1 ? distressOrder.length : matchedDistress
}
const materialBasedDistressTypes: AssetType[] = [
  'bollard',
  'drinkingFountain',
  'statueArt',
  'flagPole',
  'litterContainer',
  'plaque',
  'bedsPolygon',
  'table',
  'fireFixture',
  'utilityPoint',
  'sportsFixture',
  'sportsFixtureLine',
  'prefabCurbing',
  'bikeRack',
  'sign',
  'phone',
  'bench',
  'light',
  'fenceLine',
  'utilityLine',
  'bleachersPolygon',
]

const assetAttributesByType: Record<AssetType, AssetAttributeField[]> = {
  bench: [
    { label: 'Type', options: ['Park Bench', 'Players Bench', 'Other Bench'] },
    { label: 'Structure_Material', options: ['Metal', 'Aggregate Finish', 'Concrete', 'Wood', 'Composite', 'Plastic', 'Stone', 'Other', 'Unknown'] },
    { label: 'Surface Material', options: ['Aggregate Finish', 'Concrete', 'Wood', 'Composite', 'Metal', 'Plastic', 'Stone', 'Other', 'Unknown'] },
  ],
  bikeRack: [
    { label: 'Type', options: ['Single', 'Multi Bike', 'Decorative Multi Bike', 'Multi Mobility Rack', 'Unknown'] },
    { label: 'Material', options: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other', 'Unknown'], helperText: 'Used to show applicable distress types.' },
  ],
  bollard: [
    { label: 'Type', options: ['Standard', 'T-Gate', 'Knock Down', 'Ornamental'] },
    { label: 'Material', options: ['Wood', 'Metal', 'Concrete', 'Composite', 'Plastic', 'Metal / Concrete', 'Brick / Stone', 'Other', 'Unknown'] },
    { label: 'SUBSTANDARD_FLAG', options: ['Standard (60cm Height)', 'Substandard (Below 60cm Height)', 'Unknown'] },
  ],
  drinkingFountain: [
    { label: 'Material', options: ['Brick/Stone', 'Concrete', 'Metal', 'Other', 'Unknown'] },
  ],
  fireFixture: [
    { label: 'Type', options: ['Picnic Stove', 'Fire Pit', 'Fire Ring', 'Fireplace', 'Gas BBQ', 'Other'] },
    { label: 'Fire Fixture Material', options: ['Metal', 'Block', 'Stone', 'Other'] },
  ],
  flagPole: [
    { label: 'Material', options: ['Wood', 'Metal', 'Concrete', 'Composite', 'Plastic', 'Metal/Concrete', 'Brick/Stone', 'Other', 'Unknown'] },
  ],
  light: [
    { label: 'Material', options: ['Metal', 'Wood', 'Concrete', 'Fiberglass', 'Other'] },
    { label: 'Type', options: ['Pedestal', 'Light Standard', 'Decorative', 'Sign Light', 'Multi Flood', 'Single Flood', 'Bollard', 'Inground', 'Other', 'Unknown'] },
    { label: 'LUMINAIRE_TYPE', options: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
  ],
  litterContainer: [
    { label: 'Type', options: ['45 Gallon Drum', 'Ashtray', 'Bear Proof', 'Frame - Rectangular', 'Frame - Round', 'In Ground'] },
    { label: 'Material', options: ['Metal', 'Aggregate Finish', 'Concrete', 'Plastic', 'Wood/Metal', 'Plastic/Metal', 'Wood', 'Unknown', 'Composite', 'Composite/Metal', 'Aggregate Finish/Metal', 'Other'] },
    { label: 'Waste Type', options: ['Garbage', 'Recycling', 'Garbage and Recycling', 'Smoking Material', 'Dog Waste'], helperText: 'Dog Waste is listed in the manual as pending a domain addition.' },
    { label: 'Mobility', options: ['No', 'Yes'] },
  ],
  phone: [
    { label: 'Phone Number', kind: 'tel', helperText: 'Enter the ten-digit number if available.' },
    { label: 'Type', options: ['Emergency (Bluefone)', 'Public Phone'] },
    { label: 'Material', options: ['Metal', 'Plastic', 'Concrete', 'Wood', 'Other', 'Unknown'], helperText: 'Used to show applicable distress types.' },
  ],
  plaque: [
    { label: 'Material Type', options: ['Brass', 'Bronze', 'Copper', 'Plastic', 'Steel', 'Concrete', 'Stone', 'Other', 'Unknown', 'Aluminum'] },
    { label: 'TEXT', kind: 'text', helperText: 'Put N/A if there is no text.' },
    { label: 'Parent Asset Type', options: ['Bleachers', 'Bollards', 'Curbing', 'Drinking Fountain', 'Decks', 'Fences', 'Fire Fixtures', 'Flag Poles', 'Litter Containers', 'Light Fixture', 'Playgrounds', 'Prefab Curbing', 'Pads', 'Phones', 'Roads', 'Retaining Structures', 'Statue Art', 'Signs', 'Benches', 'Tables', 'Trails', 'Utilities', 'Stairs', 'N/A'] },
    { label: 'Security Mounting', options: ['Yes', 'No'] },
    { label: 'Base_Structure', options: ['Boulder', 'Building', 'Ground', 'Post', 'Unknown', 'Bench', 'Fence', 'Retaining Structure', 'Statues/Art', 'Table', 'Cairn', 'Bridge'] },
    { label: 'Base Material', options: ['Aggregate Finish', 'Concrete', 'Granite/Marble', 'Metal', 'Other', 'Stone', 'Unknown', 'Wood', 'Composite', 'Plastic', 'Boulder'] },
  ],
  prefabCurbing: [
    { label: 'Type', options: ['Jersey Barrier', 'Lego Brick', 'Mini Barrier', 'Parking Stopper', 'Unknown'] },
    { label: 'Material', options: ['Concrete', 'Wood', 'Composite', 'Rubber', 'Plastic', 'Unknown'] },
    { label: 'Height', kind: 'number', unit: 'm', min: 0, step: 0.1, helperText: 'Enter height in meters.' },
  ],
  sign: [
    { label: 'Type', options: ['Bylaw', 'Descriptive', 'Park', 'Regulatory', 'Third Party', 'Unknown', 'Wayfinding'] },
    { label: 'Material', options: ['Metal', 'Other', 'Plastic', 'Unknown', 'Wood'] },
    { label: 'Sign Number', kind: 'number', min: 1, step: 1, helperText: 'Enter a positive integer.' },
    { label: 'Structure', options: ['Bollard', 'Building', 'Cairn', 'Fence', 'Light Fixture', 'Other', 'Playground Equipment', 'Post', 'Power Pole', 'Railing', 'U Channel', 'Unknown', 'Utility'] },
    { label: 'Structure Material', options: ['Metal', 'Composite', 'Plastic', 'Wood', 'Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other', 'Unknown'] },
    { label: 'Text', kind: 'textarea', helperText: 'Transcribe the central theme; verbatim text is not required.' },
    { label: 'Width', kind: 'number', unit: 'mm', min: 0, step: 1 },
    { label: 'Height', kind: 'number', unit: 'mm', min: 0, step: 1 },
    { label: 'Orientation', options: ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'] },
    { label: 'Foreground Color', options: ['White', 'Black', 'Grey', 'Red', 'Yellow', 'Blue', 'Orange', 'Green', 'Purple', 'Brown'] },
    { label: 'Background Color', options: ['White', 'Black', 'Grey', 'Red', 'Yellow', 'Blue', 'Orange', 'Green', 'Purple', 'Brown'] },
    { label: 'Style', options: ['Static', 'Changeable Copy', 'Digital', 'Neon'] },
  ],
  sportsFixture: [
    { label: 'Type', options: ['Basketball Net', 'Chess Table', 'Chin-up Bar', 'Other', 'Skateboard Fixture', 'Tetherball Pole', 'Net Post', 'Pitching Board', 'Outdoor Exercise Equipment', 'Frisbee Golf', 'Ball Washer', 'Funnel Ball', 'Home Plate', 'Foul Pole'] },
    { label: 'On a Pole', options: ['Yes', 'No'] },
    { label: 'Material', options: ['Metal', 'Plastic', 'Wood', 'Composite', 'Shale', 'Other'], helperText: 'If on a pole, pick the material of the top part if present. The pole is assumed to be metal. Pick metal if the top part is missing.' },
  ],
  statueArt: [
    { label: 'Artist', kind: 'text', helperText: 'Enter the artist name if possible.' },
    { label: 'Material', options: ['Brass', 'Concrete', 'Aggregate Finish', 'Multi', 'Steel', 'Stone', 'Bronze', 'Other', 'Unknown'] },
    { label: 'TYPE', options: ['Sculpture', 'Public Art', 'Monument', 'Memorial - War', 'Memorial - Other', 'Unknown', 'Plinth', 'Pillar'] },
  ],
  table: [
    { label: 'Type', options: ['Round Picnic Table', 'Square Picnic Table', 'Other Table', 'Unknown'] },
    { label: 'Structure Material', options: ['Metal', 'Aggregate Finish', 'Concrete', 'Wood', 'Composite', 'Plastic', 'Stone', 'Other', 'Unknown'] },
    { label: 'Surface Material', options: ['Aggregate Finish', 'Concrete', 'Wood', 'Composite', 'Metal', 'Plastic', 'Stone', 'Other', 'Unknown'] },
    { label: 'TAG NUMBER', kind: 'text', helperText: "Not all asset types are tagged; movable tables only for now." },
    { label: 'Portable?', options: ['Yes - chained', 'Yes - unchained', 'Yes - event', 'No', 'Unknown'] },
  ],
  utilityPoint: [
    { label: 'Material', options: ['Concrete', 'Copper', 'Metal', 'Other', 'Plastic', 'PVC', 'Tile', 'Unknown', 'Wood'] },
    { label: 'Warning Label (FOR REFERENCE ONLY)', displayOnly: true, description: 'Electric Shock Warning = Power · High Voltage Warning = Power · Communications = Communications · Telephone = Communications · Shaw/Telus = Communications' },
    { label: 'Utility Type', options: ['Water', 'Storm', 'Irrigation', 'Power', 'Gas', 'Phone', 'Cable', 'Sanitary', 'Structural Anchor', 'Communications', 'Unknown'] },
    { label: 'Object Type', options: ['Access Hatch', 'Battery Box', 'Catch Basin', 'Culvert', 'Drain', 'Electrical Plug-In', 'Faucet', 'Hydrant', 'Manhole', 'Meter', 'Operating Fixture', 'Other', 'Outfall', 'Panel', 'Pedestal', 'Piling', 'Plugin', 'Pole', 'Solar Panel', 'Sprinkler', 'Switch', 'Switching Cubicle', 'Testing Well', 'Transformer', 'Valve', 'Vent Pipe', 'Wind Turbine', 'Unknown'] },
    { label: 'Is Attached to building?', options: ['Yes', 'No'] },
    { label: 'Identification Number', kind: 'text', helperText: 'EPCOR labels (red text on white): P = Transformer, S = Switching Cubicle, CS = Switch, V = Vault. If there is an EPCOR label, DO NOT CONDITION.' },
  ],
  fenceLine: [
    { label: 'POST_MATERIAL', options: ['Metal', 'Wood', 'Composite', 'Concrete', 'Brick / Stone', 'Glass', 'Other', 'Unknown'] },
    { label: 'FENCE_MATERIAL', options: ['Metal', 'Wood', 'Composite', 'Concrete', 'Brick / Stone', 'Glass', 'Other', 'Unknown'] },
    { label: 'TYPE', options: ['Chain Link', 'Board Fence', 'Bollard Fence', 'Rail Fence', 'Decorative', 'Guard Rail', 'Wire Fence', 'Chain Link with Barbwire', 'Sound Wall', 'Wall', 'Unknown'] },
    { label: 'ADDITION_TYPE', options: ['Barbed Wire', 'Electric', 'Privacy Screen', 'Other', 'None', 'Unknown'] },
    { label: 'GATE', options: ['Yes', 'No'] },
    { label: 'HEIGHT', kind: 'number', unit: 'm', min: 0, step: 0.1, helperText: 'Record to one decimal place.' },
    { label: 'COLOUR', kind: 'text' },
    { label: 'NUMBER_OF_POSTS', kind: 'number', min: 0, step: 1 },
  ],
  sportsFixtureLine: [
    { label: 'Material', options: ['Metal', 'Plastic', 'Wood', 'Composite', 'Shale', 'Other'] },
    { label: 'Type', options: ['Backstop', 'Backstop with Canopy', 'Bike Bump Fixture', 'Cricket Stop', 'Goal Posts with Uprights', 'Goal Posts', 'Other', 'Teaching Station'] },
  ],
  utilityLine: [
    { label: 'Utility_Type', options: ['Water', 'Storm', 'Irrigation', 'Power', 'Gas', 'Phone', 'Cable', 'Sanitary', 'Structural Anchor', 'Communications', 'Unknown'] },
    { label: 'Object_Type', options: ['Swale', 'Line', 'Other'] },
    { label: 'Material', options: ['Concrete', 'Copper', 'Metal', 'Composite', 'Wood', 'Other', 'Plastic', 'PVC', 'Steel', 'Tile', 'Wire', 'Unknown'] },
    { label: 'Position', options: ['Underground', 'Surface', 'Overhead', 'Unknown'] },
  ],
  bedsPolygon: [
    { label: 'Surface Type', options: ['Field Stones', 'Gravel', 'Mulch', 'Other', 'Rubber Mulch', 'Shale', 'Soil', 'Unknown'] },
    { label: 'Content', options: ['Flowers', 'Other', 'Shrubs', 'Trees', 'Unknown'] },
    { label: 'Raised Bed', options: ['Yes', 'No'] },
    { label: 'Raised Bed Border Material', options: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A'] },
    { label: 'Any Raised Bed Distress', options: ['Yes', 'No'] },
  ],
  bleachersPolygon: [
    { label: 'Type', options: ['Permanent', 'Portable'] },
    { label: 'Material', options: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood /Concrete', 'Composite', 'Other', 'Unknown'] },
    { label: 'Number of Rows', kind: 'number', min: 0, step: 1, helperText: 'Count seats, not floors.' },
    { label: 'Seat and/or Back Rest Material', options: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood /Concrete', 'Composite', 'Other', 'Unknown'] },
  ],
  hydroFeaturesPolygon: [
    { label: 'Type', options: ['Activity Pond', 'Creek', 'Dry Pond', 'Fountain', 'Natural Spring', 'Ornamental Pond', 'Pond', 'Unknown'] },
  ],
  playgroundsPolygon: [
    { label: 'Type', options: ['Playground', 'Outdoor Exercise Area', 'Spray Deck', 'Spray Park', 'Wading Pool', 'Skateboard Park', 'Play Sandbox', 'Bike Bumps'] },
    { label: 'Surface Type', options: ['Sand', 'Bike bump', 'Rubber', 'Mulch', 'Sand and Mulch', 'Mulch and Rubber', 'Sand and Rubber', 'Gravel', 'Asphalt', 'Concrete', 'Ground.'] },
  ],
  sportsFixturesPolygon: [
    { label: 'Material', options: ['Shale', 'Engineered Fill'] },
    { label: 'Type', options: ['Sports Field Surface Area'] },
  ],
}

const assessmentFieldsByType: Record<AssetType, AssessmentField[]> = {
  bench: [
    { label: 'Base / Support: Chipping', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Base / Support: Cracking', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Base / Support: Loose Connections / Missing Parts', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Base / Support: Leaning', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Base / Support: Loose Base', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Base / Support: Paint Peeling over 30%', materialField: 'Structure_Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Base / Support: Rusting', materialField: 'Structure_Material', materials: ['Metal', 'Other'] },
    { label: 'Base / Support: Deformation (Bent)', materialField: 'Structure_Material', materials: ['Metal', 'Other'] },
    { label: 'Base / Support: Splitting', materialField: 'Structure_Material', materials: ['Wood', 'Other'] },
    { label: 'Base / Support: Rotting', materialField: 'Structure_Material', materials: ['Wood', 'Other'] },
    { label: 'Base / Support: Distortion', materialField: 'Structure_Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Base / Support: Worn', materialField: 'Structure_Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Base / Support: Other Distress', kind: 'text', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Plank / Slab: Chipping', materialField: 'Surface Material', materials: ['Aggregate Finish', 'Concrete', 'Stone', 'Other'] },
    { label: 'Plank / Slab: Cracking', materialField: 'Surface Material', materials: ['Aggregate Finish', 'Concrete', 'Stone', 'Other'] },
    { label: 'Plank / Slab: Paint Peeling over 30%', materialField: 'Surface Material', materials: ['Wood', 'Metal', 'Other'] },
    { label: 'Plank / Slab: Rusting', materialField: 'Surface Material', materials: ['Metal', 'Other'] },
    { label: 'Plank / Slab: Deformation (Bent)', materialField: 'Surface Material', materials: ['Metal', 'Other'] },
    { label: 'Plank / Slab: Loose Connections / Missing Parts', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Plank / Slab: Splitting', materialField: 'Surface Material', materials: ['Wood', 'Other'] },
    { label: 'Plank / Slab: Rotting', materialField: 'Surface Material', materials: ['Wood', 'Other'] },
    { label: 'Plank / Slab: Worn', materialField: 'Surface Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Plank / Slab: Distortion', materialField: 'Surface Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Plank / Slab: Leaning', materialField: 'Surface Material', materials: ['Other'] },
    { label: 'Plank / Slab: Loose Base', materialField: 'Surface Material', materials: ['Other'] },
    { label: 'Plank / Slab: Other Distress', kind: 'text', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
  ],
  bikeRack: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Wood', 'Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
  ],
  bollard: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Brick / Stone', 'Metal / Concrete', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Brick / Stone', 'Metal / Concrete', 'Other'] },
    { label: 'Paint Peeling over 30%', materialField: 'Material', materials: ['Wood', 'Metal', 'Metal / Concrete', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Metal / Concrete', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Metal / Concrete', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick / Stone', 'Composite', 'Plastic', 'Metal / Concrete', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick / Stone', 'Composite', 'Plastic', 'Metal / Concrete', 'Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick / Stone', 'Composite', 'Plastic', 'Metal / Concrete', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick / Stone', 'Composite', 'Plastic', 'Metal / Concrete', 'Other'] },
  ],
  drinkingFountain: [
    { label: 'Chipping', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Other'] },
    { label: 'Cracking', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Other'] },
    { label: 'Loose Connections / Missing Parts', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal', 'Other'] },
    { label: 'Leaning', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal', 'Other'] },
    { label: 'Loose Base', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal', 'Other'] },
    { label: 'Rusting', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Deformation (Bent)', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Paint Peeling', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Splitting', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Other'] },
    { label: 'Rotting', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Other'] },
    { label: 'Worn', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Other'] },
    { label: 'Distortion', options: drinkingFountainSeverityOptions, materialField: 'Material', materials: ['Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal', 'Other'] },
  ],
  fireFixture: [
    { label: 'Base / Pole: Chipping', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Other'] },
    { label: 'Base / Pole: Cracking', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Other'] },
    { label: 'Base / Pole: Paint Peeling', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Splitting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Rotting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Worn', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Distortion', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Other Distress', kind: 'text', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Metal', 'Other'] },
    { label: 'Base / Pole: Rusting', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
    { label: 'Base / Pole: Deformation (Bent)', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
    { label: 'Base / Pole: Loose Connections / Missing Parts', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Metal', 'Other'] },
    { label: 'Base / Pole: Leaning', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Metal', 'Other'] },
    { label: 'Base / Pole: Loose Base', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Chipping', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Cracking', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Leaning', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Loose Base', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Paint Peeling', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Splitting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Rotting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Worn', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Distortion', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Top: Rusting', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
    { label: 'Top: Deformation (Bent)', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
    { label: 'Top: Loose Connections / Missing Parts', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
    { label: 'Top: Other Distress', kind: 'text', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
  ],
  flagPole: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Wood', 'Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
  ],
  light: [
    { label: 'Luminaire: Outer Casing Damage', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Bulb Area Damage', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Loose Connections / Missing Parts', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Other Distress', kind: 'text', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
  ],
  litterContainer: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Aggregate Finish/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Aggregate Finish/Metal', 'Metal', 'Plastic/Metal', 'Wood/Metal', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Aggregate Finish/Metal', 'Metal', 'Plastic/Metal', 'Wood/Metal', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Composite', 'Composite/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Composite', 'Composite/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Composite', 'Composite/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Wood/Metal', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Wood/Metal', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Composite/Metal', 'Plastic/Metal', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Composite/Metal', 'Plastic/Metal', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Composite', 'Composite/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
  ],
  phone: [
    { label: 'Dial Tone is Heard', options: ['Yes', 'No', 'NoValue'] },
    { label: 'Vital Component Missing or Broken', options: phoneSeverityOptions },
    { label: 'Structure is Failing', options: phoneSeverityOptions },
  ],
  plaque: [
    { label: 'Plate: Chipping', materialField: 'Material Type', materials: ['Concrete', 'Stone', 'Other'] },
    { label: 'Plate: Cracking', materialField: 'Material Type', materials: ['Concrete', 'Stone', 'Other'] },
    { label: 'Plate: Splitting', materialField: 'Material Type', materials: ['Other'] },
    { label: 'Plate: Rotting', materialField: 'Material Type', materials: ['Other'] },
    { label: 'Plate: Rusting', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Other'] },
    { label: 'Plate: Deformation (Bent)', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Other'] },
    { label: 'Plate: Paint Peeling', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Other'] },
    { label: 'Plate: Worn', materialField: 'Material Type', materials: ['Plastic', 'Other'] },
    { label: 'Plate: Distortion', materialField: 'Material Type', materials: ['Plastic', 'Other'] },
    { label: 'Plate: Loose Connections / Missing Parts', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Plastic', 'Concrete', 'Stone', 'Other'] },
    { label: 'Plate: Other Distress', kind: 'text', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Plastic', 'Concrete', 'Stone', 'Other'] },
    { label: 'Plate: Legibility Affected', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Plastic', 'Concrete', 'Stone', 'Other'] },
    { label: 'Base/Pole: Chipping', materialField: 'Base Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Base/Pole: Cracking', materialField: 'Base Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Base/Pole: Splitting', materialField: 'Base Material', materials: ['Wood'] },
    { label: 'Base/Pole: Rotting', materialField: 'Base Material', materials: ['Wood'] },
    { label: 'Base/Pole: Rusting', materialField: 'Base Material', materials: ['Metal', 'Other'] },
    { label: 'Base/Pole: Deformation (Bent)', materialField: 'Base Material', materials: ['Metal', 'Other'] },
    { label: 'Base/Pole: Paint Peeling', materialField: 'Base Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Base/Pole: Worn', materialField: 'Base Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Base/Pole: Distortion', materialField: 'Base Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Base/Pole: Loose Connections / Missing Parts', materialField: 'Base Material', materials: ['Concrete', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Base/Pole: Leaning', materialField: 'Base Material', materials: ['Concrete', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Base/Pole: Loose Base', materialField: 'Base Material', materials: ['Concrete', 'Stone', 'Metal', 'Wood', 'Other'] },
    { label: 'Base/Pole: Other Distress', kind: 'text', materialField: 'Base Material', materials: ['Concrete', 'Aggregate Finish', 'Granite/Marble', 'Metal', 'Stone', 'Wood', 'Composite', 'Plastic', 'Boulder', 'Other'] },
  ],
  prefabCurbing: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Wood', 'Composite', 'Plastic', 'Rubber', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Rubber', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Rubber', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Wood', 'Composite', 'Plastic', 'Rubber', 'Other'] },
  ],
  sign: [
    { label: 'Auxiliary: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Cracking', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Legibility Affected', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Leaning', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Loose Base', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Rusting', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Support: Chipping', materialField: 'Structure Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Support: Cracking', materialField: 'Structure Material', materials: ['Concrete', 'Brick/Stone', 'Metal/Concrete', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Structure Material', materials: ['Metal', 'Metal/Concrete', 'Wood', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Structure Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Structure Material', materials: ['Metal', 'Metal/Concrete', 'Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Structure Material', materials: ['Concrete', 'Metal', 'Brick/Stone', 'Metal/Concrete', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Support: Loose Base', materialField: 'Structure Material', materials: ['Concrete', 'Metal', 'Brick/Stone', 'Metal/Concrete', 'Wood', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Structure Material', materials: ['Concrete', 'Metal', 'Brick/Stone', 'Metal/Concrete', 'Wood', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Structure Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Structure Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Worn', materialField: 'Structure Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Support: Distortion', materialField: 'Structure Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Support: Other Distress', kind: 'text', materialField: 'Structure Material', materials: ['Concrete', 'Metal', 'Brick/Stone', 'Metal/Concrete', 'Wood', 'Composite', 'Plastic', 'Other'] },
  ],
  sportsFixture: [
    { label: 'Support: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Cracking', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Loose Base', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Other Distress', kind: 'text', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Netting Damage', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Structure Damage', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
  ],
  statueArt: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Multi', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Multi', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Loose Base', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
  ],
  table: [
    { label: 'Support: Chipping', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Support: Cracking', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Support: Loose Base', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Structure Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Structure Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Structure Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Structure Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Structure Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Worn', materialField: 'Structure Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Support: Distortion', materialField: 'Structure Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Chipping', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Auxiliary: Cracking', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Other'] },
    { label: 'Auxiliary: Leaning', materialField: 'Surface Material', materials: ['Other'] },
    { label: 'Auxiliary: Loose Base', materialField: 'Surface Material', materials: ['Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Rusting', materialField: 'Surface Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Deformation (Bent)', materialField: 'Surface Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Paint Peeling', materialField: 'Surface Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Splitting', materialField: 'Surface Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Rotting', materialField: 'Surface Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Worn', materialField: 'Surface Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Distortion', materialField: 'Surface Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Support: Other Distress', kind: 'text', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
  ],
  utilityPoint: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Damaged Base', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Copper', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Copper', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Plastic', 'Composite', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Plastic', 'Composite', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
  ],
  fenceLine: [
    { label: 'Post: Chipping', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Other'] },
    { label: 'Post: Cracking', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Other'] },
    { label: 'Post: Loose Connections / Missing Parts', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
    { label: 'Post: Leaning', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
    { label: 'Post: Loose Base', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
    { label: 'Post: Rusting', materialField: 'POST_MATERIAL', materials: ['Metal', 'Other'] },
    { label: 'Post: Deformation (Bent)', materialField: 'POST_MATERIAL', materials: ['Metal', 'Other'] },
    { label: 'Post: Paint Peeling', materialField: 'POST_MATERIAL', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Post: Splitting', materialField: 'POST_MATERIAL', materials: ['Wood', 'Other'] },
    { label: 'Post: Rotting', materialField: 'POST_MATERIAL', materials: ['Wood', 'Other'] },
    { label: 'Post: Worn', materialField: 'POST_MATERIAL', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Post: Distortion', materialField: 'POST_MATERIAL', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Post: Other Distress', kind: 'text', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Chipping', materialField: 'FENCE_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Other'] },
    { label: 'Auxiliary: Cracking', materialField: 'FENCE_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', materialField: 'FENCE_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Leaning', materialField: 'FENCE_MATERIAL', materials: ['Other'] },
    { label: 'Auxiliary: Loose Base', materialField: 'FENCE_MATERIAL', materials: ['Other'] },
    { label: 'Auxiliary: Rusting', materialField: 'FENCE_MATERIAL', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Deformation (Bent)', materialField: 'FENCE_MATERIAL', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Paint Peeling', materialField: 'FENCE_MATERIAL', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Splitting', materialField: 'FENCE_MATERIAL', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Rotting', materialField: 'FENCE_MATERIAL', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Worn', materialField: 'FENCE_MATERIAL', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Distortion', materialField: 'FENCE_MATERIAL', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'FENCE_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
  ],
  sportsFixtureLine: [
    { label: 'Auxiliary: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Cracking', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Other Distress', kind: 'text', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Loose Base', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Support: Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Support: Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Cracking', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Leaning', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Loose Base', materialField: 'Material', materials: ['Other'] },
    { label: 'Auxiliary: Rusting', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Other'] },
    { label: 'Auxiliary: Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Auxiliary: Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Auxiliary: Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
  ],
  utilityLine: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Damaged Base', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Copper', 'Metal', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Copper', 'Metal', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Metal', 'Wood', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Composite', 'Plastic', 'Other'] },
    { label: 'Other Distress', kind: 'text', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
  ],
  bedsPolygon: [
    { label: 'Surface Material Coverage', options: bedCoverageOptions, materialField: 'Surface Type', materials: ['Field Stones', 'Gravel', 'Mulch', 'Other', 'Rubber Mulch', 'Shale', 'Soil'] },
    { label: 'Living Plant Percentage', kind: 'number', min: 0, max: 100, step: 1, materialField: 'Surface Type', materials: ['Field Stones', 'Gravel', 'Mulch', 'Other', 'Rubber Mulch', 'Shale', 'Soil'] },
    { label: 'Other Distress (describe)', kind: 'text', materialField: 'Surface Type', materials: ['Field Stones', 'Gravel', 'Mulch', 'Other', 'Rubber Mulch', 'Shale', 'Soil'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Leaning', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Loose Base', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Rusting', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Deformation (Bent)', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Paint Peeling', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Splitting', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Rotting', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Worn', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Distortion', materialField: 'Surface Type', materials: ['Other Material'] },
    { label: 'Other Distress (describe and attach photo)', kind: 'text', materialField: 'Surface Type', materials: ['Field Stones', 'Gravel', 'Mulch', 'Other', 'Rubber Mulch'] },
    { label: 'Minor (Weeds)', options: ['No', 'Yes'], materialField: 'Surface Type', materials: ['Mulch', 'Soil', 'Gravel', 'Shale', 'Field Stones', 'Other'] },
  ],
  bleachersPolygon: [
    { label: 'Support: Chipping', materialField: 'Material', materials: ['Concrete', 'Other'] },
    { label: 'Support: Cracking', materialField: 'Material', materials: ['Concrete', 'Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Metal', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Metal', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Material', materials: ['Wood/Metal', 'Metal', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Material', materials: ['Wood/Metal', 'Metal', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Metal', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Other'] },
    { label: 'Support: Worn', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Distortion', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Other Distress', kind: 'text', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Metal', 'Other'] },
    { label: 'Auxiliary: Chipping', materialField: 'Seat and/or Back Rest Material', materials: ['Concrete', 'Concrete/Material', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Cracking', materialField: 'Seat and/or Back Rest Material', materials: ['Concrete', 'Concrete/Material', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Rusting', materialField: 'Seat and/or Back Rest Material', materials: ['Concrete/Material', 'Metal', 'Other'] },
    { label: 'Auxiliary: Deformation (Bent)', materialField: 'Seat and/or Back Rest Material', materials: ['Concrete/Material', 'Metal', 'Other'] },
    { label: 'Auxiliary: Paint Peeling', materialField: 'Seat and/or Back Rest Material', materials: ['Concrete/Material', 'Metal', 'Other'] },
    { label: 'Auxiliary: Splitting', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Wood/Concrete', 'Other'] },
    { label: 'Auxiliary: Rotting', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Wood/Concrete', 'Other'] },
    { label: 'Auxiliary: Worn', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Distortion', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Flooring Gaps of 25mm or more', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Auxiliary: Other Distress', kind: 'text', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
  ],
  hydroFeaturesPolygon: [],
  playgroundsPolygon: [],
  sportsFixturesPolygon: [{ label: 'Sports Fixture Structure' }, { label: 'Sports Fixture Surface' }],
}

const raisedBedDistressFields: AssessmentField[] = [
  { label: 'Raised Bed: Pushed Outward or Bulged', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A'] },
  { label: 'Raised Bed: Chipping', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Stone', 'Other'] },
  { label: 'Raised Bed: Cracking', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Stone', 'Other'] },
  { label: 'Raised Bed: Splitting', materialField: 'Raised Bed Border Material', materials: ['Wood'] },
  { label: 'Raised Bed: Rotting', materialField: 'Raised Bed Border Material', materials: ['Wood'] },
  { label: 'Raised Bed: Rusting', materialField: 'Raised Bed Border Material', materials: ['Metal', 'Other'] },
  { label: 'Raised Bed: Deformation (Bent)', materialField: 'Raised Bed Border Material', materials: ['Metal', 'Other'] },
  { label: 'Raised Bed: Paint Peeling', materialField: 'Raised Bed Border Material', materials: ['Metal', 'Wood', 'Other'] },
  { label: 'Raised Bed: Worn', materialField: 'Raised Bed Border Material', materials: ['Composite', 'Plastic', 'Other'] },
  { label: 'Raised Bed: Distortion', materialField: 'Raised Bed Border Material', materials: ['Composite', 'Plastic', 'Other'] },
  { label: 'Raised Bed: Loose Connections / Missing Parts', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Other'] },
  { label: 'Raised Bed: Leaning', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Other'] },
  { label: 'Raised Bed: Loose Base', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Other'] },
  { label: 'Raised Bed: Other Distress', kind: 'text', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A'] },
]

const safetyHazardOptions = [
  'Trip Hazard (50mm+ Sudden Elev Change)',
  'Protruding Parts',
  'Structure Unstable',
  'Other',
]
const graffitiOptions = ['No Graffiti', 'General', 'Offensive Report 311']

function MapAssetGeometries({
  visibleAssets,
  selectedAsset,
  onSelect,
  geometries,
}: {
  visibleAssets: Asset[]
  selectedAsset: Asset
  onSelect: (asset: Asset) => void
  geometries: MapGeometries
}) {
  return (
    <svg
      className="map-geometries"
      viewBox="0 0 1300 768"
      preserveAspectRatio="none"
      aria-label="Map asset geometries"
    >
      {visibleAssets.filter((asset) => geometryTypes.includes(asset.type)).map((asset) => {
        const geometry = geometries[asset.type]
        if (!geometry) return null
        const type = assetTypes.find((item) => item.id === asset.type) ?? assetTypes[0]
        const isSelected = asset.id === selectedAsset.id
        return (
          <g
            className={`map-geometry map-geometry--${geometry.kind} map-geometry--${asset.type}${isSelected ? ' map-geometry--selected' : ''}`}
            key={asset.id}
            style={{ '--geometry-color': type.color } as CSSProperties}
            role="button"
            tabIndex={0}
            aria-label={`${asset.id}, ${asset.name}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(asset)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelect(asset)
              }
            }}
          >
            {geometry.shapes.map((points, shapeIndex) => {
              const pointString = points.map(({ x, y }) => `${x},${y}`).join(' ')
              const Shape = geometry.kind === 'polygon' ? 'polygon' : 'polyline'
              return (
                <Shape className="map-geometry-shape" key={shapeIndex} points={pointString} />
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

function MapBackdrop() {
  return (
    <svg className="map-backdrop" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="map-grass" width="38" height="34" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="8" r="1.4" fill="#71977d" opacity=".32" />
          <circle cx="22" cy="23" r="1.8" fill="#7fa287" opacity=".3" />
          <circle cx="34" cy="7" r="1" fill="#557d68" opacity=".36" />
          <path d="M12 28l3-3m13-10 2-3" stroke="#8bac91" strokeWidth="1.4" opacity=".5" />
        </pattern>
        <pattern id="water-lines" width="28" height="20" patternUnits="userSpaceOnUse">
          <path d="M2 7q6-4 12 0t12 0M-8 17q6-4 12 0t12 0" fill="none" stroke="#a9cbd2" strokeWidth="1.4" opacity=".7" />
        </pattern>
        <pattern id="tree-canopy" width="30" height="26" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="9" r="6" fill="#72977e" />
          <circle cx="16" cy="7" r="5" fill="#8caf91" />
          <circle cx="14" cy="15" r="6" fill="#648a73" />
          <circle cx="23" cy="17" r="4" fill="#91ae91" />
        </pattern>
      </defs>
      <rect width="1400" height="900" fill="#b9d1c3" />
      <rect width="1400" height="900" fill="url(#map-grass)" />

      <path d="M0 575C129 576 164 667 225 757c42 62 96 112 160 143H0z" fill="#bad8df" />
      <path d="M0 575C129 576 164 667 225 757c42 62 96 112 160 143" fill="none" stroke="#a5c9d2" strokeWidth="4" />
      <path d="M0 575C129 576 164 667 225 757c42 62 96 112 160 143H0z" fill="url(#water-lines)" />
      <text x="114" y="778" fill="#668996" fontSize="18" fontFamily="Georgia, serif" fontStyle="italic" transform="rotate(54 114 778)">Willow Creek</text>

      <path d="M0 105C161 50 287 38 448 53s254 14 380 20c166 8 220-34 346 5 88 27 134 8 226-78v900H379c-111-69-153-151-211-233C109 337 56 220 0 195z" fill="#c8ddce" />
      <path d="M0 105C161 50 287 38 448 53s254 14 380 20c166 8 220-34 346 5 88 27 134 8 226-78v900H379c-111-69-153-151-211-233C109 337 56 220 0 195z" fill="url(#map-grass)" opacity=".72" />

      <path d="M155 140C258 91 376 105 481 129c104 24 171-12 267-9 99 3 147 46 250 42 95-4 147-16 244 21l-55 553c-153 85-319 130-477 112-139-15-253 10-367-41-103-47-137-113-202-209C87 454 73 350 88 260c8-55 26-95 67-120z" fill="#a9cbb6" stroke="#71957d" strokeWidth="4" />

      <path d="M157 197c-33 49-43 110-24 158 24 62 71 96 117 154 42 54 104 119 188 132 84 14 135-34 158-88 20-49-9-99-47-135-40-39-56-83-41-145 15-61 0-102-58-128-81-36-248-14-293 52z" fill="#b9d8df" stroke="#f4f3e9" strokeWidth="13" />
      <path d="M157 197c-33 49-43 110-24 158 24 62 71 96 117 154 42 54 104 119 188 132 84 14 135-34 158-88 20-49-9-99-47-135-40-39-56-83-41-145 15-61 0-102-58-128-81-36-248-14-293 52z" fill="url(#water-lines)" opacity=".82" />
      <path d="M260 306c20-38 52-44 71-27 16 15-4 37-18 54-13 15-20 43-42 45-31 3-29-37-11-72z" fill="#b4d2bd" />
      <path d="M371 535c21-21 53-19 65 0 11 17-8 29-31 31-23 2-49-12-34-31z" fill="#b4d2bd" />

      <path d="M126 189C205 96 346 81 464 116c80 24 137 27 216 4 87-25 150-3 222 29 62 28 106 31 171 3 72-31 132-30 220 0" fill="none" stroke="#f8f6ec" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M126 189C205 96 346 81 464 116c80 24 137 27 216 4 87-25 150-3 222 29 62 28 106 31 171 3 72-31 132-30 220 0" fill="none" stroke="#c56c70" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M119 216c-50 90-20 166 32 236 62 84 122 163 174 221 76 83 178 98 298 69 110-27 173 53 285 43 118-10 189-87 255-184 47-68 82-158 82-264" fill="none" stroke="#f8f6ec" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M119 216c-50 90-20 166 32 236 62 84 122 163 174 221 76 83 178 98 298 69 110-27 173 53 285 43 118-10 189-87 255-184 47-68 82-158 82-264" fill="none" stroke="#c56c70" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M344 124c-18 87-3 148 79 207 65 47 80 82 56 141-30 75 13 140 87 183 49 29 75 59 84 113" fill="none" stroke="#f8f6ec" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M344 124c-18 87-3 148 79 207 65 47 80 82 56 141-30 75 13 140 87 183 49 29 75 59 84 113" fill="none" stroke="#c56c70" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M699 121c-6 71 26 111 82 152 51 38 60 79 18 122-45 47-40 98 8 138 47 40 73 88 41 153" fill="none" stroke="#f8f6ec" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M699 121c-6 71 26 111 82 152 51 38 60 79 18 122-45 47-40 98 8 138 47 40 73 88 41 153" fill="none" stroke="#c56c70" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M962 152c-34 79-31 132 15 180 38 39 30 88-10 124-48 43-53 90-14 140 42 54 39 93-15 145" fill="none" stroke="#f8f6ec" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M962 152c-34 79-31 132 15 180 38 39 30 88-10 124-48 43-53 90-14 140 42 54 39 93-15 145" fill="none" stroke="#c56c70" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M0 119C132 81 205 68 309 63m-274 24c58 119 37 217 23 299m-20-10c83 112 121 196 156 284m-91-4c115 126 186 203 261 238" fill="none" stroke="#4d9374" strokeWidth="5" strokeDasharray="4 10" strokeLinecap="round" />
      <path d="M94 167c49 1 86-5 119-36 37-34 61-30 94-24m14 16c-9 51-7 83 29 116m-261 34c44 47 62 84 66 137m59 90c47 28 82 36 129 27m106 49c25 41 58 65 105 80m220-143c47-21 79-20 111 2m64-153c43-4 73-28 91-63" fill="none" stroke="#f7f5eb" strokeWidth="12" strokeLinecap="round" />
      <path d="M94 167c49 1 86-5 119-36 37-34 61-30 94-24m14 16c-9 51-7 83 29 116m-261 34c44 47 62 84 66 137m59 90c47 28 82 36 129 27m106 49c25 41 58 65 105 80m220-143c47-21 79-20 111 2m64-153c43-4 73-28 91-63" fill="none" stroke="#c56c70" strokeWidth="3" strokeLinecap="round" />

      <path d="M876 375c53-47 113-42 133 4 17 40-12 81-48 91-44 12-84-1-104 27" fill="none" stroke="#f7f5eb" strokeWidth="21" strokeLinecap="round" />
      <path d="M876 375c53-47 113-42 133 4 17 40-12 81-48 91-44 12-84-1-104 27" fill="none" stroke="#c56c70" strokeWidth="3.5" strokeLinecap="round" />

      <path d="M124 239c-15-56 7-109 59-142 40-25 99-26 143-11 38 13 48 35 53 68-45 24-77 14-106 1-52-23-94 8-111 58-16 48-15 96-38 126-20-30-8-70 0-100z" fill="url(#tree-canopy)" />
      <path d="M1045 197c44-54 106-74 166-60 51 12 77 46 99 91-18 47-34 95-65 128-34-20-48-63-72-90-29-33-70-35-103-17-27 15-50 31-75 22-13-26 23-56 50-74z" fill="url(#tree-canopy)" />
      <path d="M1085 452c53-20 94 0 108 38 15 41-2 80-31 113-30 35-41 74-54 112-23 14-51 9-64-12 19-44 41-77 37-122-5-54-29-89 4-129z" fill="url(#tree-canopy)" />
      <path d="M105 540c-23-48-13-90 23-105 42-17 72 22 93 57 24 39 59 55 95 58 17 24 5 51-22 61-41-21-76-39-112-31-40 8-60-8-77-40z" fill="url(#tree-canopy)" />
      <path d="M415 680c47-16 87 6 107 40 18 32 54 49 90 47 20 24 14 53-11 67-52-8-87-32-127-34-43-3-77-13-86-52-5-25 8-52 27-68z" fill="url(#tree-canopy)" />

      <g fill="#e5e9d8" stroke="#c9d2c3" strokeWidth="2">
        <path d="M1112 246h151v94h-151z" />
        <path d="M1236 685h117v68h-117z" />
        <path d="M585 81h126v37H585z" />
      </g>
      <g fill="#77947e" opacity=".62">
        <path d="M1120 258h61v14h-61zM1192 258h60v14h-60zM1120 281h61v14h-61zM1192 281h60v14h-60zM1120 304h61v14h-61zM1192 304h60v14h-60z" />
        <path d="M1245 694h96v11h-96zM1245 714h96v11h-96zM1245 734h96v11h-96z" />
      </g>
      <path d="M658 68v48m32-48v48m32-48v48m-81-35h91m-91 20h91" fill="none" stroke="#91b39b" strokeWidth="8" strokeLinecap="round" />

      <g fill="#293d34" fontFamily="Arial, sans-serif" fontWeight="700">
        <text x="674" y="478" textAnchor="middle" fontSize="21" fill="#387558">WILLOW CREEK PARK</text>
        <text x="1187" y="232" textAnchor="middle" fontSize="11">MAINTENANCE</text>
        <text x="1187" y="247" textAnchor="middle" fontSize="11">YARD</text>
        <text x="643" y="155" textAnchor="middle" fontSize="11">PICNIC SHELTER 1</text>
        <text x="936" y="544" textAnchor="middle" fontSize="11">PICNIC SHELTER 2</text>
        <text x="664" y="362" textAnchor="middle" fontSize="11">MAIN PAVILION</text>
        <text x="533" y="609" textAnchor="middle" fontSize="11">HERITAGE</text>
        <text x="533" y="623" textAnchor="middle" fontSize="11">AMPHITHEATRE</text>
        <text x="791" y="655" textAnchor="middle" fontSize="11">COMMUNITY</text>
        <text x="791" y="669" textAnchor="middle" fontSize="11">GARDEN</text>
        <text x="87" y="191" fontSize="10">PLAYGROUND</text>
      </g>
      <g fill="#fff" stroke="#293d34" strokeWidth="2">
        <rect x="617" y="167" width="29" height="25" rx="4" fill="#293d34" />
        <rect x="923" y="554" width="29" height="25" rx="4" fill="#293d34" />
        <rect x="657" y="375" width="29" height="25" rx="4" fill="#293d34" />
        <rect x="519" y="577" width="28" height="25" rx="4" fill="#293d34" />
        <rect x="778" y="620" width="28" height="25" rx="4" fill="#293d34" />
        <rect x="110" y="197" width="27" height="25" rx="4" fill="#293d34" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M625 185v-10l6-5 6 5v10m-9 0v-6h6v6" />
        <path d="M931 572v-10l6-5 6 5v10m-9 0v-6h6v6" />
        <path d="M664 393v-10l6-5 6 5v10m-9 0v-6h6v6" />
        <path d="M526 595v-10l6-5 6 5v10m-9 0v-6h6v6" />
        <path d="M785 638v-10l6-5 6 5v10m-9 0v-6h6v6" />
        <path d="M116 214v-9l7-6 7 6v9m-11 0v-6h8v6" />
      </g>

      <g fill="#c56c70" stroke="#f7f5eb" strokeWidth="4">
        <circle cx="190" cy="153" r="8" /><circle cx="487" cy="126" r="8" />
        <circle cx="699" cy="119" r="8" /><circle cx="946" cy="159" r="8" />
        <circle cx="1112" cy="135" r="8" /><circle cx="254" cy="646" r="8" />
        <circle cx="551" cy="713" r="8" /><circle cx="825" cy="723" r="8" />
        <circle cx="1095" cy="621" r="8" />
      </g>
      <path d="M0 0h1400v19H0z" fill="#84a991" />
      <text x="698" y="15" textAnchor="middle" fill="#29483a" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="700" letterSpacing="1.1">WILLOW CREEK PARK</text>
    </svg>
  )
}

function AssetIllustration({ type }: { type: AssetType }) {
  const assetType = assetTypes.find((item) => item.id === type)
  if (!assetType) throw new Error(`Unknown asset type: ${type}`)

  return <img className="asset-illustration" src={assetType.icon} alt={`${assetType.label} icon`} />
}

function AssessmentAttribute({
  field,
  value,
  onChange,
}: {
  field: AssetAttributeField
  value: string
  onChange: (label: string, value: string) => void
}) {
  const { label, options, kind, displayOnly, unit, min, max, step, helperText, description } = field

  if (displayOnly) {
    return (
      <div className="distress-field">
        <span>{label}</span>
        <p className="field-helper">{description}</p>
      </div>
    )
  }

  return (
    <label className="distress-field" key={label}>
      <span>{label}</span>
      {options ? (
        <span className="select-wrap">
          <select value={value} onChange={(event) => onChange(label, event.target.value)}>
            <option value="">Select value</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          <span aria-hidden="true">⌄</span>
        </span>
      ) : kind === 'textarea' ? (
        <textarea
          className="assessment-text-input assessment-text-input--textarea"
          value={value}
          onChange={(event) => onChange(label, event.target.value)}
        />
      ) : (
        <span className={unit ? 'measurement-wrap' : undefined}>
          <input
            className="assessment-text-input"
            type={kind ?? 'text'}
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(event) => onChange(label, event.target.value)}
          />
          {unit && <span>{unit}</span>}
        </span>
      )}
      {helperText && <small className="field-helper">{helperText}</small>}
    </label>
  )
}

function AnyDistressField({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="distress-field">
      <span>Any Distress?</span>
      <span className="select-wrap">
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">Select</option>
          {anyDistressOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <span aria-hidden="true">⌄</span>
      </span>
    </label>
  )
}

function App() {
  const [selectedId, setSelectedId] = useState(demoAssets[0].id)
  const [isPanelOpen, setIsPanelOpen] = useState(true)
  const [assessments, setAssessments] = useState<Record<string, Record<string, string>>>({})
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')

  const selectedAsset = demoAssets.find((asset) => asset.id === selectedId) ?? demoAssets[0]
  const selectedType = assetTypes.find((type) => type.id === selectedAsset.type) ?? assetTypes[0]
  const visibleAssets = demoAssets
  const geometries = defaultGeometries
  const assetAssessment = assessments[selectedAsset.id] ?? {}
  const componentDefinitions = smartFormComponents[selectedAsset.type]
  function getApplicableDistressFields(fields: AssessmentField[]) {
    return fields.filter(({ materialField, materials }) => {
      if (!materialField || !materials) return true

      const selectedMaterial = assetAssessment[materialField]
      if (!selectedMaterial) return false
      const normalizedMaterial = normalizeMaterial(selectedMaterial)
      return materials.some((material) => normalizeMaterial(material) === normalizedMaterial)
    })
  }
  const applicableDistressFields = getApplicableDistressFields(assessmentFieldsByType[selectedAsset.type])
  const primaryDistressFields = selectedAsset.type === 'fenceLine'
    ? applicableDistressFields.filter(({ label }) => label.startsWith('Post:'))
    : applicableDistressFields
  const componentDistressSections = componentDefinitions?.map((component) => ({
    ...component,
    distressFields: getApplicableDistressFields(
      assessmentFieldsByType[selectedAsset.type].filter(({ label }) => label.startsWith(component.distressPrefix)),
    ),
  }))

  function renderDistressFields(fields: AssessmentField[]) {
    const lightDistressOrder = ['Outer Casing Damage', 'Bulb Area Damage', 'Loose Connections / Missing Parts', 'Other Distress']
    const poleSportsDistressOrder = ['Netting Damage', 'Structure Damage', 'Loose Connections / Missing Parts', 'Other Distress']
    const orderForField = (field: AssessmentField) => {
      const distressLabel = field.label.split(':').pop()?.trim() ?? field.label
      if (selectedAsset.type === 'light') return lightDistressOrder.indexOf(distressLabel)
      if (selectedAsset.type === 'sportsFixture' && field.label.startsWith('Auxiliary:')) {
        return poleSportsDistressOrder.indexOf(distressLabel)
      }
      return getDistressOrder(field.label)
    }

    return [...fields].sort((first, second) => orderForField(first) - orderForField(second))
      .map(({ label, options, kind, min, max, step }) => (
      <label className="distress-field" key={label}>
        <span>{label}</span>
        {kind === 'text' ? (
          <input
            className="assessment-text-input"
            type="text"
            value={assetAssessment[label] ?? ''}
            onChange={(event) => updateDistress(label, event.target.value)}
            placeholder="Describe observed distress"
          />
        ) : kind === 'number' ? (
          <input
            className="assessment-text-input"
            type="number"
            min={min}
            max={max}
            step={step}
            value={assetAssessment[label] ?? ''}
            onChange={(event) => updateDistress(label, event.target.value)}
          />
        ) : (
          <span className="select-wrap">
            <select
              value={assetAssessment[label] ?? ''}
              onChange={(event) => updateDistress(label, event.target.value)}
            >
              <option value="">Select {options ? 'value' : 'level'}</option>
              {(options ?? severityOptions).map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <span aria-hidden="true">⌄</span>
          </span>
        )}
      </label>
      ))
  }

  useEffect(() => {
    if (!photo) {
      setPhotoPreview('')
      return
    }

    const previewUrl = URL.createObjectURL(photo)
    setPhotoPreview(previewUrl)
    return () => URL.revokeObjectURL(previewUrl)
  }, [photo])

  function chooseAsset(asset: Asset) {
    setSelectedId(asset.id)
    setPhoto(null)
    setIsPanelOpen(true)
  }

  function updateDistress(name: string, value: string) {
    setAssessments((current) => ({
      ...current,
      [selectedAsset.id]: { ...current[selectedAsset.id], [name]: value },
    }))
    setSavedIds((current) => current.filter((id) => id !== selectedAsset.id))
  }

  function saveAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSavedIds((current) => current.includes(selectedAsset.id) ? current : [...current, selectedAsset.id])
  }

  return (
    <main className="map-app" aria-label="osamdle">
      <section className="map-workspace" aria-label="Asset assessment map">
        <div className="map-stage">
          <div className="map-zoom">
            <MapBackdrop />
            <MapAssetGeometries
              visibleAssets={visibleAssets}
              selectedAsset={selectedAsset}
              onSelect={chooseAsset}
              geometries={geometries}
            />
            {visibleAssets.filter((asset) => !geometryTypes.includes(asset.type)).map((asset) => {
              const type = assetTypes.find((item) => item.id === asset.type) ?? assetTypes[0]
              const isSelected = asset.id === selectedAsset.id
              const isSaved = savedIds.includes(asset.id)
              return (
                <button
                  className={`map-pin map-pin--${asset.type}${isSelected ? ' map-pin--selected' : ''}${isSaved ? ' map-pin--saved' : ''}`}
                  key={asset.id}
                  type="button"
                  style={{
                    left: `${asset.x}%`,
                    top: `${asset.y}%`,
                    '--pin-color': type.color,
                    '--pin-icon-scale': pinIconScales[asset.type] ?? 1.22,
                  } as CSSProperties}
                  onClick={() => chooseAsset(asset)}
                  aria-label={`${asset.id}, ${asset.name}${isSaved ? ', assessment saved' : ''}`}
                  aria-pressed={isSelected}
                  title={`${asset.id} · ${asset.name}`}
                >
                  <img className="pin-icon" src={type.icon} alt="" draggable={false} />
                  {isSaved && <span className="pin-check" aria-hidden="true">✓</span>}
                </button>
              )
            })}
          </div>

          <div className="map-attribution">Illustrative training map · Sample asset locations</div>
        </div>

        {!isPanelOpen && (
          <button className="show-panel" type="button" onClick={() => setIsPanelOpen(true)}>
            + <span>Assessment</span>
          </button>
        )}

        <aside
          className={`assessment-panel${isPanelOpen ? '' : ' assessment-panel--collapsed'}`}
          aria-label={`Assessment for ${selectedAsset.name}`}
          aria-hidden={!isPanelOpen}
          inert={!isPanelOpen}
        >
          <div className="panel-scroll">
            <div className="panel-header">
              <div className="asset-identity">
                <span className="asset-type-icon" style={{ '--pin-color': selectedType.color } as CSSProperties}>{selectedType.short}</span>
                <div><p>{selectedType.label.toUpperCase()}</p><strong>{selectedAsset.id}</strong></div>
              </div>
              <button
                type="button"
                className="close-panel"
                aria-label="Hide assessment panel"
                onClick={() => setIsPanelOpen(false)}
              >×</button>
            </div>

            <div className="coordinates">
              <span aria-hidden="true">⌖</span>
              <span>{selectedAsset.coordinates}</span>
              <span className="location-label">SAMPLE LOCATION</span>
            </div>

            <div className="asset-image-wrap">
              {photoPreview
                ? <img className="uploaded-photo" src={photoPreview} alt={`Uploaded field photo for ${selectedAsset.name}`} />
                : <AssetIllustration type={selectedAsset.type} />}
              <span className="image-tag">{photoPreview ? 'FIELD PHOTO' : 'SAMPLE IMAGE'}</span>
            </div>
            <p className="image-caption">
              {photoPreview ? photo?.name : `${selectedAsset.name} · illustrative preview`}
            </p>

            <form className="assessment-form" onSubmit={saveAssessment}>
              <div className="section-heading">
                <div><p className="section-eyebrow">CONDITION REVIEW</p><h1>Asset assessment</h1></div>
                <span className="demo-badge">DEMO</span>
              </div>
              <p className="form-helper">Record asset presence, primary characteristics, safety hazards, graffiti, and field notes.</p>

              <div className="assessment-section">
                <div className="distress-fields">
                  <label className="distress-field">
                    <span>Asset Present</span>
                    <span className="select-wrap">
                      <select
                        value={assetAssessment['Asset Present'] ?? ''}
                        onChange={(event) => updateDistress('Asset Present', event.target.value)}
                      >
                        <option value="">Select status</option>
                        {assetPresenceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                      <span aria-hidden="true">⌄</span>
                    </span>
                  </label>
                </div>
              </div>

              {assetAssessment['Asset Present'] === 'Yes' && (
                <>
                  {selectedAsset.type === 'table' && (
                    <section className="assessment-section">
                      <h2>Table Details</h2>
                      <div className="distress-fields">
                        {assetAttributesByType.table
                          .filter(({ label }) => ['TAG NUMBER', 'Portable?'].includes(label))
                          .map((field) => (
                            <AssessmentAttribute
                              field={field}
                              key={field.label}
                              value={assetAssessment[field.label] ?? ''}
                              onChange={updateDistress}
                            />
                          ))}
                      </div>
                    </section>
                  )}
                  {componentDistressSections ? (
                    <>
                      {componentDistressSections.map((component, index) => {
                        const secondaryAttributeLabels = new Set(componentDistressSections.slice(1).flatMap(({ attributeLabels }) => attributeLabels))
                        const signStructureOptions = ['U Channel', 'Post', 'Other', 'Unknown']
                        const secondarySportsFixtureTypes = ['Backstop', 'Backstop with Canopy', 'Teaching Station']
                        const isHiddenComponent = (selectedAsset.type === 'plaque'
                            && component.id === 'basePole'
                            && assetAssessment['Parent Asset Type'] !== 'N/A')
                          || (selectedAsset.type === 'sportsFixture'
                            && component.id === 'auxiliary'
                            && assetAssessment['On a Pole'] !== 'Yes')
                          || (selectedAsset.type === 'sportsFixtureLine'
                            && component.id === 'auxiliary'
                            && !secondarySportsFixtureTypes.includes(assetAssessment.Type ?? ''))
                        if (isHiddenComponent) return null
                        const componentAttributes = assetAttributesByType[selectedAsset.type].filter(({ label }) => {
                          if (selectedAsset.type === 'table' && ['TAG NUMBER', 'Portable?'].includes(label)) return false
                          if (selectedAsset.type === 'sign') {
                            return component.attributeLabels.includes(label)
                              && (label !== 'Structure Material' || signStructureOptions.includes(assetAssessment.Structure ?? ''))
                          }
                          return index === 0
                            ? !secondaryAttributeLabels.has(label)
                            : component.attributeLabels.includes(label)
                        })
                        const anyDistressKey = `Any Distress? (${component.id})`
                        const allComponentFields = assessmentFieldsByType[selectedAsset.type]
                          .filter(({ label }) => label.startsWith(component.distressPrefix))
                        const componentDistressFields = selectedAsset.type === 'sign'
                          && component.id === 'support'
                          && !signStructureOptions.includes(assetAssessment.Structure ?? '')
                          ? []
                          : component.distressFields
                        const componentHeading = selectedAsset.type === 'sign'
                          ? `${index === 0 ? 'Primary' : 'Secondary'} Characteristics (${component.label})`
                          : `${index === 0 ? 'Primary' : 'Secondary'} Characteristics (${component.label})`

                        return (
                          <section className="assessment-section component-section" key={component.id}>
                            <h2>{componentHeading}</h2>
                            <div className="distress-fields">
                              {selectedAsset.type === 'sportsFixtureLine' && component.id === 'auxiliary' && (
                                <p className="field-helper">Backstop, Backstop with Canopy, and Teaching Station have secondary distress components.</p>
                              )}
                              {componentAttributes.map((field) => (
                                <AssessmentAttribute
                                  field={field}
                                  key={field.label}
                                  value={assetAssessment[field.label] ?? ''}
                                  onChange={updateDistress}
                                />
                              ))}
                              {!(selectedAsset.type === 'light' && component.id === 'post') && (
                                <AnyDistressField
                                  value={assetAssessment[anyDistressKey] ?? ''}
                                  onChange={(value) => updateDistress(anyDistressKey, value)}
                                />
                              )}
                            </div>
                            {assetAssessment[anyDistressKey] === 'Yes' && componentDistressFields.length > 0 && (
                              <section className="assessment-section component-section">
                                <h2>{index === 0 ? 'Primary Distress' : 'Secondary Distress'}</h2>
                                {materialBasedDistressTypes.includes(selectedAsset.type) && selectedAsset.type !== 'light' && (
                                  <p className="field-helper distress-reminder">
                                    {selectedAsset.type === 'drinkingFountain'
                                      ? 'Major Affect Stability or Function - Take a photo.'
                                      : 'Major Affect Stability or Function.'}
                                  </p>
                                )}
                                <div className="distress-fields component-distress-fields">
                                  {renderDistressFields(componentDistressFields)}
                                </div>
                              </section>
                            )}
                            {assetAssessment[anyDistressKey] === 'Yes'
                              && componentDistressFields.length === 0
                              && (selectedAsset.type !== 'sign' || component.id !== 'support' || signStructureOptions.includes(assetAssessment.Structure ?? ''))
                              && allComponentFields.length > 0
                              && (
                                <p className="field-helper distress-reminder">Select a material with defined distress types above.</p>
                              )}
                          </section>
                        )
                      })}
                      {selectedAsset.type === 'sign' && (
                        <section className="assessment-section component-section">
                          <h2>Additional Characteristics</h2>
                          <div className="distress-fields">
                            {assetAttributesByType.sign
                              .filter(({ label }) => ['Text', 'Width', 'Height', 'Orientation', 'Foreground Color', 'Background Color', 'Style'].includes(label))
                              .map((field) => (
                                <AssessmentAttribute
                                  field={field}
                                  key={field.label}
                                  value={assetAssessment[field.label] ?? ''}
                                  onChange={updateDistress}
                                />
                              ))}
                          </div>
                        </section>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="assessment-section">
                        <h2>{selectedAsset.type === 'fenceLine' ? 'Primary & Secondary Characteristics' : 'Primary Characteristics'}</h2>
                        <div className="distress-fields">
                          {assetAttributesByType[selectedAsset.type]
                            .filter(({ label }) => {
                              if (selectedAsset.type === 'bedsPolygon') {
                                return (assetAssessment['Raised Bed'] === 'Yes'
                                  || !['Raised Bed Border Material', 'Any Raised Bed Distress'].includes(label))
                              }
                              return true
                            })
                            .map((field) => (
                            <AssessmentAttribute
                              field={field}
                              key={field.label}
                              value={assetAssessment[field.label] ?? ''}
                              onChange={updateDistress}
                            />
                          ))}
                          {!assetsWithoutAnyDistress.includes(selectedAsset.type)
                            && !(selectedAsset.type === 'utilityPoint' && assetAssessment['Is Attached to building?'] === 'Yes')
                            && (
                              <AnyDistressField
                                value={assetAssessment['Any Distress?'] ?? ''}
                                onChange={(value) => updateDistress('Any Distress?', value)}
                              />
                            )}
                        </div>
                      </div>

                      {primaryDistressFields.length > 0
                        && !assetsWithoutAnyDistress.includes(selectedAsset.type)
                        && !(selectedAsset.type === 'utilityPoint' && assetAssessment['Is Attached to building?'] === 'Yes')
                        && assetAssessment['Any Distress?'] === 'Yes' && (
                        <div className="assessment-section">
                          <h2>Primary Distress</h2>
                          {materialBasedDistressTypes.includes(selectedAsset.type) && selectedAsset.type !== 'light' && (
                            <p className="field-helper distress-reminder">
                              {selectedAsset.type === 'drinkingFountain'
                                ? 'Major Affect Stability or Function - Take a photo.'
                                : 'Major Affect Stability or Function.'}
                            </p>
                          )}
                          <div className="distress-fields">
                            {renderDistressFields(primaryDistressFields)}
                          </div>
                        </div>
                      )}
                      {selectedAsset.type === 'fenceLine' && assetAssessment['Any Distress?'] === 'Yes' && (
                        <div className="assessment-section">
                          <h2>Secondary Distress</h2>
                          <div className="distress-fields">
                            {renderDistressFields(getApplicableDistressFields(
                              assessmentFieldsByType.fenceLine.filter(({ label }) => label.startsWith('Auxiliary:')),
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedAsset.type === 'bedsPolygon'
                        && assetAssessment['Raised Bed'] === 'Yes'
                        && assetAssessment['Any Raised Bed Distress'] === 'Yes' && (
                        <div className="assessment-section">
                          <h2>Raised Bed Distress</h2>
                          <div className="distress-fields">
                            {renderDistressFields(getApplicableDistressFields(raisedBedDistressFields))}
                          </div>
                        </div>
                      )}
                      {materialBasedDistressTypes.includes(selectedAsset.type)
                        && !assetsWithoutAnyDistress.includes(selectedAsset.type)
                        && !(selectedAsset.type === 'utilityPoint' && assetAssessment['Is Attached to building?'] === 'Yes')
                        && assetAssessment['Any Distress?'] === 'Yes'
                        && primaryDistressFields.length === 0 && (
                          <div className="assessment-section">
                            <h2>Primary Distress</h2>
                            <p className="field-helper distress-reminder">Select a material with defined distress types above.</p>
                          </div>
                        )}
                    </>
                  )}

              <div className="assessment-section">
                <h2>Graffiti and Hazards Reporting</h2>
                <div className="distress-fields">
                  <label className="distress-field">
                    <span>Any Safety Hazards</span>
                    <span className="select-wrap">
                      <select
                        value={assetAssessment['Any Safety Hazards'] ?? ''}
                        onChange={(event) => updateDistress('Any Safety Hazards', event.target.value)}
                      >
                        <option value="">Select hazard</option>
                        {safetyHazardOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                      <span aria-hidden="true">⌄</span>
                    </span>
                  </label>
                  <label className="distress-field">
                    <span>Graffiti Present</span>
                    <span className="select-wrap">
                      <select
                        value={assetAssessment['Graffiti Present'] ?? ''}
                        onChange={(event) => updateDistress('Graffiti Present', event.target.value)}
                      >
                        <option value="">Select status</option>
                        {graffitiOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                      <span aria-hidden="true">⌄</span>
                    </span>
                  </label>
                </div>
              </div>

              {selectedAsset.type !== 'playgroundsPolygon' && (
                <>
                  <div className="assessment-section">
                    <label className="distress-field" htmlFor="field-notes">
                      <span>Field Notes</span>
                      <textarea
                        id="field-notes"
                        className="assessment-text-input assessment-text-input--textarea"
                        value={assetAssessment['Field Notes'] ?? ''}
                        maxLength={100}
                        onChange={(event) => updateDistress('Field Notes', event.target.value)}
                      />
                      <small className="field-helper">{(assetAssessment['Field Notes'] ?? '').length}/100 characters</small>
                    </label>
                  </div>

                  <label className="photo-upload">
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
                    />
                    <span className="upload-icon" aria-hidden="true">＋</span>
                    <span><strong>{photo ? 'Replace field photo' : 'Add field photo'}</strong><small>Choose an image from your device</small></span>
                    <span className="upload-arrow" aria-hidden="true">↑</span>
                  </label>
                </>
              )}
                </>
              )}

              <button className={`save-button${savedIds.includes(selectedAsset.id) ? ' save-button--saved' : ''}`} type="submit">
                {savedIds.includes(selectedAsset.id) ? '✓  Draft saved for this session' : 'Save assessment draft'}
              </button>
              <p className="local-note">Training demo · Drafts are stored in this browser session only.</p>
            </form>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default App
