import type { Metadata } from "next"
import { cloudinaryUrl, defaultOgImage, siteConfig } from "@/app/config/site"

export const articleCategories = [
  "Forensic Documentation",
  "Mapping & Photogrammetry",
  "Reality Capture",
  "Thermal Documentation",
  "Construction Documentation",
  "Industrial Hygiene / Existing Conditions",
  "Company News",
] as const

export type ArticleCategory = (typeof articleCategories)[number]
export type ArticleTier = "core" | "supporting"

export type Article = {
  slug: string
  title: string
  description: string
  excerpt: string
  /** On-page line under the title when it should differ from the excerpt. */
  subtitle?: string
  category: ArticleCategory
  publishedAt: string
  updatedAt?: string
  author: string
  /** Omitted until a final hero is supplied. Listing cards then render without an image. */
  heroImage?: string
  heroAlt: string
  heroCaption?: string
  /** Show the hero caption without consuming a numbered figure. */
  unnumberedHeroCaption?: boolean
  /** Intrinsic hero size. When set, the hero keeps this aspect ratio instead of a cropped 16:10 frame. */
  heroWidth?: number
  heroHeight?: number
  /** Shown in place of heroImage on the article page until a final image is supplied. */
  heroPlaceholder?: { label: string; detail: string }
  /** Document title when it should differ from the on-page headline. */
  seoTitle?: string
  ogTitle?: string
  ogDescription?: string
  /** Index and homepage card text when it should differ from the article dek. */
  cardExcerpt?: string
  readingTime: string
  relatedSlugs: string[]
  featured?: boolean
  listed?: boolean
  noindex?: boolean
  tier: ArticleTier
}

