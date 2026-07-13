export const categories = [
  { id: "", label: "全部" },
  { id: "architecture", label: "建築外觀" },
  { id: "interior", label: "室內設計" },
  { id: "landscape", label: "景觀設計" },
  { id: "drawing", label: "平面／剖面圖" },
  { id: "urban", label: "城市規劃" },
  { id: "material", label: "材質與細節" },
  { id: "commercial", label: "商業建築" },
] as const;

export const models = [
  { id: "", label: "全部模型" },
  { id: "midjourney", label: "Midjourney" },
  { id: "stable-diffusion", label: "Stable Diffusion" },
  { id: "dalle", label: "DALL·E" },
] as const;
