import type { Gadget } from "./gadgets"

export const MONITOR_IODATA_EX_GD251UH_ASIN = "B0HCND3M61"

export const MONITOR_IODATA_EX_GD251UH_AMAZON_URL =
  "https://www.amazon.co.jp/dp/B0HCND3M61"

/** Amazonアソシエイト（tag=maftracking692187-22） */
export const MONITOR_IODATA_EX_GD251UH_AFFILIATE_PURCHASE_URL =
  "https://www.amazon.co.jp/dp/B0HCND3M61?tag=maftracking692187-22&linkCode=ure&creative=6339&th=1"

export const MONITOR_IODATA_EX_GD251UH_IMAGE =
  "https://m.media-amazon.com/images/I/71jHws-PQNL._AC_SL1500_.jpg"

/** IODATA GCFX EX-GD252UHB — ローカル登録（GearMatch） */
export const monitorIodataExGd251uh: Gadget[] = [
  {
    id: "mon-iodata-ex-gd251uh",
    category: "monitor",
    name: "IODATA GCFX EX-GD252UHB",
    brand: "IO DATA",
    tagline:
      "24.5型FHD 260Hz・HFSパネル・応答0.8ms(GTG)・AdaptiveSync・HDMI/DisplayPort",
    price: 19980,
    rating: 4.5,
    reviews: 484,
    image: MONITOR_IODATA_EX_GD251UH_IMAGE,
    connection: "HDMI / DisplayPort",
    purchaseUrl: MONITOR_IODATA_EX_GD251UH_AMAZON_URL,
    affiliatePurchaseUrl: MONITOR_IODATA_EX_GD251UH_AFFILIATE_PURCHASE_URL,
    vesaStandard: "100×100 mm",
    monitorFilterTags: [
      "size-24",
      "res-fhd",
      "refresh-144-plus",
      "refresh-240-plus",
      "port-hdmi",
      "port-dp",
      "vesa-100",
    ],
    monitorSpreadsheetLTags: [],
    highlights: [
      { label: "画面サイズ", value: "24.5\"" },
      { label: "解像度", value: "FHD (1920 x 1080)" },
      { label: "リフレッシュ", value: "260Hz" },
      { label: "パネル", value: "HFS (高速応答)" },
    ],
    compat: [],
    specGroups: [
      {
        title: "ディスプレイ",
        rows: [
          { label: "画面サイズ", value: "24.5\"" },
          { label: "解像度", value: "FHD (1920 x 1080)" },
          { label: "パネル", value: "HFS (高速応答)" },
          { label: "リフレッシュレート", value: "260Hz" },
          { label: "応答速度", value: "0.8ms (GTG)" },
        ],
      },
      {
        title: "接続端子",
        rows: [
          { label: "HDMI", value: "対応（260Hz）" },
          { label: "DisplayPort", value: "対応（260Hz）" },
        ],
      },
      {
        title: "本体",
        rows: [
          { label: "VESA", value: "100×100 mm" },
          { label: "重量", value: "約 3.2 kg" },
        ],
      },
    ],
  },
]