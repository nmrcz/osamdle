import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react'
import './App.css'

type AssetType = 'sign' | 'bench' | 'table' | 'light' | 'bin' | 'bollard' | 'bikeRack'

type Asset = {
  id: string
  type: AssetType
  name: string
  x: number
  y: number
  coordinates: string
}

type ApiState = 'checking' | 'online' | 'offline'

const assetTypes: { id: AssetType; label: string; short: string; color: string }[] = [
  { id: 'sign', label: 'Signs', short: 'SI', color: '#b84b3c' },
  { id: 'bench', label: 'Benches', short: 'BE', color: '#347c67' },
  { id: 'table', label: 'Tables', short: 'TA', color: '#6f65a5' },
  { id: 'light', label: 'Light fixtures', short: 'LI', color: '#bd8b2f' },
  { id: 'bin', label: 'Waste bins', short: 'WB', color: '#39819a' },
  { id: 'bollard', label: 'Bollards', short: 'BO', color: '#707b45' },
  { id: 'bikeRack', label: 'Bike racks', short: 'BR', color: '#b46739' },
]

const demoAssets: Asset[] = [
  { id: 'SI-014', type: 'sign', name: 'Pathway direction sign', x: 50, y: 38, coordinates: '53.631024°N 113.556041°W' },
  { id: 'BE-008', type: 'bench', name: 'Park bench', x: 42, y: 51, coordinates: '53.630941°N 113.555822°W' },
  { id: 'LI-022', type: 'light', name: 'Path light', x: 34, y: 45, coordinates: '53.631127°N 113.555603°W' },
  { id: 'TA-003', type: 'table', name: 'Picnic table', x: 47, y: 62, coordinates: '53.630785°N 113.555957°W' },
  { id: 'SI-015', type: 'sign', name: 'Park entrance sign', x: 24, y: 35, coordinates: '53.631103°N 113.555279°W' },
  { id: 'WB-006', type: 'bin', name: 'Waste bin', x: 56, y: 53, coordinates: '53.630895°N 113.556171°W' },
  { id: 'BO-012', type: 'bollard', name: 'Trail bollard', x: 61, y: 42, coordinates: '53.631066°N 113.556317°W' },
  { id: 'BE-009', type: 'bench', name: 'Trail bench', x: 69, y: 66, coordinates: '53.630707°N 113.556520°W' },
  { id: 'BR-002', type: 'bikeRack', name: 'Bike rack', x: 75, y: 49, coordinates: '53.630962°N 113.556686°W' },
  { id: 'LI-023', type: 'light', name: 'Street light', x: 82, y: 37, coordinates: '53.631059°N 113.556832°W' },
  { id: 'SI-016', type: 'sign', name: 'Parking sign', x: 89, y: 59, coordinates: '53.630831°N 113.557037°W' },
  { id: 'TA-004', type: 'table', name: 'Picnic table', x: 32, y: 72, coordinates: '53.630623°N 113.555541°W' },
  { id: 'WB-007', type: 'bin', name: 'Waste bin', x: 18, y: 58, coordinates: '53.630840°N 113.555196°W' },
  { id: 'BO-013', type: 'bollard', name: 'Path bollard', x: 43, y: 29, coordinates: '53.631232°N 113.555843°W' },
  { id: 'BE-010', type: 'bench', name: 'Community garden bench', x: 92, y: 31, coordinates: '53.631151°N 113.557118°W' },
  { id: 'BR-003', type: 'bikeRack', name: 'Community bike rack', x: 13, y: 42, coordinates: '53.631025°N 113.555081°W' },
  { id: 'LI-024', type: 'light', name: 'Park light', x: 65, y: 73, coordinates: '53.630613°N 113.556411°W' },
  { id: 'SI-017', type: 'sign', name: 'Trail information sign', x: 78, y: 78, coordinates: '53.630526°N 113.556755°W' },
  { id: 'TA-005', type: 'table', name: 'Picnic table', x: 56, y: 27, coordinates: '53.631258°N 113.556172°W' },
  { id: 'WB-008', type: 'bin', name: 'Waste bin', x: 36, y: 57, coordinates: '53.630858°N 113.555645°W' },
  { id: 'BO-014', type: 'bollard', name: 'Trail bollard', x: 85, y: 69, coordinates: '53.630685°N 113.556926°W' },
  { id: 'BE-011', type: 'bench', name: 'Garden bench', x: 27, y: 26, coordinates: '53.631267°N 113.555405°W' },
]

