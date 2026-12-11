import { useEffect, useState, useRef, type CSSProperties, type FormEvent, type ChangeEvent } from 'react'
import './App.css'
import { InfrastructureForm } from './InfrastructureForm'
import { getMissingInfraMandatoryFields, type EngineeredLineType } from './infrastructureConfig'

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
  | 'sportsFieldsPolygon'
  | 'sportsFixturesPolygon'

type AssetExample = {
  id?: string
  photo: string
  description?: string
  title?: string
}

type Asset = {
  id: string
  type: AssetType
  name: string
  x: number
  y: number
  coordinates: string
  examplePhoto?: string
  description?: string
  examples?: AssetExample[]
}

const assetTypes: { id: AssetType; label: string; short: string; color: string; icon: string }[] = [
  { id: 'bench', label: 'Benches', short: 'BE', color: '#00a884', icon: '/assets/bench.png' },
  { id: 'bikeRack', label: 'Bike Racks', short: 'BR', color: '#ff00c5', icon: '/assets/bike-racks.png' },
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
  { id: 'sportsFieldsPolygon', label: 'Sports Fields (Polygon)', short: 'FD', color: '#f472b6', icon: '/assets/sports-fields-polygon.svg' },
  { id: 'sportsFixturesPolygon', label: 'Sports Fixtures (Polygon)', short: 'SP', color: '#0058b8', icon: '/assets/sports-fixtures-polygon.svg' },
]

const engineeredAssetTypes: {
  id: EngineeredLineType
  label: string
  short: string
  kind: 'line' | 'polygon'
  color: string
  secondaryColor?: string
  icon: string
}[] = [
  {
    id: 'bridgesBoardwalks',
    label: 'Bridges/Boardwalks',
    short: 'BB',
    kind: 'line',
    color: '#FF0000',
    icon: '/assets/bridges-boardwalks-line.svg',
  },
  {
    id: 'curbGutter',
    label: 'Curb/Curb & Gutter',
    short: 'CG',
    kind: 'line',
    color: '#8D00FF',
    icon: '/assets/curb-gutter-line.svg',
  },
  {
    id: 'deskRaisedPlatforms',
    label: 'Decks/Raised Platforms',
    short: 'DR',
    kind: 'polygon',
    color: '#949ebe',
    icon: '/assets/desk-raised-platforms-polygon.svg',
  },
  {
    id: 'openSpaceStructures',
    label: 'Open Space Structures',
    short: 'OS',
    kind: 'polygon',
    color: '#ff0000',
    icon: '/assets/open-space-structures-polygon.svg',
  },
  {
    id: 'pads',
    label: 'Pads',
    short: 'PD',
    kind: 'polygon',
    color: '#f5b041',
    icon: '/assets/pads-polygon.svg',
  },
  {
    id: 'retainingStructures',
    label: 'Retaining Structures',
    short: 'RS',
    kind: 'line',
    color: '#F88481',
    icon: '/assets/retaining-structures-line.svg',
  },
  {
    id: 'roads',
    label: 'Roads',
    short: 'RD',
    kind: 'line',
    color: '#6CA0FC',
    secondaryColor: '#CE90B5',
    icon: '/assets/roads-line.svg',
  },
  {
    id: 'stairs',
    label: 'Stairs',
    short: 'ST',
    kind: 'line',
    color: '#FF00FF',
    icon: '/assets/stairs-line.svg',
  },
  {
    id: 'trails',
    label: 'Trails',
    short: 'TR',
    kind: 'line',
    color: '#EE982B',
    secondaryColor: '#9DB2CE',
    icon: '/assets/trails-line.svg',
  },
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
  {
    id: 'BE-001',
    type: 'bench',
    name: 'Park bench',
    x: 53.77,
    y: 42.97,
    coordinates: '53.631024°N 113.556041°W',
    examplePhoto: '/assets/examples/bench-example-1.jpg',
    description:
      "A full curved bench that is wrapped around a bed with a single tree. The metal supports are fixed into the pavement securely, with a small but obvious amount of rust. The seated part or auxiliary have a clean paint finish with no visible damage.",
    examples: [
      {
        title: "Bench 1",
        photo: "/assets/examples/bench-example-1.jpg",
        description:
          "A full curved bench that is wrapped around a bed with a single tree. The metal supports are fixed into the pavement securely, with a small but obvious amount of rust. The seated part or auxiliary have a clean paint finish with no visible damage.",
      },
      {
        title: "Bench 2",
        photo: "/assets/examples/bench-example-2.jpg",
        description:
          "A standard wired bench that shows an overwhelming amount of rust. The black color of the bench has been peeling and removed by the rusting. The support bottoms are almost completely covered in rust and some parts of the bench are completely eaten by the rust and deteriorated. When giving the bed a nudge to check if the base is loose, it seemed secured and supported in the ground. The wire parts meant to sit on are indented and curved. One of the holes measures to about 5 inches in length by 1.5 inches in width. This does not look like a safe bench to sit on.",
      },
      {
        title: "Bench 3",
        photo: "/assets/examples/bench-example-3.png",
        description:
          "With context clues like this being in a field and beside a baseball catching fence and home plate, it's assumed that this was once a bench. Its seating plank is completely removed and only the slightly rusted metal support beams still stand stiff. This bench is completely unusable, not functioning, yet the metal support beams cause a safety tripping hazard.",
      },
    ],
  },
  {
    id: 'BR-001',
    type: 'bikeRack',
    name: 'Trail bike rack',
    x: 68.693692,
    y: 13.095238,
    coordinates: '53.630941°N 113.555822°W',
    examplePhoto: '/assets/examples/bikeRack-example-1.jpg',
    description:
      "There is visible rusting but not too much on the galvanized steel. The majority of the bars are bent outwards limiting the space between each other. This would limit the amount of bikes being able to be stored here because of the bent bars. When checking if the base is loose, the bike rack doesn&rsquo;t move.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/bikeRack-example-1.jpg",
        description:
          "There is visible rusting but not too much on the galvanized steel. The majority of the bars are bent outwards limiting the space between each other. This would limit the amount of bikes being able to be stored here because of the bent bars. When checking if the base is loose, the bike rack doesn&rsquo;t move.",
      },
    ],
  },
  {
    id: 'BO-001',
    type: 'bollard',
    name: 'Pathway bollard',
    x: 42.905407,
    y: 60.60606,
    coordinates: '53.631127°N 113.555603°W',
    examplePhoto: '/assets/examples/bollard-example-1.jpg',
    description:
      "The technician shaked the wooden bollard and the bottom of the bollard broke off and the remaining base stayed in the ground. There is a streak of splitting along bollards from top to bottom. The broken off ends are very damp and decayed, as they are completely disconnected. This would need maintenance and fails its purpose as a bollard.",
    examples: [
      {
        title: "Wooden Bollard",
        photo: "/assets/examples/bollard-example-1.jpg",
        description:
          "The technician shaked the wooden bollard and the bottom of the bollard broke off and the remaining base stayed in the ground. There is a streak of splitting along bollards from top to bottom. The broken off ends are very damp and decayed, as they are completely disconnected. This would need maintenance and fails its purpose as a bollard.",
      },
      {
        title: "T-Gate Bollard",
        photo: "/assets/examples/bollard-example-2.jpg",
        description:
          "The edges of the T-bollard taken over by rust, some paint remains. Shaking the base, it does not move. However, the top part of the T-gate is not secure and can be pivoting when moved, there should be a lock and chain that is able to lock the position in place.",
      },
    ],
  },
  {
    id: 'DF-001',
    type: 'drinkingFountain',
    name: 'Park drinking fountain',
    x: 36.62,
    y: 46.35,
    coordinates: '53.630785°N 113.555957°W',
    examplePhoto: '/assets/examples/drinkingFountain-example-1.jpg',
    description:
      "The aggregate support has a large crack that travels from the top of the drinking bowl to the bottom near its base. The large crack is not big enough to affect its stability. Around the edges of the fountain there are small bits broken off. When pushing the button, the faucet sends a steady stream of water that projects upwards and lands in the metal bowl.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/drinkingFountain-example-1.jpg",
        description:
          "The aggregate support has a large crack that travels from the top of the drinking bowl to the bottom near its base. The large crack is not big enough to affect its stability. Around the edges of the fountain there are small bits broken off. When pushing the button, the faucet sends a steady stream of water that projects upwards and lands in the metal bowl.",
      },
    ],
  },
  {
    id: 'FF-001',
    type: 'fireFixture',
    name: 'Fire fixture',
    x: 76.745495,
    y: 86.363638,
    coordinates: '53.631103°N 113.555279°W',
    examplePhoto: '/assets/examples/fireFixture-example-1.jpg',
    description:
      "A large circular metal bowl with a metal grate on top used for large fires has some rust and weathering damage - expected for something like this. It seemed like it&rsquo;s in good condition.",
    examples: [
      {
        title: "Fire Pit Bowl",
        photo: "/assets/examples/fireFixture-example-1.jpg",
        description:
          "A large circular metal bowl with a metal grate on top used for large fires has some rust and weathering damage - expected for something like this. It seemed like it&rsquo;s in good condition.",
      },
      {
        title: "Picnic Stove",
        photo: "/assets/examples/fireFixture-example-2.jpg",
        description:
          "A standard stove in a picnic that has very visible rusting which is very severe. The rusting deterioration causes a rip in the bottom of the stove which holds the coal/fire. If actively used, this would cause material to leak out of the stove and fail to contain the debris. The grill bars on the top that are used for cooking are slightly bent but it's minimal. Shaking the base, the structure does not move.",
      },
    ],
  },
  {
    id: 'FP-001',
    type: 'flagPole',
    name: 'Park flag pole',
    x: 49.38,
    y: 63.28,
    coordinates: '53.630895°N 113.556171°W',
    examplePhoto: '/assets/examples/flagPole-example-1.jpg',
    description:
      "Metal pole is straight and properly upright with some subtle rusting.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/flagPole-example-1.jpg",
        description:
          "Metal pole is straight with some subtle rusting.",
      },
    ],
  },
  {
    id: 'LI-001',
    type: 'light',
    name: 'Path light fixture',
    x: 49.92,
    y: 31.38,
    coordinates: '53.631066°N 113.556317°W',
    examplePhoto: '/assets/examples/light-example-1.jpg',
    description:
      "This light post seems to be in good condition, however it is observed to be in the STL Layer. So it exists already in the inventory",
    examples: [
      {
        title: "STL Light Post",
        photo: "/assets/examples/light-example-1.jpg",
        description:
          "This light post seems to be in good condition, however it is observed to be in the STL Layer. So it exists already in the inventory",
      },
      {
        title: "Trail Light",
        photo: "/assets/examples/light-example-2.jpg",
        description:
          "Trail light seems to be in good condition, no notable weathering or damage. There is a visible sticker on the light casting that reads LED.",
      },
    ],
  },
  {
    id: 'LC-001',
    type: 'litterContainer',
    name: 'Park litter container',
    x: 52.77,
    y: 61.07,
    coordinates: '53.630707°N 113.556520°W',
    examplePhoto: '/assets/examples/litterContainer-example-1.jpg',
    description:
      "Data shows that there should be a Litter Container asset here. Possibly moved to a new location or completely removed.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/litterContainer-example-1.jpg",
        description:
          "Data shows that there should be a Litter Container asset here. Possibly moved to a new location or completely removed.",
      },
    ],
  },
  {
    id: 'PH-001',
    type: 'phone',
    name: 'Emergency phone',
    x: 86.036035,
    y: 34.415585,
    coordinates: '53.630962°N 113.556686°W',
    examplePhoto: '/assets/examples/phone-example-1.jpg',
    description:
      "This is a Code Blue emergency (Blufone) phones, the technician does not check if the dial tone is working. Checking the base, the post stays in place and does not move.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/phone-example-1.jpg",
        description:
          "This is a Code Blue emergency (Blufone) phones, the technician does not check if the dial tone is working. Checking the base, the post stays in place and does not move.",
      },
    ],
  },
  {
    id: 'PL-001',
    type: 'plaque',
    name: 'Park information plaque',
    x: 54.3,
    y: 80.6,
    coordinates: '53.631059°N 113.556832°W',
    examplePhoto: '/assets/examples/plaque-example-1.jpg',
    description:
      "A small silver plate with no visible fastener or screw to secure it to the bench reads to be an acknowledgement to a family. There are some scratches on the plate but only noticeable in some angles.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/plaque-example-1.jpg",
        description:
          "A small silver plate with no visible fastener or screw to secure it to the bench reads to be an acknowledgement to a family. There are some scratches on the plate but only noticeable in some angles.",
      },
    ],
  },
  {
    id: 'PC-001',
    type: 'prefabCurbing',
    name: 'Garden prefab curbing',
    x: 58.783783,
    y: 16.774891,
    coordinates: '53.630831°N 113.557037°W',
    examplePhoto: '/assets/examples/prefabCurbing-example-1.jpg',
    description:
      "A parking stopper found in a parking lot that is measured to be about ~0.2m. The metal rods that connect it to the pavement leads to some small cracking and chipping.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/prefabCurbing-example-1.jpg",
        description:
          "A parking stopper found in a parking lot that is measured to be about ~0.2m. The metal rods that connect it to the pavement leads to some small cracking and chipping.",
      },
    ],
  },
  {
    id: 'SI-001',
    type: 'sign',
    name: 'Parking regulation sign',
    x: 78.69,
    y: 22.14,
    coordinates: '53.630623°N 113.555541°W',
    examplePhoto: '/assets/examples/sign-example-1.jpg',
    description:
      "There is one sign on this metal post that has some rusting where the post makes contact with the dirt. When shaking the support pole of the sign, the base is stiff and secured to the surface of the ground but the sign plate dangles barely from one screw causing the entire sign plate to be wobbly and upside down. Some text on the sign that suggests its City of Edmonton and has a bylaw code attached. The field technician measured the side of the sign plate and observed it to be ~60cm and facing northwest.",
    examples: [
      {
        title: "Parking Sign",
        photo: "/assets/examples/sign-example-1.jpg",
        description:
          "There is one sign on this metal post that has some rusting where the post makes contact with the dirt. When shaking the support pole of the sign, the base is stiff and secured to the surface of the ground but the sign plate dangles barely from one screw causing the entire sign plate to be wobbly and upside down. Some text on the sign that suggests its City of Edmonton and has a bylaw code attached. The field technician measured the side of the sign plate and observed it to be ~60cm and facing northwest.",
      },
      {
        title: "Community Sign",
        photo: "/assets/examples/sign-example-2.jpg",
        description:
          "This community sign that reads 'Hodgson Park at Whitemud Ridge' exists near a school and park, it is to be managed by a third party. However, the technician made sure to get the characteristics and measured the top sign to be 2.2m in length and 0.8m in width. It is facing east.",
      },
    ],
  },
  {
    id: 'SF-001',
    type: 'sportsFixture',
    name: 'Court sports fixture',
    x: 70.38,
    y: 47,
    coordinates: '53.630840°N 113.555196°W',
    examplePhoto: '/assets/examples/sportsFixture-example-1.jpg',
    description:
      "A basketball hoop stands upright, where the post has some spots that have paint removed and some plays where it's rusting. The top back board also has some weathering concerns like paint that is removed and rust. Most of the hooks on the hoop right are broken off and the wired net is bundled and broken.",
    examples: [
      {
        title: "Basketball Hoop",
        photo: "/assets/examples/sportsFixture-example-1.jpg",
        description:
          "A basketball hoop stands upright, where the post has some spots that have paint removed and some plays where it's rusting. The top back board also has some weathering concerns like paint that is removed and rust. Most of the hooks on the hoop right are broken off and the wired net is bundled and broken.",
      },
      {
        title: "Chess Board Table",
        photo: "/assets/examples/sportsFixture-example-2.jpg",
        description:
          "A 8 by 8 play board meant for external play pieces shows some broken off tiles. The most notable thing is the tiles have external art and vandalism on them.",
      },
    ],
  },
  {
    id: 'SA-001',
    type: 'statueArt',
    name: 'Garden statue art',
    x: 46.62,
    y: 41.67,
    coordinates: '53.631232°N 113.555843°W',
    examplePhoto: '/assets/examples/statueArt-example-1.jpg',
    description:
      "A statue of a bison, where a sign beside it says its artist is Lloyd Pinay and its Untitled (1994) art work. Some visible cracks and chips on the bison statue but only a little.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/statueArt-example-1.jpg",
        description:
          "A statue of a bison, where a sign beside it says its artist is Lloyd Pinay and its Untitled (1994) art work. Some visible cracks and chips on the bison statue but only a little.",
      },
    ],
  },
  {
    id: 'TA-001',
    type: 'table',
    name: 'Picnic table',
    x: 66.15,
    y: 90.23,
    coordinates: '53.631151°N 113.557118°W',
    examplePhoto: '/assets/examples/table-example-1.jpg',
    description:
      "A normal square picnic table that is attached to the pad below it, should have some of the edges of the support breaking off. The top plank and seating planks have very large decaying wood material and very places that paint has been peeled off. The state of the wood planks is very unappealing yet still holds structure.",
    examples: [
      {
        title: "Picnic Table",
        photo: "/assets/examples/table-example-1.jpg",
        description:
          "A normal square picnic table that is attached to the pad below it, should have some of the edges of the support breaking off. The top plank and seating planks have very large decaying wood material and very places that paint has been peeled off. The state of the wood planks is very unappealing yet still holds structure.",
      },
      {
        title: "Movable Table",
        photo: "/assets/examples/table-example-2.jpg",
        description:
          "A movable table is supported by metal beams that are painted black. The plank is wood texture but actually is a very hard plastic mimicking wood. It seems like someone that has previously used this table left a very hot material and rested that on the table top cause a melted hard plastic residue that solidified after sometime.",
      },
    ],
  },
  {
    id: 'UP-001',
    type: 'utilityPoint',
    name: 'Utility access point',
    x: 58.952703,
    y: 45.887447,
    coordinates: '53.631025°N 113.555081°W',
    examplePhoto: '/assets/examples/utilityPoint-example-1.jpg',
    description:
      "A green utility box, that has a few stickers that are very important, the top of the box is severely rusting and closely eating at the material integrity and also removing the paint. The concrete base that it rests on seems to be in good condition, the rusting has dripped over top of it.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/utilityPoint-example-1.jpg",
        description:
          "A green utility box, that has a few stickers that are very important, the top of the box is severely rusting and closely eating at the material integrity and also removing the paint. The concrete base that it rests on seems to be in good condition, the rusting has dripped over top of it.",
      },
    ],
  },
  {
    id: 'FE-001',
    type: 'fenceLine',
    name: 'Garden fence line',
    x: 5.62,
    y: 14.06,
    coordinates: '53.630613°N 113.556411°W',
    examplePhoto: '/assets/examples/fenceLine-example-1.jpg',
    description:
      "The fence has a total of 45 posts counted. The one of the ends of this chainlink fence line has the picket (chainlink) part of it completely disconnected from top to bottom and then bent rolled to the side. This creates a huge opening in the chainlink that allows things to pass through losing its functionality. This will need maintenance.",
    examples: [
      {
        title: "Chain Link Fence",
        photo: "/assets/examples/fenceLine-example-1.jpg",
        description:
          "The fence has a total of 45 posts counted. The one of the ends of this chainlink fence line has the picket (chainlink) part of it completely disconnected from top to bottom and then bent rolled to the side. This creates a huge opening in the chainlink that allows things to pass through losing its functionality. This will need maintenance.",
      },
      {
        title: "Bollard Chain Fence",
        photo: "/assets/examples/fenceLine-example-2.jpg",
        description:
          "This fence has a total of 8 posts surrounding the bed. Caution tape is wrapped around the bollard posts and the chains that link them together. One of the bollards are out of the ground and tilted downwards only balancing, causing a lean, and supported by the chains connected to the bollards nearby. The bottom of the bollard has observed small splits and decay. The picket material seems galvanized metal that doesn't show any weathering issue.",
      },
    ],
  },
  {
    id: 'SL-001',
    type: 'sportsFixtureLine',
    name: 'Court fixture line',
    x: 72.3,
    y: 47.9,
    coordinates: '53.630526°N 113.556755°W',
    examplePhoto: '/assets/examples/sportsFixtureLine-example-1.jpg',
    description:
      "A fence used for teaching soccer, the posts are metal with paint that has been weathered decently and some average rusting. The wire net is bent in some places and has some rust.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/sportsFixtureLine-example-1.jpg",
        description:
          "A fence used for teaching soccer, the posts are metal with paint that has been weathered decently and some average rusting. The wire net is bent in some places and has some rust.",
      },
    ],
  },
  {
    id: 'UL-001',
    type: 'utilityLine',
    name: 'Underground utility line',
    x: 55.38,
    y: 89.2,
    coordinates: '53.631258°N 113.556172°W',
    examplePhoto: '/assets/examples/utilityLine-example-1.jpg',
    description:
      "An electrical plug-in that helps vehicles parked get charged. Slightly rusting near the contact points of the materials.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/utilityLine-example-1.jpg",
        description:
          "An electrical plug-in that helps vehicles parked get charged. Slightly rusting near the contact points of the materials.",
      },
    ],
  },
  {
    id: 'BD-001',
    type: 'bedsPolygon',
    name: 'Bed',
    x: 57.77,
    y: 63.8,
    coordinates: '53.630858°N 113.555645°W',
    examplePhoto: '/assets/examples/bedsPolygon-example-1.png',
    description:
      "Observed one corner of the raised bed that has lifted causing the stone slab to be out of position. Because of this, it causes the edges of the slab to be cracked and chipped",
    examples: [
      {
        title: "Raised Bed",
        photo: "/assets/examples/bedsPolygon-example-1.png",
        description:
          "Observed one corner of the raised bed that has lifted causing the stone slab to be out of position. Because of this, it causes the edges of the slab to be cracked and chipped",
      },
      {
        title: "In-Ground Bed",
        photo: "/assets/examples/bedsPolygon-example-2.jpg",
        description:
          "The plants in the bed seem disturbed, some indication of 3/4 of the shrubs being removed but their roots/base remain. A lot of the inside of the bad mulch is gone, only a few of the edges of the bed have mulch content, exposing the black tarp underneath that separates the mulch and the soil.",
      },
    ],
  },
  {
    id: 'BL-001',
    type: 'bleachersPolygon',
    name: 'Sports field bleachers',
    x: 68.130628,
    y: 55.73593,
    coordinates: '53.630685°N 113.556926°W',
    examplePhoto: '/assets/examples/bleachersPolygon-example-1.jpg',
    description:
      "This five tier seating area is painted in a blue color that has gone through some decent weathering damage. The metal supports show small amounts of rust and the wooden planks used for seating have various small splits and holes along the planks and its edges. Most of the paint is removed on the planks where people would make contact.",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/bleachersPolygon-example-1.jpg",
        description:
          "This five tier seating area is painted in a blue color that has gone through some decent weathering damage. The metal supports show small amounts of rust and the wooden planks used for seating have various small splits and holes along the planks and its edges. Most of the paint is removed on the planks where people would make contact.",
      },
    ],
  },
  {
    id: 'HY-001',
    type: 'hydroFeaturesPolygon',
    name: 'Pond feature',
    x: 34.2,
    y: 48.5,
    coordinates: '53.630576°N 113.555245°W',
    examplePhoto: '/assets/examples/hydroFeaturesPolygon-example-1.jpg',
    description:
      "A nice pond with three fountain sprays, all looking in good condition and wildlife seems to enjoy the water!",
    examples: [
      {
        title: "Example 1",
        photo: "/assets/examples/hydroFeaturesPolygon-example-1.jpg",
        description:
          "A nice pond with three fountain sprays, all looking in good condition and wildlife seems to enjoy the water!",
      },
    ],
  },
  {
    id: 'PG-001',
    type: 'playgroundsPolygon',
    name: 'Playground area',
    x: 70.6,
    y: 67.5,
    coordinates: '53.631251°N 113.556568°W',
    examplePhoto: '/assets/examples/playgroundsPolygon-example-1.jpg',
    description:
      "A spray deck with no observed hazards.",
    examples: [
      {
        title: "Spray Deck",
        photo: "/assets/examples/playgroundsPolygon-example-1.jpg",
        description:
          "A spray deck with no observed hazards.",
      },
    ],
  },
  {
    id: 'FD-001',
    type: 'sportsFieldsPolygon',
    name: 'Sports field',
    x: 73.5,
    y: 16.5,
    coordinates: '53.630660°N 113.555480°W',
    examplePhoto: '/assets/examples/playgroundsPolygon-example-2.jpg',
    description:
      "A full basketball court that has asphalt as its pavement, no observed hazards.",
    examples: [
      {
        title: "Basketball Court",
        photo: "/assets/examples/playgroundsPolygon-example-2.jpg",
        description:
          "A full basketball court that has asphalt as its pavement, no observed hazards.",
      },
    ],
  },
  {
    id: 'SP-001',
    type: 'sportsFixturesPolygon',
    name: 'Baseball field',
    x: 57.9,
    y: 65,
    coordinates: '53.631012°N 113.557002°W',
    examplePhoto: '/assets/examples/sportsFixturesPolygon-example-1.jpg',
    description:
      "A baseball field that has some shale patches for the homeplate and the player benches.",
    examples: [
      {
        title: "Baseball Field",
        photo: "/assets/examples/sportsFixturesPolygon-example-1.jpg",
        description:
          "A baseball field that has some shale patches for the homeplate and the player benches.",
      },
    ],
  },
]