export const articles: Article[] = [
  {
    slug: "how-to-identify-solar-pv-thermal-anomalies",
    title: "How to Identify Thermal Anomalies in Solar PV Systems",
    seoTitle: "How to Identify Thermal Anomalies in Solar PV Systems | SterFlies",
    description:
      "Learn how to identify solar PV thermal patterns, from cell hotspots and bypassed substrings to string and combiner anomalies, and what confirms each finding.",
    ogTitle: "How to Identify Thermal Anomalies in Solar PV Systems",
    ogDescription:
      "Learn how to identify solar PV thermal patterns, from cell hotspots and bypassed substrings to string and combiner anomalies, and what confirms each finding.",
    excerpt:
      "Learn how to identify solar PV thermal patterns, from cell hotspots and bypassed substrings to string and combiner anomalies, and what confirms each finding.",
    subtitle:
      "A field guide to reading the shape, scale, and distribution of heat patterns across solar cells, modules, strings, and larger electrical groups.",
    category: "Thermal Documentation",
    publishedAt: "2026-12-16",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790270143/thermal_nocmwf.png",
      1600
    ),
    heroAlt:
      "Illustrative infrared view of a ground-mounted solar farm with an inset magnifying one warm area.",
    heroCaption:
      "Illustrative thermal overview of a ground-mounted PV array, with a detail view at module scale.",
    unnumberedHeroCaption: true,
    readingTime: "14 min read",
    relatedSlugs: [
      "thermal-reporting-standards-iec-62446-3",
      "solar-thermal-anomalies-drone-based-pv-inspections",
      "thermal-imaging-industrial-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "spearatlas-drone-mapping-project-delivery",
    title:
      "Introducing SpearAtlas: A Better Way to Share Drone Maps, 3D Models, and Reality Capture Projects",
    seoTitle: "SpearAtlas: Drone Mapping & 3D Project Delivery | SterFlies",
    description:
      "Discover how SpearAtlas helps mapping professionals organize, view, annotate, and share drone maps, 3D models, point clouds, and project files.",
    ogTitle: "SpearAtlas: Drone Mapping & 3D Project Delivery",
    ogDescription:
      "Discover how SpearAtlas helps mapping professionals organize, view, annotate, and share drone maps, 3D models, point clouds, and project files.",
    excerpt:
      "An in-depth look at SpearAtlas, a browser-based workspace for organizing and delivering orthomosaics, 3D models, point clouds, inspection imagery, and other reality-capture outputs.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2026-12-13",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1786293865/Screenshot_2026-08-09_112812_h6sqk7.png",
      1600
    ),
    heroAlt:
      "SpearAtlas mission hub for a demonstration project, with rooms for an orthomosaic, a 3D model, images, video, a linked virtual tour, and supporting files.",
    heroCaption:
      "SpearAtlas mission hub for a demonstration project. An orthomosaic, a 3D model, images, video, a linked virtual tour, and supporting files are organized as rooms in one project.",
    heroWidth: 2085,
    heroHeight: 1264,
    readingTime: "17 min read",
    relatedSlugs: [
      "tracking-construction-progress-with-drone-mapping",
      "3d_model",
      "point-clouds-site-documentation",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "workplace-incident-scene-documentation-before-cleanup",
    title: "After a Workplace Incident: Documenting the Scene Before Cleanup",
    seoTitle: "Workplace Incident Scene Documentation | SterFlies",
    description:
      "Learn how workplace incident scenes are documented before cleanup, including equipment positions, aerial mapping, photographs, digital records, and limitations.",
    ogTitle: "Workplace Incident Scene Documentation",
    ogDescription:
      "Learn how workplace incident scenes are documented before cleanup, including equipment positions, aerial mapping, photographs, digital records, and limitations.",
    excerpt:
      "A practical look at documenting workplace incident scenes before conditions change, from equipment positions and ground details to aerial mapping and digital records.",
    category: "Forensic Documentation",
    publishedAt: "2026-12-11",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1797007825/Drone_Survey_Over_Muddy_Construction_Site_cdazyx.png",
      1600
    ),
    heroAlt:
      "Illustrative aerial documentation of a disturbed construction site with damaged fencing, exposed soil, and a drone surveying the area.",
    heroCaption:
      "Illustrative construction site with disturbed soil, damaged temporary fencing, a concrete culvert section, and a drone over the work area. This is not a record of an actual SterFlies investigation.",
    readingTime: "14 min read",
    relatedSlugs: [
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "forensic-mapping-incident-investigations",
      "drone-mapping-forensic-site-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "drone-mapping-vs-3d-scanning-thermal-imaging",
    title: "Drone Mapping vs. 3D Scanning vs. Thermal Imaging: Choosing the Right Method",
    seoTitle: "Drone Mapping vs. 3D Scanning vs. Thermal Imaging | SterFlies",
    description:
      "Compare drone mapping, 3D scanning, thermal imaging, and aerial photography through real project examples, interactive maps, and practical use cases.",
    ogTitle: "Drone Mapping vs. 3D Scanning vs. Thermal Imaging",
    ogDescription:
      "Compare drone mapping, 3D scanning, thermal imaging, and aerial photography through real project examples, interactive maps, and practical use cases.",
    excerpt:
      "Compare 2D drone maps, 3D models, terrestrial scanning, thermal imaging, and aerial photography through real project examples and interactive site viewers.",
    cardExcerpt:
      "Compare 2D drone maps, 3D models, terrestrial scanning, thermal imaging, and aerial photography through real project examples and interactive site viewers.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2026-12-04",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1771948443/pix4d-drone-inspection-thermal-solar-panels-11_otoqbt.jpg",
      1600
    ),
    heroAlt:
      "Aerial photogrammetry model of a solar array, with green camera-position markers above the rows of modules.",
    heroCaption:
      "A reconstructed solar array with the camera positions from the mapping flight. The green markers show where photographs were taken. They are not temperature readings.",
    readingTime: "16 min read",
    relatedSlugs: [
      "tracking-construction-progress-with-drone-mapping",
      "3d_model",
      "solar-thermal-anomalies-drone-based-pv-inspections",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "mapping-chemical-exposure-locations-3d-reality-capture",
    title:
      "Mapping Chemical Exposure Locations: Using 3D Reality Capture to Examine Distances and Work Areas",
    seoTitle: "3D Mapping of Chemical Exposure Locations | SterFlies",
    description:
      "How 3D reality capture helps investigators examine worker positions, equipment distances, and site layout during chemical exposure work.",
    ogTitle: "3D Mapping of Chemical Exposure Locations",
    ogDescription:
      "How 3D reality capture helps investigators examine worker positions, equipment distances, and site layout during chemical exposure work.",
    subtitle:
      "How a spatial record can clarify where someone worked, what equipment surrounded them, and which questions still require industrial hygiene evidence.",
    excerpt:
      "Three dimensional reality capture can help investigators examine where workers were located relative to industrial tanks, equipment, and surrounding structures during suspected chemical exposure incidents.",
    cardExcerpt:
      "Three dimensional reality capture can help investigators examine reported worker positions, equipment distances, and surrounding industrial conditions during suspected chemical exposure investigations.",
    category: "Forensic Documentation",
    publishedAt: "2026-11-20",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1795212434/Industrial_Plant_Holographic_Scan-1_p3f1pj.png",
      1600
    ),
    heroAlt:
      "Illustrative industrial processing facility showing a chemical storage tank and surrounding equipment transitioning into a three dimensional point cloud.",
    readingTime: "10 min read",
    relatedSlugs: [
      "matterport-3d-scanning-safety-investigations",
      "reality-capture-industrial-hygiene-field-investigations",
      "remote-site-review-spatial-context-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "thermal-imaging-industrial-investigations",
    title:
      "Thermal Imaging in Industrial Investigations: What Temperature Patterns Can and Cannot Tell Us",
    seoTitle: "Thermal Imaging in Industrial Investigations | SterFlies",
    description:
      "What thermal imaging can show in an industrial investigation, including emissivity, reflections, and the limits of infrared measurement.",
    ogTitle: "Thermal Imaging in Industrial Investigations",
    ogDescription:
      "What thermal imaging can show in an industrial investigation, including emissivity, reflections, and the limits of infrared measurement.",
    excerpt:
      "Thermal cameras can reveal temperature patterns that warrant closer examination, but interpreting those images requires an understanding of emissivity, reflections, operating conditions, and measurement limitations.",
    cardExcerpt:
      "Thermal imaging can reveal temperature patterns in industrial equipment, but interpreting those patterns requires an understanding of measurement limitations and operating conditions.",
    category: "Thermal Documentation",
    publishedAt: "2026-11-17",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1795194327/Thermal_Inspection_at_Sunset-3_d2tm9l.png",
      1600
    ),
    heroAlt:
      "Illustrative thermal inspection of industrial piping and a storage tank using a handheld infrared camera.",
    readingTime: "11 min read",
    relatedSlugs: [
      "thermal101_blog",
      "documenting-industrial-machinery-after-workplace-incident",
      "forensic-mapping-incident-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-commercial-property-damage-before-restoration",
    title: "Documenting Commercial Property Damage Before Restoration Begins",
    seoTitle: "Commercial Property Damage Documentation | SterFlies",
    description:
      "Photography and 3D reality capture for commercial property damage before restoration, so visible conditions remain available for review.",
    ogTitle: "Commercial Property Damage Documentation",
    ogDescription:
      "Photography and 3D reality capture for commercial property damage before restoration, so visible conditions remain available for review.",
    subtitle:
      "A practical field record for property owners, restoration teams, consultants, and insurance reviewers",
    excerpt:
      "Commercial property restoration can quickly change the conditions left behind by water intrusion, storms, and other damage. Learn how reality capture and organized photography support documentation before repairs begin.",
    cardExcerpt:
      "Commercial property damage can change quickly once cleanup and restoration begin. Learn how photography and reality capture help document visible conditions for technical review.",
    category: "Forensic Documentation",
    publishedAt: "2026-11-12",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1794842824/Water-Damaged_Office_with_Collapsed_Ceiling-2_avufd7.png",
      1600
    ),
    heroAlt:
      "Illustrative water damaged commercial office interior showing damaged ceiling panels, exposed insulation, stained walls, and standing water.",
    readingTime: "11 min read",
    relatedSlugs: [
      "documenting-mold-assessments-and-supporting-safety-decisions",
      "reality-capture-industrial-hygiene-field-investigations",
      "remote-site-review-spatial-context-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-industrial-fire-explosion-scenes-3d",
    title: "After the Fire: Documenting Industrial Fire and Explosion Scenes in 3D",
    seoTitle: "Industrial Fire & Explosion Scene Documentation | SterFlies",
    description:
      "Aerial mapping, 3D reality capture, and photography for industrial fire and explosion scenes used in forensic and technical review.",
    ogTitle: "Industrial Fire & Explosion Scene Documentation",
    ogDescription:
      "Aerial mapping, 3D reality capture, and photography for industrial fire and explosion scenes used in forensic and technical review.",
    subtitle:
      "What to capture, when access is restricted, and how spatial records can assist a qualified investigation.",
    excerpt:
      "Industrial fires can leave damaged equipment, unstable structures, and complex debris fields. Learn how reality capture supports the documentation of physical conditions for investigative review.",
    cardExcerpt:
      "Industrial fires can leave damaged equipment, unstable structures, and complex debris fields. Learn how aerial mapping and 3D reality capture support technical documentation for forensic review.",
    category: "Forensic Documentation",
    publishedAt: "2026-11-11",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1794500388/Aerial_View_of_a_Burned_Industrial_Warehouse_cz0ivz.png",
      1600
    ),
    heroAlt:
      "Illustrative aerial view of a fire damaged industrial warehouse showing collapsed roofing, exposed structural framing, and surrounding site conditions.",
    readingTime: "10 min read",
    relatedSlugs: [
      "documenting-industrial-machinery-after-workplace-incident",
      "drone-mapping-forensic-site-investigations",
      "forensic-mapping-incident-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "tracking-construction-progress-with-drone-mapping",
    title:
      "Tracking Construction Progress With Drone Mapping: From Site Conditions to Project Records",
    seoTitle: "Construction Progress Mapping With Drones | SterFlies",
    description:
      "Recurring drone mapping for construction teams recording site conditions, grading, earthwork, and project progress over time.",
    ogTitle: "Construction Progress Mapping With Drones",
    ogDescription:
      "Recurring drone mapping for construction teams recording site conditions, grading, earthwork, and project progress over time.",
    excerpt:
      "Recurring drone mapping provides construction teams with a visual record of changing site conditions, earthwork, access routes, and project progress.",
    cardExcerpt:
      "How recurring drone mapping helps construction teams document site conditions, monitor progress, review earthwork, and maintain organized project records.",
    category: "Construction Documentation",
    publishedAt: "2026-11-07",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1788288246/side-by-side_iaycho.png",
      1600
    ),
    heroAlt:
      "Side-by-side aerial orthomosaic comparison showing construction site conditions at two different stages of development.",
    readingTime: "15 min read",
    relatedSlugs: [
      "construction-progress-monitoring-best-practices",
      "orthomosaic_blog",
      "drone-mapping-forensic-site-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "planning-3d-scan-avoid-missing-site-details",
    title: "Planning a 3D Scan: How to Avoid Missing Critical Site Details",
    seoTitle: "Planning a 3D Scan for Site Documentation | SterFlies",
    description:
      "Learn how to plan 3D scanning assignments, reduce missing geometry, position cameras around equipment, and verify scan coverage before leaving a site.",
    ogTitle: "Planning a 3D Scan for Site Documentation",
    ogDescription:
      "Learn how to plan 3D scanning assignments, reduce missing geometry, position cameras around equipment, and verify scan coverage before leaving a site.",
    excerpt:
      "A practical technical guide to planning 3D scanning assignments, minimizing missing geometry, and checking scan coverage in complex industrial environments.",
    cardExcerpt:
      "A technical guide to planning 3D scanning assignments, avoiding missing geometry, and reviewing scan coverage in industrial environments.",
    category: "Reality Capture",
    publishedAt: "2026-11-04",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1793826682/UHgry8vSJAFtcPqdS9pZaue_0AnsyKXHzboAAJezaXFTrzyIIvbTwAxXuujai28N8WFTFsjCIt3uAU7rqGppZWXOd77H0Q90T9-IQFBlbBSaQYi0ROAnYB6PYKu5XY6LcyoCOpAkdCuekbobIm4uR7Xcbf0UczT0Ckh71cCJSWhKzsF5AF8dmIIuaY8zT7nx_tqhpmk.jpg",
      1600
    ),
    heroAlt:
      "Professional 3D scanning camera positioned inside an industrial facility for reality capture documentation.",
    readingTime: "8 min read",
    relatedSlugs: [
      "matterport-3d-scanning-safety-investigations",
      "point-clouds-site-documentation",
      "remote-site-review-spatial-context-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "sterflies-joins-spear-lancaster",
    title:
      "SterFlies Joins Spear + Lancaster, Expanding Field Documentation and Reality Capture Capabilities",
    seoTitle: "SterFlies Joins Spear + Lancaster | Company Announcement",
    description:
      "SterFlies is now a division of Spear + Lancaster, expanding forensic mapping, aerial documentation, thermal imaging, and reality capture services.",
    ogTitle: "SterFlies Joins Spear + Lancaster | Company Announcement",
    ogDescription:
      "SterFlies is now a division of Spear + Lancaster, expanding forensic mapping, aerial documentation, thermal imaging, and reality capture services.",
    excerpt:
      "SterFlies is now a division of Spear + Lancaster, expanding forensic mapping, aerial documentation, thermal imaging, and reality capture services.",
    category: "Company News",
    publishedAt: "2026-10-30",
    author: "SterFlies",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1793376894/image-collage-FM_rnnccz.png",
      1600
    ),
    heroAlt:
      "Collage of SterFlies field documentation, including aerial views, thermal imagery, and spatial capture.",
    readingTime: "7 min read",
    relatedSlugs: [
      "matterport-3d-scanning-safety-investigations",
      "drone-mapping-forensic-site-investigations",
      "point-clouds-site-documentation",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-confined-space-incident-scenes",
    title: "Documenting Confined Space Incident Scenes: What Reality Capture Can Preserve",
    seoTitle: "Confined Space Incident Documentation | SterFlies",
    description:
      "What 3D reality capture can preserve at a confined space incident, including access, internal geometry, and equipment locations.",
    ogTitle: "Confined Space Incident Documentation",
    ogDescription:
      "What 3D reality capture can preserve at a confined space incident, including access, internal geometry, and equipment locations.",
    excerpt:
      "Confined space investigations often involve restricted access and complex interior environments. Learn how reality capture can help document physical conditions for technical review.",
    cardExcerpt:
      "Confined space investigations can involve restricted access, limited visibility, and complex interior environments. Learn how reality capture can support technical site documentation.",
    category: "Forensic Documentation",
    publishedAt: "2026-10-27",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1793379496/confined_-_hero_bfvf43.jpg",
      1600
    ),
    heroAlt:
      "Industrial confined space entry showing restricted access to an enclosed industrial environment.",
    readingTime: "8 min read",
    relatedSlugs: [
      "documenting-industrial-machinery-after-workplace-incident",
      "matterport-3d-scanning-safety-investigations",
      "remote-site-review-spatial-context-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-industrial-machinery-after-workplace-incident",
    title: "Documenting Industrial Machinery After a Workplace Incident",
    seoTitle: "Industrial Machinery Incident Documentation | SterFlies",
    subtitle: "What investigators need to see, record, and verify",
    description:
      "Photography and 3D reality capture for industrial machinery investigations, including guarding, controls, and visible equipment conditions.",
    ogTitle: "Industrial Machinery Incident Documentation",
    ogDescription:
      "Photography and 3D reality capture for industrial machinery investigations, including guarding, controls, and visible equipment conditions.",
    excerpt: "What investigators need to see, record, and verify",
    cardExcerpt:
      "Industrial machinery investigations require careful documentation of equipment, protective features, and surrounding work environments. Learn how technical documentation supports subsequent investigative review.",
    category: "Forensic Documentation",
    publishedAt: "2026-10-23",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1793027512/Screenshot_2026-10-26_101115_n7doh2.png",
      1600
    ),
    heroAlt:
      "Large industrial manufacturing facility showing production equipment, machinery arrangements, and surrounding work areas.",
    readingTime: "6 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "matterport-3d-scanning-safety-investigations",
      "point-clouds-site-documentation",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "when-to-use-drones-workplace-safety-investigations",
    title: "When Drones Belong in a Workplace Safety Investigation",
    seoTitle: "When to Use Drones in Workplace Safety Investigations | SterFlies",
    subtitle: "Knowing when an aerial view helps—and when it creates more problems.",
    description:
      "When should safety investigators use drones? Learn how aerial documentation supports incident investigations, reduces hazardous access, and fits into fieldwork.",
    ogTitle: "When to Use Drones in Workplace Safety Investigations",
    ogDescription:
      "When should safety investigators use drones? Learn how aerial documentation supports incident investigations, reduces hazardous access, and fits into fieldwork.",
    excerpt: "Knowing when an aerial view helps—and when it creates more problems.",
    cardExcerpt:
      "A practical look at when drone technology belongs in workplace incident investigations, including safety considerations, deployment planning, and regulatory requirements.",
    category: "Forensic Documentation",
    publishedAt: "2026-10-20",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790887485/article1_visual_1_hero_clean_qcbgwe.png",
      1600
    ),
    heroAlt:
      "Aerial view of a multistory construction site showing elevated work areas, equipment, and surrounding structures.",
    readingTime: "6 min read",
    relatedSlugs: [
      "drone-mapping-forensic-site-investigations",
      "forensic-mapping-incident-investigations",
      "remote-site-review-spatial-context-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "matterport-3d-scanning-safety-investigations",
    title: "Matterport and 3D Scanning in Safety Investigations",
    seoTitle: "Matterport 3D Scanning for Safety Investigations | SterFlies",
    subtitle:
      "How spatial capture preserves existing conditions, supports technical review, and helps investigative teams understand complex work sites",
    description:
      "How spatial capture preserves existing conditions, supports technical review, and helps investigative teams understand complex work sites.",
    ogTitle: "Matterport 3D Scanning for Safety Investigations",
    ogDescription:
      "How spatial capture preserves existing conditions, supports technical review, and helps investigative teams understand complex work sites.",
    excerpt:
      "How spatial capture preserves existing conditions, supports technical review, and helps investigative teams understand complex work sites.",
    cardExcerpt:
      "How spatial capture preserves existing conditions and helps investigative teams understand complex work sites.",
    category: "Reality Capture",
    publishedAt: "2026-10-16",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790966269/Massive_manufacturing_plant_02_Pro3_1960x1080px_d9uhto.png",
      1600
    ),
    heroAlt: "Matterport Pro3 reality capture of a large industrial manufacturing facility.",
    readingTime: "9 min read",
    relatedSlugs: [
      "remote-site-review-spatial-context-reality-capture",
      "documenting-crane-rigging-incident-sites-reality-capture",
      "point-clouds-site-documentation",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-crane-rigging-incident-sites-reality-capture",
    title: "Documenting Crane and Rigging Incident Sites with Reality Capture",
    seoTitle: "Crane and Rigging Incident Site Documentation | SterFlies",
    subtitle:
      "Preserving crane setup, support conditions, work zone geometry, and the larger site before it changes",
    description:
      "Aerial mapping and 3D reality capture for crane and rigging incidents, including setup, ground support, and work-zone geometry.",
    ogTitle: "Documenting Crane and Rigging Incident Sites with Reality Capture",
    ogDescription:
      "Aerial mapping and 3D reality capture for crane and rigging incidents, including setup, ground support, and work-zone geometry.",
    excerpt:
      "Preserving crane setup, support conditions, work zone geometry, and the larger site before it changes.",
    cardExcerpt:
      "How aerial mapping, photography, and 3D capture can preserve crane setup, work zone geometry, and surrounding site context before conditions change.",
    category: "Forensic Documentation",
    publishedAt: "2026-09-30",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790887485/article1_visual_1_hero_clean_qcbgwe.png",
      1600
    ),
    heroAlt: "3D reality capture view of an active construction site with a tower crane",
    readingTime: "9 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "remote-site-review-spatial-context-reality-capture",
      "point-clouds-site-documentation",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "reality-capture-industrial-hygiene-field-investigations",
    title: "How Reality Capture Can Strengthen Industrial Hygiene Field Investigations",
    seoTitle: "Reality Capture for Industrial Hygiene | SterFlies",
    subtitle:
      "Using site documentation to preserve sampling locations, work conditions, ventilation context, and the physical layout around an exposure assessment",
    description:
      "How reality capture preserves sampling locations, work areas, ventilation context, and site layout for industrial hygiene review.",
    ogTitle: "Reality Capture for Industrial Hygiene",
    ogDescription:
      "How reality capture preserves sampling locations, work areas, ventilation context, and site layout for industrial hygiene review.",
    excerpt:
      "Using site documentation to preserve sampling locations, work conditions, ventilation context, and the physical layout around an exposure assessment.",
    cardExcerpt:
      "How spatial documentation can preserve sampling locations, work areas, ventilation context, and site conditions for later industrial hygiene review.",
    category: "Industrial Hygiene / Existing Conditions",
    publishedAt: "2026-09-28",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790966293/Screenshot_2026-01-08_145836_y28eaf.png",
      1600
    ),
    heroAlt:
      "Matterport interior reality capture showing the layout of a residential or indoor assessment space",
    readingTime: "8 min read",
    relatedSlugs: [
      "why-existing-conditions-documentation-is-critical-for-ih-investigations",
      "remote-site-review-spatial-context-reality-capture",
      "thermal101_blog",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-excavation-trenching-incidents-before-site-changes",
    title: "Documenting Excavation and Trenching Incidents Before the Site Changes",
    seoTitle: "Documenting Excavation and Trenching Incidents | SterFlies",
    subtitle:
      "Preserving excavation geometry, surrounding conditions, and spatial relationships for later professional review",
    description:
      "Learn how spatial documentation can preserve trench geometry, equipment, access, spoil, water, protective systems, and site context before conditions change.",
    ogTitle: "Documenting Excavation and Trenching Incidents Before the Site Changes",
    ogDescription:
      "How technical field documentation can preserve excavation geometry, equipment locations, access, protective systems, and surrounding site context before the physical scene changes.",
    excerpt:
      "Excavation scenes can change quickly after an incident. Structured photography, mapping, 3D capture, and site context can preserve visible conditions for later professional review.",
    cardExcerpt:
      "Why trench geometry, access, equipment, spoil, protective systems, and surrounding site context should be documented while the physical scene still exists.",
    category: "Forensic Documentation",
    publishedAt: "2026-09-25",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790350981/trench-exca-hero_vngsqq.png",
      1600
    ),
    heroAlt:
      "Three dimensional excavation site documentation showing an open trench, protective system, equipment, spoil, access, and surrounding work area.",
    heroCaption:
      "Excavation documentation is most useful when the trench and the surrounding work area are preserved as one physical scene.",
    readingTime: "14 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "drone-mapping-forensic-site-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "remote-site-review-spatial-context-reality-capture",
    title:
      "Remote Site Review After Conditions Change: Preserving Spatial Context with Interactive Reality Capture",
    seoTitle: "Remote Site Review with Reality Capture | SterFlies",
    description:
      "How interactive reality capture preserves spatial context for remote review after a site has been cleaned, repaired, or changed.",
    ogTitle: "Remote Site Review After Conditions Change",
    ogDescription:
      "How interactive site documentation can preserve orientation, spatial relationships, annotations, and reviewable context after the original environment changes.",
    excerpt:
      "Reality capture can preserve more than images. It can preserve the spatial relationships that allow qualified professionals to revisit and understand a documented site after the physical environment has changed.",
    cardExcerpt:
      "How interactive spatial documentation helps later reviewers understand rooms, equipment, structures, access, terrain, and other site relationships after original conditions have changed.",
    category: "Reality Capture",
    publishedAt: "2026-09-24",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1772565231/3606565c-d081-427a-af68-381048977316_tiuzbt.png",
      1600
    ),
    heroAlt:
      "Interactive reality capture site record used for remote review of documented site conditions and spatial relationships.",
    heroCaption:
      "A spatial site record can preserve relationships that remain reviewable after physical conditions change.",
    readingTime: "18 min read",
    relatedSlugs: [
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
      "forensic-mapping-incident-investigations",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "point-clouds-site-documentation",
    title:
      "Point Clouds for Site Documentation: What They Are, What You Can Measure, and Their Limitations",
    seoTitle: "Point Clouds: Measurements & Limitations | SterFlies",
    description:
      "What a photogrammetric point cloud contains, how it differs from a mesh or an orthomosaic, and what still limits a later measurement.",
    excerpt: "A point cloud samples visible surfaces. It is not a picture, a mesh, or a survey.",
    category: "Reality Capture",
    publishedAt: "2026-09-23",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770228255/construction_model_point_cloud_zjshmk.webp",
      1600
    ),
    heroAlt: "Photogrammetric point cloud of a documented construction site",
    heroCaption:
      "A photogrammetric point cloud samples visible surfaces so later review can look at geometry, not only a single photograph.",
    readingTime: "9 min read",
    relatedSlugs: [
      "3d_model",
      "orthomosaic_blog",
      "rtk-ground-control-checkpoints-drone-mapping",
      "volumetric_blog",
      "forensic-mapping-incident-investigations",
      "exterior-photogrammetry-interior-reality-capture",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "rtk-ground-control-checkpoints-drone-mapping",
    title: "RTK, Ground Control, and Checkpoints: What They Actually Mean for Drone Mapping Accuracy",
    seoTitle: "RTK, Ground Control & Checkpoints | SterFlies",
    description:
      "Why mapping accuracy is not one number, what RTK and ground control do, and why a checkpoint is a test rather than a guarantee.",
    excerpt: "RTK, control, and checkpoints answer different questions. None of them is a universal accuracy.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2026-09-23",
    author: "Jerome Sterling",
    heroImage: "/STERFLIES_TOPODEMO.png",
    heroAlt: "Photogrammetric terrain surface used to review mapped site context",
    heroCaption:
      "A mapped surface is only as well placed as the capture, the control, and the checks used for that project.",
    readingTime: "10 min read",
    relatedSlugs: [
      "point-clouds-site-documentation",
      "orthomosaic_blog",
      "volumetric_blog",
      "topography_blog",
      "3d_model",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "exterior-photogrammetry-interior-reality-capture",
    title: "Combining Exterior Photogrammetry with Interior Reality Capture",
    seoTitle: "Exterior Photogrammetry & Interior Capture | SterFlies",
    description:
      "When site documentation needs both exterior photogrammetry and an interior walkthrough, and what those two datasets still do not share.",
    excerpt: "An aerial model and an interior walkthrough preserve different parts of the same site.",
    category: "Reality Capture",
    publishedAt: "2026-09-23",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1769103746/ext-int3D_h28l56.jpg",
      1600
    ),
    heroAlt: "Exterior model and interior floor record of a documented building",
    heroCaption:
      "Exterior photogrammetry and an interior walkthrough preserve different parts of the same site.",
    readingTime: "7 min read",
    relatedSlugs: [
      "what-is-forensic-site-documentation",
      "point-clouds-site-documentation",
      "forensic-mapping-incident-investigations",
      "why-existing-conditions-documentation-is-critical-for-ih-investigations",
      "3d_model",
    ],
    featured: false,
    listed: true,
    tier: "core",
  },
  {
    slug: "drone-mapping-forensic-site-investigations",
    title: "How Drone Mapping Can Support Forensic Site Investigations",
    seoTitle: "Drone Mapping for Forensic Investigations | SterFlies",
    description:
      "How aerial mapping preserves site layout and surrounding context for a forensic investigation, and where ground documentation is still required.",
    excerpt:
      "What a mapped aerial record can preserve for later review, and where ground-based capture is still required.",
    category: "Forensic Documentation",
    publishedAt: "2026-09-22",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790115483/Hero-forensic-mapping_rctzro.png",
      1600
    ),
    heroAlt:
      "Aerial construction site, point clouds, thermal imagery, and an interior floor record used for forensic site documentation",
    heroCaption: "Aerial, spatial, thermal, and interior records can preserve site context for later review.",
    readingTime: "9 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "what-is-forensic-site-documentation",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
      "chain-of-custody-digital-site-documentation-litigation",
    ],
    featured: true,
    listed: true,
    tier: "supporting",
  },
  {
    slug: "forensic-mapping-incident-investigations",
    title: "Forensic Mapping for Incident Investigations",
    description:
      "How aerial and ground-based reality capture can preserve spatial site context for later incident-investigation review.",
    excerpt:
      "Preserving layout, access, and surrounding conditions after an incident scene begins to change.",
    category: "Forensic Documentation",
    publishedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1790270345/interiorscan_nu3jqu.png",
      1600
    ),
    heroAlt:
      "Cutaway view of an industrial interior reality capture showing tanks, structural framing, equipment, and a floor-plan inset with location markers.",
    heroCaption:
      "A cutaway interior model can keep equipment, structure, and marked locations in one reviewable record.",
    readingTime: "9 min read",
    relatedSlugs: [
      "drone-mapping-forensic-site-investigations",
      "what-is-forensic-site-documentation",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
      "chain-of-custody-digital-site-documentation-litigation",
      "digital-evidence-3d-reality-capture-legal-disputes",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "what-is-forensic-site-documentation",
    title: "What Is Forensic Site Documentation",
    description:
      "Forensic site documentation preserves physical conditions as reviewable spatial records after a site has changed.",
    excerpt:
      "Why isolated photographs are not enough when later review needs layout, scale, and spatial relationships.",
    category: "Forensic Documentation",
    publishedAt: "2026-02-04",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1768153123/indoor-mapping-pix4d-pix4dmapper-spherical-camera-360_puyy1y.jpg",
      1600
    ),
    heroAlt: "Interior spatial documentation used to preserve site conditions for later review",
    readingTime: "8 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
      "digital-evidence-3d-reality-capture-legal-disputes",
      "chain-of-custody-digital-site-documentation-litigation",
      "why-existing-conditions-documentation-is-critical-for-ih-investigations",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
    title: "Why Expert Witnesses Need More Than Photographs to Analyze a Site",
    seoTitle: "3D Site Documentation for Expert Witnesses | SterFlies",
    description:
      "Expert review depends on orientation, scale, and spatial relationships that isolated photographs often cannot reconstruct.",
    excerpt:
      "How missing context increases ambiguity for expert review after site conditions have changed.",
    category: "Forensic Documentation",
    publishedAt: "2026-03-05",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/pointclouds-camerapoints.webp",
    heroAlt: "Camera positions over a mapped site record used for spatial review",
    readingTime: "8 min read",
    relatedSlugs: [
      "forensic-mapping-incident-investigations",
      "what-is-forensic-site-documentation",
      "chain-of-custody-digital-site-documentation-litigation",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "why-existing-conditions-documentation-is-critical-for-ih-investigations",
    title: "Why Existing Conditions Documentation Is Critical for IH Investigations",
    seoTitle: "Existing Conditions in Industrial Hygiene | SterFlies",
    description:
      "Existing-conditions documentation preserves site context for industrial hygiene and environmental investigations without replacing professional judgment.",
    excerpt:
      "Why visual and spatial records matter when mold, IAQ, and environmental sites change before a report is reviewed.",
    category: "Industrial Hygiene / Existing Conditions",
    publishedAt: "2026-01-11",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1768151899/Mold-Inspection-image-5_ceiqaj.webp",
      1600
    ),
    heroAlt: "Interior conditions documented for later industrial hygiene review",
    readingTime: "7 min read",
    relatedSlugs: [
      "documenting-mold-assessments-and-supporting-safety-decisions",
      "what-is-forensic-site-documentation",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-mold-assessments-and-supporting-safety-decisions",
    title: "Documenting Mold Assessments and Supporting Safety Decisions",
    seoTitle: "3D Documentation for Mold Assessments | SterFlies",
    description:
      "How interior and exterior documentation can preserve moisture and sampling context for mold assessments without performing the assessment itself.",
    excerpt:
      "A documentation approach that preserves moisture, sampling, and spatial context for qualified industrial hygiene review.",
    category: "Industrial Hygiene / Existing Conditions",
    publishedAt: "2026-01-23",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1768335085/Screenshot_2026-01-13_140858_guyvz2.png",
      1600
    ),
    heroAlt: "Annotated interior documentation used to preserve sampling and location context",
    readingTime: "8 min read",
    relatedSlugs: [
      "why-existing-conditions-documentation-is-critical-for-ih-investigations",
      "what-is-forensic-site-documentation",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "orthomosaic_blog",
    title: "Understanding Orthomosaic Mapping",
    description:
      "How overlapping image capture and photogrammetric processing create scaled aerial maps for site layout, progress, and later comparison.",
    excerpt:
      "What an orthomosaic is, how it is produced, and why a mapped record differs from a photograph.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2025-07-15",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1754424448/TOPO_DEMO_transparent_mosaic_group1_yeqeyn.png",
      1600
    ),
    heroAlt: "Orthomosaic map of a documented site",
    readingTime: "6 min read",
    relatedSlugs: ["3d_model", "construction-progress-monitoring-best-practices", "volumetric_blog"],
    listed: true,
    tier: "core",
  },
  {
    slug: "3d_model",
    title: "Exploring Interactive 3D Models",
    description:
      "How photogrammetric 3D models preserve site geometry for remote review, measurement, and comparison over time.",
    excerpt:
      "How overlapping stills become a navigable 3D record, and where that record is useful.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2025-07-15",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/3DThumbnail.webp",
    heroAlt: "Photogrammetric 3D reconstruction of a structure",
    readingTime: "8 min read",
    relatedSlugs: [
      "orthomosaic_blog",
      "construction-progress-monitoring-best-practices",
      "rebuilding-reality-defensible-digital-site-environments",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "why-site-conditions-should-be-documented-before-they-are-altered-blog",
    title: "Why Site Conditions Should Be Documented Before They Are Altered",
    seoTitle: "Documenting Site Conditions Before They Change | SterFlies",
    description:
      "Why existing conditions should be preserved before repairs, demolition, or construction change the site.",
    excerpt: "Document conditions while they still exist, before repairs or remediation change the site.",
    category: "Forensic Documentation",
    publishedAt: "2026-01-08",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1767906103/Screenshot_2026-01-08_145836_zgatsw.png",
      1600
    ),
    heroAlt: "Documented interior site conditions before alteration",
    readingTime: "6 min read",
    relatedSlugs: [
      "you-dont-think-you-need-site-documentation-until-the-investigation-starts",
      "what-is-forensic-site-documentation",
      "why-existing-conditions-documentation-is-critical-for-ih-investigations",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "you-dont-think-you-need-site-documentation-until-the-investigation-starts",
    title: "You Don’t Think You Need Site Documentation Until the Investigation Starts",
    seoTitle: "Site Documentation Before an Investigation | SterFlies",
    description:
      "Why documentation is often requested only after the original site conditions are gone.",
    excerpt: "The investigation often starts after the original site conditions are already gone.",
    category: "Forensic Documentation",
    publishedAt: "2026-02-06",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770398417/Massive_manufacturing_plant_02_Pro3_1960x1080px_rc3wqx.png",
      1600
    ),
    heroAlt: "Interior facility documentation for later investigation review",
    readingTime: "7 min read",
    relatedSlugs: [
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "safety-investigations-fail-more-often-from-missing-context-than-missing-data",
      "why-photos-notes-and-memory-are-the-weakest-parts-of-a-safety-investigation",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "safety-investigations-fail-more-often-from-missing-context-than-missing-data",
    title: "Safety Investigations Fail More Often From Missing Context Than Missing Data",
    seoTitle: "Missing Spatial Context in Safety Investigations | SterFlies",
    description:
      "Why spatial context can matter as much as individual measurements in safety investigations.",
    excerpt: "Spatial relationships and environment can matter more than additional isolated measurements.",
    category: "Forensic Documentation",
    publishedAt: "2026-02-07",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770491192/Warehouse_digital_twin_with_autostore_rxrrzw.jpg",
      1600
    ),
    heroAlt: "Facility documentation used to preserve investigation context",
    readingTime: "7 min read",
    relatedSlugs: [
      "why-photos-notes-and-memory-are-the-weakest-parts-of-a-safety-investigation",
      "you-dont-think-you-need-site-documentation-until-the-investigation-starts",
      "what-is-forensic-site-documentation",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "why-photos-notes-and-memory-are-the-weakest-parts-of-a-safety-investigation",
    title: "Why Photos, Notes, and Memory Are the Weakest Parts of a Safety Investigation",
    seoTitle: "Limits of Photos, Notes, and Memory | SterFlies",
    description:
      "Why traditional field notes and photographs become fragile after a site changes.",
    excerpt: "Isolated photographs, notes, and recall become harder to use after a site changes.",
    category: "Forensic Documentation",
    publishedAt: "2026-02-10",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770759280/69044891e3b2e9001d8e91b0_aplk7q.jpg",
      1600
    ),
    heroAlt: "Field notes and photographs as incomplete investigation records",
    readingTime: "7 min read",
    relatedSlugs: [
      "safety-investigations-fail-more-often-from-missing-context-than-missing-data",
      "you-dont-think-you-need-site-documentation-until-the-investigation-starts",
      "what-is-forensic-site-documentation",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "documenting-site-conditions-for-construction-defect-litigation",
    title: "Why Documenting Site Conditions Is Critical for Construction Defect Litigation",
    seoTitle: "Construction Defect Litigation Records | SterFlies",
    description:
      "How spatial documentation can preserve construction conditions for later professional review.",
    excerpt: "Preserving visible construction conditions, spatial relationships, and timing for later professional review.",
    category: "Construction Documentation",
    publishedAt: "2026-02-02",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770059287/constructiondelay_gfs4si.png",
      1600
    ),
    heroAlt: "Construction site documentation for later condition review",
    readingTime: "8 min read",
    relatedSlugs: [
      "what-is-forensic-site-documentation",
      "why-site-conditions-should-be-documented-before-they-are-altered-blog",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "construction-progress-monitoring-best-practices",
    title: "Construction Progress Documentation",
    description:
      "How repeatable site records can document construction progress through consistent capture intervals and shared visual comparison.",
    excerpt: "Repeatable site records for construction coordination and later comparison.",
    category: "Construction Documentation",
    publishedAt: "2026-02-03",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1741107796/Property_Map_Large_pcuwt9.jpg",
      1600
    ),
    heroAlt: "Mapped construction site record used for progress documentation",
    readingTime: "7 min read",
    relatedSlugs: ["orthomosaic_blog", "3d_model"],
    listed: true,
    tier: "supporting",
  },
  {
    slug: "digital-evidence-3d-reality-capture-legal-disputes",
    title: "Digital Site Documentation in Legal Disputes",
    description:
      "How spatial site documentation can become part of a later professional or legal workflow without being treated as automatic evidence.",
    excerpt: "What a digital site record can preserve, and what it cannot decide, in a later dispute.",
    category: "Reality Capture",
    publishedAt: "2026-02-18",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1770228255/construction_model_point_cloud_zjshmk.webp",
      1600
    ),
    heroAlt: "Point cloud used as a spatial site record for later review",
    readingTime: "8 min read",
    relatedSlugs: [
      "what-is-forensic-site-documentation",
      "chain-of-custody-digital-site-documentation-litigation",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "chain-of-custody-digital-site-documentation-litigation",
    title: "Chain of Custody for Digital Site Documentation",
    description:
      "How file traceability differs from a legal chain of custody, and what organized digital site records can actually document.",
    excerpt: "File naming, dates, and organized storage are not the same as a legal chain of custody.",
    category: "Forensic Documentation",
    publishedAt: "2026-03-03",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1769103746/ext-int3D_h28l56.jpg",
      1600
    ),
    heroAlt: "Exterior model and interior floor record of a documented site",
    readingTime: "8 min read",
    relatedSlugs: [
      "digital-evidence-3d-reality-capture-legal-disputes",
      "what-is-forensic-site-documentation",
      "you-dont-think-you-need-site-documentation-until-the-investigation-starts",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "rebuilding-reality-defensible-digital-site-environments",
    title: "Rebuilding Reality: Creating Reviewable Digital Site Records",
    seoTitle: "Creating Reviewable Digital Site Records | SterFlies",
    description:
      "How coordinated exterior and interior capture can produce a navigable digital record of a physical site.",
    excerpt: "Turning field capture into a reviewable digital site record, not a legal guarantee.",
    category: "Reality Capture",
    publishedAt: "2026-02-13",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1771003197/nashville-scan-to-bim-1642095994_pkyjqb.jpg",
      1600
    ),
    heroAlt: "Digital reconstruction of an existing building",
    readingTime: "7 min read",
    relatedSlugs: [
      "what-is-forensic-site-documentation",
      "3d_model",
      "why-expert-witnesses-need-more-than-photos-to-analyze-a-site",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "thermal-reporting-standards-iec-62446-3",
    title: "Thermal Reporting Standards in Solar PV Inspections",
    seoTitle: "Solar PV Thermal Reporting: IEC 62446-3 | SterFlies",
    description:
      "What IEC 62446-3 covers for photovoltaic thermal inspection reporting, and why that scope is PV-specific.",
    excerpt: "What IEC 62446-3 covers for photovoltaic thermal reporting, and where that scope ends.",
    category: "Thermal Documentation",
    publishedAt: "2026-02-17",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1757967114/Screenshot_2025-09-15_151144_izd9ql.png",
      1600
    ),
    heroAlt: "Annotated thermal documentation of a photovoltaic array",
    readingTime: "8 min read",
    relatedSlugs: [
      "solar-thermal-anomalies-drone-based-pv-inspections",
      "thermal101_blog",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "solar-thermal-anomalies-drone-based-pv-inspections",
    title: "Solar Thermal Anomalies in PV Inspections",
    description:
      "How apparent temperature patterns on photovoltaic arrays can be documented for later qualified review.",
    excerpt: "Documenting apparent temperature differences on PV systems, not diagnosing failed modules.",
    category: "Thermal Documentation",
    publishedAt: "2026-02-24",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: cloudinaryUrl(
      "https://res.cloudinary.com/dzlmoyomq/image/upload/v1757025050/Screenshot_2025-09-04_172830_jenh1y.png",
      1600
    ),
    heroAlt: "Radiometric thermal and RGB documentation of a photovoltaic array",
    readingTime: "8 min read",
    relatedSlugs: [
      "thermal-reporting-standards-iec-62446-3",
      "thermal101_blog",
    ],
    listed: true,
    tier: "core",
  },
  {
    slug: "thermal101_blog",
    title: "Thermal Imaging for Technical Documentation: What It Shows and What It Does Not",
    seoTitle: "Thermal Imaging for Technical Documentation | SterFlies",
    description:
      "How thermal imaging records apparent temperature patterns, and why RGB context and qualified review still matter.",
    excerpt: "Apparent temperature patterns are documentation, not a diagnosis.",
    category: "Thermal Documentation",
    publishedAt: "2025-08-14",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/ThermalThumb.webp",
    heroAlt: "Thermal documentation of a photovoltaic array",
    readingTime: "7 min read",
    relatedSlugs: [
      "thermal-reporting-standards-iec-62446-3",
      "solar-thermal-anomalies-drone-based-pv-inspections",
    ],
    listed: true,
    tier: "supporting",
  },
  {
    slug: "volumetric_blog",
    title: "Volumetric Data from Photogrammetric Surfaces",
    description:
      "How photogrammetric surfaces can support stockpile and earthwork volume context when a capture is scoped for that output.",
    excerpt: "Volume context from mapped surfaces, with accuracy that depends on the capture plan.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2025-07-27",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/stockpile.webp",
    heroAlt: "Stockpile documentation used for volumetric context",
    readingTime: "6 min read",
    relatedSlugs: ["monthly-volumetric-reporting_blog", "orthomosaic_blog", "topography_blog"],
    listed: true,
    tier: "supporting",
  },
  {
    slug: "topography_blog",
    title: "Understanding Topographic Maps",
    description:
      "How photogrammetric elevation outputs differ from a licensed topographic survey, and where terrain context is useful.",
    excerpt: "Photogrammetric terrain context is not a stamped land survey.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2025-08-04",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/STERFLIES_TOPODEMO.png",
    heroAlt: "Topographic context derived from photogrammetry",
    readingTime: "6 min read",
    relatedSlugs: ["orthomosaic_blog", "volumetric_blog"],
    listed: true,
    tier: "supporting",
  },
  {
    slug: "monthly-volumetric-reporting_blog",
    title: "Recurring Stockpile and Material Documentation",
    description:
      "Why recurring stockpile records can be more useful than a single annual snapshot, without treating them as financial controls.",
    excerpt: "Repeatable material records over time, not an automatic inventory system.",
    category: "Mapping & Photogrammetry",
    publishedAt: "2025-08-15",
    updatedAt: "2026-09-21",
    author: "Jerome Sterling",
    heroImage: "/VThumbnail.webp",
    heroAlt: "Recurring volumetric site documentation",
    readingTime: "6 min read",
    relatedSlugs: ["volumetric_blog", "construction-progress-monitoring-best-practices"],
    listed: true,
    tier: "supporting",
  },
]

