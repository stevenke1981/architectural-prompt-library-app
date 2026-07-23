import sample from "./prompts.sample.json";
import { communityPrompts } from "./prompts.community";

const promptEnhancements: Record<string, readonly string[]> = {
  architecture: [
    "resolve the structural spans, wall thicknesses, drainage edges, entrances and human circulation as buildable architecture; use straight verticals, a 35mm tilt-shift lens, restrained natural color, fine material weathering and people only for credible scale",
    "show a coherent load-bearing system, realistic openings, roof and facade junctions, accessible approach and site relationship; frame from an eye-level three-quarter view with corrected perspective, soft contrast and documentary material detail",
    "prioritize plausible construction, consistent structural bays, environmental response and a legible threshold between public and private space; use editorial architectural photography, accurate proportions, natural light and subtle surface imperfections"
  ],
  interior: [
    "maintain ergonomic clearances, believable joinery, integrated services and an unobstructed circulation route; shoot from seated eye level with a corrected 28mm lens, balanced window exposure, tactile surfaces and restrained editorial styling",
    "show the complete spatial hierarchy, functional furniture spacing, door clearances, ceiling and lighting coordination; use a calm wide interior composition, physically plausible daylight, soft shadows and accurate material transitions",
    "emphasize usable floor area, human-scale fixtures, acoustic or environmental performance and carefully resolved edges; render as natural interior photography with straight lines, realistic texture, neutral color grading and no decorative clutter"
  ],
  landscape: [
    "make grading, drainage, accessible routes, planting communities and maintenance edges visibly coherent; compose at pedestrian or elevated design-review height with seasonally plausible vegetation, natural daylight and realistic human scale",
    "resolve water flow, soil and paving transitions, inclusive circulation, seating and ecological succession as a maintainable landscape; use restrained landscape-architecture photography with accurate plant density, subtle weather and clear spatial depth",
    "show topography, path hierarchy, habitat layers, stormwater behavior and durable construction details; frame as a professional landscape visualization with believable species, calibrated scale figures, soft natural light and no ornamental excess"
  ],
  drawing: [
    "use consistent orthographic or axonometric projection, credible dimensions, disciplined line weights, aligned structural geometry and a clear hierarchy between cut, projection and context; present on warm off-white paper with restrained color accents and no pseudo-text",
    "make every wall, slab, opening, circulation path and technical layer spatially consistent and buildable; use crisp architectural drafting, controlled hatches, generous margins, a limited charcoal and muted-color palette, and legible graphic hierarchy without written labels",
    "prioritize design-review clarity: accurate proportions, aligned grids, explicit spatial or system relationships, clean vector-like linework and restrained material tone; avoid decorative effects, fake annotations and ambiguous geometry"
  ],
  urban: [
    "resolve the street section, pedestrian desire lines, cycling and service access, shade, drainage and active ground-floor edges; use a human-height 35mm view or clear aerial perspective, realistic density, diverse scale figures and restrained daylight",
    "show connected public space, safe crossings, inclusive movement, climate-responsive planting and credible building frontage as one coherent urban system; render with accurate street dimensions, natural activity, corrected perspective and subtle editorial color",
    "prioritize walkability, transit or slow-mobility hierarchy, passive surveillance, flood or heat resilience and maintainable materials; compose as professional urban-design visualization with believable city scale, soft atmospheric depth and no branded signage"
  ],
  material: [
    "reveal fabrication logic, fasteners, joints, tolerances, edge conditions and natural weathering at true architectural scale; use macro or close three-quarter material photography with soft raking light, neutral white balance, high micro-texture and no artificial gloss",
    "show how the material is supported, drained, ventilated or joined to adjacent assemblies; frame a precise close-up with realistic thickness, controlled side light, subtle imperfections and a clean background that preserves construction context",
    "prioritize authentic grain, porosity, patina, module size and buildable junctions rather than a decorative swatch; use restrained high-fidelity material visualization, crisp focal detail, diffuse natural light and physically plausible surface response"
  ],
  commercial: [
    "resolve customer arrival, accessible circulation, service routes, structure, facade modules and durable high-touch finishes; use corrected architectural perspective, natural occupants for scale, balanced interior and exterior exposure, and restrained hospitality styling",
    "show a coherent public threshold, legible wayfinding without readable signage, realistic operational clearances and integrated lighting; frame as premium but natural commercial architecture photography with accurate materials, soft contrast and believable activity",
    "prioritize buildable envelope details, flexible public space, staff and visitor circulation, acoustic comfort and a clear relationship to the street; use an eye-level editorial view, calibrated warm and cool light, straight verticals and no brand mimicry"
  ]
};

const toAssetSlug = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const promptSeed = [...sample, ...communityPrompts].map((prompt, index) => {
  const enhancements = promptEnhancements[prompt.categoryId] ?? promptEnhancements.architecture;
  const titleEn = prompt.titleEn ?? prompt.titleZh;

  return {
    ...prompt,
    promptText: `${prompt.promptText}, ${enhancements[index % enhancements.length]}`,
    image: {
      url: `/images/prompts/prompt-${String(index + 1).padStart(3, "0")}-${toAssetSlug(titleEn)}.webp`,
      alt: `${prompt.titleZh}建築提示詞的原創預覽圖`,
      width: 800,
      height: 600,
      license: "OpenAI-generated project asset; see docs/prompt-image-assets.md"
    }
  };
});