const geometryTypes: AssetType[] = [
  'fenceLine',
  'sportsFixtureLine',
  'utilityLine',
  'bedsPolygon',
  'hydroFeaturesPolygon',
  'playgroundsPolygon',
  'sportsFieldsPolygon',
  'sportsFixturesPolygon',
]

type GeometryPoint = { x: number; y: number }
type MapGeometry = { kind: 'line' | 'polygon'; shapes: GeometryPoint[][] }
type MapGeometries = Partial<Record<AssetType, MapGeometry>>

type EngineeredLineAsset = {
  id: string
  type: EngineeredLineType
  name: string
  coordinates: string
  examplePhoto?: string
  description?: string
  examples?: AssetExample[]
  shapes: GeometryPoint[][]
}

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
  sportsFieldsPolygon: { kind: 'polygon', shapes: [[
    { x: 925, y: 105 },
    { x: 985, y: 105 },
    { x: 985, y: 150 },
    { x: 925, y: 150 },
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

const defaultEngineeredAssets: EngineeredLineAsset[] = [
  {
    id: 'BB-001',
    type: 'bridgesBoardwalks',
    name: 'Pond Channel Footbridge',
    coordinates: '53.630590°N 113.555310°W',
    examplePhoto: '/assets/examples/bridgesBoardwalks-example-1.jpg',
    description:
      'One of the major pedestrian bridges in Alberta Avenue over 97 Street, which is a busy road. Located at 115 Avenue, this enclosed steel bridge allows residents to safely cross without delaying traffic. The steps are painted red with some minor paint wear and debris on the landings, while the metal framing and chain-link enclosure remain intact.',
    examples: [
      {
        title: 'Major Pedestrian',
        photo: '/assets/examples/bridgesBoardwalks-example-1.jpg',
        description:
          'One of the major pedestrian bridges in Alberta Avenue over 97 Street, which is a busy road. Located at 115 Avenue, this enclosed steel bridge allows residents to safely cross without delaying traffic. The steps are painted red with some minor paint wear and debris on the landings, while the metal framing and chain-link enclosure remain intact.',
      },
      {
        title: 'Minor Pedestrian',
        photo: '/assets/examples/bridgesBoardwalks-example-2.jpg',
        description:
          'A minor pedestrian bridge crossing in Donsdale. As a structural pedestrian bridge, the technician updates the geometry and primary characteristics, with no condition distresses assessed.',
      },
      {
        title: 'Boardwalk',
        photo: '/assets/examples/bridgesBoardwalks-example-3.jpg',
        description:
          'These wooden walkways do not have an engineered support system and help connect a continuous path above steep slanted terrain that meets the curb. There are small amounts of decay and weathering on the wooden walk planks, though the walkway remains intact.',
      },
      {
        title: 'Pseudo Bridge',
        photo: '/assets/examples/bridgesBoardwalks-example-4.jpg',
        description:
          'Pseudo bridges are not necessarily a structural bridge; this wooden one is found in a sand-filled playground and is used to keep elevation across a dip. Some of the wooden planks are curled up and warped by the effect of the sun, with minor decay along the boards.',
      },
    ],
    shapes: [
      [
        { x: 453, y: 235.9 }, { x: 500.8, y: 253.1 }, { x: 544.5, y: 282 }, { x: 575.1, y: 315.6 },
      ],
    ],
  },
  {
    id: 'CG-001',
    type: 'curbGutter',
    name: 'Parking Lot Curb & Gutter',
    coordinates: '53.630835°N 113.556980°W',
    examplePhoto: '/assets/examples/curbGutter-example-1.jpg',
    description:
      'A standard concrete curb and gutter edge where a raised sidewalk meets the roadway. The concrete edge and drainage gutter appear intact with small amounts of visible cracking, chipping, or settlement observed.',
    examples: [
      {
        title: 'Curb',
        photo: '/assets/examples/curbGutter-example-1.jpg',
        description:
          'A standard concrete curb and gutter edge where a raised sidewalk meets the roadway. The concrete edge and drainage gutter appear intact with small amounts of visible cracking, chipping, or settlement observed.',
      },
      {
        title: 'Curb and Gutter',
        photo: '/assets/examples/curbGutter-example-2.jpg',
        description:
          'A concrete curb edge that is used around a raised bed to hold the soil in place rather than meeting a street. Along the top edge of the concrete curb, there are some small bits broken off and chipped away, though it still holds the soil securely.',
      },
    ],
    shapes: [
      [
        { x: 732.9, y: 215.6 }, { x: 788.6, y: 196.1 }, { x: 857.6, y: 184.4 }, { x: 916.6, y: 65.6 },
      ],
    ],
  },
  {
    id: 'RS-001',
    type: 'retainingStructures',
    name: 'East Berm Retaining Structure',
    coordinates: '53.630630°N 113.556380°W',
    examplePhoto: '/assets/examples/retainingStructures-example-1.jpg',
    description:
      'A wooden retaining structure built to hold back the soil bed along the slope. One of the lower horizontal base planks is pushed outward and displaced from the soil pressure behind it, and there is minor splitting along the wood planks.',
    examples: [
      {
        title: 'Wall (Wood)',
        photo: '/assets/examples/retainingStructures-example-1.jpg',
        description:
          'A wooden retaining structure built to hold back the soil bed along the slope. One of the lower horizontal base planks is pushed outward and displaced from the soil pressure behind it, and there is minor splitting along the wood planks.',
      },
      {
        title: 'Wall (Concrete)',
        photo: '/assets/examples/retainingStructures-example-2.jpg',
        description:
          'A concrete retaining wall structure in the downtown area supporting the adjacent grade. Small bits of concrete are broken off along the edges of the wall, though its overall stability is unaffected.',
      },
      {
        title: 'Gabion Basket',
        photo: '/assets/examples/retainingStructures-example-3.jpg',
        description:
          'Wire mesh baskets filled with stones that act as a retaining wall to hold the soil back while allowing water to drain through. The wire cages and stone fill are secure with no bulging, rusting, or loose connections observed.',
      },
      {
        title: 'Riprap',
        photo: '/assets/examples/retainingStructures-example-4.jpg',
        description:
          'Large angular stones placed along the sloped embankment to retain soil and prevent erosion while allowing water to drain. The stones are properly seated in place with no washout or displacement observed.',
      },
    ],
    shapes: [
      [
        { x: 1239, y: 233.6 }, { x: 1228.4, y: 289.1 }, { x: 1207.8, y: 398.5 }, { x: 1187.2, y: 464.1 }, { x: 1158.1, y: 565.6 }, { x: 1123.6, y: 682.1 },
      ],
    ],
  },
  {
    id: 'RD-001',
    type: 'roads',
    name: 'North Park Access Road',
    coordinates: '53.630740°N 113.556210°W',
    examplePhoto: '/assets/examples/roads-example-1.jpg',
    description:
      'An asphalt roadway segment showing noticeable surface wear. There is an interconnected network of alligator cracks with light spalling, potholes between 25 mm and 50 mm deep, and moderate weathering where the binder and fine aggregate have worn away.',
    examples: [
      {
        title: 'Example 1',
        photo: '/assets/examples/roads-example-1.jpg',
        description:
          'An asphalt roadway segment showing noticeable surface wear. There is an interconnected network of alligator cracks with light spalling, potholes between 25 mm and 50 mm deep, and moderate weathering where the binder and fine aggregate have worn away.',
      },
    ],
    shapes: [
      [
        { x: 646, y: 88.3 }, { x: 675.9, y: 78.9 }, { x: 756.8, y: 53.9 }, { x: 835.7, y: 42.2 }, { x: 917.3, y: 46.9 }, { x: 986.9, y: 69.5 }, { x: 1081.8, y: 128.1 },
      ],
    ],
  },
  {
    id: 'ST-001',
    type: 'stairs',
    name: 'South Terrace Stairs',
    coordinates: '53.631140°N 113.556710°W',
    examplePhoto: '/assets/examples/stairs-example-1.jpg',
    description:
      'A set of wooden stairs connecting the slope along the pathway. The wooden treads and stringers are intact with no structural damage, though general graffiti is visible on the wood surfaces.',
    examples: [
      {
        title: 'Example 1',
        photo: '/assets/examples/stairs-example-1.jpg',
        description:
          'A set of wooden stairs connecting the slope along the pathway. The wooden treads and stringers are intact with no structural damage, though general graffiti is visible on the wood surfaces.',
      },
    ],
    shapes: [
      [
        { x: 660.6, y: 427.4 }, { x: 676.5, y: 459.4 }, { x: 695.1, y: 489.9 },
      ],
    ],
  },
  {
    id: 'TR-001',
    type: 'trails',
    name: 'Perimeter Multi-Use Trail',
    coordinates: '53.630985°N 113.555890°W',
    examplePhoto: '/assets/examples/trails-example-1.jpg',
    description:
      'An asphalt trail segment with traffic access, which is one of the few trails that allows vehicles (alligator cracks typically apply only to roads for traffic). The asphalt shows moderate transverse cracking, interconnected alligator cracking with light spalling, and minor surface weathering where the aggregate has started to wear.',
    examples: [
      {
        title: 'Boulevard',
        photo: '/assets/examples/trails-example-1.jpg',
        description:
          'An asphalt trail segment with traffic access, which is one of the few trails that allows vehicles (alligator cracks typically apply only to roads for traffic). The asphalt shows moderate transverse cracking, interconnected alligator cracking with light spalling, and minor surface weathering where the aggregate has started to wear.',
      },
      {
        title: 'Monolithic',
        photo: '/assets/examples/trails-example-2.jpg',
        description:
          'A monolithic concrete sidewalk and rolled curb that is poured together as a single continuous piece directly beside the roadway, separating the grass boulevard and residential driveway from the asphalt street. The concrete panels and joint seams are smooth, level, and in good condition with no visible cracking, chipping, spalling, or vertical trip hazards observed.',
      },
    ],
    shapes: [
      [
        { x: 592.3, y: 124.2 }, { x: 498.1, y: 96.1 }, { x: 405.9, y: 98.4 }, { x: 344.9, y: 113.3 }, { x: 326.3, y: 133.6 }, { x: 313.7, y: 143 }, { x: 282.6, y: 132.8 }, { x: 237.4, y: 133.6 }, { x: 200.3, y: 175 }, { x: 181.7, y: 228.9 }, { x: 187, y: 290.6 }, { x: 201.6, y: 354.7 }, { x: 224.2, y: 393.8 }, { x: 240.1, y: 419.5 }, { x: 250.1, y: 450 }, { x: 309.1, y: 523.5 }, { x: 349.5, y: 547.7 }, { x: 377.4, y: 571.9 }, { x: 401.3, y: 606.3 }, { x: 475, y: 658 }, { x: 524.6, y: 675 }, { x: 568.4, y: 667.2 }, { x: 590.3, y: 649.2 }, { x: 615.5, y: 602.4 },
      ],
      [
        { x: 689.8, y: 174.2 }, { x: 693.8, y: 210.9 }, { x: 693.8, y: 250 }, { x: 693.8, y: 330.5 }, { x: 737.6, y: 402.4 }, { x: 739.5, y: 446.1 },
      ],
    ],
  },
  {
    id: 'DR-001',
    type: 'deskRaisedPlatforms',
    name: 'Pondside Raised Platform',
    coordinates: '53.630615°N 113.555420°W',
    examplePhoto: '/assets/examples/deskRaisedPlatforms-example-1.jpg',
    description:
      'A floating wooden deck located along the water in the River Valley at Rundle. The wooden decking planks and surrounding framing are in good condition with no major wear, splitting, or loose boards observed.',
    examples: [
      {
        title: 'Deck',
        photo: '/assets/examples/deskRaisedPlatforms-example-1.jpg',
        description:
          'A floating wooden deck located along the water in the River Valley at Rundle. The wooden decking planks and surrounding framing are in good condition with no major wear, splitting, or loose boards observed.',
      },
      {
        title: 'View Point',
        photo: '/assets/examples/deskRaisedPlatforms-example-2.jpg',
        description:
          'A wooden viewpoint deck overlooking the pond at Mill Woods Golf Course enclosed by a black metal railing. The wooden deck planks show low wearing with minor splitting and early rotting, while the metal railing has minor surface rusting.',
      },
      {
        title: 'Dock',
        photo: '/assets/examples/deskRaisedPlatforms-example-3.jpg',
        description:
          'A wooden dock extending out over the water with a black metal railing along the sides and end. The wooden deck boards show minor splitting and localized rotting from moisture exposure, and the metal railing shows minor rusting.',
      },
      {
        title: 'Boat Launch',
        photo: '/assets/examples/deskRaisedPlatforms-example-4.jpg',
        description:
          'A timber boat launch and trail access structure leading down to a dock in Chappelle. The wood planks show minor splitting and rotting, with a few weeds encroaching along the edges and joints.',
      },
    ],
    shapes: [
      [
        { x: 543.9, y: 243 }, { x: 553.8, y: 193.8 }, { x: 575.7, y: 211.7 }, { x: 591.6, y: 243 }, { x: 580.4, y: 275.8 },
      ],
    ],
  },
  {
    id: 'OS-001',
    type: 'openSpaceStructures',
    name: 'Central Park Shelter Structure',
    coordinates: '53.630910°N 113.556150°W',
    examplePhoto: '/assets/examples/openSpaceStructures-example-1.jpg',
    description:
      'Covered and open-air park structures located within open spaces. As open space structures, the technician verifies and updates the geometry and primary attributes without assessing condition distresses.',
    examples: [
      {
        title: 'Picnic Shelter',
        photo: '/assets/examples/openSpaceStructures-example-1.jpg',
        description:
          'Covered and open-air park structures located within open spaces. As open space structures, the technician verifies and updates the geometry and primary attributes without assessing condition distresses.',
      },
    ],
    shapes: [
      [
        { x: 787.3, y: 284.4 }, { x: 816.5, y: 283.6 }, { x: 830.4, y: 314.1 }, { x: 815.2, y: 342.2 }, { x: 790.6, y: 341.4 }, { x: 774.7, y: 313.3 },
      ],
    ],
  },
  {
    id: 'PD-001',
    type: 'pads',
    name: 'Picnic Area Concrete Pad',
    coordinates: '53.631095°N 113.556490°W',
    examplePhoto: '/assets/examples/pads-example-1.jpg',
    description:
      'A concrete open space pad surface in good condition with no visible cracking, chipping, settlement, or trip hazards observed.',
    examples: [
      {
        title: 'Pad',
        photo: '/assets/examples/pads-example-1.jpg',
        description:
          'A concrete open space pad surface in good condition with no visible cracking, chipping, settlement, or trip hazards observed.',
      },
      {
        title: 'Parking Lot',
        photo: '/assets/examples/pads-example-2.jpg',
        description:
          'An asphalt parking lot surface showing moderate pavement deterioration. There is an interconnected network of alligator cracking with light spalling and potholes 25 mm to 50 mm deep across the asphalt, though it does not affect overall stability.',
      },
      {
        title: 'Plaza',
        photo: '/assets/examples/pads-example-3.jpg',
        description:
          'A paved downtown plaza area with low-severity edge cracking along the pavement perimeter where minor cracks are forming without breakup. Non-permanent chalk markings are visible on the surface and are not counted as graffiti.',
      },
      {
        title: 'Curb Access Ramp',
        photo: '/assets/examples/pads-example-4.jpg',
        description:
          'A concrete curb access ramp providing a smooth transition between the sidewalk and roadway. The concrete surface and flared sides are in good condition with no cracking, chipping, or vertical trip hazards observed.',
      },
    ],
    shapes: [
      [
        { x: 734.9, y: 621.9 }, { x: 784.6, y: 622.7 }, { x: 784.6, y: 659.4 }, { x: 734.9, y: 658.6 },
      ],
    ],
  },
]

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

const severityOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affecting Stability']
const drinkingFountainSeverityOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affecting Stability']
const phoneSeverityOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affecting Stability']
const assetPresenceOptions = ['Yes', 'No / Missing', 'Removed', 'Abandoned in Place', 'Yes - Not Assessed']
const anyDistressOptions = ['Yes', 'No']
const assetsWithoutAnyDistress: AssetType[] = ['hydroFeaturesPolygon', 'playgroundsPolygon', 'sportsFieldsPolygon', 'sportsFixturesPolygon']
const bedCoverageOptions = ['3/4 or more', '3/4 to 2/3', '2/3 to 1/3', '1/3 or less']
const bedOtherDistressOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affecting Stability']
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
    { label: 'Parent Asset Type', options: ['Bleachers', 'Bollards', 'Curbing', 'Drinking Fountain', 'Decks', 'Fences', 'Fire Fixtures', 'Flag Poles', 'Litter Containers', 'Light Fixture', 'Playgrounds', 'Prefab Curbing', 'Pads', 'Phones', 'Roads', 'Retaining Structures', 'Statue Art', 'Signs', 'Benches', 'Tables', 'Trails', 'Utilities', 'Stairs', 'N/A'], helperText: '"N/A" will trigger collection of Secondary Structure (Base/Pole) information. Plinth are part of "Statue Art".' },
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
    { label: 'TAG NUMBER', kind: 'text', helperText: 'Not all asset types are tagged; movable tables only for now. Put "N/A" if not applicable.' },
    { label: 'Portable?', options: ['Yes - chained', 'Yes - unchained', 'Yes - event', 'No', 'Unknown'] },
  ],
  utilityPoint: [
    { label: 'Material', options: ['Concrete', 'Copper', 'Metal', 'Other', 'Plastic', 'PVC', 'Tile', 'Unknown', 'Wood'] },
    {
      label: 'Warning Label (FOR REFERENCE ONLY)',
      options: ['Electric Shock Warning', 'High Voltage Warning', 'Communications', 'Telephone', 'Shaw/Telus', 'None', 'Other'],
      helperText: 'Electric Shock Warning = Power · High Voltage Warning = Power · Communications = Communications · Telephone = Communications · Shaw/Telus = Communications',
    },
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
  sportsFieldsPolygon: [
    {
      label: 'Type',
      options: [
        'Basketball Court - Full',
        'Volleyball Court',
        'Basketball Court - Half',
        'Batting Cage',
        'Horseshoe Pit',
        'Javelin',
        'Jump Pit',
        'Runway',
        'Shot Put',
        'Tennis Court',
        'Bike Bumps',
        'Golf Course - Bunker',
        'Golf Course - Driving Range',
        'Golf Course - Fairway',
        'Golf Course - Green',
        'Golf Course - Tee Box',
        'Other',
        'Track',
      ],
    },
    {
      label: 'Surface Material',
      options: [
        'Turf',
        'Asphalt',
        'Artificial Turf',
        'Clay',
        'Concrete',
        'Rubber',
        'Sand',
        'Shale',
        'Aggregate',
        'Unknown',
      ],
    },
  ],
  sportsFixturesPolygon: [
    { label: 'Type', options: ['Sports Field Surface Area'] },
    {
      label: 'Material',
      options: [
        'No Value',
        'Aggregate Finish',
        'Artificial Turf',
        'Asphalt',
        'Clay',
        'Concrete',
        'Rubber',
        'Sand',
        'Shale',
        'Turf',
        'Unknown',
        'Manufactured Fill',
      ],
    },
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
    { label: 'Base / Support: Other Distress', materialField: 'Structure_Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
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
    { label: 'Plank / Slab: Other Distress', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick / Stone', 'Composite', 'Plastic', 'Metal / Concrete', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Brick/Stone', 'Metal', 'Other'] },
  ],
  fireFixture: [
    { label: 'Base / Pole: Chipping', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Other'] },
    { label: 'Base / Pole: Cracking', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Other'] },
    { label: 'Base / Pole: Paint Peeling', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Splitting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Rotting', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Worn', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Distortion', materialField: 'Fire Fixture Material', materials: ['Other'] },
    { label: 'Base / Pole: Other Distress', materialField: 'Fire Fixture Material', materials: ['Block', 'Stone', 'Metal', 'Other'] },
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
    { label: 'Top: Other Distress', materialField: 'Fire Fixture Material', materials: ['Metal', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Wood', 'Metal', 'Concrete', 'Brick/Stone', 'Composite', 'Plastic', 'Metal/Concrete', 'Other'] },
  ],
  light: [
    { label: 'Luminaire: Outer Casing Damage', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Bulb Area Damage', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Loose Connections / Missing Parts', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
    { label: 'Luminaire: Other Distress', materialField: 'LUMINAIRE_TYPE', materials: ['High Pressure', 'Incandescent', 'Light Emitting Diode (LED)', 'Mercury Vapor', 'Metal Halide', 'Unknown'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Aggregate Finish/Metal', 'Composite', 'Composite/Metal', 'Metal', 'Plastic/Metal', 'Wood', 'Wood/Metal', 'Other'] },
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
    { label: 'Plate: Other Distress', materialField: 'Material Type', materials: ['Brass', 'Bronze', 'Steel', 'Copper', 'Plastic', 'Concrete', 'Stone', 'Other'] },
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
    { label: 'Base/Pole: Other Distress', materialField: 'Base Material', materials: ['Concrete', 'Aggregate Finish', 'Granite/Marble', 'Metal', 'Stone', 'Wood', 'Composite', 'Plastic', 'Boulder', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Wood', 'Composite', 'Plastic', 'Rubber', 'Other'] },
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
    { label: 'Auxiliary: Other Distress', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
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
    { label: 'Support: Other Distress', materialField: 'Structure Material', materials: ['Concrete', 'Metal', 'Brick/Stone', 'Metal/Concrete', 'Wood', 'Composite', 'Plastic', 'Other'] },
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
    { label: 'Support: Other Distress', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Netting Damage', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Structure Damage', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Loose Connections / Missing Parts', options: severityOptions, materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
    { label: 'Auxiliary: Other Distress', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Brass', 'Bronze', 'Steel', 'Multi', 'Other'] },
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
    { label: 'Support: Other Distress', materialField: 'Structure Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
    { label: 'Auxiliary: Other Distress', materialField: 'Surface Material', materials: ['Concrete', 'Aggregate Finish', 'Stone', 'Metal', 'Wood', 'Composite', 'Plastic', 'Other'] },
  ],
  utilityPoint: [
    { label: 'Chipping', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Cracking', materialField: 'Material', materials: ['Concrete', 'Tile', 'Other'] },
    { label: 'Loose Connections / Missing Parts', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'PVC', 'Tile', 'Wood', 'Other'] },
    { label: 'Leaning', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'PVC', 'Tile', 'Wood', 'Other'] },
    { label: 'Damaged Base', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'PVC', 'Tile', 'Wood', 'Other'] },
    { label: 'Rusting', materialField: 'Material', materials: ['Metal', 'Copper', 'Other'] },
    { label: 'Deformation (Bent)', materialField: 'Material', materials: ['Metal', 'Copper', 'Other'] },
    { label: 'Paint Peeling', materialField: 'Material', materials: ['Copper', 'Metal', 'Wood', 'Other'] },
    { label: 'Splitting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Rotting', materialField: 'Material', materials: ['Wood', 'Other'] },
    { label: 'Worn', materialField: 'Material', materials: ['Plastic', 'PVC', 'Composite', 'Other'] },
    { label: 'Distortion', materialField: 'Material', materials: ['Plastic', 'PVC', 'Composite', 'Other'] },
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'PVC', 'Tile', 'Wood', 'Other'] },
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
    { label: 'Post: Other Distress', materialField: 'POST_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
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
    { label: 'Auxiliary: Other Distress', materialField: 'FENCE_MATERIAL', materials: ['Concrete', 'Brick / Stone', 'Glass', 'Composite', 'Plastic', 'Metal', 'Wood', 'Other'] },
  ],
  sportsFixtureLine: [
    { label: 'Auxiliary: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Chipping', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Cracking', materialField: 'Material', materials: ['Other'] },
    { label: 'Support: Other Distress', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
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
    { label: 'Auxiliary: Other Distress', materialField: 'Material', materials: ['Metal', 'Wood', 'Composite', 'Plastic', 'Shale', 'Other'] },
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
    { label: 'Other Distress', materialField: 'Material', materials: ['Concrete', 'Copper', 'Metal', 'Composite', 'Plastic', 'Tile', 'Wood', 'Other'] },
  ],
  bedsPolygon: [
    { label: 'Surface Material Coverage', options: bedCoverageOptions },
    { label: 'Living Plant Percentage', options: bedCoverageOptions },
    { label: 'Other Distress', options: bedOtherDistressOptions },
  ],
  bleachersPolygon: [
    { label: 'Support: Chipping', materialField: 'Material', materials: ['Concrete', 'Concrete/Material', 'Wood/Concrete', 'Asphalt', 'Other'] },
    { label: 'Support: Cracking', materialField: 'Material', materials: ['Concrete', 'Concrete/Material', 'Wood/Concrete', 'Asphalt', 'Other'] },
    { label: 'Support: Loose Connections / Missing Parts', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Support: Leaning', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Support: Rusting', materialField: 'Material', materials: ['Wood/Metal', 'Metal', 'Concrete/Material', 'Other'] },
    { label: 'Support: Deformation (Bent)', materialField: 'Material', materials: ['Wood/Metal', 'Metal', 'Concrete/Material', 'Other'] },
    { label: 'Support: Paint Peeling', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Metal', 'Concrete/Material', 'Other'] },
    { label: 'Support: Splitting', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Wood/Concrete', 'Other'] },
    { label: 'Support: Rotting', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Wood/Concrete', 'Other'] },
    { label: 'Support: Worn', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Support: Distortion', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
    { label: 'Support: Other Distress', materialField: 'Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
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
    { label: 'Auxiliary: Other Distress', materialField: 'Seat and/or Back Rest Material', materials: ['Wood/Metal', 'Wood', 'Concrete', 'Concrete/Material', 'Metal', 'Asphalt', 'Wood/Concrete', 'Composite', 'Other'] },
  ],
  hydroFeaturesPolygon: [],
  playgroundsPolygon: [],
  sportsFieldsPolygon: [],
  sportsFixturesPolygon: [{ label: 'Sports Fixture Structure' }, { label: 'Sports Fixture Surface' }],
}

const raisedBedDistressOptions = ['Minor', 'Major - NOT Affecting Stability', 'Major - Affecting Stability']

const raisedBedDistressFields: AssessmentField[] = [
  { label: 'Raised Bed: Cracking', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Concrete', 'Blocks/Brick', 'Stone', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Chipping', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Concrete', 'Blocks/Brick', 'Stone', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Pushed Outward Or Bulged', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Leaning', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Rusting', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Metal', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Deformation (Bent)', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Metal', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Paint Peeling', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Metal', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Splitting', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Rotting', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Worn', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Loose Connections / Missing Parts', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Other Distress', options: raisedBedDistressOptions, materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
  { label: 'Raised Bed: Other Distress Description', kind: 'text', materialField: 'Raised Bed Border Material', materials: ['Blocks/Brick', 'Concrete', 'Metal', 'Stone', 'Wood', 'Unknown', 'N/A', 'Other'] },
]

const safetyHazardOptions = [
  'No',
  'Trip Hazard (50mm+ Sudden Elev Change)',
  'Protruding Parts',
  'Structure Unstable',
  'Other',
]
const graffitiOptions = ['No Graffiti', 'General', 'Offensive Report 311']

const geometryAssets = demoAssets.filter((asset) => geometryTypes.includes(asset.type))
const pinAssets = demoAssets.filter((asset) => !geometryTypes.includes(asset.type))
const lightDistressOrder = ['Outer Casing Damage', 'Bulb Area Damage', 'Loose Connections / Missing Parts', 'Other Distress']
const poleSportsDistressOrder = ['Netting Damage', 'Structure Damage', 'Loose Connections / Missing Parts', 'Other Distress']
const signStructureOptions = ['U Channel', 'Post', 'Other', 'Unknown']
const secondarySportsFixtureTypes = ['Backstop', 'Backstop with Canopy', 'Teaching Station']

function getInitialExamples(asset: {
  id: string
  examplePhoto?: string
  description?: string
  examples?: AssetExample[]
}): AssetExample[] {
  if (asset.examples) {
    return asset.examples.map((ex, i) => ({
      ...ex,
      id: ex.id ?? `${asset.id}-default-${i}`,
    }))
  }
  if (asset.examplePhoto) {
    return [
      {
        id: `${asset.id}-default-0`,
        photo: asset.examplePhoto,
        description: asset.description ?? '',
        title: 'Example 1',
      },
    ]
  }
  return []
}

function getAssessmentKey(assetId: string, exampleIndex = 0, totalExamples = 1): string {
  if (totalExamples > 1 || exampleIndex > 0) {
    return `${assetId}__ex${exampleIndex}`
  }
  return assetId
}

function parseAssessmentKey(key: string): { assetId: string; exampleIndex: number } {
  const match = key.match(/^(.+)__ex(\d+)$/)
  if (match) {
    return { assetId: match[1], exampleIndex: parseInt(match[2], 10) }
  }
  return { assetId: key, exampleIndex: 0 }
}

function isAssetFullyAssessed(
  asset: { id: string; examplePhoto?: string; description?: string; examples?: AssetExample[] },
  savedIds: string[],
  assessments: Record<string, Record<string, string>>,
  customExamplesMap?: Record<string, AssetExample[]>
): boolean {
  const examples = customExamplesMap?.[asset.id] ?? getInitialExamples(asset)
  const examplesCount = examples.length > 0 ? examples.length : 1
  for (let idx = 0; idx < examplesCount; idx++) {
    const key = getAssessmentKey(asset.id, idx, examplesCount)
    const isSaved = savedIds.includes(key) || (idx === 0 && savedIds.includes(asset.id))
    if (!isSaved) return false
    const data = assessments[key] ?? (idx === 0 ? assessments[asset.id] ?? {} : {})
    const hasConditionEntry = Object.values(data).some(
      (val) => val !== undefined && val !== null && String(val).trim() !== ''
    )
    if (!hasConditionEntry) return false
  }
  return true
}

function MapAssetGeometries({
  selectedAsset,
  onSelect,
  savedIds,
  assessments,
  customExamplesMap,
}: {
  selectedAsset: Asset
  onSelect: (asset: Asset) => void
  savedIds: string[]
  assessments: Record<string, Record<string, string>>
  customExamplesMap: Record<string, AssetExample[]>
}) {
  return (
    <svg
      className="map-geometries"
      viewBox="0 0 1300 768"
      preserveAspectRatio="none"
      aria-label="Map asset geometries"
    >
      {geometryAssets.map((asset) => {
        const geometry = defaultGeometries[asset.type]
        if (!geometry) return null
        const type = assetTypes.find((item) => item.id === asset.type) ?? assetTypes[0]
        const isSelected = asset.id === selectedAsset.id
        const isCompleted = isAssetFullyAssessed(asset, savedIds, assessments, customExamplesMap)
        return (
          <g
            className={`map-geometry map-geometry--${geometry.kind} map-geometry--${asset.type}${isSelected ? ' map-geometry--selected' : ''}${isCompleted ? ' map-geometry--completed' : ''}`}
            key={asset.id}
            style={{ '--geometry-color': isCompleted ? '#808a84' : type.color } as CSSProperties}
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

function EngineeredMapGeometries({
  selectedId,
  onSelect,
  savedIds,
  assessments,
  customExamplesMap,
}: {
  selectedId: string
  onSelect: (asset: EngineeredLineAsset) => void
  savedIds: string[]
  assessments: Record<string, Record<string, string>>
  customExamplesMap: Record<string, AssetExample[]>
}) {
  const orderedAssets = [...defaultEngineeredAssets].sort((a, b) => {
    const aKind = engineeredAssetTypes.find((item) => item.id === a.type)?.kind ?? 'line'
    const bKind = engineeredAssetTypes.find((item) => item.id === b.type)?.kind ?? 'line'
    if (aKind === bKind) return 0
    return aKind === 'polygon' ? -1 : 1
  })

  return (
    <svg
      className="map-geometries"
      viewBox="0 0 1300 768"
      preserveAspectRatio="none"
      aria-label="Infrastructure asset geometries"
    >
      <defs>
        <pattern
          id="decks-hatch-pattern"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="10" height="10" fill="rgba(255, 255, 255, 0.25)" />
          <line x1="0" y1="0" x2="0" y2="10" stroke="#7c838e" strokeWidth="2.2" />
        </pattern>
        <pattern
          id="decks-hatch-pattern-completed"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="10" height="10" fill="rgba(128, 138, 132, 0.14)" />
          <line x1="0" y1="0" x2="0" y2="10" stroke="#808a84" strokeWidth="2.2" />
        </pattern>
      </defs>
      {orderedAssets.map((asset) => {
        const type = engineeredAssetTypes.find((item) => item.id === asset.type) ?? engineeredAssetTypes[0]
        const isPolygon = type.kind === 'polygon'
        const isSelected = asset.id === selectedId
        const isCompleted = isAssetFullyAssessed(asset, savedIds, assessments, customExamplesMap)
        const ShapeTag = isPolygon ? 'polygon' : 'polyline'
        return (
          <g
            key={asset.id}
            className={`map-geometry map-geometry--${type.kind} map-geometry--${asset.type}${isSelected ? ' map-geometry--selected' : ''}${isCompleted ? ' map-geometry--completed' : ''}`}
            style={{
              '--geometry-color': isCompleted ? '#808a84' : type.color,
              '--geometry-secondary-color': isCompleted ? '#808a84' : (type.secondaryColor ?? type.color),
            } as CSSProperties}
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
            {asset.shapes.map((points, shapeIndex) => {
              const pointString = points.map(({ x, y }) => `${x},${y}`).join(' ')
              const xs = points.map((p) => p.x)
              const ys = points.map((p) => p.y)
              const padDotX = xs.length > 0 ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0
              const padDotY = ys.length > 0 ? Math.max(6, Math.min(...ys) - 9) : 0
              return (
                <g key={shapeIndex}>
                  <ShapeTag className="map-geometry-shape" points={pointString} />
                  {asset.type === 'pads' && points.length > 0 && (
                    <circle
                      className="map-geometry-pad-dot"
                      cx={padDotX}
                      cy={padDotY}
                      r={4.5}
                    />
                  )}
                  {!isPolygon && type.secondaryColor && (
                    <polyline
                      className="map-geometry-shape map-geometry-shape--secondary"
                      points={pointString}
                    />
                  )}
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

function SelectChevron() {
  return (
    <span className="select-chevron" aria-hidden="true">
      <svg width="12" height="7" viewBox="0 0 12 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 1.5L6 5.5L11 1.5" />
      </svg>
    </span>
  )
}

function AssessmentAttribute({
  field,
  value,
  onChange,
  isRequired,
  hasError,
}: {
  field: AssetAttributeField
  value: string
  onChange: (label: string, value: string) => void
  isRequired?: boolean
  hasError?: boolean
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
      <span>
        {label}
        {isRequired && <span className="required-asterisk">*</span>}
      </span>
      {options ? (
        <span className={`select-wrap${hasError ? ' select-wrap--error' : ''}`}>
          <select
            value={value}
            onChange={(event) => onChange(label, event.target.value)}
            className={!value ? 'select--empty' : ''}
            style={{ color: value ? '#20342f' : '#9aa79f' }}
          >
            <option value="" style={{ color: '#9aa79f' }}>No value</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          <SelectChevron />
        </span>
      ) : kind === 'textarea' ? (
        <textarea
          className={`assessment-text-input assessment-text-input--textarea${hasError ? ' assessment-text-input--error' : ''}`}
          value={value}
          onChange={(event) => onChange(label, event.target.value)}
        />
      ) : (
        <span className={unit ? 'measurement-wrap' : undefined}>
          <input
            className={`assessment-text-input${hasError ? ' assessment-text-input--error' : ''}`}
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
      {hasError && <span className="field-error-text">Required</span>}
      {helperText && <small className="field-helper">{helperText}</small>}
    </label>
  )
}

function AnyDistressField({
  value,
  onChange,
  isRequired = true,
  hasError,
}: {
  value: string
  onChange: (value: string) => void
  isRequired?: boolean
  hasError?: boolean
}) {
  return (
    <label className="distress-field">
      <span>
        Any Distress?
        {isRequired && <span className="required-asterisk">*</span>}
      </span>
      <span className={`select-wrap${hasError ? ' select-wrap--error' : ''}`}>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={!value ? 'select--empty' : ''}
          style={{ color: value ? '#20342f' : '#9aa79f' }}
        >
          <option value="" style={{ color: '#9aa79f' }}>No value</option>
          {anyDistressOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <SelectChevron />
      </span>
      {hasError && <span className="field-error-text">Required</span>}
    </label>
  )
}

const requiredFieldsByAssetType: Record<AssetType, string[]> = {
  bedsPolygon: [
    'Surface Type',
    'Content',
    'Raised Bed',
    'Any Raised Bed Distress',
    'Surface Material Coverage',
    'Living Plant Percentage',
  ],
  bench: [
    'Type',
    'Structure_Material',
    'Surface Material',
    'Any Distress? (support)',
    'Any Distress? (auxiliary)',
  ],
  bikeRack: [
    'Type',
    'Material',
    'Any Distress?',
  ],
  bleachersPolygon: [
    'Type',
    'Material',
    'Number of Rows',
    'Seat and/or Back Rest Material',
    'Any Distress? (support)',
    'Any Distress? (auxiliary)',
  ],
  bollard: [
    'Type',
    'Material',
    'SUBSTANDARD_FLAG',
    'Any Distress?',
  ],
  drinkingFountain: [
    'Material',
    'Any Distress?',
  ],
  fenceLine: [
    'POST_MATERIAL',
    'FENCE_MATERIAL',
    'TYPE',
    'ADDITION_TYPE',
    'GATE',
    'HEIGHT',
    'COLOUR',
    'NUMBER_OF_POSTS',
    'Any Distress?',
  ],
  fireFixture: [
    'Type',
    'Fire Fixture Material',
    'Any Distress? (top)',
    'Any Distress? (basePole)',
  ],
  flagPole: [
    'Material',
    'Any Distress?',
  ],
  hydroFeaturesPolygon: [
    'Type',
  ],
  light: [
    'Material',
    'Type',
    'LUMINAIRE_TYPE',
    'Any Distress? (post)',
    'Any Distress? (luminaire)',
  ],
  litterContainer: [
    'Type',
    'Material',
    'Waste Type',
    'Mobility',
    'Any Distress?',
  ],
  phone: [
    'Type',
    'Any Distress?',
  ],
  plaque: [
    'Material Type',
    'TEXT',
    'Parent Asset Type',
    'Any Distress? (plate)',
    'Any Distress? (basePole)',
  ],
  playgroundsPolygon: [
    'Type',
    'Surface Type',
  ],
  prefabCurbing: [
    'Type',
    'Material',
    'Height',
    'Any Distress?',
  ],
  sign: [
    'Type',
    'Material',
    'Structure',
    'Text',
    'Width',
    'Height',
    'Orientation',
    'Foreground Color',
    'Background Color',
    'Style',
    'Any Distress? (auxiliary)',
    'Any Distress? (support)',
  ],
  sportsFieldsPolygon: [
    'Type',
    'Surface Material',
  ],
  sportsFixturesPolygon: [
    'Type',
    'Material',
  ],
  sportsFixtureLine: [
    'Type',
    'Material',
    'Any Distress? (support)',
    'Any Distress? (auxiliary)',
  ],
  sportsFixture: [
    'Type',
    'On a Pole',
    'Material',
    'Any Distress? (support)',
    'Any Distress? (auxiliary)',
  ],
  statueArt: [
    'TYPE',
    'Material',
    'Any Distress?',
  ],
  table: [
    'TAG NUMBER',
    'Portable?',
    'Type',
    'Structure Material',
    'Surface Material',
    'Any Distress? (support)',
    'Any Distress? (auxiliary)',
  ],
  utilityLine: [
    'Utility_Type',
    'Object_Type',
    'Material',
    'Position',
    'Any Distress?',
  ],
  utilityPoint: [
    'Material',
    'Utility Type',
    'Object Type',
    'Any Distress?',
  ],
}

function normalizeFieldKey(key: string): string {
  return key.trim().toLowerCase().replace(/[\s_\-?/]+/g, '')
}

function isFieldMandatory(assetType: AssetType, fieldLabel: string): boolean {
  if (fieldLabel === 'Asset Present') return true
  if (fieldLabel === 'Any Safety Hazards' || fieldLabel === 'Graffiti Present') return true
  if (
    fieldLabel.startsWith('Any Distress?') ||
    fieldLabel.startsWith('Any Distress') ||
    fieldLabel === 'Any Raised Bed Distress'
  ) {
    return true
  }

  const normTarget = normalizeFieldKey(fieldLabel)
  const list = requiredFieldsByAssetType[assetType] || []
  return list.some((item) => normalizeFieldKey(item) === normTarget)
}

function getMissingMandatoryFields(
  asset: Asset,
  currentAssessment: Record<string, string>,
  secondaryAttributeLabels: Set<string> | null
): { label: string; key: string }[] {
  const missing: { label: string; key: string }[] = []

  const assetPresent = currentAssessment['Asset Present'] ?? ''
  if (!assetPresent.trim()) {
    missing.push({ label: 'Asset Present', key: 'Asset Present' })
    return missing
  }

  if (assetPresent !== 'Yes') {
    return missing
  }

  const safety = currentAssessment['Any Safety Hazards'] ?? ''
  if (!safety.trim()) {
    missing.push({ label: 'Any Safety Hazards', key: 'Any Safety Hazards' })
  }
  const graffiti = currentAssessment['Graffiti Present'] ?? ''
  if (!graffiti.trim()) {
    missing.push({ label: 'Graffiti Present', key: 'Graffiti Present' })
  }

  const components = smartFormComponents[asset.type]
  if (components) {
    components.forEach((component, index) => {
      const isHidden = (asset.type === 'plaque' && component.id === 'basePole' && currentAssessment['Parent Asset Type'] !== 'N/A')
        || (asset.type === 'sportsFixture' && component.id === 'auxiliary' && currentAssessment['On a Pole'] !== 'Yes')
        || (asset.type === 'sportsFixtureLine' && component.id === 'auxiliary' && !secondarySportsFixtureTypes.includes(currentAssessment.Type ?? ''))
      if (isHidden) return

      const attrs = assetAttributesByType[asset.type].filter(({ label }) => {
        if (asset.type === 'table' && ['TAG NUMBER', 'Portable?'].includes(label)) return false
        if (asset.type === 'sign') {
          return component.attributeLabels.includes(label) && (label !== 'Structure Material' || signStructureOptions.includes(currentAssessment.Structure ?? ''))
        }
        return index === 0 ? !secondaryAttributeLabels?.has(label) : component.attributeLabels.includes(label)
      })

      attrs.forEach(({ label }) => {
        if (isFieldMandatory(asset.type, label)) {
          const val = currentAssessment[label] ?? ''
          if (!val.trim()) {
            missing.push({ label, key: label })
          }
        }
      })

      const anyDistressKey = `Any Distress? (${component.id})`
      if (!(asset.type === 'light' && component.id === 'post')) {
        if (isFieldMandatory(asset.type, anyDistressKey)) {
          const val = currentAssessment[anyDistressKey] ?? ''
          if (!val.trim()) {
            missing.push({ label: anyDistressKey, key: anyDistressKey })
          }
        }
      }
    })

    if (asset.type === 'table') {
      ['TAG NUMBER', 'Portable?'].forEach((label) => {
        if (isFieldMandatory('table', label)) {
          const val = currentAssessment[label] ?? ''
          if (!val.trim()) missing.push({ label, key: label })
        }
      })
    }

    if (asset.type === 'sign') {
      ['Text', 'Width', 'Height', 'Orientation', 'Foreground Color', 'Background Color', 'Style'].forEach((label) => {
        if (isFieldMandatory('sign', label)) {
          const val = currentAssessment[label] ?? ''
          if (!val.trim()) missing.push({ label, key: label })
        }
      })
    }
  } else {
    const attrs = assetAttributesByType[asset.type] || []
    attrs.forEach(({ label }) => {
      if (isFieldMandatory(asset.type, label)) {
        const val = currentAssessment[label] ?? ''
        if (!val.trim()) {
          missing.push({ label, key: label })
        }
      }
    })

    if (!assetsWithoutAnyDistress.includes(asset.type) && asset.type !== 'bedsPolygon') {
      const isAttachedUtility = asset.type === 'utilityPoint' && currentAssessment['Is Attached to building?'] === 'Yes'
      if (!isAttachedUtility) {
        if (isFieldMandatory(asset.type, 'Any Distress?')) {
          const val = currentAssessment['Any Distress?'] ?? ''
          if (!val.trim()) {
            missing.push({ label: 'Any Distress?', key: 'Any Distress?' })
          }
        }
      }
    }

    if (asset.type === 'bedsPolygon') {
      ['Surface Material Coverage', 'Living Plant Percentage'].forEach((label) => {
        if (isFieldMandatory('bedsPolygon', label)) {
          const val = currentAssessment[label] ?? ''
          if (!val.trim()) missing.push({ label, key: label })
        }
      })
      if (currentAssessment['Raised Bed'] === 'Yes') {
        const val = currentAssessment['Any Raised Bed Distress'] ?? ''
        if (!val.trim()) {
          missing.push({ label: 'Any Raised Bed Distress', key: 'Any Raised Bed Distress' })
        }
      }
    }
  }

  return missing
}

type LayerType = 'amenity' | 'engineered'
type ExampleModalMode = 'add' | 'edit' | 'remove' | null

const STORAGE_KEY_AMENITY_ASSESSMENTS = 'osamdle_amenity_assessments_v1'
const STORAGE_KEY_AMENITY_SAVED_IDS = 'osamdle_amenity_saved_ids_v1'
const STORAGE_KEY_ENGINEERED_ASSESSMENTS = 'osamdle_engineered_assessments_v1'
const STORAGE_KEY_ENGINEERED_SAVED_IDS = 'osamdle_engineered_saved_ids_v1'
const STORAGE_KEY_AMENITY_EXAMPLES = 'osamdle_amenity_examples_v1'
const STORAGE_KEY_ENGINEERED_EXAMPLES = 'osamdle_engineered_examples_v1'
const STORAGE_KEY_LEGACY_ASSESSMENTS = 'osamdle_assessments_v1'
const STORAGE_KEY_LEGACY_SAVED_IDS = 'osamdle_saved_ids_v1'

function App() {
  const [selectedId, setSelectedId] = useState('SI-001')
  const [selectedEngineeredId, setSelectedEngineeredId] = useState('BB-001')
  const [selectedEngineeredExampleIndex, setSelectedEngineeredExampleIndex] = useState(0)
  const [isPanelOpen, setIsPanelOpen] = useState(true)
  const [activeLayer, setActiveLayer] = useState<LayerType>('amenity')
  const [inventoryModalLayer, setInventoryModalLayer] = useState<LayerType>('amenity')

  // Password gate & GitHub sync state
  const [adminPassword, setAdminPassword] = useState('')
  const [isExamplesUnlocked, setIsExamplesUnlocked] = useState(false)
  const [pendingAdminView, setPendingAdminView] = useState<boolean | null>(null)
  const [passwordInput, setPasswordInput] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [isVerifyingPassword, setIsVerifyingPassword] = useState(false)
  const [isSyncingGitHub, setIsSyncingGitHub] = useState(false)

  const [amenityExamplesMap, setAmenityExamplesMap] = useState<Record<string, AssetExample[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AMENITY_EXAMPLES)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  const [engineeredExamplesMap, setEngineeredExamplesMap] = useState<Record<string, AssetExample[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ENGINEERED_EXAMPLES)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  const [assessments, setAssessments] = useState<Record<string, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AMENITY_ASSESSMENTS) || localStorage.getItem(STORAGE_KEY_LEGACY_ASSESSMENTS)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AMENITY_SAVED_IDS) || localStorage.getItem(STORAGE_KEY_LEGACY_SAVED_IDS)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [engineeredAssessments, setEngineeredAssessments] = useState<Record<string, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ENGINEERED_ASSESSMENTS)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })
  const [savedEngineeredIds, setSavedEngineeredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ENGINEERED_SAVED_IDS)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [isInventoryOpen, setIsInventoryOpen] = useState(false)
  const [inventorySearch, setInventorySearch] = useState('')

  // Add / Edit / Remove Example Modal state
  const [exampleModalMode, setExampleModalMode] = useState<ExampleModalMode>(null)
  const [exampleFormTitle, setExampleFormTitle] = useState('')
  const [exampleFormDescription, setExampleFormDescription] = useState('')
  const [exampleFormPhoto, setExampleFormPhoto] = useState('')
  const [exampleFormError, setExampleFormError] = useState('')
  const [exampleConfirmText, setExampleConfirmText] = useState('')

  // Fetch synced examples.json from repo on load
  useEffect(() => {
    fetch('/examples.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return
        if (data.amenity && Object.keys(data.amenity).length > 0) {
          setAmenityExamplesMap(data.amenity)
        }
        if (data.engineered && Object.keys(data.engineered).length > 0) {
          setEngineeredExamplesMap(data.engineered)
        }
      })
      .catch(() => {
        // Fallback to localStorage / hardcoded defaults
      })
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_AMENITY_EXAMPLES, JSON.stringify(amenityExamplesMap))
    } catch (err) {
      console.error('Failed to save amenity examples to localStorage', err)
    }
  }, [amenityExamplesMap])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ENGINEERED_EXAMPLES, JSON.stringify(engineeredExamplesMap))
    } catch (err) {
      console.error('Failed to save engineered examples to localStorage', err)
    }
  }, [engineeredExamplesMap])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_AMENITY_ASSESSMENTS, JSON.stringify(assessments))
    } catch (err) {
      console.error('Failed to save amenity assessments to localStorage', err)
    }
  }, [assessments])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_AMENITY_SAVED_IDS, JSON.stringify(savedIds))
    } catch (err) {
      console.error('Failed to save amenity savedIds to localStorage', err)
    }
  }, [savedIds])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ENGINEERED_ASSESSMENTS, JSON.stringify(engineeredAssessments))
    } catch (err) {
      console.error('Failed to save engineered assessments to localStorage', err)
    }
  }, [engineeredAssessments])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ENGINEERED_SAVED_IDS, JSON.stringify(savedEngineeredIds))
    } catch (err) {
      console.error('Failed to save engineered savedIds to localStorage', err)
    }
  }, [savedEngineeredIds])

  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isMagnifierActive, setIsMagnifierActive] = useState(false)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [showValidationAlert, setShowValidationAlert] = useState(false)
  const [infraValidationErrors, setInfraValidationErrors] = useState<string[]>([])
  const [infraValidationLabels, setInfraValidationLabels] = useState<Record<string, string>>({})
  const [showInfraValidationAlert, setShowInfraValidationAlert] = useState(false)
  const [lensState, setLensState] = useState({
    x: 0,
    y: 0,
    bgWidth: 0,
    bgHeight: 0,
    bgX: 0,
    bgY: 0,
    visible: false,
  })
  const modalImgRef = useRef<HTMLImageElement>(null)

  const selectedAsset = demoAssets.find((asset) => asset.id === selectedId) ?? demoAssets[0]
  const selectedType = assetTypes.find((type) => type.id === selectedAsset.type) ?? assetTypes[0]

  const selectedEngineeredAsset = defaultEngineeredAssets.find((asset) => asset.id === selectedEngineeredId) ?? defaultEngineeredAssets[0]
  const selectedEngineeredType = engineeredAssetTypes.find((type) => type.id === selectedEngineeredAsset.type) ?? engineeredAssetTypes[0]

  const currentEngineeredExamples = engineeredExamplesMap[selectedEngineeredAsset.id] ?? getInitialExamples(selectedEngineeredAsset)
  const safeEngineeredExampleIndex = Math.min(selectedEngineeredExampleIndex, Math.max(0, currentEngineeredExamples.length - 1))

  const activeEngineeredKey = getAssessmentKey(selectedEngineeredAsset.id, safeEngineeredExampleIndex, currentEngineeredExamples.length)
  const currentEngineeredAssessment =
    engineeredAssessments[activeEngineeredKey] ??
    (safeEngineeredExampleIndex === 0 ? (engineeredAssessments[selectedEngineeredAsset.id] ?? {}) : {})
  const isCurrentEngineeredSaved =
    savedEngineeredIds.includes(activeEngineeredKey) ||
    (safeEngineeredExampleIndex === 0 && savedEngineeredIds.includes(selectedEngineeredAsset.id))

  const activeEngineeredExample = currentEngineeredExamples[safeEngineeredExampleIndex] ?? currentEngineeredExamples[0]
  const activeEngineeredPhotoUrl = activeEngineeredExample?.photo || ''
  const activeEngineeredDescription = activeEngineeredExample?.description ?? ''
  const hasEngineeredPhoto = Boolean(activeEngineeredPhotoUrl)

  const currentExamples = amenityExamplesMap[selectedAsset.id] ?? getInitialExamples(selectedAsset)
  const safeExampleIndex = Math.min(selectedExampleIndex, Math.max(0, currentExamples.length - 1))

  const activeKey = getAssessmentKey(selectedAsset.id, safeExampleIndex, currentExamples.length)
  const assetAssessment = assessments[activeKey] ?? (safeExampleIndex === 0 ? (assessments[selectedAsset.id] ?? {}) : {})
  const isCurrentSaved = savedIds.includes(activeKey) || (safeExampleIndex === 0 && savedIds.includes(selectedAsset.id))

  const activeExample = currentExamples[safeExampleIndex] ?? currentExamples[0]
  const activePhotoUrl = activeExample?.photo || ''
  const activeDescription = activeExample?.description ?? ''
  const hasPhoto = Boolean(activePhotoUrl)
  const componentDefinitions = smartFormComponents[selectedAsset.type]

  const modalAssetId = activeLayer === 'amenity' ? selectedAsset.id : selectedEngineeredAsset.id
  const modalAssetName = activeLayer === 'amenity'
    ? (activeExample?.title ? `${selectedAsset.name} (${activeExample.title})` : selectedAsset.name)
    : (activeEngineeredExample?.title ? `${selectedEngineeredAsset.name} (${activeEngineeredExample.title})` : selectedEngineeredAsset.name)
  const modalPhotoUrl = activeLayer === 'amenity' ? activePhotoUrl : activeEngineeredPhotoUrl
  const modalDescription = activeLayer === 'amenity' ? activeDescription : activeEngineeredDescription

  const savedEntries = savedIds.map((key) => {
    const { assetId, exampleIndex } = parseAssessmentKey(key)
    const asset = demoAssets.find((a) => a.id === assetId)
    if (!asset) return null
    const typeInfo = assetTypes.find((t) => t.id === asset.type) ?? assetTypes[0]
    const examples = amenityExamplesMap[asset.id] ?? getInitialExamples(asset)
    const example = examples[exampleIndex] ?? examples[0]
    const photoUrl = example?.photo || asset.examplePhoto || ''
    const exampleTitle = examples.length > 1 ? (example?.title || `Example ${exampleIndex + 1}`) : (example?.title ?? '')
    const assessmentData = assessments[key] ?? (exampleIndex === 0 ? (assessments[asset.id] ?? {}) : {})
    const entries = Object.entries(assessmentData).filter(
      ([, val]) => val !== undefined && val !== null && String(val).trim() !== ''
    )
    return {
      key,
      asset,
      typeInfo,
      exampleIndex,
      example,
      photoUrl,
      exampleTitle,
      entries,
    }
  }).filter((item): item is NonNullable<typeof item> => item !== null)

  const filteredSavedEntries = savedEntries.filter((item) => {
    if (!inventorySearch.trim()) return true
    const q = inventorySearch.toLowerCase().trim()
    return (
      item.asset.id.toLowerCase().includes(q) ||
      item.asset.name.toLowerCase().includes(q) ||
      item.exampleTitle.toLowerCase().includes(q) ||
      item.typeInfo.label.toLowerCase().includes(q) ||
      item.entries.some(([k, v]) => k.toLowerCase().includes(q) || String(v).toLowerCase().includes(q))
    )
  })

  const savedEngineeredEntries = savedEngineeredIds.map((key) => {
    const { assetId, exampleIndex } = parseAssessmentKey(key)
    const asset = defaultEngineeredAssets.find((a) => a.id === assetId)
    if (!asset) return null
    const typeInfo = engineeredAssetTypes.find((t) => t.id === asset.type) ?? engineeredAssetTypes[0]
    const examples = engineeredExamplesMap[asset.id] ?? getInitialExamples(asset)
    const example = examples[exampleIndex] ?? examples[0]
    const photoUrl = example?.photo || asset.examplePhoto || ''
    const exampleTitle = examples.length > 1 ? (example?.title || `Example ${exampleIndex + 1}`) : (example?.title ?? '')
    const assessmentData = engineeredAssessments[key] ?? (exampleIndex === 0 ? (engineeredAssessments[asset.id] ?? {}) : {})
    const entries = Object.entries(assessmentData).filter(
      ([, val]) => val !== undefined && val !== null && String(val).trim() !== ''
    )
    return { key, asset, typeInfo, exampleIndex, photoUrl, exampleTitle, entries }
  }).filter((item): item is NonNullable<typeof item> => item !== null)

  const isAttachedUtility = selectedAsset.type === 'utilityPoint' && assetAssessment['Is Attached to building?'] === 'Yes'
  const showAnyDistress = !assetsWithoutAnyDistress.includes(selectedAsset.type) && !isAttachedUtility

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
  const secondaryAttributeLabels = componentDistressSections
    ? new Set(componentDistressSections.slice(1).flatMap(({ attributeLabels }) => attributeLabels))
    : null

  function renderDistressFields(fields: AssessmentField[]) {
    const orderForField = (field: AssessmentField) => {
      const distressLabel = field.label.split(':').pop()?.trim() ?? field.label
      if (selectedAsset.type === 'light') return lightDistressOrder.indexOf(distressLabel)
      if (selectedAsset.type === 'sportsFixture' && field.label.startsWith('Auxiliary:')) {
        return poleSportsDistressOrder.indexOf(distressLabel)
      }
      return getDistressOrder(field.label)
    }

    return [...fields].sort((first, second) => orderForField(first) - orderForField(second))
      .flatMap(({ label, options, kind, min, max, step }) => {
        const isOtherDistress = label.endsWith('Other Distress')
        const selectedValue = assetAssessment[label] ?? ''
        const descriptionKey = `${label} Description`

        const primaryField = (
          <label className="distress-field" key={label}>
            <span>{label}</span>
            {kind === 'text' ? (
              <input
                className="assessment-text-input"
                type="text"
                value={selectedValue}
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
                value={selectedValue}
                onChange={(event) => updateDistress(label, event.target.value)}
              />
            ) : (
              <span className="select-wrap">
                <select
                  value={selectedValue}
                  className={!selectedValue ? 'select--empty' : ''}
                  style={{ color: selectedValue ? '#20342f' : '#9aa79f' }}
                  onChange={(event) => {
                    const nextVal = event.target.value
                    updateDistress(label, nextVal)
                    if (isOtherDistress && nextVal === '') {
                      updateDistress(descriptionKey, '')
                    }
                  }}
                >
                  <option value="" style={{ color: '#9aa79f' }}>No value</option>
                  {(options ?? severityOptions).map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
                <SelectChevron />
              </span>
            )}
          </label>
        )

        if (isOtherDistress && selectedValue !== '') {
          return [
            primaryField,
            <label className="distress-field" key={descriptionKey}>
              <span>{descriptionKey}</span>
              <input
                className="assessment-text-input"
                type="text"
                value={assetAssessment[descriptionKey] ?? ''}
                onChange={(event) => updateDistress(descriptionKey, event.target.value)}
                placeholder="Describe observed distress"
              />
            </label>,
          ]
        }

        return [primaryField]
      })
  }

  function closeImageModal() {
    setIsImageModalOpen(false)
    setZoomLevel(1)
    setIsMagnifierActive(false)
    setLensState({ x: 0, y: 0, bgWidth: 0, bgHeight: 0, bgX: 0, bgY: 0, visible: false })
  }

  function closeExampleModal() {
    setExampleModalMode(null)
    setExampleFormTitle('')
    setExampleFormDescription('')
    setExampleFormPhoto('')
    setExampleFormError('')
    setExampleConfirmText('')
  }

  function triggerExampleAction(mode: Exclude<ExampleModalMode, null>) {
    if (!isExamplesUnlocked) return
    if (mode === 'add') openAddExampleModal()
    if (mode === 'edit') openEditExampleModal()
    if (mode === 'remove') openRemoveExampleModal()
  }

  function requestAdminViewToggle() {
    setPendingAdminView(!isExamplesUnlocked)
    setPasswordInput('')
    setPasswordError('')
  }

  function closeAdminPasswordPrompt() {
    if (isVerifyingPassword) return
    setPendingAdminView(null)
    setPasswordInput('')
    setPasswordError('')
  }

  async function handlePasswordSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (pendingAdminView === null) return
    setIsVerifyingPassword(true)
    setPasswordError('')
    try {
      const response = await fetch('/api/verify-examples-password', {
        method: 'POST',
        headers: { 'x-admin-password': passwordInput },
      })
      const result = await response.json().catch(() => ({})) as { error?: string }
      if (!response.ok) {
        setPasswordError(result.error || (response.status === 401 ? 'Incorrect password. Please try again.' : 'Unable to verify password.'))
        return
      }

      const shouldEnableAdminView = pendingAdminView
      setAdminPassword(shouldEnableAdminView ? passwordInput : '')
      setIsExamplesUnlocked(shouldEnableAdminView)
      setPendingAdminView(null)
      setPasswordInput('')

    } catch (error) {
      console.error('Failed to verify examples admin password:', error)
      setPasswordError('Unable to verify password. Please try again.')
    } finally {
      setIsVerifyingPassword(false)
    }
  }

  async function syncExamplesToGitHub(
    nextAmenityMap: Record<string, AssetExample[]>,
    nextEngineeredMap: Record<string, AssetExample[]>,
    newImage?: { fileName: string; base64Data: string }
  ) {
    setIsSyncingGitHub(true)
    try {
      const response = await fetch('/api/update-examples', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({
          examplesPayload: {
            amenity: nextAmenityMap,
            engineered: nextEngineeredMap,
          },
          newImage,
        }),
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'GitHub sync failed' }))
        throw new Error(err.error || 'GitHub sync failed')
      }
    } catch (err) {
      console.error('Failed to push example updates to GitHub:', err)
      alert(
        err instanceof Error
          ? `Saved in browser, but GitHub sync failed: ${err.message}`
          : 'Saved in browser, but GitHub sync failed.'
      )
    } finally {
      setIsSyncingGitHub(false)
    }
  }

  function openAddExampleModal() {
    setExampleModalMode('add')
    setExampleFormTitle('')
    setExampleFormDescription('')
    setExampleFormPhoto('')
    setExampleFormError('')
    setExampleConfirmText('')
  }

  function openEditExampleModal() {
    const targetExample = activeLayer === 'amenity' ? activeExample : activeEngineeredExample
    if (!targetExample) return
    setExampleModalMode('edit')
    setExampleFormTitle(targetExample.title ?? '')
    setExampleFormDescription(targetExample.description ?? '')
    setExampleFormPhoto(targetExample.photo ?? '')
    setExampleFormError('')
    setExampleConfirmText('')
  }

  function openRemoveExampleModal() {
    const targetList = activeLayer === 'amenity' ? currentExamples : currentEngineeredExamples
    if (targetList.length === 0) return
    setExampleModalMode('remove')
    setExampleFormError('')
    setExampleConfirmText('')
  }

  function handleExamplePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedImageTypes.includes(file.type)) {
      setExampleFormError('Choose a JPG, PNG, or WEBP image.')
      e.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setExampleFormError('Image files must be 2 MB or smaller.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setExampleFormPhoto(reader.result)
        setExampleFormError('')
      }
    }
    reader.onerror = () => setExampleFormError('Unable to read the selected image. Please try another file.')
    reader.readAsDataURL(file)
  }

  function shiftAssessmentKeysOnPrepend(
    assetId: string,
    records: Record<string, Record<string, string>>,
    saved: string[]
  ): { nextRecords: Record<string, Record<string, string>>; nextSaved: string[] } {
    const nextRecords: Record<string, Record<string, string>> = {}
    Object.entries(records).forEach(([k, val]) => {
      const parsed = parseAssessmentKey(k)
      if (parsed.assetId !== assetId) {
        nextRecords[k] = val
      } else {
        const newIdx = parsed.exampleIndex + 1
        nextRecords[`${assetId}__ex${newIdx}`] = val
      }
    })

    const nextSaved = saved.map((k) => {
      const parsed = parseAssessmentKey(k)
      if (parsed.assetId !== assetId) return k
      const newIdx = parsed.exampleIndex + 1
      return `${assetId}__ex${newIdx}`
    })

    return { nextRecords, nextSaved }
  }

  function shiftAssessmentKeysOnRemove(
    assetId: string,
    removedIndex: number,
    newCount: number,
    records: Record<string, Record<string, string>>,
    saved: string[]
  ): { nextRecords: Record<string, Record<string, string>>; nextSaved: string[] } {
    const nextRecords: Record<string, Record<string, string>> = {}
    Object.entries(records).forEach(([k, val]) => {
      const parsed = parseAssessmentKey(k)
      if (parsed.assetId !== assetId) {
        nextRecords[k] = val
      } else if (parsed.exampleIndex < removedIndex) {
        const newKey = getAssessmentKey(assetId, parsed.exampleIndex, newCount)
        nextRecords[newKey] = val
      } else if (parsed.exampleIndex > removedIndex) {
        const newIdx = parsed.exampleIndex - 1
        const newKey = getAssessmentKey(assetId, newIdx, newCount)
        nextRecords[newKey] = val
      }
    })

    const nextSaved: string[] = []
    saved.forEach((k) => {
      const parsed = parseAssessmentKey(k)
      if (parsed.assetId !== assetId) {
        nextSaved.push(k)
      } else if (parsed.exampleIndex < removedIndex) {
        nextSaved.push(getAssessmentKey(assetId, parsed.exampleIndex, newCount))
      } else if (parsed.exampleIndex > removedIndex) {
        nextSaved.push(getAssessmentKey(assetId, parsed.exampleIndex - 1, newCount))
      }
    })

    return { nextRecords, nextSaved }
  }

  async function handleSaveExampleModal(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (exampleModalMode === 'add') {
      if (!exampleFormTitle.trim() || !exampleFormPhoto.trim() || !exampleFormDescription.trim()) {
        setExampleFormError('Title, Photo, and Description are all mandatory fields.')
        return
      }

      const targetId = activeLayer === 'amenity' ? selectedAsset.id : selectedEngineeredAsset.id
      let storedPhotoUrl = exampleFormPhoto.trim()
      let newImagePayload: { fileName: string; base64Data: string } | undefined

      if (storedPhotoUrl.startsWith('data:image/')) {
        const mimeMatch = storedPhotoUrl.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,/)
        const ext = mimeMatch?.[1]?.replace('jpeg', 'jpg') || 'jpg'
        const fileName = `${targetId}-custom-${Date.now()}.${ext}`
        newImagePayload = { fileName, base64Data: storedPhotoUrl }
        storedPhotoUrl = `/assets/examples/${fileName}`
      }

      const newExample: AssetExample = {
        id: `custom-${Date.now()}`,
        title: exampleFormTitle.trim(),
        photo: storedPhotoUrl,
        description: exampleFormDescription.trim(),
      }

      if (activeLayer === 'amenity') {
        const existing = amenityExamplesMap[selectedAsset.id] ?? getInitialExamples(selectedAsset)
        // Descending order: prepend new example at index 0
        const updatedList = [newExample, ...existing]
        const nextAmenityMap = { ...amenityExamplesMap, [selectedAsset.id]: updatedList }
        setAmenityExamplesMap(nextAmenityMap)

        const shifted = shiftAssessmentKeysOnPrepend(selectedAsset.id, assessments, savedIds)
        setAssessments(shifted.nextRecords)
        setSavedIds(shifted.nextSaved)
        setSelectedExampleIndex(0)
        closeExampleModal()
        await syncExamplesToGitHub(nextAmenityMap, engineeredExamplesMap, newImagePayload)
      } else {
        const existing = engineeredExamplesMap[selectedEngineeredAsset.id] ?? getInitialExamples(selectedEngineeredAsset)
        // Descending order: prepend new example at index 0
        const updatedList = [newExample, ...existing]
        const nextEngineeredMap = { ...engineeredExamplesMap, [selectedEngineeredAsset.id]: updatedList }
        setEngineeredExamplesMap(nextEngineeredMap)

        const shifted = shiftAssessmentKeysOnPrepend(
          selectedEngineeredAsset.id,
          engineeredAssessments,
          savedEngineeredIds
        )
        setEngineeredAssessments(shifted.nextRecords)
        setSavedEngineeredIds(shifted.nextSaved)
        setSelectedEngineeredExampleIndex(0)
        closeExampleModal()
        await syncExamplesToGitHub(amenityExamplesMap, nextEngineeredMap, newImagePayload)
      }
      return
    }

    if (exampleModalMode === 'edit') {
      if (!exampleFormTitle.trim() || !exampleFormPhoto.trim() || !exampleFormDescription.trim()) {
        setExampleFormError('Title, Photo, and Description are all mandatory fields.')
        return
      }
      if (exampleConfirmText.trim() !== 'Confirm') {
        setExampleFormError('Please type "Confirm" in the confirmation box to save your changes.')
        return
      }

      const targetId = activeLayer === 'amenity' ? selectedAsset.id : selectedEngineeredAsset.id
      let storedPhotoUrl = exampleFormPhoto.trim()
      let newImagePayload: { fileName: string; base64Data: string } | undefined

      if (storedPhotoUrl.startsWith('data:image/')) {
        const mimeMatch = storedPhotoUrl.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,/)
        const ext = mimeMatch?.[1]?.replace('jpeg', 'jpg') || 'jpg'
        const fileName = `${targetId}-custom-${Date.now()}.${ext}`
        newImagePayload = { fileName, base64Data: storedPhotoUrl }
        storedPhotoUrl = `/assets/examples/${fileName}`
      }

      if (activeLayer === 'amenity') {
        const existing = amenityExamplesMap[selectedAsset.id] ?? getInitialExamples(selectedAsset)
        const updatedList = existing.map((item, idx) =>
          idx === safeExampleIndex
            ? {
                ...item,
                title: exampleFormTitle.trim(),
                photo: storedPhotoUrl,
                description: exampleFormDescription.trim(),
              }
            : item
        )
        const nextAmenityMap = { ...amenityExamplesMap, [selectedAsset.id]: updatedList }
        setAmenityExamplesMap(nextAmenityMap)
        closeExampleModal()
        await syncExamplesToGitHub(nextAmenityMap, engineeredExamplesMap, newImagePayload)
      } else {
        const existing = engineeredExamplesMap[selectedEngineeredAsset.id] ?? getInitialExamples(selectedEngineeredAsset)
        const updatedList = existing.map((item, idx) =>
          idx === safeEngineeredExampleIndex
            ? {
                ...item,
                title: exampleFormTitle.trim(),
                photo: storedPhotoUrl,
                description: exampleFormDescription.trim(),
              }
            : item
        )
        const nextEngineeredMap = { ...engineeredExamplesMap, [selectedEngineeredAsset.id]: updatedList }
        setEngineeredExamplesMap(nextEngineeredMap)
        closeExampleModal()
        await syncExamplesToGitHub(amenityExamplesMap, nextEngineeredMap, newImagePayload)
      }
      return
    }

    if (exampleModalMode === 'remove') {
      if (exampleConfirmText.trim() !== 'Confirm') {
        setExampleFormError('Please type "Confirm" in the confirmation box to remove this example.')
        return
      }

      if (activeLayer === 'amenity') {
        const existing = amenityExamplesMap[selectedAsset.id] ?? getInitialExamples(selectedAsset)
        const updatedList = existing.filter((_, idx) => idx !== safeExampleIndex)
        const nextAmenityMap = { ...amenityExamplesMap, [selectedAsset.id]: updatedList }
        setAmenityExamplesMap(nextAmenityMap)

        const shifted = shiftAssessmentKeysOnRemove(
          selectedAsset.id,
          safeExampleIndex,
          updatedList.length,
          assessments,
          savedIds
        )
        setAssessments(shifted.nextRecords)
        setSavedIds(shifted.nextSaved)
        setSelectedExampleIndex(Math.max(0, safeExampleIndex - 1))
        closeExampleModal()
        await syncExamplesToGitHub(nextAmenityMap, engineeredExamplesMap)
      } else {
        const existing = engineeredExamplesMap[selectedEngineeredAsset.id] ?? getInitialExamples(selectedEngineeredAsset)
        const updatedList = existing.filter((_, idx) => idx !== safeEngineeredExampleIndex)
        const nextEngineeredMap = { ...engineeredExamplesMap, [selectedEngineeredAsset.id]: updatedList }
        setEngineeredExamplesMap(nextEngineeredMap)

        const shifted = shiftAssessmentKeysOnRemove(
          selectedEngineeredAsset.id,
          safeEngineeredExampleIndex,
          updatedList.length,
          engineeredAssessments,
          savedEngineeredIds
        )
        setEngineeredAssessments(shifted.nextRecords)
        setSavedEngineeredIds(shifted.nextSaved)
        setSelectedEngineeredExampleIndex(Math.max(0, safeEngineeredExampleIndex - 1))
        closeExampleModal()
        await syncExamplesToGitHub(amenityExamplesMap, nextEngineeredMap)
      }
    }
  }

  function handleMagnifierMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isMagnifierActive) return
    const img = modalImgRef.current
    if (!img) return
    const rect = img.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    if (mouseX < 0 || mouseX > rect.width || mouseY < 0 || mouseY > rect.height) {
      setLensState((prev) => ({ ...prev, visible: false }))
      return
    }

    const R = 90
    const M = 2.5
    const bgWidth = rect.width * M
    const bgHeight = rect.height * M
    const bgX = -(mouseX * M - R)
    const bgY = -(mouseY * M - R)

    setLensState({
      x: mouseX - R,
      y: mouseY - R,
      bgWidth,
      bgHeight,
      bgX,
      bgY,
      visible: true,
    })
  }

  function handleMagnifierLeave() {
    setLensState((prev) => ({ ...prev, visible: false }))
  }

  function chooseAsset(asset: Asset, exampleIndex = 0) {
    setActiveLayer('amenity')
    setSelectedId(asset.id)
    setSelectedExampleIndex(exampleIndex)
    setValidationErrors([])
    setShowValidationAlert(false)
    setIsPanelOpen(true)
    closeImageModal()
  }

  function chooseEngineeredAsset(asset: EngineeredLineAsset, exampleIndex = 0) {
    setActiveLayer('engineered')
    setSelectedEngineeredId(asset.id)
    setSelectedEngineeredExampleIndex(exampleIndex)
    setInfraValidationErrors([])
    setInfraValidationLabels({})
    setShowInfraValidationAlert(false)
    setIsPanelOpen(true)
    closeImageModal()
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (pendingAdminView !== null && !isVerifyingPassword) {
          setPendingAdminView(null)
          setPasswordInput('')
          setPasswordError('')
        }
        if (exampleModalMode) closeExampleModal()
        if (isImageModalOpen) closeImageModal()
        if (isInventoryOpen) setIsInventoryOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pendingAdminView, isVerifyingPassword, exampleModalMode, isImageModalOpen, isInventoryOpen])

  function updateDistress(name: string, value: string) {
    const currentKey = getAssessmentKey(selectedAsset.id, safeExampleIndex, currentExamples.length)
    setAssessments((current) => ({
      ...current,
      [currentKey]: { ...(current[currentKey] ?? (safeExampleIndex === 0 ? current[selectedAsset.id] : {})), [name]: value },
    }))
    setSavedIds((current) => current.filter((id) => id !== currentKey && (safeExampleIndex !== 0 || id !== selectedAsset.id)))
    if (validationErrors.includes(name) && value.trim() !== '') {
      setValidationErrors((prev) => prev.filter((k) => k !== name))
    }
  }

  function updateEngineeredField(name: string, value: string) {
    const currentKey = getAssessmentKey(selectedEngineeredAsset.id, safeEngineeredExampleIndex, currentEngineeredExamples.length)
    setEngineeredAssessments((current) => ({
      ...current,
      [currentKey]: {
        ...(current[currentKey] ?? (safeEngineeredExampleIndex === 0 ? current[selectedEngineeredAsset.id] : {})),
        [name]: value,
      },
    }))
    setSavedEngineeredIds((current) =>
      current.filter((id) => id !== currentKey && (safeEngineeredExampleIndex !== 0 || id !== selectedEngineeredAsset.id))
    )
    if (infraValidationErrors.includes(name) && value.trim() !== '') {
      setInfraValidationErrors((prev) => prev.filter((k) => k !== name))
    }
  }

  function saveAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const currentKey = getAssessmentKey(selectedAsset.id, safeExampleIndex, currentExamples.length)
    const currentAssessment = assessments[currentKey] ?? (safeExampleIndex === 0 ? (assessments[selectedAsset.id] ?? {}) : {})
    const missing = getMissingMandatoryFields(selectedAsset, currentAssessment, secondaryAttributeLabels)

    if (missing.length > 0) {
      setValidationErrors(missing.map((m) => m.key))
      setShowValidationAlert(true)
      return
    }

    setValidationErrors([])
    setShowValidationAlert(false)
    setSavedIds((current) => [currentKey, ...current.filter((id) => id !== currentKey)])
  }

  function saveEngineeredAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const currentKey = getAssessmentKey(selectedEngineeredAsset.id, safeEngineeredExampleIndex, currentEngineeredExamples.length)
    const missing = getMissingInfraMandatoryFields(selectedEngineeredAsset.type, currentEngineeredAssessment)
    if (missing.length > 0) {
      const labelMap: Record<string, string> = {}
      missing.forEach((m) => {
        labelMap[m.key] = m.label
      })
      setInfraValidationErrors(missing.map((m) => m.key))
      setInfraValidationLabels(labelMap)
      setShowInfraValidationAlert(true)
      return
    }

    setInfraValidationErrors([])
    setInfraValidationLabels({})
    setShowInfraValidationAlert(false)
    setSavedEngineeredIds((current) => [
      currentKey,
      ...current.filter((id) => id !== currentKey),
    ])
  }

  const editingTargetExample = activeLayer === 'amenity' ? activeExample : activeEngineeredExample

  return (
    <main className="map-app" aria-label="osamdle">
      <section className="map-workspace" aria-label="Asset assessment map">
        <div className="map-stage">
          <div className="map-zoom">
            {activeLayer === 'amenity' ? (
              <>
                <MapAssetGeometries
                  selectedAsset={selectedAsset}
                  onSelect={chooseAsset}
                  savedIds={savedIds}
                  assessments={assessments}
                  customExamplesMap={amenityExamplesMap}
                />
                {pinAssets.map((asset) => {
                  const type = assetTypes.find((item) => item.id === asset.type) ?? assetTypes[0]
                  const isSelected = asset.id === selectedAsset.id
                  const isSaved = savedIds.some((k) => parseAssessmentKey(k).assetId === asset.id)
                  const isCompleted = isAssetFullyAssessed(asset, savedIds, assessments, amenityExamplesMap)
                  return (
                    <button
                      className={`map-pin map-pin--${asset.type}${isSelected ? ' map-pin--selected' : ''}${isSaved ? ' map-pin--saved' : ''}${isCompleted ? ' map-pin--completed' : ''}`}
                      key={asset.id}
                      type="button"
                      style={{
                        left: `${asset.x}%`,
                        top: `${asset.y}%`,
                        '--pin-color': isCompleted ? '#808a84' : type.color,
                        '--pin-icon-scale': pinIconScales[asset.type] ?? 1.22,
                      } as CSSProperties}
                      onClick={() => chooseAsset(asset)}
                      aria-label={`${asset.id}, ${asset.name}${isCompleted ? ', assessment completed' : isSaved ? ', assessment saved' : ''}`}
                      aria-pressed={isSelected}
                      title={`${asset.id} · ${asset.name}${isCompleted ? ' (Completed)' : ''}`}
                    >
                      <img className="pin-icon" src={type.icon} alt="" draggable={false} />
                      {isSaved && <span className="pin-check" aria-hidden="true">✓</span>}
                    </button>
                  )
                })}
              </>
            ) : (
              <EngineeredMapGeometries
                selectedId={selectedEngineeredAsset.id}
                onSelect={chooseEngineeredAsset}
                savedIds={savedEngineeredIds}
                assessments={engineeredAssessments}
                customExamplesMap={engineeredExamplesMap}
              />
            )}
          </div>

          <div className={`map-attribution${isPanelOpen ? ' map-attribution--panel-open' : ''}`}>
            OSAMdle 2027 {isSyncingGitHub ? '· Syncing to GitHub...' : ''}
          </div>
        </div>

        <button
          className={`admin-view-toggle${isExamplesUnlocked ? ' admin-view-toggle--active' : ''}`}
          type="button"
          onClick={requestAdminViewToggle}
          aria-pressed={isExamplesUnlocked}
          title={isExamplesUnlocked ? 'Verify password to turn Admin View off' : 'Verify password to turn Admin View on'}
        >
          <span>Admin View</span>
          <span className="admin-view-status">{isExamplesUnlocked ? 'On' : 'Off'}</span>
        </button>

        {/* Top-Right Inventory Button */}
        <button
          className="inventory-toggle-btn"
          type="button"
          onClick={() => {
            setInventoryModalLayer(activeLayer)
            setIsInventoryOpen(true)
          }}
          aria-label="Open Inventory List"
          title={`Open saved ${activeLayer === 'amenity' ? 'amenity' : 'infrastructure'} asset inventory list`}
        >
          <span className="inventory-toggle-icon" aria-hidden="true">📋</span>
          <span>Inventory List</span>
          {(activeLayer === 'amenity' ? savedIds.length : savedEngineeredIds.length) > 0 && (
            <span className="inventory-toggle-badge">
              {activeLayer === 'amenity' ? savedIds.length : savedEngineeredIds.length}
            </span>
          )}
        </button>

        {/* Bottom-Right Layer Switcher */}
        <div className="layer-switcher" role="radiogroup" aria-label="Asset Layers">
          <button
            type="button"
            role="radio"
            aria-checked={activeLayer === 'amenity'}
            className={`layer-switch-btn${activeLayer === 'amenity' ? ' layer-switch-btn--active' : ''}`}
            onClick={() => setActiveLayer('amenity')}
            title="Show Amenity layer (benches, signs, bike racks, bleachers, etc.)"
          >
            <span className="layer-switch-icon" aria-hidden="true">🌳</span>
            <span>Amenity</span>
            <span className="layer-switch-count">{demoAssets.length}</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={activeLayer === 'engineered'}
            className={`layer-switch-btn${activeLayer === 'engineered' ? ' layer-switch-btn--active' : ''}`}
            onClick={() => setActiveLayer('engineered')}
            title="Show Infrastructure layer: Bridges/Boardwalks, Curb/Curb & Gutter, Decks/Raised Platforms, Open Space Structures, Pads, Retaining Structures, Roads, Stairs, Trails"
          >
            <span className="layer-switch-icon" aria-hidden="true">🏗️</span>
            <span>Infrastructure</span>
            <span className="layer-switch-count">{defaultEngineeredAssets.length}</span>
          </button>
        </div>

        <aside
          className={`assessment-panel${isPanelOpen ? '' : ' assessment-panel--collapsed'}`}
          aria-label={activeLayer === 'amenity' ? `Assessment for ${selectedAsset.name}` : `Assessment for ${selectedEngineeredAsset.name}`}
          aria-hidden={!isPanelOpen}
          inert={!isPanelOpen}
        >
          <div className="panel-scroll">
            <div className="panel-header">
              <div className="asset-identity">
                <span
                  className="asset-type-icon"
                  style={{ '--pin-color': activeLayer === 'amenity' ? selectedType.color : selectedEngineeredType.color } as CSSProperties}
                >
                  {activeLayer === 'amenity' ? selectedType.short : selectedEngineeredType.short}
                </span>
                <div>
                  <p>{activeLayer === 'amenity' ? selectedType.label.toUpperCase() : selectedEngineeredType.label.toUpperCase()}</p>
                  <strong>{activeLayer === 'amenity' ? selectedAsset.id : selectedEngineeredAsset.id}</strong>
                </div>
              </div>

              <button
                type="button"
                className="close-panel"
                aria-label="Hide assessment panel"
                title="Close assessment panel"
                onClick={() => setIsPanelOpen(false)}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M2 2L12 12M12 2L2 12" />
                </svg>
              </button>
            </div>

            {activeLayer === 'engineered' ? (
              <>
                <div className="coordinates">
                  <span aria-hidden="true">⌖</span>
                  <span>{selectedEngineeredAsset.coordinates}</span>
                  <span className="location-label">SAMPLE LOCATION</span>
                </div>

                {/* Infrastructure Example Tabs + Add/Edit/Remove Bar */}
                <div className="example-tabs-bar">
                  <div className="example-tabs-row">
                    {isExamplesUnlocked && (
                      <button
                        type="button"
                        className="example-add-btn"
                        onClick={() => triggerExampleAction('add')}
                        title="Add new example"
                        aria-label="Add new example"
                      >
                        +
                      </button>
                    )}
                    <div className="example-tabs" role="tablist" aria-label="Infrastructure training examples">
                      {currentEngineeredExamples.map((example, idx) => (
                        <button
                          key={example.id ?? idx}
                          type="button"
                          role="tab"
                          aria-selected={safeEngineeredExampleIndex === idx}
                          className={`example-tab${safeEngineeredExampleIndex === idx ? ' example-tab--active' : ''}`}
                          onClick={() => {
                            setSelectedEngineeredExampleIndex(idx)
                            setInfraValidationErrors([])
                            setInfraValidationLabels({})
                            setShowInfraValidationAlert(false)
                          }}
                        >
                          {example.title || `Example ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                  {isExamplesUnlocked && currentEngineeredExamples.length > 0 && (
                    <div className="example-manage-actions">
                      <button
                        type="button"
                        className="example-manage-btn"
                        onClick={() => triggerExampleAction('edit')}
                        title="Edit active example"
                      >
                        ✎ Edit
                      </button>
                      <button
                        type="button"
                        className="example-manage-btn example-manage-btn--danger"
                        onClick={() => triggerExampleAction('remove')}
                        title="Remove active example"
                      >
                        🗑 Remove
                      </button>
                    </div>
                  )}
                </div>

                {currentEngineeredExamples.length === 0 ? (
                  <div
                    className={`empty-examples-placeholder${isExamplesUnlocked ? ' empty-examples-placeholder--interactive' : ''}`}
                    onClick={isExamplesUnlocked ? () => triggerExampleAction('add') : undefined}
                    role={isExamplesUnlocked ? 'button' : undefined}
                    tabIndex={isExamplesUnlocked ? 0 : undefined}
                    onKeyDown={isExamplesUnlocked ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        triggerExampleAction('add')
                      }
                    } : undefined}
                  >
                    <strong>{isExamplesUnlocked ? 'Add new example!' : 'No examples yet. Enable Admin View to add one.'}</strong>
                  </div>
                ) : (
                  <>
                    <div
                      className={`asset-image-wrap${hasEngineeredPhoto ? ' asset-image-wrap--clickable' : ''}`}
                      onClick={() => hasEngineeredPhoto && setIsImageModalOpen(true)}
                      role={hasEngineeredPhoto ? 'button' : undefined}
                      tabIndex={hasEngineeredPhoto ? 0 : undefined}
                      aria-label={hasEngineeredPhoto ? `Enlarge inspection photo for ${selectedEngineeredAsset.name}` : undefined}
                      onKeyDown={(event) => {
                        if (hasEngineeredPhoto && (event.key === 'Enter' || event.key === ' ')) {
                          event.preventDefault()
                          setIsImageModalOpen(true)
                        }
                      }}
                    >
                      {activeEngineeredPhotoUrl ? (
                        <img
                          className="uploaded-photo"
                          src={activeEngineeredPhotoUrl}
                          alt={
                            activeEngineeredExample?.title
                              ? `${selectedEngineeredAsset.name} inspection scenario (${activeEngineeredExample.title})`
                              : `${selectedEngineeredAsset.name} inspection scenario`
                          }
                        />
                      ) : (
                        <img
                          className="asset-illustration"
                          src={selectedEngineeredType.icon}
                          alt={`${selectedEngineeredType.label} icon`}
                        />
                      )}
                      <span className="image-tag">
                        {activeEngineeredPhotoUrl
                          ? (activeEngineeredExample?.title ? activeEngineeredExample.title.toUpperCase() : 'EXAMPLE PHOTO')
                          : 'SAMPLE IMAGE'}
                      </span>
                      {hasEngineeredPhoto && (
                        <span className="zoom-hint-badge" aria-hidden="true">
                          🔍 Click to expand
                        </span>
                      )}
                    </div>
                    <p className="image-caption">
                      {activeEngineeredPhotoUrl
                        ? `${selectedEngineeredAsset.name}${activeEngineeredExample?.title ? ` (${activeEngineeredExample.title})` : ''} · Click photo to enlarge & inspect`
                        : `${selectedEngineeredAsset.name} · illustrative preview`}
                    </p>

                    {activeEngineeredDescription && (
                      <div className="asset-inspection-note">
                        <div className="inspection-note-header">
                          <span className="inspection-note-icon" aria-hidden="true">📋</span>
                          <strong>Field Observation / Physical Inspection</strong>
                        </div>
                        <p className="inspection-note-body">{activeEngineeredDescription}</p>
                      </div>
                    )}
                  </>
                )}

                <InfrastructureForm
                  assetId={activeEngineeredKey}
                  assetType={selectedEngineeredAsset.type}
                  assessment={currentEngineeredAssessment}
                  onChange={updateEngineeredField}
                  onSubmit={saveEngineeredAssessment}
                  isSaved={isCurrentEngineeredSaved}
                  validationErrors={infraValidationErrors}
                  validationLabels={infraValidationLabels}
                  showValidationAlert={showInfraValidationAlert}
                  assetPresenceOptions={assetPresenceOptions}
                  safetyHazardOptions={safetyHazardOptions}
                  graffitiOptions={graffitiOptions}
                />
              </>
            ) : (
              <>

            <div className="coordinates">
              <span aria-hidden="true">⌖</span>
              <span>{selectedAsset.coordinates}</span>
              <span className="location-label">SAMPLE LOCATION</span>
            </div>

            {/* Amenity Example Tabs + Add/Edit/Remove Bar */}
            <div className="example-tabs-bar">
              <div className="example-tabs-row">
                {isExamplesUnlocked && (
                  <button
                    type="button"
                    className="example-add-btn"
                    onClick={() => triggerExampleAction('add')}
                    title="Add new example"
                    aria-label="Add new example"
                  >
                    +
                  </button>
                )}
                <div className="example-tabs" role="tablist" aria-label="Asset training examples">
                  {currentExamples.map((example, idx) => (
                    <button
                      key={example.id ?? idx}
                      type="button"
                      role="tab"
                      aria-selected={safeExampleIndex === idx}
                      className={`example-tab${safeExampleIndex === idx ? ' example-tab--active' : ''}`}
                      onClick={() => {
                        setSelectedExampleIndex(idx)
                        setValidationErrors([])
                        setShowValidationAlert(false)
                      }}
                    >
                      {example.title || `Example ${idx + 1}`}
                    </button>
                  ))}
                </div>
              </div>
              {isExamplesUnlocked && currentExamples.length > 0 && (
                <div className="example-manage-actions">
                  <button
                    type="button"
                    className="example-manage-btn"
                    onClick={() => triggerExampleAction('edit')}
                    title="Edit active example"
                  >
                    ✎ Edit
                  </button>
                  <button
                    type="button"
                    className="example-manage-btn example-manage-btn--danger"
                    onClick={() => triggerExampleAction('remove')}
                    title="Remove active example"
                  >
                    🗑 Remove
                  </button>
                </div>
              )}
            </div>

            {currentExamples.length === 0 ? (
              <div
                className={`empty-examples-placeholder${isExamplesUnlocked ? ' empty-examples-placeholder--interactive' : ''}`}
                onClick={isExamplesUnlocked ? () => triggerExampleAction('add') : undefined}
                role={isExamplesUnlocked ? 'button' : undefined}
                tabIndex={isExamplesUnlocked ? 0 : undefined}
                onKeyDown={isExamplesUnlocked ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    triggerExampleAction('add')
                  }
                } : undefined}
              >
                <strong>{isExamplesUnlocked ? 'Add new example!' : 'No examples yet. Enable Admin View to add one.'}</strong>
              </div>
            ) : (
              <>
                <div
                  className={`asset-image-wrap${hasPhoto ? ' asset-image-wrap--clickable' : ''}`}
                  onClick={() => hasPhoto && setIsImageModalOpen(true)}
                  role={hasPhoto ? 'button' : undefined}
                  tabIndex={hasPhoto ? 0 : undefined}
                  aria-label={hasPhoto ? `Enlarge inspection photo for ${selectedAsset.name}` : undefined}
                  onKeyDown={(event) => {
                    if (hasPhoto && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault()
                      setIsImageModalOpen(true)
                    }
                  }}
                >
                  {activePhotoUrl ? (
                    <img
                      className="uploaded-photo"
                      src={activePhotoUrl}
                      alt={
                        activeExample?.title
                          ? `${selectedAsset.name} inspection scenario (${activeExample.title})`
                          : `${selectedAsset.name} inspection scenario`
                      }
                    />
                  ) : (
                    <img
                      className="asset-illustration"
                      src={selectedType.icon}
                      alt={`${selectedType.label} icon`}
                    />
                  )}
                  <span className="image-tag">
                    {activePhotoUrl
                      ? (activeExample?.title ? activeExample.title.toUpperCase() : 'EXAMPLE PHOTO')
                      : 'SAMPLE IMAGE'}
                  </span>
                  {hasPhoto && (
                    <span className="zoom-hint-badge" aria-hidden="true">
                      🔍 Click to expand
                    </span>
                  )}
                </div>
                <p className="image-caption">
                  {activePhotoUrl
                    ? `${selectedAsset.name}${activeExample?.title ? ` (${activeExample.title})` : ''} · Click photo to enlarge & inspect`
                    : `${selectedAsset.name} · illustrative preview`}
                </p>

                {activeDescription && (
                  <div className="asset-inspection-note">
                    <div className="inspection-note-header">
                      <span className="inspection-note-icon" aria-hidden="true">📋</span>
                      <strong>Field Observation / Physical Inspection</strong>
                    </div>
                    <p className="inspection-note-body">{activeDescription}</p>
                  </div>
                )}
              </>
            )}

            <form className="assessment-form" onSubmit={saveAssessment}>
              <div className="section-heading">
                <div><p className="section-eyebrow">CONDITION REVIEW</p><h1>Asset assessment</h1></div>
                <span className="demo-badge">DEMO</span>
              </div>
              <p className="form-helper">Record asset presence, primary characteristics, safety hazards, graffiti, and field notes.</p>

              <div className="distress-fields">
                <label className="distress-field">
                  <span>
                    Asset Present
                    <span className="required-asterisk">*</span>
                  </span>
                  <span className={`select-wrap${validationErrors.includes('Asset Present') ? ' select-wrap--error' : ''}`}>
                    <select
                      value={assetAssessment['Asset Present'] ?? ''}
                      onChange={(event) => updateDistress('Asset Present', event.target.value)}
                      className={!assetAssessment['Asset Present'] ? 'select--empty' : ''}
                      style={{ color: assetAssessment['Asset Present'] ? '#20342f' : '#9aa79f' }}
                    >
                      <option value="" style={{ color: '#9aa79f' }}>No value</option>
                      {assetPresenceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                    <SelectChevron />
                  </span>
                  {validationErrors.includes('Asset Present') && <span className="field-error-text">Required</span>}
                </label>
              </div>

              {assetAssessment['Asset Present'] === 'Yes' && (
                <>
                  {selectedAsset.type === 'table' && (
                    <section className="assessment-section component-section">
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
                              isRequired={isFieldMandatory('table', field.label)}
                              hasError={validationErrors.includes(field.label)}
                            />
                          ))}
                      </div>
                    </section>
                  )}
                  {componentDistressSections ? (
                    <>
                      {componentDistressSections.map((component, index) => {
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
                            ? !secondaryAttributeLabels?.has(label)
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
                        const componentHeading = `${index === 0 ? 'Primary' : 'Secondary'} Characteristics (${component.label})`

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
                                  isRequired={isFieldMandatory(selectedAsset.type, field.label)}
                                  hasError={validationErrors.includes(field.label)}
                                />
                              ))}
                              {!(selectedAsset.type === 'light' && component.id === 'post') && (
                                <AnyDistressField
                                  value={assetAssessment[anyDistressKey] ?? ''}
                                  onChange={(value) => updateDistress(anyDistressKey, value)}
                                  isRequired={isFieldMandatory(selectedAsset.type, anyDistressKey)}
                                  hasError={validationErrors.includes(anyDistressKey)}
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
                                  isRequired={isFieldMandatory('sign', field.label)}
                                  hasError={validationErrors.includes(field.label)}
                                />
                              ))}
                          </div>
                        </section>
                      )}
                    </>
                  ) : (
                    <>
                      {selectedAsset.type === 'fenceLine' ? (
                        <>
                          <section className="assessment-section component-section">
                            <h2>Primary Characteristics (Post)</h2>
                            <div className="distress-fields">
                              {assetAttributesByType.fenceLine
                                .filter(({ label }) => ['POST_MATERIAL', 'NUMBER_OF_POSTS', 'HEIGHT', 'COLOUR'].includes(label))
                                .map((field) => (
                                  <AssessmentAttribute
                                    field={field}
                                    key={field.label}
                                    value={assetAssessment[field.label] ?? ''}
                                    onChange={updateDistress}
                                    isRequired={isFieldMandatory('fenceLine', field.label)}
                                    hasError={validationErrors.includes(field.label)}
                                  />
                                ))}
                            </div>
                          </section>

                          <section className="assessment-section component-section">
                            <h2>Secondary Characteristics (Fence)</h2>
                            <div className="distress-fields">
                              {assetAttributesByType.fenceLine
                                .filter(({ label }) => ['FENCE_MATERIAL', 'TYPE', 'ADDITION_TYPE', 'GATE'].includes(label))
                                .map((field) => (
                                  <AssessmentAttribute
                                    field={field}
                                    key={field.label}
                                    value={assetAssessment[field.label] ?? ''}
                                    onChange={updateDistress}
                                    isRequired={isFieldMandatory('fenceLine', field.label)}
                                    hasError={validationErrors.includes(field.label)}
                                  />
                                ))}
                              {showAnyDistress && (
                                <AnyDistressField
                                  value={assetAssessment['Any Distress?'] ?? ''}
                                  onChange={(value) => updateDistress('Any Distress?', value)}
                                  isRequired={isFieldMandatory('fenceLine', 'Any Distress?')}
                                  hasError={validationErrors.includes('Any Distress?')}
                                />
                              )}
                            </div>
                          </section>
                        </>
                      ) : (
                        <section className="assessment-section component-section">
                          <h2>Primary Characteristics</h2>
                          <div className="distress-fields">
                            {assetAttributesByType[selectedAsset.type]
                              .filter(({ label }) => {
                                if (selectedAsset.type === 'bedsPolygon') {
                                  return ['Surface Type', 'Content', 'Raised Bed'].includes(label)
                                }
                                return true
                              })
                              .map((field) => (
                              <AssessmentAttribute
                                field={field}
                                key={field.label}
                                value={assetAssessment[field.label] ?? ''}
                                onChange={updateDistress}
                                isRequired={isFieldMandatory(selectedAsset.type, field.label)}
                                hasError={validationErrors.includes(field.label)}
                              />
                            ))}
                            {showAnyDistress && selectedAsset.type !== 'bedsPolygon' && (
                              <AnyDistressField
                                value={assetAssessment['Any Distress?'] ?? ''}
                                onChange={(value) => updateDistress('Any Distress?', value)}
                                isRequired={isFieldMandatory(selectedAsset.type, 'Any Distress?')}
                                hasError={validationErrors.includes('Any Distress?')}
                              />
                            )}
                          </div>
                        </section>
                      )}

                      {selectedAsset.type === 'bedsPolygon' && assetAssessment['Raised Bed'] === 'Yes' && (
                        <section className="assessment-section component-section">
                          <h2>Raised Bed Details</h2>
                          <div className="distress-fields">
                            {assetAttributesByType.bedsPolygon
                              .filter(({ label }) => ['Raised Bed Border Material', 'Any Raised Bed Distress'].includes(label))
                              .map((field) => (
                                <AssessmentAttribute
                                  field={field}
                                  key={field.label}
                                  value={assetAssessment[field.label] ?? ''}
                                  onChange={updateDistress}
                                  isRequired={isFieldMandatory('bedsPolygon', field.label)}
                                  hasError={validationErrors.includes(field.label)}
                                />
                              ))}
                          </div>
                        </section>
                      )}

                      {selectedAsset.type === 'bedsPolygon' && (
                        <section className="assessment-section component-section">
                          <h2>Primary Distress</h2>
                          <div className="distress-fields">
                            {assessmentFieldsByType.bedsPolygon.flatMap(({ label, options, kind }) => {
                              const isOtherDistress = label.endsWith('Other Distress')
                              const selectedValue = assetAssessment[label] ?? ''
                              const descriptionKey = `${label} Description`

                              const primaryField = (
                                <label className="distress-field" key={label}>
                                  <span>
                                    {label}
                                    {isFieldMandatory('bedsPolygon', label) && <span className="required-asterisk">*</span>}
                                  </span>
                                  {options ? (
                                    <span className={`select-wrap${validationErrors.includes(label) ? ' select-wrap--error' : ''}`}>
                                      <select
                                        value={selectedValue}
                                        className={!selectedValue ? 'select--empty' : ''}
                                        style={{ color: selectedValue ? '#20342f' : '#9aa79f' }}
                                        onChange={(event) => {
                                          const nextVal = event.target.value
                                          updateDistress(label, nextVal)
                                          if (isOtherDistress && nextVal === '') {
                                            updateDistress(descriptionKey, '')
                                          }
                                        }}
                                      >
                                        <option value="" style={{ color: '#9aa79f' }}>No value</option>
                                        {options.map((option) => <option key={option} value={option}>{option}</option>)}
                                      </select>
                                      <SelectChevron />
                                    </span>
                                  ) : (
                                    <input
                                      className="assessment-text-input"
                                      type={kind ?? 'text'}
                                      value={selectedValue}
                                      onChange={(event) => updateDistress(label, event.target.value)}
                                      placeholder="Describe observed distress"
                                    />
                                  )}
                                </label>
                              )

                              if (isOtherDistress && selectedValue !== '') {
                                return [
                                  primaryField,
                                  <label className="distress-field" key={descriptionKey}>
                                    <span>{descriptionKey}</span>
                                    <input
                                      className="assessment-text-input"
                                      type="text"
                                      value={assetAssessment[descriptionKey] ?? ''}
                                      onChange={(event) => updateDistress(descriptionKey, event.target.value)}
                                      placeholder="Describe observed distress"
                                    />
                                  </label>,
                                ]
                              }

                              return [primaryField]
                            })}
                          </div>
                        </section>
                      )}

                      {primaryDistressFields.length > 0
                        && showAnyDistress
                        && selectedAsset.type !== 'bedsPolygon'
                        && assetAssessment['Any Distress?'] === 'Yes' && (
                        <section className="assessment-section component-section">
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
                        </section>
                      )}
                      {selectedAsset.type === 'fenceLine' && assetAssessment['Any Distress?'] === 'Yes' && (
                        <section className="assessment-section component-section">
                          <h2>Secondary Distress</h2>
                          <div className="distress-fields">
                            {renderDistressFields(getApplicableDistressFields(
                              assessmentFieldsByType.fenceLine.filter(({ label }) => label.startsWith('Auxiliary:')),
                            ))}
                          </div>
                        </section>
                      )}
                      {selectedAsset.type === 'bedsPolygon'
                        && assetAssessment['Raised Bed'] === 'Yes'
                        && assetAssessment['Any Raised Bed Distress'] === 'Yes' && (
                        <section className="assessment-section component-section">
                          <h2>Raised Bed Distress</h2>
                          <div className="distress-fields">
                            {raisedBedDistressFields.map(({ label, options, kind }) => {
                              if (label === 'Raised Bed: Other Distress Description' && !(assetAssessment['Raised Bed: Other Distress'] ?? '')) {
                                return null
                              }
                              return (
                                <label className="distress-field" key={label}>
                                  <span>{label.replace('Raised Bed: ', '')}</span>
                                  {options ? (
                                    <span className="select-wrap">
                                      <select
                                        value={assetAssessment[label] ?? ''}
                                        className={!assetAssessment[label] ? 'select--empty' : ''}
                                        style={{ color: assetAssessment[label] ? '#20342f' : '#9aa79f' }}
                                        onChange={(event) => {
                                          const nextVal = event.target.value
                                          updateDistress(label, nextVal)
                                          if (label === 'Raised Bed: Other Distress' && nextVal === '') {
                                            updateDistress('Raised Bed: Other Distress Description', '')
                                          }
                                        }}
                                      >
                                        <option value="" style={{ color: '#9aa79f' }}>No value</option>
                                        {options.map((option) => <option key={option} value={option}>{option}</option>)}
                                      </select>
                                      <SelectChevron />
                                    </span>
                                  ) : (
                                    <input
                                      className="assessment-text-input"
                                      type={kind ?? 'text'}
                                      value={assetAssessment[label] ?? ''}
                                      onChange={(event) => updateDistress(label, event.target.value)}
                                      placeholder="Describe observed distress"
                                    />
                                  )}
                                </label>
                              )
                            })}
                          </div>
                        </section>
                      )}
                      {showAnyDistress
                        && selectedAsset.type !== 'bedsPolygon'
                        && assetAssessment['Any Distress?'] === 'Yes'
                        && primaryDistressFields.length === 0 && (
                          <section className="assessment-section component-section">
                            <h2>Primary Distress</h2>
                            <p className="field-helper distress-reminder">Select a material with defined distress types above.</p>
                          </section>
                        )}
                    </>
                  )}

                  <section className="assessment-section component-section">
                    <h2>Graffiti and Hazards Reporting</h2>
                    <div className="distress-fields">
                      <label className="distress-field">
                        <span>
                          Any Safety Hazards
                          <span className="required-asterisk">*</span>
                        </span>
                        <span className={`select-wrap${validationErrors.includes('Any Safety Hazards') ? ' select-wrap--error' : ''}`}>
                          <select
                            value={assetAssessment['Any Safety Hazards'] ?? ''}
                            onChange={(event) => updateDistress('Any Safety Hazards', event.target.value)}
                            className={!assetAssessment['Any Safety Hazards'] ? 'select--empty' : ''}
                            style={{ color: assetAssessment['Any Safety Hazards'] ? '#20342f' : '#9aa79f' }}
                          >
                            <option value="" style={{ color: '#9aa79f' }}>No value</option>
                            {safetyHazardOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                          </select>
                          <SelectChevron />
                        </span>
                        {validationErrors.includes('Any Safety Hazards') && <span className="field-error-text">Required</span>}
                      </label>
                      <label className="distress-field">
                        <span>
                          Graffiti Present
                          <span className="required-asterisk">*</span>
                        </span>
                        <span className={`select-wrap${validationErrors.includes('Graffiti Present') ? ' select-wrap--error' : ''}`}>
                          <select
                            value={assetAssessment['Graffiti Present'] ?? ''}
                            onChange={(event) => updateDistress('Graffiti Present', event.target.value)}
                            className={!assetAssessment['Graffiti Present'] ? 'select--empty' : ''}
                            style={{ color: assetAssessment['Graffiti Present'] ? '#20342f' : '#9aa79f' }}
                          >
                            <option value="" style={{ color: '#9aa79f' }}>No value</option>
                            {graffitiOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                          </select>
                          <SelectChevron />
                        </span>
                        {validationErrors.includes('Graffiti Present') && <span className="field-error-text">Required</span>}
                      </label>
                    </div>
                  </section>
                </>
              )}

              <section className="assessment-section component-section">
                <h2>Field Notes</h2>
                <label className="distress-field" htmlFor="field-notes">
                  <textarea
                    id="field-notes"
                    className="assessment-text-input assessment-text-input--textarea"
                    value={assetAssessment['Field Notes'] ?? ''}
                    maxLength={100}
                    onChange={(event) => updateDistress('Field Notes', event.target.value)}
                    placeholder="Record any field notes or observations here..."
                  />
                  <small className="field-helper">{(assetAssessment['Field Notes'] ?? '').length}/100 characters</small>
                </label>
              </section>

              {showValidationAlert && validationErrors.length > 0 && (
                <div className="validation-alert" role="alert">
                  <div className="validation-alert-header">
                    <span className="validation-alert-icon" aria-hidden="true">⚠️</span>
                    <strong>Mandatory fields required</strong>
                  </div>
                  <p>Please complete all required fields marked with <span className="required-asterisk">*</span> before saving draft:</p>
                  <ul className="validation-alert-list">
                    {validationErrors.map((key) => (
                      <li key={key}>{key.replace(/_/g, ' ')}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button className={`save-button${isCurrentSaved ? ' save-button--saved' : ''}`} type="submit">
                {isCurrentSaved ? '✓  Draft saved for this session' : 'Save assessment draft'}
              </button>
            </form>
              </>
            )}
          </div>
        </aside>
      </section>

      {/* Password Gate Modal */}
      {pendingAdminView !== null && (
        <div
          className="example-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Admin View Password Required"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isVerifyingPassword) closeAdminPasswordPrompt()
          }}
        >
          <div className="example-modal-dialog" style={{ maxWidth: 420 }}>
            <header className="example-modal-header">
              <div>
                <p className="section-eyebrow">ADMIN VIEW</p>
                <h2>{pendingAdminView ? 'Enable Admin View' : 'Disable Admin View'}</h2>
              </div>
              <button
                type="button"
                className="close-panel"
                onClick={closeAdminPasswordPrompt}
                disabled={isVerifyingPassword}
                aria-label="Close password prompt"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M2 2L12 12M12 2L2 12" />
                </svg>
              </button>
            </header>

            <form className="example-modal-body" onSubmit={handlePasswordSubmit}>
              <label className="distress-field">
                <span>
                  Admin Password
                  <span className="required-asterisk">*</span>
                </span>
                <input
                  className={`assessment-text-input${passwordError ? ' assessment-text-input--error' : ''}`}
                  type="password"
                  value={passwordInput}
                  required
                  onChange={(e) => {
                    setPasswordInput(e.target.value)
                    setPasswordError('')
                  }}
                  placeholder="Enter the Admin View password"
                  autoFocus
                />
                {passwordError && <span className="field-error-text">{passwordError}</span>}
              </label>

              <div className="example-modal-footer">
                <button
                  type="button"
                  className="inventory-modal-close-btn"
                  onClick={closeAdminPasswordPrompt}
                  disabled={isVerifyingPassword}
                >
                  Cancel
                </button>
                <button type="submit" className="save-button example-modal-submit-btn" disabled={isVerifyingPassword}>
                  {isVerifyingPassword ? 'Checking…' : pendingAdminView ? 'Enable Admin View' : 'Disable Admin View'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit / Remove Example Modal */}
      {exampleModalMode && (
        <div
          className="example-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={
            exampleModalMode === 'add'
              ? 'Add New Example'
              : exampleModalMode === 'edit'
                ? 'Edit Example'
                : 'Remove Example'
          }
          onClick={(e) => {
            if (e.target === e.currentTarget) closeExampleModal()
          }}
        >
          <div className="example-modal-dialog">
            <header className="example-modal-header">
              <div>
                <p className="section-eyebrow">
                  {activeLayer === 'amenity' ? selectedType.label.toUpperCase() : selectedEngineeredType.label.toUpperCase()}
                </p>
                <h2>
                  {exampleModalMode === 'add'
                    ? 'Add New Distress Example'
                    : exampleModalMode === 'edit'
                      ? `Edit Example: ${editingTargetExample?.title ?? ''}`
                      : `Remove Example: ${editingTargetExample?.title ?? ''}`}
                </h2>
              </div>
              <button
                type="button"
                className="close-panel"
                onClick={closeExampleModal}
                aria-label="Close modal"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M2 2L12 12M12 2L2 12" />
                </svg>
              </button>
            </header>

            <form className="example-modal-body" onSubmit={handleSaveExampleModal}>
              {exampleModalMode === 'remove' ? (
                <>
                  <div className="example-remove-warning">
                    <strong>Are you sure you want to remove "{editingTargetExample?.title || 'this example'}"?</strong>
                    <p>
                      This will delete the example tab, its photo, description, and any saved assessment draft associated with it.
                    </p>
                  </div>

                  <label className="distress-field">
                    <span>
                      Type <strong>Confirm</strong> to remove this example
                      <span className="required-asterisk">*</span>
                    </span>
                    <input
                      className="assessment-text-input"
                      type="text"
                      value={exampleConfirmText}
                      onChange={(e) => {
                        setExampleConfirmText(e.target.value)
                        setExampleFormError('')
                      }}
                      placeholder="Confirm"
                      autoFocus
                    />
                  </label>
                </>
              ) : (
                <>
                  <label className="distress-field">
                    <span>
                      Title of Asset Example
                      <span className="required-asterisk">*</span>
                    </span>
                    <input
                      className="assessment-text-input"
                      type="text"
                      value={exampleFormTitle}
                      onChange={(e) => {
                        setExampleFormTitle(e.target.value)
                        setExampleFormError('')
                      }}
                      placeholder="e.g. Wooden Bollard"
                    />
                  </label>

                  <div className="distress-field">
                    <span>
                      Photo Attachment
                      <span className="required-asterisk">*</span>
                    </span>

                    {exampleFormPhoto ? (
                      <div className="example-photo-preview-box">
                        <img
                          src={exampleFormPhoto}
                          alt="Example preview"
                          className="example-photo-preview-img"
                        />
                        <div className="example-photo-preview-actions">
                          <small className="field-helper">
                            Only one photo can be attached at a time. Delete the existing photo to upload a new one.
                          </small>
                          <button
                            type="button"
                            className="example-delete-photo-btn"
                            onClick={() => setExampleFormPhoto('')}
                          >
                            🗑 Delete Existing Photo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="example-photo-dropzone">
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleExamplePhotoUpload}
                        />
                        <span className="example-dropzone-icon" aria-hidden="true">📷</span>
                        <div>
                          <strong>Click to attach a photo</strong>
                          <small>PNG, JPG, or WEBP (1 photo maximum)</small>
                        </div>
                      </label>
                    )}
                  </div>

                  <label className="distress-field">
                    <span>
                      Description
                      <span className="required-asterisk">*</span>
                    </span>
                    <textarea
                      className="assessment-text-input assessment-text-input--textarea"
                      rows={4}
                      value={exampleFormDescription}
                      onChange={(e) => {
                        setExampleFormDescription(e.target.value)
                        setExampleFormError('')
                      }}
                      placeholder="Describe the field observations, materials, and observed distresses..."
                    />
                  </label>

                  {exampleModalMode === 'edit' && (
                    <label className="distress-field">
                      <span>
                        Type <strong>Confirm</strong> to apply changes
                        <span className="required-asterisk">*</span>
                      </span>
                      <input
                        className="assessment-text-input"
                        type="text"
                        value={exampleConfirmText}
                        onChange={(e) => {
                          setExampleConfirmText(e.target.value)
                          setExampleFormError('')
                        }}
                        placeholder="Confirm"
                      />
                    </label>
                  )}
                </>
              )}

              {exampleFormError && (
                <div className="validation-alert" role="alert">
                  <div className="validation-alert-header">
                    <span className="validation-alert-icon" aria-hidden="true">⚠️</span>
                    <strong>{exampleFormError}</strong>
                  </div>
                </div>
              )}

              <div className="example-modal-footer">
                <button
                  type="button"
                  className="inventory-modal-close-btn"
                  onClick={closeExampleModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`save-button example-modal-submit-btn${exampleModalMode === 'remove' ? ' example-modal-submit-btn--danger' : ''}`}
                  disabled={
                    (exampleModalMode === 'edit' || exampleModalMode === 'remove') &&
                    exampleConfirmText.trim() !== 'Confirm'
                  }
                >
                  {exampleModalMode === 'add'
                    ? 'Add Example'
                    : exampleModalMode === 'edit'
                      ? 'Confirm Changes'
                      : 'Confirm Removal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isImageModalOpen && modalPhotoUrl && (
        <div
          className="image-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged inspection view for ${modalAssetName}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeImageModal()
          }}
        >
          <div className="image-modal-dialog">
            <header className="image-modal-header">
              <div className="image-modal-title">
                <strong>{modalAssetId} · {modalAssetName}</strong>
                <span className="image-modal-type-tag">TRAINING INSPECTION</span>
              </div>
              <div className="image-modal-controls">
                <button
                  type="button"
                  className={`image-modal-btn image-modal-btn--magnifier${isMagnifierActive ? ' image-modal-btn--active' : ''}`}
                  onClick={() => {
                    setIsMagnifierActive((prev) => {
                      if (!prev) setZoomLevel(1)
                      return !prev
                    })
                  }}
                  aria-pressed={isMagnifierActive}
                  title={isMagnifierActive ? 'Disable hover magnifier lens' : 'Enable hover magnifier lens (hover cursor over image to amplify)'}
                >
                  🔍 Magnify {isMagnifierActive ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  className="image-modal-btn"
                  onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  －
                </button>
                <span className="image-modal-zoom-label">{Math.round(zoomLevel * 100)}%</span>
                <button
                  type="button"
                  className="image-modal-btn"
                  onClick={() => setZoomLevel((z) => Math.min(3.5, Number((z + 0.5).toFixed(1))))}
                  disabled={zoomLevel >= 3.5}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  ＋
                </button>
                <button
                  type="button"
                  className="image-modal-btn"
                  onClick={() => setZoomLevel(1)}
                  disabled={zoomLevel === 1}
                  title="Reset zoom"
                >
                  100%
                </button>
                <button
                  type="button"
                  className="image-modal-btn image-modal-close-btn"
                  onClick={closeImageModal}
                  aria-label="Close enlarged view"
                  title="Close (Esc)"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5" />
                  </svg>
                  <span>Close</span>
                </button>
              </div>
            </header>

            <div
              className="image-modal-viewport"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeImageModal()
              }}
            >
              <div
                className="image-modal-stage"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div
                  className={`image-modal-stage-wrapper${isMagnifierActive ? ' image-modal-stage-wrapper--magnifier' : ''}`}
                  onMouseMove={handleMagnifierMove}
                  onMouseLeave={handleMagnifierLeave}
                >
                  <img
                    ref={modalImgRef}
                    className={`image-modal-img ${zoomLevel > 1 ? 'image-modal-img--zoomed' : ''}`}
                    src={modalPhotoUrl}
                    alt={`Enlarged view of ${modalAssetName}`}
                    onClick={() => {
                      if (!isMagnifierActive) {
                        setZoomLevel((z) => (z > 1 ? 1 : 2))
                      }
                    }}
                    title={isMagnifierActive ? 'Hover cursor to magnify location' : zoomLevel > 1 ? 'Click to reset zoom (100%)' : 'Click to zoom in (200%)'}
                  />
                  {isMagnifierActive && lensState.visible && (
                    <div
                      className="image-modal-loupe"
                      style={{
                        left: `${lensState.x}px`,
                        top: `${lensState.y}px`,
                        backgroundImage: `url(${modalPhotoUrl})`,
                        backgroundSize: `${lensState.bgWidth}px ${lensState.bgHeight}px`,
                        backgroundPosition: `${lensState.bgX}px ${lensState.bgY}px`,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {modalDescription && (
              <footer className="image-modal-footer">
                <div className="image-modal-footer-header">
                  <span aria-hidden="true">📋</span>
                  <strong>Field Observation / Physical Inspection</strong>
                </div>
                <p>{modalDescription}</p>
              </footer>
            )}
          </div>
        </div>
      )}

      {isInventoryOpen && (
        <div
          className="inventory-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Asset Inventory"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsInventoryOpen(false)
          }}
        >
          <div className="inventory-modal-dialog">
            <header className="inventory-modal-header">
              <div className="inventory-modal-title">
                <div className="inventory-title-row">
                  <span className="inventory-modal-icon" aria-hidden="true">📋</span>
                  <h2>Saved Asset Inventory</h2>
                  <span className="inventory-modal-count-badge">
                    {inventoryModalLayer === 'amenity' ? savedIds.length : savedEngineeredIds.length} {((inventoryModalLayer === 'amenity' ? savedIds.length : savedEngineeredIds.length) === 1) ? 'Asset' : 'Assets'} Saved
                  </span>
                </div>
                <p className="inventory-modal-subtitle">
                  Review all condition assessments, characteristics, and field notes saved in draft for each layer.
                </p>

                <div className="inventory-modal-layer-tabs" role="tablist" aria-label="Inventory layer selection">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inventoryModalLayer === 'amenity'}
                    className={`inventory-layer-tab${inventoryModalLayer === 'amenity' ? ' inventory-layer-tab--active' : ''}`}
                    onClick={() => setInventoryModalLayer('amenity')}
                  >
                    <span className="inventory-tab-icon" aria-hidden="true">🌳</span>
                    <span>Amenity</span>
                    <span className="inventory-tab-badge">{savedIds.length}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inventoryModalLayer === 'engineered'}
                    className={`inventory-layer-tab${inventoryModalLayer === 'engineered' ? ' inventory-layer-tab--active' : ''}`}
                    onClick={() => setInventoryModalLayer('engineered')}
                  >
                    <span className="inventory-tab-icon" aria-hidden="true">🏗️</span>
                    <span>Infrastructure</span>
                    <span className="inventory-tab-badge">{savedEngineeredIds.length}</span>
                  </button>
                </div>
              </div>

              <div className="inventory-modal-header-actions">
                {inventoryModalLayer === 'amenity' && savedIds.length > 0 && (
                  <input
                    type="search"
                    className="inventory-search-input"
                    placeholder="Filter by ID, name, or type..."
                    value={inventorySearch}
                    onChange={(e) => setInventorySearch(e.target.value)}
                  />
                )}
                <button
                  type="button"
                  className="inventory-modal-close-btn"
                  onClick={() => setIsInventoryOpen(false)}
                  aria-label="Close inventory list"
                  title="Close (Esc)"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5" />
                  </svg>
                  <span>Close</span>
                </button>
              </div>
            </header>

            <div className="inventory-modal-body">
              {inventoryModalLayer === 'engineered' ? (
                savedEngineeredIds.length === 0 ? (
                  <div className="inventory-empty-state">
                    <div className="inventory-empty-icon" aria-hidden="true">🏗️</div>
                    <h3>No Saved Infrastructure Assets</h3>
                    <p>
                      Select any feature on the <strong>Infrastructure</strong> layer and save its draft to review it here.
                    </p>
                  </div>
                ) : (
                  <div className="inventory-cards-list">
                    {savedEngineeredEntries.map((item) => (
                      <article className="inventory-card" key={item.key}>
                        <div className="inventory-card-header">
                          <div className="inventory-card-identity">
                            <span
                              className="inventory-card-type-icon"
                              style={{ '--pin-color': item.typeInfo.color } as CSSProperties}
                            >
                              {item.typeInfo.short}
                            </span>
                            <div>
                              <div className="inventory-card-title-row">
                                <strong>{item.asset.id}</strong>
                                <span className="inventory-card-name">· {item.asset.name}</span>
                                {item.exampleTitle && (
                                  <span className="inventory-card-example-tag">{item.exampleTitle}</span>
                                )}
                                <span className="inventory-card-type-label">{item.typeInfo.label}</span>
                              </div>
                              <span className="inventory-card-coords">{item.asset.coordinates}</span>
                            </div>
                          </div>

                          <div className="inventory-card-actions">
                            <button
                              type="button"
                              className="inventory-card-btn inventory-card-btn--primary"
                              onClick={() => {
                                chooseEngineeredAsset(item.asset, item.exampleIndex)
                                setIsInventoryOpen(false)
                              }}
                            >
                              ✎ View &amp; Edit Form
                            </button>
                            <button
                              type="button"
                              className="inventory-card-btn inventory-card-btn--danger"
                              onClick={() => {
                                setSavedEngineeredIds((current) => current.filter((id) => id !== item.key))
                                setEngineeredAssessments((current) => {
                                  const next = { ...current }
                                  delete next[item.key]
                                  if (item.exampleIndex === 0) delete next[item.asset.id]
                                  return next
                                })
                              }}
                            >
                              Discard
                            </button>
                          </div>
                        </div>

                        <div className="inventory-card-body">
                          {item.photoUrl && (
                            <div
                              className="inventory-card-photo-box"
                              onClick={() => {
                                setActiveLayer('engineered')
                                setSelectedEngineeredId(item.asset.id)
                                setSelectedEngineeredExampleIndex(item.exampleIndex)
                                setIsImageModalOpen(true)
                              }}
                              role="button"
                              tabIndex={0}
                              aria-label={`Inspect photo for ${item.asset.name} ${item.exampleTitle}`}
                              title="Click to inspect photo in high resolution"
                            >
                              <img
                                src={item.photoUrl}
                                alt={`${item.asset.name} ${item.exampleTitle}`}
                                className="inventory-card-thumb"
                                loading="lazy"
                              />
                              <span className="inventory-card-photo-hint">🔍 Enlarge</span>
                            </div>
                          )}

                          <div className="inventory-card-content">
                            {item.entries.length === 0 ? (
                              <p className="inventory-card-empty-note">
                                Draft saved without custom form field values.
                              </p>
                            ) : (
                              <div className="inventory-fields-grid">
                                {item.entries.map(([label, val]) => (
                                  <div
                                    key={label}
                                    className={`inventory-field-chip${label === 'Field Notes' ? ' inventory-field-chip--full' : ''}`}
                                  >
                                    <span className="inventory-field-label">{label}:</span>
                                    <strong className="inventory-field-value">{val}</strong>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )
              ) : savedIds.length === 0 ? (
                <div className="inventory-empty-state">
                  <div className="inventory-empty-icon" aria-hidden="true">📝</div>
                  <h3>No Saved Amenity Drafts Yet</h3>
                  <p>
                    Select any amenity asset on the map, complete its condition assessment smart form, and click <strong>Save assessment draft</strong> to record it here.
                  </p>
                </div>
              ) : filteredSavedEntries.length === 0 ? (
                <div className="inventory-empty-state">
                  <p>No saved amenity assets matched "{inventorySearch}".</p>
                </div>
              ) : (
                <div className="inventory-cards-list">
                  {filteredSavedEntries.map((item) => (
                    <article className="inventory-card" key={item.key}>
                      <div className="inventory-card-header">
                        <div className="inventory-card-identity">
                          <span
                            className="inventory-card-type-icon"
                            style={{ '--pin-color': item.typeInfo.color } as CSSProperties}
                          >
                            {item.typeInfo.short}
                          </span>
                          <div>
                            <div className="inventory-card-title-row">
                              <strong>{item.asset.id}</strong>
                              <span className="inventory-card-name">· {item.asset.name}</span>
                              {item.exampleTitle && (
                                <span className="inventory-card-example-tag">{item.exampleTitle}</span>
                              )}
                              <span className="inventory-card-type-label">{item.typeInfo.label}</span>
                            </div>
                            <span className="inventory-card-coords">{item.asset.coordinates}</span>
                          </div>
                        </div>

                        <div className="inventory-card-actions">
                          <button
                            type="button"
                            className="inventory-card-btn inventory-card-btn--primary"
                            onClick={() => {
                              chooseAsset(item.asset, item.exampleIndex)
                              setIsInventoryOpen(false)
                            }}
                            title={`Open assessment form for ${item.asset.id}${item.exampleTitle ? ` (${item.exampleTitle})` : ''}`}
                          >
                            ✎ View &amp; Edit Form
                          </button>
                          <button
                            type="button"
                            className="inventory-card-btn inventory-card-btn--danger"
                            onClick={() => {
                              setSavedIds((current) => current.filter((id) => id !== item.key))
                              setAssessments((current) => {
                                const next = { ...current }
                                delete next[item.key]
                                if (item.exampleIndex === 0) delete next[item.asset.id]
                                return next
                              })
                            }}
                            title={`Remove draft for ${item.asset.id}${item.exampleTitle ? ` (${item.exampleTitle})` : ''}`}
                          >
                            Discard
                          </button>
                        </div>
                      </div>

                      <div className="inventory-card-body">
                        {item.photoUrl && (
                          <div
                            className="inventory-card-photo-box"
                            onClick={() => {
                              setActiveLayer('amenity')
                              setSelectedId(item.asset.id)
                              setSelectedExampleIndex(item.exampleIndex)
                              setIsImageModalOpen(true)
                            }}
                            role="button"
                            tabIndex={0}
                            aria-label={`Inspect photo for ${item.asset.name} ${item.exampleTitle}`}
                            title="Click to inspect photo in high resolution"
                          >
                            <img
                              src={item.photoUrl}
                              alt={`${item.asset.name} ${item.exampleTitle}`}
                              className="inventory-card-thumb"
                              loading="lazy"
                            />
                            <span className="inventory-card-photo-hint">🔍 Enlarge</span>
                          </div>
                        )}

                        <div className="inventory-card-content">
                          {item.entries.length === 0 ? (
                            <p className="inventory-card-empty-note">
                              Draft saved without custom form field values.
                            </p>
                          ) : (
                            <div className="inventory-fields-grid">
                              {item.entries.map(([label, val]) => (
                                <div
                                  key={label}
                                  className={`inventory-field-chip${label === 'Field Notes' ? ' inventory-field-chip--full' : ''}`}
                                >
                                  <span className="inventory-field-label">{label}:</span>
                                  <strong className="inventory-field-value">{val}</strong>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <footer className="inventory-modal-footer">
              <div className="inventory-footer-stats">
                {inventoryModalLayer === 'amenity' ? (
                  <span>
                    {savedIds.length} {savedIds.length === 1 ? 'assessment draft' : 'assessment drafts'} saved · {new Set(savedIds.map((k) => parseAssessmentKey(k).assetId)).size} of {demoAssets.length} amenity assets assessed
                  </span>
                ) : (
                  <span>
                    {savedEngineeredIds.length} {savedEngineeredIds.length === 1 ? 'assessment draft' : 'assessment drafts'} saved · {new Set(savedEngineeredIds.map((k) => parseAssessmentKey(k).assetId)).size} of {defaultEngineeredAssets.length} infrastructure assets assessed
                  </span>
                )}
              </div>
              {((inventoryModalLayer === 'amenity' ? savedIds.length : savedEngineeredIds.length) > 0) && (
                <button
                  type="button"
                  className="inventory-clear-all-btn"
                  onClick={() => {
                    if (inventoryModalLayer === 'amenity') {
                      if (window.confirm('Are you sure you want to clear all saved Amenity drafts?')) {
                        setSavedIds([])
                        setAssessments({})
                      }
                    } else {
                      if (window.confirm('Are you sure you want to clear all saved Infrastructure drafts?')) {
                        setSavedEngineeredIds([])
                        setEngineeredAssessments({})
                      }
                    }
                  }}
                >
                  Clear All {inventoryModalLayer === 'amenity' ? 'Amenity' : 'Infrastructure'} Drafts
                </button>
              )}
              <button
                type="button"
                className="inventory-modal-done-btn"
                onClick={() => setIsInventoryOpen(false)}
              >
                Done
              </button>
            </footer>
          </div>
        </div>
      )}

    </main>
  )
}

export default App