import Image from "next/image"
import Link from "next/link"
import ArticleFigure from "@/app/components/article/ArticleFigure"
import ArticleLayout from "@/app/components/article/ArticleLayout"
import ReducedMotionVideo from "@/app/components/media/ReducedMotionVideo"
import { articleMetadata } from "@/app/lib/articles"

export const metadata = articleMetadata("how-to-identify-solar-pv-thermal-anomalies")

const sitemark =
  "https://support.sitemark.com/en/articles/4643878-thermal-anomaly-types"
const jahn =
  "https://iea-pvps.org/wp-content/uploads/2020/01/Review_on_IR_and_EL_Imaging_for_PV_Field_Applications_by_Task_13.pdf"
const buerhop = "https://doi.org/10.1088/2516-1083/ac890b"
const iec = "https://webstore.iec.ch/en/publication/28628"
const pix4d = "https://www.pix4d.com/blog/pix4dmapper-inspection-solar-thermal"
const nrel = "https://docs.nlr.gov/docs/fy19osti/73822.pdf"
const osha = "https://www.osha.gov/green-jobs/solar/electrical"
const caseStudies = "/thermal/case-studies"

function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http")
  if (!external) {
    return <Link href={href}>{children}</Link>
  }
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function Shot({
  src,
  alt,
  label,
  width,
  height,
  sizes,
}: {
  src: string
  alt: string
  label: string
  width: number
  height: number
  sizes: string
}) {
  return (
    <div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full"
      />
      <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{label}</p>
    </div>
  )
}

function FigureGroup({
  columns,
  caption,
  children,
}: {
  columns: 2 | 3
  caption: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <figure className="article-figure">
      <div
        className={
          columns === 3
            ? "grid items-start gap-4 md:grid-cols-3"
            : "grid items-start gap-4 md:grid-cols-2"
        }
      >
        {children}
      </div>
      <figcaption className="article-caption">{caption}</figcaption>
    </figure>
  )
}

const pairSizes = "(min-width: 768px) 420px, 100vw"
const trioSizes = "(min-width: 768px) 280px, 100vw"

