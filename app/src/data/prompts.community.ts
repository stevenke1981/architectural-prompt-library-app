type PromptDraft = readonly [titleZh: string, titleEn: string, categoryId: string, modelId: string, tags: string, promptText: string, aspectRatio: string];

const source = "https://prompthero.com/architecture-prompts";
const negativePrompt = "distorted geometry, floating elements, warped windows, illegible text, watermark, low resolution";

/**
 * Original architectural prompt variations informed by public community examples.
 * They are deliberately stored as data, then validated by promptListSchema at boot.
 */
const drafts: readonly PromptDraft[] = [
  ["木構架社區住宅", "Timber Frame Community Housing", "architecture", "midjourney", "木構|社區|永續", "timber frame community housing, modular pitched roofs, shared courtyard, warm wood grain, overcast daylight, architectural editorial photograph", "3:4"],
  ["海岸線懸臂住宅", "Coastal Cantilever House", "architecture", "midjourney", "海岸|懸臂|住宅", "cantilevered coastal house above a rocky shoreline, board-formed concrete and fluted glass, calm Pacific horizon, late afternoon side light, architectural photography", "16:9"],
  ["竹構公共亭", "Bamboo Civic Pavilion", "architecture", "dalle", "竹構|亭|公共", "civic bamboo pavilion in a tropical park, elegant reciprocal roof structure, filtered sun, people for scale, clear spatial composition, professional architectural visualization", "4:3"],
  ["磚拱市場入口", "Brick Arch Market Entrance", "architecture", "stable-diffusion", "磚拱|市場|入口", "neighborhood market entrance with repeated brick arches, hand-laid terracotta texture, shaded arcade, bicycles and small trees, realistic architectural render", "3:4"],
  ["山城梯田旅館", "Terraced Mountain Lodge", "architecture", "midjourney", "山城|旅館|梯田", "mountain lodge stepping down a steep terrain, local stone plinths and dark timber, misty valley background, restrained material palette, wide architectural view", "16:9"],
  ["再生鋼材圖書館", "Recycled Steel Library", "architecture", "stable-diffusion", "圖書館|鋼材|再利用", "public library made from recycled steel bays, sawtooth daylight roof, planted forecourt, calm civic atmosphere, accurate structure, high detail visualization", "4:3"],
  ["日式木格柵別墅", "Japanese Timber Screen Villa", "architecture", "dalle", "木格柵|別墅|日式", "modern villa with a deep Japanese timber screen, stone garden, sliding glass walls, soft morning haze, eye-level architectural photograph", "3:4"],
  ["沙漠遮陽住宅", "Desert Shade House", "architecture", "midjourney", "沙漠|遮陽|住宅", "desert courtyard house with thick rammed-earth walls and a perforated shade canopy, dry garden, dramatic sunset shadows, realistic architecture photography", "16:9"],
  ["城市轉角托兒所", "Corner Daycare Center", "architecture", "dalle", "托兒所|街角|色彩", "small urban daycare on a tight corner lot, rounded daylight windows, tactile brick and timber, playful but calm color accents, clean street-level visualization", "4:3"],
  ["河岸防洪文化館", "Riverfront Flood Culture Center", "architecture", "stable-diffusion", "河岸|防洪|文化館", "riverfront cultural center raised above a floodable landscape, concrete cores and lightweight timber bridge, seasonal river context, soft blue-hour light", "16:9"],
  ["石砌溫泉小屋", "Stone Hot Spring Cabin", "architecture", "midjourney", "石砌|溫泉|小屋", "compact hot spring cabin built from local stone and charred wood, forest clearing, steam drifting through pines, quiet dawn, architectural magazine photo", "3:4"],
  ["混合用途拱廊街屋", "Mixed Use Arcade Block", "architecture", "dalle", "混合用途|拱廊|街屋", "mixed-use urban block with a shaded pedestrian arcade, ground-floor workshops, upper apartments, consistent brick rhythm, late afternoon street scene", "16:9"],
  ["浮動木屋工作室", "Floating Timber Studio", "architecture", "stable-diffusion", "水上|木屋|工作室", "small floating timber studio on a still lake, low gabled roof, reflected sky, intimate dock, precise proportions, natural-light architectural rendering", "3:4"],
  ["火山地景遊客中心", "Volcanic Visitor Center", "architecture", "midjourney", "火山|遊客中心|地景", "volcanic landscape visitor center partially embedded in black basalt, weathered steel roof, distant hikers for scale, crisp morning light, documentary architecture photo", "16:9"],
  ["雨林研究站", "Rainforest Research Station", "architecture", "dalle", "雨林|研究站|高腳", "elevated rainforest research station with lightweight walkways, rain screens, dense foliage, humid diffused light, clear environmental architecture visualization", "4:3"],
  ["老屋巷弄增建", "Laneway Heritage Addition", "architecture", "stable-diffusion", "老屋|巷弄|增建", "careful contemporary addition behind a preserved brick townhouse, narrow laneway, new glass stair volume, evening window glow, realistic urban architecture photo", "3:4"],
  ["暖灰日光客廳", "Warm Grey Daylit Living Room", "interior", "dalle", "客廳|日光|暖灰", "warm grey living room, limewash walls, oak built-ins, linen sofa, full-height window, soft north daylight, calm contemporary interior photograph", "4:3"],
  ["侘寂茶室", "Wabi Sabi Tea Room", "interior", "midjourney", "侘寂|茶室|土牆", "wabi-sabi tea room with earthen plaster, low timber ceiling, handmade ceramic vessels, one framed garden view, gentle side light, editorial interior photo", "3:4"],
  ["石材廚房中島", "Stone Kitchen Island", "interior", "stable-diffusion", "廚房|石材|中島", "minimal kitchen with a monolithic honed travertine island, oak cabinetry, brushed metal fixtures, subtle morning light, accurate material texture close-up", "4:3"],
  ["小宅多功能書房", "Compact Flexible Study", "interior", "dalle", "小宅|書房|收納", "compact apartment study with sliding storage wall, fold-down desk, pale birch plywood, ergonomic chair, measured daylight, functional interior visualization", "3:4"],
  ["飯店大廳天窗", "Skylit Hotel Lobby", "interior", "midjourney", "飯店|大廳|天窗", "boutique hotel lobby beneath a linear skylight, terrazzo floor, sculptural reception desk, indoor olive trees, soft golden hour, wide-angle interior photography", "16:9"],
  ["藝廊白盒子", "White Box Gallery", "interior", "stable-diffusion", "藝廊|白盒子|展覽", "contemporary white box gallery, polished concrete floor, movable partitions, balanced skylight illumination, empty exhibition-ready space, precise architectural interior", "4:3"],
  ["親子共讀室", "Family Reading Room", "interior", "dalle", "親子|閱讀|木質", "family reading room with built-in curved bookshelves, natural oak, acoustic felt panels, floor cushions, cheerful daylight, realistic interior design render", "16:9"],
  ["深窗臥室", "Deep Window Bedroom", "interior", "midjourney", "臥室|深窗|安靜", "quiet bedroom with a deep-set window seat, plaster walls, woven textiles, low bed, rainy blue-hour light, restrained Japanese interior photography", "3:4"],
  ["都市屋頂餐廳", "Rooftop Restaurant", "interior", "stable-diffusion", "餐廳|屋頂|城市", "rooftop restaurant interior with retractable glass roof, dark timber ceiling, stone tables, distant city lights, evening ambience, professional hospitality visualization", "16:9"],
  ["無障礙浴室", "Universal Design Bathroom", "interior", "dalle", "無障礙|浴室|細節", "universal design bathroom with curbless shower, grab bars integrated into warm timber, matte stone, clear circulation, soft daylight, detail-focused interior render", "4:3"],
  ["地下採光工作室", "Daylit Basement Studio", "interior", "midjourney", "地下室|工作室|採光", "below-grade creative studio lit by a sunken courtyard, exposed concrete, birch worktables, plants, diffuse afternoon light, realistic architectural interior photo", "3:4"],
  ["旅館溫泉浴場", "Ryokan Bath Interior", "interior", "stable-diffusion", "旅館|溫泉|木石", "quiet ryokan bath interior, cedar screens, natural stone soaking pool, paper lantern glow, misty atmosphere, balanced composition, high fidelity visualization", "16:9"],
  ["共享辦公休憩區", "Coworking Lounge", "interior", "dalle", "共享辦公|休憩|綠植", "co-working lounge with acoustic ceiling baffles, modular seating, indoor planting, daylight from clerestory windows, neutral palette, polished workplace interior render", "4:3"],
  ["小型音樂排練室", "Small Music Rehearsal Room", "interior", "midjourney", "音樂|排練室|聲學", "small music rehearsal room with timber acoustic slats, movable chairs, instrument storage, controlled warm lighting, measured proportions, architectural interior photograph", "3:4"],
  ["陶藝工作室", "Ceramic Workshop", "interior", "stable-diffusion", "陶藝|工作室|天窗", "ceramic workshop with long workbench, clay tools, north-facing roof monitor, washable terrazzo, honest material texture, daylight architectural visualization", "16:9"],
  ["家庭餐廳與庭院", "Dining Room Garden Connection", "interior", "dalle", "餐廳|庭院|落地窗", "family dining room opening to a planted courtyard, timber ceiling, sliding glass wall, long oak table, soft overcast light, serene interior photograph", "4:3"],
  ["高山避難所內景", "Mountain Shelter Interior", "interior", "midjourney", "高山|避難所|內景", "mountain shelter interior with compact bunks, plywood lining, steel stove, snow visible through a small window, warm refuge atmosphere, documentary interior photo", "3:4"],
  ["雨水花園中庭", "Rain Garden Courtyard", "landscape", "stable-diffusion", "雨水花園|中庭|永續", "residential courtyard rain garden with native grasses, permeable stone paths, shallow bioswale, subtle seating, overcast daylight, landscape architecture plan view", "4:3"],
  ["海岸防風植栽帶", "Coastal Windbreak Planting", "landscape", "dalle", "海岸|防風|植栽", "coastal public landscape with layered windbreak planting, dune grasses, timber boardwalk, resilient native palette, bright sea horizon, professional landscape visualization", "16:9"],
  ["校園林蔭步道", "Campus Canopy Walk", "landscape", "midjourney", "校園|林蔭|步道", "university campus canopy walk beneath mature trees, permeable paving, benches, students for scale, dappled midday light, editorial landscape photograph", "3:4"],
  ["社區菜園配置", "Community Allotment Garden", "landscape", "stable-diffusion", "社區|菜園|配置", "community allotment garden plan, raised planting beds, tool shed, compost station, accessible paths, clear diagrammatic aerial composition, clean landscape drawing", "4:3"],
  ["溪流復育公園", "Restored Stream Park", "landscape", "dalle", "溪流|復育|公園", "restored urban stream park with naturalized banks, stepping stones, riparian trees, people walking, gentle morning light, realistic landscape architecture render", "16:9"],
  ["屋頂生態花園", "Biodiverse Green Roof", "landscape", "midjourney", "屋頂|生態|花園", "biodiverse green roof with meadow planting, photovoltaic canopy, timber deck, city skyline beyond, late afternoon sun, aerial landscape photography", "3:4"],
  ["雨季廣場水景", "Seasonal Water Plaza", "landscape", "stable-diffusion", "廣場|水景|雨季", "civic water plaza designed for seasonal rain, shallow channels, granite seating edges, shade trees, wet reflective paving after rain, precise landscape visualization", "16:9"],
  ["山坡梯田公園", "Hillside Terraced Park", "landscape", "dalle", "山坡|梯田|公園", "hillside public park with terraced retaining gardens, accessible switchback paths, local stone walls, distant valley, soft haze, professional landscape rendering", "4:3"],
  ["森林療癒步道", "Forest Therapy Trail", "landscape", "midjourney", "森林|療癒|步道", "forest therapy trail with quiet clearings, timber bridges, mossy rocks and filtered light, no clutter, immersive but accurate landscape photography", "3:4"],
  ["老車站前廣場", "Historic Station Forecourt", "landscape", "stable-diffusion", "車站|廣場|歷史", "historic station forecourt with preserved paving, rain trees, bicycle parking and flexible event space, warm evening light, civic landscape design image", "16:9"],
  ["都市小型濕地", "Urban Pocket Wetland", "landscape", "dalle", "都市|濕地|生態", "small urban wetland beside apartments, planted filtration cells, boardwalk overlook, birds for scale, clear ecological landscape visualization", "4:3"],
  ["雕塑公園草坡", "Sculpture Park Meadow", "landscape", "midjourney", "雕塑|草坡|公園", "sculpture park meadow with gently mown paths, bold contemporary artwork, native grasses, long sunset shadows, balanced architectural landscape photograph", "16:9"],
  ["中庭夜間照明", "Courtyard Night Lighting", "landscape", "stable-diffusion", "中庭|夜景|照明", "residential courtyard at blue hour, low-glare path lights, layered shrubs, water basin and warm windows, realistic night landscape architecture photograph", "3:4"],
  ["住宅剖面爆炸圖", "Residential Section Axonometric", "drawing", "midjourney", "剖面|軸測|住宅", "clean axonometric section of a compact house, structural walls, floor slabs, furniture and planting separated slightly, monochrome linework with muted color accents", "4:3"],
  ["校舍平面圖", "School Floor Plan", "drawing", "stable-diffusion", "校舍|平面圖|教學", "precise architectural floor plan of a small school, classrooms, circulation, courtyard and furniture, black ink linework on off-white paper, legible graphic hierarchy", "4:3"],
  ["木屋構造詳圖", "Timber House Detail", "drawing", "dalle", "木屋|構造|詳圖", "architectural detail drawing of a timber wall-to-roof junction, labeled layers, insulation, flashing and fasteners, orthographic technical drafting, clear annotations", "3:4"],
  ["城市街廓鳥瞰圖", "Urban Block Aerial Diagram", "drawing", "midjourney", "街廓|鳥瞰|圖解", "diagrammatic aerial plan of a mixed-use urban block, building footprints, tree canopy, pedestrian routes and service access, restrained two-tone presentation graphic", "16:9"],
  ["住宅立面材料圖", "Residential Facade Elevation", "drawing", "stable-diffusion", "立面|材料|住宅", "front elevation of a compact residence, precise window rhythm, material hatch patterns, datum lines and scale figures, architectural competition board style", "3:4"],
  ["社區中心軸測圖", "Community Center Axonometric", "drawing", "dalle", "社區中心|軸測|空間", "exploded axonometric drawing of a community center, roof canopy, timber structure, flexible rooms and landscape base, clean vector-like architectural diagram", "4:3"],
  ["雨水循環流程圖", "Rainwater Cycle Diagram", "drawing", "stable-diffusion", "雨水|循環|流程圖", "clear architectural systems diagram showing roof catchment, storage tank, planted filter and irrigation loop, minimal labels, blue and green graphic palette", "16:9"],
  ["基地分析拼貼", "Site Analysis Collage", "drawing", "midjourney", "基地分析|拼貼|設計", "architectural site analysis collage with sun path, prevailing wind, access routes, existing trees and context massing, editorial presentation board, precise graphic layers", "3:4"],
  ["住宅空間泡泡圖", "Residential Bubble Diagram", "drawing", "dalle", "泡泡圖|住宅|流程", "architectural bubble diagram for a family house, public and private zones, circulation arrows, daylight notes, hand-drawn graphite and muted marker accents", "4:3"],
  ["無障礙動線圖", "Universal Access Diagram", "drawing", "stable-diffusion", "無障礙|動線|圖解", "universal access circulation diagram for a civic building, ramp gradients, turning radii, entrances and rest points, high-contrast technical graphic", "16:9"],
  ["建築模型切片圖", "Massing Study Slices", "drawing", "midjourney", "量體|切片|研究", "concept massing study with stacked building slices, voids, courtyards and circulation carved into a simple volume, white model on neutral background", "3:4"],
  ["結構網格分析", "Structural Grid Study", "drawing", "dalle", "結構|網格|分析", "architectural structural grid study, columns, beams and load paths over a faint floor plan, disciplined red and charcoal annotations, presentation-ready diagram", "4:3"],
  ["景觀剖面圖", "Landscape Section", "drawing", "stable-diffusion", "景觀|剖面|地形", "landscape section through a rain garden and public path, soil layers, planting zones, drainage and people for scale, clean colored technical illustration", "16:9"],
  ["立面陰影研究", "Facade Shadow Study", "drawing", "midjourney", "立面|陰影|日照", "facade shadow study across four sun positions, consistent elevation, crisp linework, monochrome base with amber shadow overlays, architectural presentation board", "4:3"],
  ["捷運站周邊更新", "Transit Station Renewal", "urban", "dalle", "捷運|更新|街區", "transit station renewal district with safe pedestrian plaza, mixed-use edges, cycle lane and shade trees, human-scale street view, realistic urban design visualization", "16:9"],
  ["步行優先老街", "Walkable Heritage Street", "urban", "midjourney", "步行|老街|更新", "walkable heritage street with restored shopfronts, continuous canopy, shared paving and small seating pockets, warm evening atmosphere, urban design photography", "3:4"],
  ["高密度綠色街廓", "Dense Green Urban Block", "urban", "stable-diffusion", "高密度|綠化|街廓", "dense urban block with stepped planted terraces, shaded sidewalks, permeable corner plaza and clear building massing, aerial urban planning visualization", "16:9"],
  ["港區公共空間", "Harbor Public Realm", "urban", "dalle", "港區|公共空間|海景", "harbor public realm with flood-resilient promenade, market canopy, seating steps and ferry terminal, bright coastal daylight, professional urban design render", "4:3"],
  ["校園共享街道", "Campus Shared Street", "urban", "midjourney", "校園|共享街道|步行", "campus shared street with textured paving, slow traffic, rain trees, outdoor study tables and bicycles, eye-level documentary urban photograph", "16:9"],
  ["社區市場夜景", "Neighborhood Market at Night", "urban", "stable-diffusion", "市場|夜景|社區", "neighborhood market street at night, warm stall lights, covered pedestrian route, compact signage kept abstract, rain reflections, lively but legible urban scene", "3:4"],
  ["城市熱島降溫方案", "Urban Heat Mitigation", "urban", "dalle", "熱島|降溫|街道", "urban heat mitigation proposal with shade canopies, street trees, cool paving and misting garden, summer midday, clear explanatory perspective, design presentation quality", "16:9"],
  ["河岸自行車廊道", "Riverside Cycle Corridor", "urban", "midjourney", "河岸|自行車|廊道", "riverside cycle corridor connecting neighborhoods, planted buffer, pedestrian crossings and low flood wall, early morning light, accurate city planning visualization", "4:3"],
  ["轉角微型公園", "Corner Pocket Park", "urban", "stable-diffusion", "微型公園|轉角|街道", "tiny corner park reclaimed from a traffic island, durable benches, native planting and clear sightlines, people for scale, realistic street-level urban design image", "3:4"],
  ["高架下創意聚落", "Underpass Creative Hub", "urban", "dalle", "高架下|創意|再利用", "creative hub beneath an elevated viaduct, modular studios, lighting bands, public seating and rain protection, dusk atmosphere, adaptive-reuse urban visualization", "16:9"],
  ["低碳社區主幹道", "Low Carbon Neighborhood Spine", "urban", "midjourney", "低碳|社區|主幹道", "low-carbon neighborhood spine with electric shuttle lane, bioswales, active ground floors and mid-rise housing, clear aerial perspective, urban planning board style", "4:3"],
  ["夜間安全巷弄", "Safe Night Laneway", "urban", "stable-diffusion", "巷弄|夜間|安全", "safe night laneway with layered lighting, transparent entrances, planted edges and calm pedestrian activity, blue-hour street photograph, realistic proportions", "3:4"],
  ["山城公共階梯", "Hillside Public Stairs", "urban", "dalle", "山城|階梯|公共", "hillside public stair connecting homes and a small plaza, handrails, rest landings, local stone and distant city view, soft morning haze, urban design rendering", "16:9"],
  ["清水模牆面細節", "Fair Faced Concrete Detail", "material", "midjourney", "清水模|細節|質感", "close-up of fair-faced concrete wall, consistent formwork grid, subtle tie holes, crisp corner shadow and tactile surface, controlled natural light, material study", "4:3"],
  ["再生磚砌築樣本", "Reclaimed Brick Sample", "material", "stable-diffusion", "再生磚|砌築|樣本", "architectural material board of reclaimed brick masonry, varied patina, mortar joints and edge details, neutral studio background, sharp texture photography", "3:4"],
  ["木材接合細節", "Timber Joinery Detail", "material", "dalle", "木材|接合|細節", "macro architectural detail of oak timber joinery meeting brushed steel, precise grain, concealed fasteners, soft raking light, high fidelity material visualization", "4:3"],
  ["石材乾砌牆", "Dry Stone Wall Texture", "material", "midjourney", "石材|乾砌|景觀", "dry-laid local stone wall in a planted courtyard, varied block sizes, moss in joints, low evening sun, tactile landscape material photograph", "16:9"],
  ["穿孔金屬遮陽板", "Perforated Metal Screen", "material", "stable-diffusion", "金屬|遮陽|穿孔", "perforated bronze metal screen casting patterned shadows across a plaster facade, accurate perforation scale, warm afternoon light, architectural material study", "3:4"],
  ["磨石子地坪", "Terrazzo Floor Detail", "material", "dalle", "磨石子|地坪|細節", "close architectural view of pale terrazzo floor with recycled aggregate, brass inlay and timber threshold, diffuse daylight, clean material sample composition", "4:3"],
  ["霧面玻璃立面", "Frosted Glass Facade", "material", "midjourney", "玻璃|霧面|立面", "frosted glass facade detail with translucent gradients, slim aluminum joints, soft interior silhouettes, overcast daylight, precise architectural photography", "16:9"],
  ["夯土牆剖面", "Rammed Earth Section", "material", "stable-diffusion", "夯土|牆體|剖面", "architectural section through a rammed earth wall, visible horizontal lifts, timber roof connection and insulation layer, neutral technical illustration, accurate scale", "3:4"],
  ["竹編天花板", "Woven Bamboo Ceiling", "material", "dalle", "竹編|天花|手工", "woven bamboo ceiling detail over a calm interior, hand-crafted rhythm, warm reflected light, timber edge trim, editorial material photography", "4:3"],
  ["氧化鋼板外牆", "Weathered Steel Cladding", "material", "midjourney", "耐候鋼|外牆|材質", "weathered steel cladding facade with controlled rust patina, crisp folded corners, planted foreground, cloudy daylight, realistic architectural material render", "16:9"],
  ["紙纖維吸音板", "Paper Fiber Acoustic Panel", "material", "stable-diffusion", "吸音|紙纖維|室內", "paper-fiber acoustic panels arranged on a quiet office wall, subtle texture and shadow gaps, natural oak trim, soft side light, detailed interior material study", "3:4"],
  ["綠化屋頂邊緣", "Green Roof Edge Detail", "material", "dalle", "綠屋頂|邊緣|排水", "green roof edge detail showing planting substrate, drainage layer, metal flashing and parapet, clean architectural section perspective, accurate construction logic", "4:3"],
  ["精品旅館立面", "Boutique Hotel Facade", "commercial", "midjourney", "精品旅館|立面|城市", "boutique hotel facade with deep window reveals, textured stone base, warm lobby glow and restrained signage, blue hour architectural photography", "3:4"],
  ["社區型商場中庭", "Community Retail Atrium", "commercial", "dalle", "商場|中庭|社區", "community retail atrium with daylight roof, local shops, planted seating islands and clear circulation, welcoming daytime architectural visualization", "16:9"],
  ["共享辦公塔樓", "Shared Office Tower", "commercial", "stable-diffusion", "辦公|塔樓|露台", "shared office tower with alternating planted terraces, transparent work floors and a shaded public base, crisp morning city light, realistic commercial architecture render", "4:3"],
  ["市場改造餐飲街", "Market Hall Food Street", "commercial", "midjourney", "市場|餐飲|改造", "adaptive reuse market hall food street, exposed trusses, compact vendors, clerestory light and durable tiled floor, lively but orderly interior photograph", "16:9"],
  ["小型展演中心", "Small Performing Arts Center", "commercial", "dalle", "展演|中心|公共", "small performing arts center with folded acoustic facade, generous foyer, plaza steps and evening visitors for scale, polished architectural visualization", "3:4"],
  ["低碳商辦入口", "Low Carbon Office Entry", "commercial", "stable-diffusion", "商辦|低碳|入口", "low-carbon office entrance with timber canopy, bike parking, planted rain garden and transparent lobby, overcast daylight, human-scale commercial design", "4:3"],
  ["城市旅館屋頂酒吧", "Urban Hotel Rooftop Bar", "commercial", "midjourney", "旅館|屋頂|酒吧", "urban hotel rooftop bar with lightweight canopy, planted edge, warm furniture and layered skyline, sunset glow, editorial hospitality architecture photo", "16:9"],
  ["書店與咖啡複合店", "Bookshop Cafe Interior", "commercial", "dalle", "書店|咖啡|室內", "bookshop cafe interior with tall timber shelves, reading tables, terrazzo counter and soft skylight, calm customer activity, realistic interior visualization", "4:3"],
  ["精品零售街角店", "Corner Boutique Retail", "commercial", "stable-diffusion", "零售|街角|展示", "corner boutique retail store with transparent display bays, stone plinth, fine metal details and evening pedestrians, precise street-level architectural photo", "3:4"]
];

