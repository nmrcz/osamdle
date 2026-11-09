import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react'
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
  { id: 'bikeRack', label: 'Bike Racks', short: 'BR', color: '#ef00bd', icon: '/assets/bike-racks.png' },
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
  { id: 'sportsFixtureLine', label: 'Sports Fixtures (Line)', short: 'SL', color: '#ff6418', icon: '/assets/sports-fixture-line.svg' },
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
  { id: 'BR-001', type: 'bikeRack', name: 'Trail bike rack', x: 58.31, y: 13.15, coordinates: '53.630941°N 113.555822°W' },
  { id: 'BO-001', type: 'bollard', name: 'Pathway bollard', x: 42.15, y: 60.16, coordinates: '53.631127°N 113.555603°W' },
  { id: 'DF-001', type: 'drinkingFountain', name: 'Park drinking fountain', x: 36.62, y: 46.35, coordinates: '53.630785°N 113.555957°W' },
  { id: 'FF-001', type: 'fireFixture', name: 'Fire fixture', x: 74.92, y: 83.85, coordinates: '53.631103°N 113.555279°W' },
  { id: 'FP-001', type: 'flagPole', name: 'Park flag pole', x: 49.38, y: 63.28, coordinates: '53.630895°N 113.556171°W' },
  { id: 'LI-001', type: 'light', name: 'Path light fixture', x: 49.92, y: 31.38, coordinates: '53.631066°N 113.556317°W' },
  { id: 'LC-001', type: 'litterContainer', name: 'Park litter container', x: 52.77, y: 61.07, coordinates: '53.630707°N 113.556520°W' },
  { id: 'PH-001', type: 'phone', name: 'Emergency phone', x: 83.92, y: 33.2, coordinates: '53.630962°N 113.556686°W' },
  { id: 'PL-001', type: 'plaque', name: 'Park information plaque', x: 54.3, y: 80.6, coordinates: '53.631059°N 113.556832°W' },
  { id: 'PC-001', type: 'prefabCurbing', name: 'Garden prefab curbing', x: 70.3, y: 17.45, coordinates: '53.630831°N 113.557037°W' },
  { id: 'SI-001', type: 'sign', name: 'Pathway direction sign', x: 78.69, y: 22.14, coordinates: '53.630623°N 113.555541°W' },
  { id: 'SF-001', type: 'sportsFixture', name: 'Court sports fixture', x: 70.38, y: 47, coordinates: '53.630840°N 113.555196°W' },
  { id: 'SA-001', type: 'statueArt', name: 'Garden statue art', x: 46.62, y: 41.67, coordinates: '53.631232°N 113.555843°W' },
  { id: 'TA-001', type: 'table', name: 'Picnic table', x: 66.15, y: 90.23, coordinates: '53.631151°N 113.557118°W' },
  { id: 'UP-001', type: 'utilityPoint', name: 'Utility access point', x: 62.46, y: 38.28, coordinates: '53.631025°N 113.555081°W' },
  { id: 'FE-001', type: 'fenceLine', name: 'Garden fence line', x: 5.62, y: 14.06, coordinates: '53.630613°N 113.556411°W' },
  { id: 'SL-001', type: 'sportsFixtureLine', name: 'Court fixture line', x: 72.3, y: 47.9, coordinates: '53.630526°N 113.556755°W' },
  { id: 'UL-001', type: 'utilityLine', name: 'Underground utility line', x: 55.38, y: 89.2, coordinates: '53.631258°N 113.556172°W' },
  { id: 'BD-001', type: 'bedsPolygon', name: 'Flower bed', x: 57.77, y: 63.8, coordinates: '53.630858°N 113.555645°W' },
  { id: 'BL-001', type: 'bleachersPolygon', name: 'Sports field bleachers', x: 63, y: 34, coordinates: '53.630685°N 113.556926°W' },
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

const geometryStorageKey = 'osamdle-map-geometries'
const fenceGeometryStorageKey = 'osamdle-fence-geometry'
const sportsFixtureLineStorageKey = 'osamdle-sports-fixture-line-geometry'
const utilityLineStorageKey = 'osamdle-utility-line-geometry'