const bySlug = new Map(articles.map((article) => [article.slug, article]))

export function getArticle(slug: string) {
  const article = bySlug.get(slug)
  if (!article) throw new Error(`Unknown article slug: ${slug}`)
  return article
}

export function getListedArticles() {
  return articles
    .filter((article) => article.listed !== false)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getFeaturedArticle() {
  return articles.find((article) => article.featured) ?? getListedArticles()[0]
}

/** Articles index lead cards, left to right. Homepage still uses getFeaturedArticle(). */
const featuredArticleSlugs = [
  "sterflies-joins-spear-lancaster",
  "drone-mapping-forensic-site-investigations",
] as const

export function getFeaturedArticles() {
  return featuredArticleSlugs.map((slug) => getArticle(slug))
}

/** Newest listed articles, with the featured article separated for a lead slot. */
export function getHomepageArticles(limit = 9) {
  const featured = getFeaturedArticle()
  const supporting = getListedArticles()
    .filter((article) => article.slug !== featured.slug)
    .slice(0, Math.max(0, limit - 1))
  return { featured, supporting }
}

export function getRelatedArticles(slugs: string[]) {
  return slugs.map((slug) => bySlug.get(slug)).filter((article): article is Article => Boolean(article))
}

export function getArticlesByCategory(category: ArticleCategory) {
  return getListedArticles().filter((article) => article.category === category)
}

export function formatArticleDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`))
}

export function articleMetadata(slug: string): Metadata {
  const article = getArticle(slug)
  const path = `/blog/${article.slug}`
  const title = article.seoTitle ?? `${article.title} | SterFlies`
  return {
    title,
    description: article.description,
    alternates: { canonical: path },
    robots: article.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: article.ogTitle ?? title,
      description: article.ogDescription ?? article.description,
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        article.heroImage
          ? {
              url: article.heroImage,
              width: 1200,
              height: 630,
              alt: article.heroAlt,
            }
          : defaultOgImage,
      ],
    },
  }
}