export default function SolarPvThermalAnomaliesArticle() {
  return (
    <ArticleLayout
      slug="how-to-identify-solar-pv-thermal-anomalies"
      wordCount={2814}
      cta={{
        heading: "Record the pattern and its context",
        body: "SterFlies can capture paired thermal and visible-light imagery so a qualified reviewer can examine the pattern, the location, and the limits of the record.",
      }}
    >
      <p>
        One bright square. A warm band a third of a panel wide. Four rows that look slightly warmer from end to end. All three may get flagged in a drone inspection, and each sends the reviewer looking for a different kind of evidence.
      </p>
      <p>
        Start by asking what the pattern follows. A square contained within a cell points to a different set of possibilities from a stripe that follows the module’s internal wiring. A change that spans all the modules on one circuit raises another question entirely. The infrared image helps narrow those possibilities. The visible-light photo, module diagram, string map, and operating history tell you how far you can take the interpretation.
      </p>

      <h2>What a useful PV thermal inspection captures</h2>
      <p>
        A photovoltaic module typically groups solar cells into smaller circuits called <strong>substrings</strong>. Multiple modules connected in series outside the module form a <strong>string</strong>. Several strings may feed a DC combiner or inverter input, depending on the site design. Keep those scales straight. A warmer third of a module and a warmer group of modules are two different patterns. On a roof, the panels that look like one row from the air may belong to more than one electrical string (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
      </p>
      <p>
        A radiometric infrared frame preserves the data needed to review apparent surface temperatures later. An RGB frame records what the module and its surroundings looked like. Use them together. The ground-array example below has a small cluster of bright areas in the center row. The paired RGB image establishes where to look for an obstruction, surface damage, or another visible condition. A closer thermal frame would help determine whether the finding involves several cells or a single area within one cell (
        <Cite href={jahn}>Jahn et al. 32–35, 48–49</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757025050/Screenshot_2025-09-04_172830_jenh1y.png"
        alt="Ground-mounted panel rows in RGB on the left and in infrared on the right, with a cluster of bright spots along the middle row."
        caption="Visible-light and thermal views of the same ground-mounted rows. The middle row contains a localized cluster of warm spots that can be matched to the RGB view."
        width={1162}
        height={565}
      />

      <h3>Plan for the feature you need to see</h3>
      <p>
        Seeing an entire disconnected group and resolving a small part of a cell call for different coverage. Lens, distance, viewing angle, focus, and motion all affect how much of the target is resolved. A flight that works for a broad outage screen may leave too few useful thermal pixels to classify a small hotspot. Plan close enough to distinguish the feature in the original infrared frame and leave enough surrounding context to match it to the RGB image (
        <Cite href={buerhop}>Buerhop et al. 9–12</Cite>).
      </p>
      <p>
        Confirm the array’s operating state with the site team and record the time, irradiance at the module plane, wind, and cloud cover. The IEA PVPS review recommends stable conditions and irradiance above 600 W/m² for high-quality outdoor imaging. Passing clouds can change both irradiance and the reflections on the glass, and wind can change the apparent contrast (
        <Cite href={jahn}>Jahn et al. 9, 28–32</Cite>).
        Use the project’s inspection specification and site conditions to set the actual criteria. IEC TS 62446-3 covers the equipment, ambient conditions, inspection procedure, and reporting for outdoor PV thermography (
        <Cite href={iec}><em>Photovoltaic (PV) Systems</em></Cite>).
      </p>
      <div className="article-figure">
        <ReducedMotionVideo
          src="https://res.cloudinary.com/dzlmoyomq/video/upload/v1757964961/roofpv_adkqfe.mp4"
          label="Aerial view of a commercial rooftop photovoltaic array."
          width={1920}
          height={1080}
          controls
          threshold={0.5}
        />
        <p className="article-caption article-caption-plain">
          Visible-light rooftop mission footage showing array sections, aisles, and rooftop equipment.
        </p>
      </div>
      <p>
        On a roof, the full array view earns its place in the report. Similar tables repeat around roof equipment and access aisles. The RGB map helps establish an exact module position, and the thermal overview helps show whether a pattern is isolated or repeated. Review measurements in a suitable source thermogram. Stitching, resampling, and palette adjustments can change how a detail looks on the map (
        <Cite href={buerhop}>Buerhop et al. 12–15</Cite>).
      </p>
      <FigureGroup
        columns={2}
        caption="The RGB map shows the physical layout. The marked thermal view shows the distribution of flagged areas across the roof."
      >
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757970946/HEB-RGB-ORTHO_xvcvyf.jpg"
          alt="Visible-light orthomosaic showing the complete commercial rooftop solar array and aisles."
          label="RGB orthomosaic"
          width={6373}
          height={7501}
          sizes={pairSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757974109/Screenshot_2025-09-15_170815_tqwdqq.png"
          alt="Annotated thermal overview of the same rooftop with warmer and cooler groups of solar modules."
          label="Annotated thermal map"
          width={634}
          height={787}
          sizes={pairSizes}
        />
      </FigureGroup>

      <h3>Compare temperatures within the pattern you are describing</h3>
      <p>
        <strong>ΔT</strong> is the temperature difference between a flagged area and a stated reference. Compare a hot cell with a comparable cell, a uniform band with a comparable substring, or a candidate offline string with neighboring strings of the same design and operating conditions. Use areas in the same image where possible and say whether the result came from a spot reading, the maximum in an area, or an area average. For example, a measured cell area of 63°C compared with 49°C in a similar nearby cell gives a ΔT of 14°C. The numbers are illustrative. Neither the scale maximum nor the roof temperature would make a meaningful reference for that cell (
        <Cite href={jahn}>Jahn et al. 27–28, 48–49</Cite>).
      </p>
      <p>
        Two thermal views can use the same color palette and map its colors to different ranges. Read the scale and keep it consistent when comparing exported views. Check whether glare follows the camera angle or crosses module boundaries. A second view can help distinguish a reflection from a thermal feature fixed to a particular cell, but a fixed feature can still have a surface cause such as dirt or shade (
        <Cite href={jahn}>Jahn et al. 17, 28–29, 48–49</Cite>).
      </p>

      <h2>Hotspots and multi-hotspots</h2>
      <p>
        A <strong>cell hotspot</strong> is a localized warmer area within one cell. It may fill the cell, occupy part of it, or appear as a concentrated bright point. <strong>Multi-hotspot</strong> describes several distinct warmer cells in one module. Researchers describe both partial-cell and point-shaped thermal features, so an aerial label should reflect whatever the original frame actually resolves (
        <Cite href={buerhop}>Buerhop et al. 4–5</Cite>).
        If the spots sit in one straight strip, check whether they follow a substring before settling on a general multi-hotspot label (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
      </p>
      <FigureGroup
        columns={3}
        caption={
          <>
            A single localized hotspot and two examples of multiple hotspots. The red marks indicate locations in the schematics. Diagrams from Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
      >
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757965883/Screenshot_2025-09-15_144810_adwvht.png"
          alt="Blue module diagram with one red square below the middle."
          label="One hot cell"
          width={106}
          height={179}
          sizes={trioSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757965898/Screenshot_2025-09-15_144751_dtuqyx.png"
          alt="Blue module diagram with two separated red squares."
          label="Two hot cells"
          width={106}
          height={179}
          sizes={trioSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757965883/Screenshot_2025-09-15_144800_pkvjwn.png"
          alt="Blue module diagram with several scattered red marks across the grid."
          label="Multiple hot cells"
          width={106}
          height={184}
          sizes={trioSizes}
        />
      </FigureGroup>
      <p>
        Pull up the RGB view of the same panel. A leaf or bird dropping over a cell can explain why one part of an otherwise clean module heats more than its neighbors. Roof equipment and vegetation can cast a shadow across several modules. If the RGB frame shows nothing that lines up with the heat, record what the image actually resolves and note the limits of the visible check. Cell cracks, interconnect damage, and other internal issues may require a closer inspection or a different diagnostic method (
        <Cite href={jahn}>Jahn et al. 35–40</Cite>).
      </p>
      <p>
        In the Swiss rooftop case shown below, PIX4D reported both a broader warm area and a localized hotspot. The case report discusses physical damage and surface soiling as possible explanations for hotspots at different levels of thermal contrast. The site-level and local patterns could be discussed separately because the inspection preserved where each one occurred (
        <Cite href={pix4d}>“Solar Farm Inspection”</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1770830912/pix4d-pix4dmapper-thermal-map-inspection-solar-panel-modules-FLIR-obvilion-dirt2_loslwv.jpg"
        alt="Thermal map of a commercial rooftop solar array with a small localized hotspot marked near the center."
        caption={
          <>
            Rooftop thermal mapping example with a localized hotspot. Imagery by Oblivion Aerial SA, published by PIX4D (
            <Cite href={pix4d}>“Solar Farm Inspection”</Cite>).
          </>
        }
        width={1162}
        height={884}
      />

      <h2>Bypassed substrings and diode-associated patterns</h2>
      <p>
        Many crystalline silicon modules have bypass diodes that give current an alternative path around a group of cells when that group can no longer carry the string current normally. Partial shade can make a diode conduct as designed (
        <Cite href={buerhop}>Buerhop et al. 4–5, 7–8</Cite>).
        If heat follows one or more groups of cells, the module’s internal circuit diagram is more useful than eyeballing the percentage of the rectangle that looks warm. Three conventional substrings can produce the familiar one-third and two-thirds shapes. Half-cut and other module designs can arrange the electrical groups differently. Use the manufacturer’s circuit diagram for the installed model.
      </p>

      <h3>Look for uniform warmth across a complete band</h3>
      <p>
        A <strong>single-bypass pattern</strong> has one relatively even warm band bounded by a substring. A <strong>double-bypass pattern</strong> has two such bands. The bands can sit next to each other or be separated by a cooler section, as in the illustration (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
        Compare the band boundaries with the module layout and check the paired RGB frame for shade or an obstruction. A pattern that persists under comparable conditions after a visible obstruction is gone warrants qualified follow-up. The initial thermogram establishes the shape and operating context of the observation (
        <Cite href={buerhop}>Buerhop et al. 4–5, 7–8</Cite>).
      </p>
      <FigureGroup
        columns={2}
        caption={
          <>
            One and two comparatively uniform warm bands. Their boundaries are the visual clue. Diagrams from Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
      >
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797445371/Screenshot_2026-12-16_122229_b6wvbn.png"
          alt="Module diagram with one solid warm band on the left and two cooler bands."
          label="One bypassed substring pattern"
          width={147}
          height={243}
          sizes={pairSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797445371/Screenshot_2026-12-16_122237_klhuev.png"
          alt="Module diagram with two solid warm bands separated by a cooler center band."
          label="Two bypassed substring patterns"
          width={144}
          height={241}
          sizes={pairSizes}
        />
      </FigureGroup>

      <h3>Look for patchy warmth constrained to the substring</h3>
      <p>
        There is a useful visual difference between a solid band and a broken pattern of warmer cells inside the same band. Sitemark uses <strong>single-diode</strong> for an irregular pattern within one substring and <strong>multi-diode</strong> when that pattern involves more than one substring (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
        Terminology varies across reporting platforms. In a record another team will use, spell out the shape even if the software already assigned a label. “Patchy warm cells concentrated in two substring regions” tells the technician what was seen and where to look. Diode condition needs separate evidence because electrical mismatch, damaged glass, and other cell or module effects can also produce patchwork heating (
        <Cite href={buerhop}>Buerhop et al. 4–5, 7–8</Cite>).
      </p>
      <FigureGroup
        columns={2}
        caption={
          <>
            Patchy warmth within one and several substring regions. These illustrate the report labels single-diode and multi-diode. Diagrams from Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
      >
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757976032/Screenshot_2025-09-15_174021_rsjae4.png"
          alt="Module diagram with irregular red patches concentrated in the left-hand band."
          label="One substring region"
          width={116}
          height={201}
          sizes={pairSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757965883/Screenshot_2025-09-15_144845_wn9eqo.png"
          alt="Module diagram with irregular red patches on both sides of a cooler center."
          label="Multiple substring regions"
          width={124}
          height={199}
          sizes={pairSizes}
        />
      </FigureGroup>

      <h3>Read the rooftop example from wide view to close-up</h3>
      <p>
        The first view below is useful for orientation. Find the long dark aisle just right of center, then look immediately to its left. A column of modules contains repeated short, bright marks. Nearby blocks show broader, smoother warmth. Those can be mapped as different patterns even if both occupy similar colors on the roof overview.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757964993/cover-photo_zcsaju.png"
        alt="Wide rooftop thermogram showing a cluster of recurring bright dashes just left of a dark aisle."
        caption="Rooftop thermal overview showing where repeated short bands sit within the larger array."
        width={1367}
        height={467}
      />
      <p>
        Now look at the two close views. The left image makes it easier to see the strip-like clustering. The right image adds markers so the affected modules can be found again. Together they support a description of <strong>repeated, uneven heating within parts of several modules</strong>. If the exact module model and electrical layout are available, the next step is to see whether those marks align with its substrings. The site’s published case study uses diode-pattern language for this kind of finding and reserves root-cause determination for electrical follow-up (
        <Cite href={caseStudies}>“Solar PV Thermal Documentation”</Cite>).
      </p>
      <FigureGroup
        columns={2}
        caption="The closer and annotated views show the distribution of warm bands across the flagged modules. The views have different framing."
      >
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757965251/Screenshot_2025-09-12_194648_ibq3cr.png"
          alt="Tight thermal view of rooftop modules with repeated short warm bands clustered beside an aisle."
          label="Closer thermal view"
          width={510}
          height={578}
          sizes={pairSizes}
        />
        <Shot
          src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757967114/Screenshot_2025-09-15_151144_izd9ql.png"
          alt="Thermal view showing the repeated warm bands with annotations marking individual areas."
          label="Annotated thermal view"
          width={662}
          height={531}
          sizes={pairSizes}
        />
      </FigureGroup>
      <p>
        <strong>Check the module technology before applying these shapes.</strong> The diagrams above show crystalline silicon modules with a visible grid of cells. In thin-film modules with long, narrow cells, a localized issue can appear as an elongated feature across the cell pattern. A band on a thin-film module deserves a check against that module’s design before assigning a bypass or diode category (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
      </p>

      <h2>Patterns that repeat across modules or circuits</h2>
      <h3>Potential-induced degradation</h3>
      <p>
        Potential-induced degradation, or <strong>PID</strong>, is a family of mechanisms associated with electrical potential differences between module cells and ground or the frame. In the shunting form, PID-s, warmer cells near a frame edge or patchy heating on several modules can be clues. The interpretation gains support when similar patterns recur at corresponding electrical positions, sometimes toward the negative-potential end of strings in susceptible system designs. The orientation of the photo alone cannot identify that end. Use the wiring plan and compare modules of the same type on other strings (
        <Cite href={jahn}>Jahn et al. 44–47</Cite>).
      </p>
      <p>
        Edge shading, soiling, and other mismatch can look similar. Record <em>suspected PID</em> if the layout and history support it, and leave room for the service team to compare performance and decide whether current–voltage testing or electroluminescence imaging is appropriate. Electroluminescence, often shortened to EL, can reveal cell-level features that may be indistinct in daytime infrared images (
        <Cite href={buerhop}>Buerhop et al. 4–5</Cite>).
        Use the electrical and imaging results together when evaluating suspected PID (
        <Cite href={jahn}>Jahn et al. 44–47, 51–52</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797445795/Screenshot_2026-12-16_122944_oznj6a.png"
        alt="Diagram of several rows of blue modules with small warm marks near the edges of selected modules."
        caption={
          <>
            Schematic of edge-heavy warmth on several modules, one possible clue to PID. Diagram by Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
        width={630}
        height={160}
      />

      <h3>One uniformly warm module</h3>
      <p>
        When the warmer area fills one module from edge to edge, compare it with neighboring modules of the same type, tilt, exposure, and mounting. This can be consistent with an inactive module, particularly where the system has module-level electronics. A different module type or mounting position can also change surface temperature. Check the asset inventory, the module’s position on the wiring plan, and module-level monitoring where available. If the neighboring panel warms in the same way, widen the review before opening an individual ticket (
        <Cite href={buerhop}>Buerhop et al. 5–6</Cite>).
      </p>

      <h3>Open or inactive strings</h3>
      <p>
        A string that is open or otherwise inactive can appear modestly and fairly uniformly warmer than comparable operating strings. Under sunlight, modules that are producing less electrical power can dissipate more of the absorbed energy as heat (
        <Cite href={buerhop}>Buerhop et al. 5–8</Cite>).
        The clue is an electrical group that changes together. Overlay the as-built string map on the image and check timestamped string current, inverter state, and any curtailment or shutdown record before attributing the warmth to an open circuit.
      </p>

      <h3>Patchwork heating and suspected reverse polarity</h3>
      <p>
        A string-shaped cluster of modules with patchy warm cells looks different from the comparatively even warmth of an inactive string. Some reporting systems, including Sitemark’s, use <strong>string reversed polarity</strong> as a category for this image pattern (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
        A patchwork can also occur with short-circuit or other abnormal current conditions. Use <em>string-level patchwork heating</em> as the visual finding and record reverse polarity as a possibility when the wiring history or monitoring supports it. A qualified electrical technician can verify actual polarity and circuit behavior (
        <Cite href={buerhop}>Buerhop et al. 7–9</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797445871/Screenshot_2026-12-16_123101_xb7ho1.png"
        alt="Diagram of a string of blue modules, several with scattered warm red cells."
        caption={
          <>
            String-level patchwork heating. Sitemark uses this illustration under its reversed-polarity category. Diagram by Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
        width={628}
        height={142}
      />

      <h3>Combiner or inverter group patterns</h3>
      <p>
        When several strings show a similar broad temperature change, trace them to their common equipment. A group that matches one combiner’s inputs puts that combiner and its downstream circuit on the list. A larger group may match an inverter or a maximum power point tracker. On appearance alone these patterns can be hard to separate, especially when the physical rows run across electrical group boundaries. Compare the as-built layout with monitoring and equipment event logs at the time of the flight (
        <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797445941/Screenshot_2026-12-16_123208_km2vwx.png"
        alt="Staggered rows of modules with four warm-colored rows above two cool-colored rows."
        caption={
          <>
            Schematic of several affected rows. The wiring map is needed to see whether the rows share a combiner. Diagram by Sitemark (
            <Cite href={sitemark}>“Thermal Anomaly Types”</Cite>).
          </>
        }
        width={663}
        height={348}
      />
      <p>
        A <strong>hot electrical connection</strong> is a separate visual finding. A close thermal view may show one terminal, fuse holder, or module junction box warmer than equivalent components (
        <Cite href={jahn}>Jahn et al. 40–44</Cite>).
        The combiner illustration shows a possible downstream effect across rows of modules. It contains no direct observation of the enclosure or its connections. PV electrical equipment presents shock and arc-flash hazards. A suitably qualified crew should handle any checks that require electrical access (
        <Cite href={osha}>“Green Job Hazards”</Cite>).
      </p>

      <h3>Patterns that follow the site instead of the circuit</h3>
      <p>
        A line of warm cells that follows a fence shadow across adjacent strings can look like a patterned electrical problem until the RGB layer is opened. On a tracker site, compare the position of the affected table with adjacent tables and check the tracker’s status. A different tilt changes the sunlight reaching the modules and the viewing geometry. A repeat flight in steadier conditions or from a different angle can help resolve a suspected artifact. If an area was obscured or its source frames were too blurred to classify, record that as a coverage limitation (
        <Cite href={buerhop}>Buerhop et al. 5–6, 9–12</Cite>).
      </p>

      <h2>What to verify before closing a thermal finding</h2>
      <p>
        Choose the follow-up that can answer the question the image leaves open. The same evidence works differently at each scale.
      </p>
      <table>
        <thead>
          <tr>
            <th>What the image shows</th>
            <th>What to check next</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>One or several hot cells</td>
            <td>Paired RGB for a matching obstruction or surface mark. A closer IR view if the original frame cannot resolve the cell.</td>
          </tr>
          <tr>
            <td>One or two evenly warm bands</td>
            <td>The module’s exact substring layout and any corresponding shade. Persistence after conditions change can justify qualified electrical review.</td>
          </tr>
          <tr>
            <td>Hot cells clustered within a band</td>
            <td>Whether the groups match the module architecture and whether closer review supports a diode, glass, or other module issue.</td>
          </tr>
          <tr>
            <td>Edge-heavy heating on several modules</td>
            <td>Electrical position, module type, and comparable strings. Performance records and targeted testing if PID remains plausible.</td>
          </tr>
          <tr>
            <td>A whole string or several matching strings</td>
            <td>As-built circuit boundaries, time-matched string and inverter data, and the operator’s record of equipment state.</td>
          </tr>
          <tr>
            <td>One warmer terminal or box location</td>
            <td>Comparable components at a similar load and a qualified electrical assessment of the specific location.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Prioritize with the plant team. The observed ΔT, the component involved, the number of affected assets, and any corroborating electrical evidence all matter. A small change across an entire circuit may be important to production. A localized hot connection can warrant prompt assessment for a different reason. Temperature contrast alone gives no defensible estimate of kilowatt-hours lost or remaining service life (
        <Cite href={buerhop}>Buerhop et al. 5–6, 16–18</Cite>).
      </p>
      <p>
        Give each finding an ID that appears on the map, in the original frame reference, and on the work order. A location such as <strong>Roof B, Row 6, Module 12 counted from the east aisle</strong> lets the field team find PV-017 even if its map viewer is unavailable. Keep the visible condition, thermal observation, and suspected cause in the record. When several modules share a work order, retain each finding ID so closeout can identify the modules that were actually checked (
        <Cite href={nrel}><em>Best Practices</em> 45–47</Cite>).
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1784590801/ChatGPT_Image_Jul_20_2026_06_39_44_PM_wal3xf.png"
        alt="Illustrative split screen showing a marker on a 3D rooftop model linked to a thermal image detail."
        caption="Illustrative interface mockup showing how a rooftop location can link to the image for a specific thermal finding."
        width={1672}
        height={941}
      />
      <p>
        On a return visit, recheck the same position and the same part of the module using comparable irradiance, operating state, and view geometry where possible (
        <Cite href={buerhop}>Buerhop et al. 5–6</Cite>).
        If a module was replaced, keep its position in the record and note the original and new serial numbers when available. Log the service crew’s result separately from the follow-up temperature comparison. A closed ticket should show whether the decision came from a visual correction, an electrical test, a comparable repeat thermogram, or a combination of those records (
        <Cite href={nrel}><em>Best Practices</em> 45–47</Cite>).
      </p>
      <p>
        A good PV thermal record lets the next reviewer reconstruct the finding. They can see which cell, substring, or circuit changed, what the site was doing at the time, and what the maintenance team found when it went back.
      </p>
      <p>
        Related SterFlies reading covers the{" "}
        <Link href="/blog/thermal-reporting-standards-iec-62446-3">
          scope of IEC 62446-3 for solar thermal reporting
        </Link>{" "}
        and the{" "}
        <Link href="/blog/solar-thermal-anomalies-drone-based-pv-inspections">
          role of thermal imagery in preserving apparent temperature differences
        </Link>
        .
      </p>

      <h2>Works Cited</h2>
      <p>
        <em>Best Practices for Operation and Maintenance of Photovoltaic and Energy Storage Systems.</em> 3rd ed., National Renewable Energy Laboratory, Dec. 2018,{" "}
        <Cite href={nrel}>https://docs.nlr.gov/docs/fy19osti/73822.pdf</Cite>.
      </p>
      <p>
        Buerhop, Claudia, et al. “Infrared Imaging of Photovoltaic Modules: A Review of the State of the Art and Future Challenges Facing Gigawatt Photovoltaic Power Stations.” <em>Progress in Energy</em>, vol. 4, no. 4, 2022, article 042010,{" "}
        <Cite href={buerhop}>https://doi.org/10.1088/2516-1083/ac890b</Cite>.
      </p>
      <p>
        “Green Job Hazards: Solar Energy: Electrical.” <em>Occupational Safety and Health Administration</em>, U.S. Department of Labor,{" "}
        <Cite href={osha}>https://www.osha.gov/green-jobs/solar/electrical</Cite>.
        Accessed 16 Dec. 2026.
      </p>
      <p>
        Jahn, Ulrike, et al. <em>Review on Infrared and Electroluminescence Imaging for PV Field Applications.</em> International Energy Agency Photovoltaic Power Systems Programme, Mar. 2018,{" "}
        <Cite href={jahn}>https://iea-pvps.org/wp-content/uploads/2020/01/Review_on_IR_and_EL_Imaging_for_PV_Field_Applications_by_Task_13.pdf</Cite>.
      </p>
      <p>
        <em>Photovoltaic (PV) Systems—Requirements for Testing, Documentation and Maintenance—Part 3: Photovoltaic Modules and Plants—Outdoor Infrared Thermography.</em> International Electrotechnical Commission, 15 June 2017,{" "}
        <Cite href={iec}>https://webstore.iec.ch/en/publication/28628</Cite>.
        IEC TS 62446-3:2017.
      </p>
      <p>
        “Solar Farm Inspection with Drones and Thermal Mapping.” <em>PIX4D</em>, 15 Nov. 2016,{" "}
        <Cite href={pix4d}>https://www.pix4d.com/blog/pix4dmapper-inspection-solar-thermal</Cite>.
      </p>
      <p>
        “Solar PV Thermal Documentation Case Studies.” <em>SterFlies</em>,{" "}
        <Cite href={caseStudies}>https://sterflies.com/thermal/case-studies</Cite>.
        Accessed 16 Dec. 2026.
      </p>
      <p>
        “Thermal Anomaly Types.” <em>Sitemark Help Center</em>, Sitemark, 2 Dec. 2026,{" "}
        <Cite href={sitemark}>https://support.sitemark.com/en/articles/4643878-thermal-anomaly-types</Cite>.
      </p>
    </ArticleLayout>
  )
}