const defaultGeometries: MapGeometries = {
  fenceLine: { kind: 'line', shapes: [[{ x: 1075, y: 158 }, { x: 1032, y: 215 }, { x: 1002, y: 278 }, { x: 993, y: 328 }, { x: 1001, y: 376 }, { x: 1012, y: 432 }, { x: 1055, y: 468 }, { x: 1060, y: 500 }, { x: 1060, y: 530 }, { x: 1050, y: 558 }, { x: 1030, y: 590 }, { x: 996, y: 611 }, { x: 962, y: 632 }, { x: 928, y: 653 }, { x: 894, y: 674 }, { x: 879, y: 693 }]] },
  utilityLine: { kind: 'line', shapes: [[
    { x: 624, y: 154 }, { x: 607, y: 127 }, { x: 615, y: 101 }, { x: 640, y: 79 },
    { x: 678, y: 61 }, { x: 725, y: 51 }, { x: 775, y: 52 }, { x: 825, y: 63 },
    { x: 867, y: 81 }, { x: 896, y: 105 }, { x: 905, y: 132 }, { x: 893, y: 160 },
    { x: 870, y: 185 }, { x: 834, y: 205 }, { x: 790, y: 218 }, { x: 744, y: 225 },
    { x: 700, y: 220 }, { x: 661, y: 202 }, { x: 635, y: 179 },
  ]] },
  sportsFixtureLine: { kind: 'line', shapes: [[
    { x: 938.3, y: 62.92 }, { x: 983.1, y: 87.93 }, { x: 1035.9, y: 120.62 }, { x: 1001.26, y: 195.68 },
    { x: 956.61, y: 178.93 }, { x: 920.08, y: 162.14 }, { x: 887.18, y: 152.47 }, { x: 823.61, y: 135.13 },
    { x: 758.13, y: 139.74 }, { x: 705.82, y: 169.23 }, { x: 645.87, y: 202.26 }, { x: 608.88, y: 150.73 },
    { x: 594.21, y: 78.63 }, { x: 678, y: 33.25 }, { x: 797.38, y: 24.87 }, { x: 891.64, y: 50.48 },
  ]] },
  bedsPolygon: { kind: 'polygon', shapes: [
    [{ x: 458, y: 514 }, { x: 479, y: 501 }, { x: 511, y: 515 }, { x: 533, y: 528 }, { x: 555, y: 542 }, { x: 570, y: 553 }, { x: 556, y: 571 }, { x: 541, y: 590 }, { x: 510, y: 589 }, { x: 489, y: 578 }, { x: 466, y: 568 }, { x: 442, y: 539 }],
  ] },
  hydroFeaturesPolygon: { kind: 'polygon', shapes: [[
    { x: 324, y: 169 }, { x: 350, y: 145 }, { x: 381, y: 137 }, { x: 415, y: 140 }, { x: 455, y: 143 }, { x: 488, y: 163 }, { x: 519, y: 180 }, { x: 546, y: 195 }, { x: 569, y: 218 }, { x: 572, y: 246 }, { x: 576, y: 277 }, { x: 551, y: 298 }, { x: 535, y: 326 }, { x: 518, y: 355 }, { x: 514, y: 386 }, { x: 535, y: 412 }, { x: 554, y: 437 }, { x: 585, y: 457 }, { x: 606, y: 489 }, { x: 621, y: 511 }, { x: 607, y: 545 }, { x: 594, y: 570 }, { x: 578, y: 601 }, { x: 547, y: 614 }, { x: 509, y: 610 }, { x: 469, y: 606 }, { x: 440, y: 589 }, { x: 409, y: 574 }, { x: 374, y: 557 }, { x: 340, y: 541 }, { x: 324, y: 509 }, { x: 310, y: 481 }, { x: 310, y: 449 }, { x: 315, y: 417 }, { x: 321, y: 376 }, { x: 303, y: 346 }, { x: 310, y: 308 }, { x: 317, y: 273 }, { x: 300, y: 237 }, { x: 309, y: 203 }, { x: 312, y: 188 }, { x: 317, y: 178 },
  ]] },
  playgroundsPolygon: { kind: 'polygon', shapes: [[{ x: 1094, y: 234 }, { x: 1121, y: 228 }, { x: 1162, y: 237 }, { x: 1178, y: 260 }, { x: 1166, y: 285 }, { x: 1161, y: 320 }, { x: 1141, y: 346 }, { x: 1107, y: 339 }, { x: 1070, y: 331 }, { x: 1078, y: 296 }, { x: 1069, y: 274 }, { x: 1081, y: 250 }]] },
  sportsFixturesPolygon: { kind: 'polygon', shapes: [[{ x: 610, y: 86 }, { x: 682, y: 47 }, { x: 796, y: 39 }, { x: 888, y: 64 }, { x: 933, y: 76 }, { x: 976, y: 100 }, { x: 1018, y: 126 }, { x: 994, y: 178 }, { x: 962, y: 166 }, { x: 925, y: 149 }, { x: 891, y: 139 }, { x: 825, y: 121 }, { x: 754, y: 126 }, { x: 699, y: 157 }, { x: 650, y: 184 }, { x: 622, y: 145 }]] },
}