const distressByType: Record<AssetType, string[]> = {
  sign: ['Rusting', 'Deformation (bent)', 'Paint peeling', 'Loose connections / missing parts'],
  bench: ['Rot or decay', 'Cracked or broken slats', 'Loose connections', 'Surface finish deterioration'],
  table: ['Rot or decay', 'Cracked or broken surface', 'Loose connections', 'Surface finish deterioration'],
  light: ['Not functioning', 'Damage to fixture or lens', 'Corrosion', 'Loose connection'],
  bin: ['Damage to body or lid', 'Corrosion', 'Loose connection', 'Missing parts'],
  bollard: ['Deformation (bent)', 'Corrosion', 'Loose connection', 'Paint peeling'],
  bikeRack: ['Deformation (bent)', 'Corrosion', 'Loose connection', 'Missing parts'],
}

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
  const common = { fill: 'none', stroke: '#294c46', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  return (
    <svg className={`asset-illustration asset-illustration--${type}`} viewBox="0 0 360 170" role="img" aria-label={`${assetTypes.find((item) => item.id === type)?.label} training illustration`}>
      <rect width="360" height="170" rx="14" fill="#e9eee7" />
      <circle cx="277" cy="44" r="22" fill="#f3f1df" />
      <path d="M0 129c57-23 96-9 145-18 59-10 122 1 215-16v75H0z" fill="#d5ddcb" />
      <path d="M26 139h308" stroke="#bdcbb9" strokeWidth="3" strokeLinecap="round" />
      {type === 'sign' && (
        <g {...common}>
          <path d="M177 129V42" strokeWidth="9" />
          <path d="M128 43h99v51h-99z" fill="#f7f7ef" strokeWidth="4" />
          <path d="M140 57h71M140 68h53M140 79h62" stroke="#53766a" strokeWidth="4" />
          <path d="M171 129h25" strokeWidth="6" />
        </g>
      )}
      {type === 'bench' && (
        <g {...common} strokeWidth="7">
          <path d="M121 76h116M121 91h116M121 106h116" />
          <path d="M135 76l-8 49M223 76l9 49M132 106l-5 24M222 106l10 24" />
          <path d="M118 131h24M215 131h26" strokeWidth="5" />
        </g>
      )}
      {type === 'table' && (
        <g {...common} strokeWidth="7">
          <path d="M113 70h134v18H113z" fill="#9c8058" />
          <path d="M131 92h98M137 92l-13 37M223 92l14 37M106 104h47M207 104h47" />
          <path d="M120 131h26M224 131h26" strokeWidth="5" />
        </g>
      )}
      {type === 'light' && (
        <g {...common}>
          <path d="M181 130V48q0-24 23-24h25" strokeWidth="8" />
          <path d="M216 30h25l13 17h-45z" fill="#f6d37e" strokeWidth="4" />
          <path d="M249 48l10 22" stroke="#d9b866" strokeWidth="3" />
          <path d="M166 131h31" strokeWidth="6" />
        </g>
      )}
      {type === 'bin' && (
        <g {...common}>
          <path d="M144 61h72l-7 69h-58z" fill="#71968a" strokeWidth="4" />
          <path d="M137 54h86M157 47h46v7M163 75v42M179 75v42M195 75v42" strokeWidth="5" />
          <path d="M153 131h56" strokeWidth="5" />
        </g>
      )}
      {type === 'bollard' && (
        <g {...common}>
          <path d="M164 129l6-70h30l7 70z" fill="#d7b76b" strokeWidth="4" />
          <path d="M168 78h34M166 97h37M160 130h50" strokeWidth="5" />
          <path d="M176 63h18" stroke="#f8f2d9" strokeWidth="4" />
        </g>
      )}
      {type === 'bikeRack' && (
        <g {...common}>
          <path d="M117 129V89a63 63 0 0 1 126 0v40M117 129h24M219 129h24" strokeWidth="8" />
          <path d="M139 129v-39a41 41 0 0 1 82 0v39" stroke="#78a08b" strokeWidth="6" />
          <path d="M108 132h153" strokeWidth="5" />
        </g>
      )}
      <text x="20" y="27" fill="#71837b" fontSize="10" fontWeight="700" letterSpacing="1.6">TRAINING ILLUSTRATION</text>
    </svg>
  )
}