const categoryCodes: Record<string, string> = {
  architecture: "A",
  interior: "I",
  landscape: "L",
  drawing: "D",
  urban: "U",
  material: "M",
  commercial: "C"
};

const modelSources: Record<string, string> = {
  midjourney: "https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List",
  "stable-diffusion": "https://platform.stability.ai/docs/api-reference",
  dalle: "https://platform.openai.com/docs/api-reference/images"
};

export const communityPrompts = drafts.map(([titleZh, titleEn, categoryId, modelId, tags, promptText, aspectRatio], index) => {
  const number = index + 7;
  const id = `p-${String(number).padStart(3, "0")}`;
  const code = `${categoryCodes[categoryId] ?? "U"}-${String(number).padStart(3, "0")}`;
  const timestamp = "2026-07-13T00:00:00.000Z";
  return {
    id,
    code,
    titleZh,
    titleEn,
    descriptionZh: `${titleZh}的建築視覺化提示詞，包含主體、材質、光線與鏡位。`,
    promptText,
    negativePrompt,
    categoryId,
    modelIds: [modelId],
    tags: tags.split("|"),
    parameters: { aspectRatio, ...(modelId === "midjourney" ? { raw: true, stylize: 100 } : {}) },
    source: `${source} · ${modelSources[modelId]}`,
    notes: "依公開提示詞社群的主體—材質—光線—鏡位結構重新撰寫；請依實際模型版本微調。",
    isFavorite: false,
    isPublic: true,
    copyCount: 0,
    createdAt: timestamp,
    updatedAt: timestamp
  };
});