const distressByType: Partial<Record<AssetType, string[]>> = {
  sign: ['Rusting', 'Deformation (bent)', 'Paint peeling', 'Loose connections / missing parts'],
  bench: ['Rot or decay', 'Cracked or broken slats', 'Loose connections', 'Surface finish deterioration'],
  table: ['Rot or decay', 'Cracked or broken surface', 'Loose connections', 'Surface finish deterioration'],
  light: ['Not functioning', 'Damage to fixture or lens', 'Corrosion', 'Loose connection'],
  litterContainer: ['Damage to body or lid', 'Corrosion', 'Loose connection', 'Missing parts'],
  bollard: ['Deformation (bent)', 'Corrosion', 'Loose connection', 'Paint peeling'],
  bikeRack: ['Deformation (bent)', 'Corrosion', 'Loose connection', 'Missing parts'],
}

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
                <g key={shapeIndex}>
                  <Shape
                    className="map-geometry-shape"
                    points={pointString}
                  />
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

const generalDistress = ['Damage or deterioration', 'Loose connections / missing parts', 'Surface condition', 'Not functioning']

const severityOptions = ['No value', 'Low', 'Moderate', 'High', 'Not observed']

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

function isStoredGeometry(value: unknown): value is MapGeometries {
  if (!value || typeof value !== 'object') return false
  const geometries = value as Record<string, unknown>
  return geometryTypes.every((type) => {
    const geometry = geometries[type]
    if (geometry === undefined) return true
    if (!geometry || typeof geometry !== 'object') return false
    const candidate = geometry as { kind?: unknown; shapes?: unknown }
    if (!Array.isArray(candidate.shapes) || (candidate.kind !== 'line' && candidate.kind !== 'polygon')) return false
    return candidate.shapes.every((shape: unknown) =>
      Array.isArray(shape)
      && shape.length >= (candidate.kind === 'polygon' ? 3 : 2)
      && shape.every((point: unknown) =>
        point !== null
        && typeof point === 'object'
        && Number.isFinite((point as GeometryPoint).x)
        && Number.isFinite((point as GeometryPoint).y),
      ),
    )
  })
}