function App() {
  const [apiState, setApiState] = useState<ApiState>('checking')
  const [selectedId, setSelectedId] = useState(demoAssets[0].id)
  const [filterType, setFilterType] = useState<AssetType | 'all'>('all')
  const [isPanelOpen, setIsPanelOpen] = useState(true)
  const [assessments, setAssessments] = useState<Record<string, Record<string, string>>>({})
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [zoom, setZoom] = useState(1)

  const selectedAsset = demoAssets.find((asset) => asset.id === selectedId) ?? demoAssets[0]
  const selectedType = assetTypes.find((type) => type.id === selectedAsset.type) ?? assetTypes[0]
  const visibleAssets = useMemo(
    () => demoAssets.filter((asset) => filterType === 'all' || asset.type === filterType),
    [filterType],
  )
  const assetAssessment = assessments[selectedAsset.id] ?? {}

  useEffect(() => {
    const controller = new AbortController()

    async function checkApi() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal })
        if (!response.ok) throw new Error(`API responded with status ${response.status}`)
        const health: unknown = await response.json()
        if (
          typeof health !== 'object' ||
          health === null ||
          !('status' in health) ||
          health.status !== 'ok'
        ) {
          throw new Error('API reported an unhealthy status')
        }
        setApiState('online')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        setApiState('offline')
      }
    }

    void checkApi()
    return () => controller.abort()
  }, [])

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
    <main className="map-app">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Fieldwork home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-copy"><strong>Fieldwork</strong><small>ASSET TRAINING</small></span>
        </a>
        <div className="site-heading">
          <span className="site-kicker">TRAINING AREA</span>
          <strong>Willow Creek Park</strong>
        </div>
        <div className="topbar-right">
          <span className={`connection connection--${apiState}`}>
            <span className="connection-dot" />
            {apiState === 'online' ? 'Connected' : apiState === 'checking' ? 'Connecting' : 'API offline'}
          </span>
          <button className="avatar" type="button" aria-label="Technician profile">T</button>
        </div>
      </header>

      <section className="map-workspace" aria-label="Asset assessment map">
        <div className="map-stage">
          <div className="map-zoom" style={{ transform: `scale(${zoom})` }}>
            <MapBackdrop />
            {visibleAssets.map((asset) => {
              const type = assetTypes.find((item) => item.id === asset.type) ?? assetTypes[0]
              const isSelected = asset.id === selectedAsset.id
              const isSaved = savedIds.includes(asset.id)
              return (
                <button
                  className={`map-pin${isSelected ? ' map-pin--selected' : ''}${isSaved ? ' map-pin--saved' : ''}`}
                  key={asset.id}
                  type="button"
                  style={{ left: `${asset.x}%`, top: `${asset.y}%`, '--pin-color': type.color } as CSSProperties}
                  onClick={() => chooseAsset(asset)}
                  aria-label={`${asset.id}, ${asset.name}${isSaved ? ', assessment saved' : ''}`}
                  aria-pressed={isSelected}
                  title={`${asset.id} · ${asset.name}`}
                >
                  <span className="pin-code">{type.short}</span>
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

          <div className="map-controls" aria-label="Map controls">
            <button type="button" onClick={() => setZoom((current) => Math.min(1.35, current + 0.1))} aria-label="Zoom in">+</button>
            <button type="button" onClick={() => setZoom((current) => Math.max(0.85, current - 0.1))} aria-label="Zoom out">−</button>
            <button type="button" onClick={() => setZoom(1)} aria-label="Reset map zoom">⌖</button>
          </div>

          <div className="map-attribution">Illustrative training map · Sample asset locations</div>
          <div className="map-legend" aria-label="Asset types on map">
            {assetTypes.map((type) => (
              <span key={type.id}><i style={{ backgroundColor: type.color }} />{type.label}</span>
            ))}
          </div>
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
                {distressByType[selectedAsset.type].map((distress) => (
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