function loadMapGeometries(): MapGeometries {
  let savedGeometries: MapGeometries = {}
  let fenceLine = defaultGeometries.fenceLine
  let sportsFixtureLine = defaultGeometries.sportsFixtureLine

  try {
    const stored = localStorage.getItem(geometryStorageKey)
    if (stored) {
      const parsed: unknown = JSON.parse(stored)
      if (isStoredGeometry(parsed)) savedGeometries = parsed
      else console.error('Saved map geometry data is invalid; using the default geometries.')
    }
  } catch (error) {
    console.error('Could not read saved map geometries.', error)
  }

  sportsFixtureLine = savedGeometries.sportsFixtureLine ?? defaultGeometries.sportsFixtureLine

  try {
    const storedFence = localStorage.getItem(fenceGeometryStorageKey)
    if (storedFence) {
      const parsed: unknown = JSON.parse(storedFence)
      const candidate = { fenceLine: parsed }
      if (isStoredGeometry(candidate) && candidate.fenceLine) {
        fenceLine = candidate.fenceLine
      } else {
        console.error('Saved fence geometry data is invalid; using the default fence line.')
      }
    }
  } catch (error) {
    console.error('Could not read saved fence geometry.', error)
  }

  try {
    const storedSportsFixtureLine = localStorage.getItem(sportsFixtureLineStorageKey)
    if (storedSportsFixtureLine) {
      const parsed: unknown = JSON.parse(storedSportsFixtureLine)
      const candidate = { sportsFixtureLine: parsed }
      if (isStoredGeometry(candidate) && candidate.sportsFixtureLine) {
        sportsFixtureLine = candidate.sportsFixtureLine
      } else {
        console.error('Saved sports fixture line geometry is invalid; using the default sports fixture line.')
      }
    }
  } catch (error) {
    console.error('Could not read saved sports fixture line geometry.', error)
  }

  let utilityLine = savedGeometries.utilityLine ?? defaultGeometries.utilityLine
  try {
    const storedUtilityLine = localStorage.getItem(utilityLineStorageKey)
    if (storedUtilityLine) {
      const parsed: unknown = JSON.parse(storedUtilityLine)
      const candidate = { utilityLine: parsed }
      if (isStoredGeometry(candidate) && candidate.utilityLine) {
        utilityLine = candidate.utilityLine
      } else {
        console.error('Saved utility line geometry is invalid; using the default utility line.')
      }
    }
  } catch (error) {
    console.error('Could not read saved utility line geometry.', error)
  }

  const savedBeds = savedGeometries.bedsPolygon
  return {
    ...defaultGeometries,
    ...savedGeometries,
    fenceLine,
    sportsFixtureLine,
    utilityLine,
    bedsPolygon: savedBeds
      ? { ...savedBeds, shapes: savedBeds.shapes.slice(-1) }
      : defaultGeometries.bedsPolygon,
  }
}

function App() {
  const [selectedId, setSelectedId] = useState(demoAssets[0].id)
  const [filterType, setFilterType] = useState<AssetType | 'all'>('all')
  const [isPanelOpen, setIsPanelOpen] = useState(true)
  const [geometries] = useState<MapGeometries>(loadMapGeometries)
  const [assessments, setAssessments] = useState<Record<string, Record<string, string>>>({})
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')

  const selectedAsset = demoAssets.find((asset) => asset.id === selectedId) ?? demoAssets[0]
  const selectedType = assetTypes.find((type) => type.id === selectedAsset.type) ?? assetTypes[0]
  const visibleAssets = useMemo(
    () => demoAssets.filter((asset) => filterType === 'all' || asset.type === filterType),
    [filterType],
  )
  const assetAssessment = assessments[selectedAsset.id] ?? {}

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

  function changeFilter(type: AssetType | 'all') {
    setFilterType(type)
    if (type !== 'all' && selectedAsset.type !== type) {
      const firstMatchingAsset = demoAssets.find((asset) => asset.type === type)
      if (firstMatchingAsset) chooseAsset(firstMatchingAsset)
    }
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
                  className={`map-pin${isSelected ? ' map-pin--selected' : ''}${isSaved ? ' map-pin--saved' : ''}`}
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

          <div className="map-toolbar">
            <div className="map-title">
              <span className="map-title-icon" aria-hidden="true">⌖</span>
              <span><strong>Asset inventory</strong><small>{visibleAssets.length} of {demoAssets.length} assets in view</small></span>
            </div>
            <label className="filter-control">
              <span className="sr-only">Filter assets by type</span>
              <select value={filterType} onChange={(event) => changeFilter(event.target.value as AssetType | 'all')}>
                <option value="all">All asset types</option>
                {assetTypes.map((type) => <option value={type.id} key={type.id}>{type.label}</option>)}
              </select>
              <span aria-hidden="true">⌄</span>
            </label>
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
                <div><p className="section-eyebrow">CONDITION REVIEW</p><h1>Primary distress</h1></div>
                <span className="demo-badge">DEMO</span>
              </div>
              <p className="form-helper">Record what you observe. Confirm severity levels and photo requirements in your assessment manual.</p>

              <div className="distress-fields">
                {(distressByType[selectedAsset.type] ?? generalDistress).map((distress) => (
                  <label className="distress-field" key={distress}>
                    <span>{distress}</span>
                    <span className="select-wrap">
                      <select
                        value={assetAssessment[distress] ?? 'No value'}
                        onChange={(event) => updateDistress(distress, event.target.value)}
                      >
                        {severityOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                      <span aria-hidden="true">⌄</span>
                    </span>
                  </label>
                ))}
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
