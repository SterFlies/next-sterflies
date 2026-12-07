import Link from "next/link"
import ArticleFigure from "@/app/components/article/ArticleFigure"
import ArticleLayout from "@/app/components/article/ArticleLayout"
import DeferredViewer from "@/app/components/article/DeferredViewer"
import { articleMetadata } from "@/app/lib/articles"

export const metadata = articleMetadata("drone-mapping-vs-3d-scanning-thermal-imaging")

const usgsAerial = "https://www.usgs.gov/centers/whcmsc/science/aerial-imaging-and-mapping"
const usgsSfm = "https://pubs.usgs.gov/publication/tm11C11/full"
const asprs = "https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx"
const flir = "https://www.flir.com/discover/professional-tools/how-does-emissivity-affect-thermal-imaging/"

function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function DroneMappingComparisonArticle() {
  return (
    <ArticleLayout
      slug="drone-mapping-vs-3d-scanning-thermal-imaging"
      wordCount={3188}
      cta={{
        heading: "Start from the question",
        body: "If a project needs a map, a model, an interior record, thermal imagery, or photographs, SterFlies can help match the capture to the decision that record has to support.",
      }}
    >
      <p>
        A construction manager comparing two dates, a contractor asking how much material is in a stockpile, an investigator revisiting a fire-damaged interior, and a solar operator looking at temperature differences may all start from remotely captured imagery. They do not need the same product.
      </p>
      <p>
        A conventional aerial photograph records one view from one camera position. A georeferenced orthomosaic can be reviewed in map space, but it still does not reconstruct the sides of a pile or the rooms inside a building. A three-dimensional model does not contain temperature values unless thermal data were captured and processed. A walkthrough can preserve the visible arrangement of an interior without carrying the measurement assurance of a control-based survey.
      </p>
      <p>
        The appropriate method depends on the question and on how reliable any resulting measurement needs to be. The sections below compare five documentation methods used in field work: two-dimensional drone mapping, three-dimensional drone photogrammetry, terrestrial reality capture, aerial thermal imaging, and conventional drone photography and video. Each example is a shared record. The discussion stays with what that record shows.
      </p>

      <h2>2D Drone Mapping: Comparing Site Conditions Across Time</h2>
      <p>
        Overlapping aerial photographs can be processed into an orthomosaic, a single map-like image assembled so that features can be viewed from above in a common scale. The U.S. Geological Survey describes aerial imaging and mapping as a family of products, and a separate USGS techniques report explains how overlapping vertical photographs are processed into orthomosaics, elevation models, and point clouds (
        <Cite href={usgsAerial}>U.S. Geological Survey, “Aerial Imaging and Mapping”</Cite>;{" "}
        <Cite href={usgsSfm}>U.S. Geological Survey, “Structure from Motion Aided Photogrammetry”</Cite>).
        A single overhead photograph still carries the camera’s perspective. Distances near the edges are not interchangeable with distances near the center, and a tall object leans away from the lens.
      </p>
      <p>
        Four numbers are easy to mix. Image resolution describes the sensor. Ground sample distance is how much ground one pixel represents after the flight. Georeferencing places the map in a coordinate system. Horizontal positional accuracy is how close a mapped position comes to an independent check, which is the reporting problem addressed by the ASPRS positional accuracy standards (
        <Cite href={asprs}>ASPRS, “Positional Accuracy Standards”</Cite>).
        Temporal consistency is a different issue again: two visits can be compared only when the camera, control, processing, and alignment are close enough that a visible difference is not an artifact of the two reconstructions.
      </p>
      <p>
        Those distinctions matter on a construction site, where grading, building pads, roads, staging, temporary structures, and material placement all move. A pair of orthomosaics can show that a pad has been extended or that a haul road has shifted, provided the two maps can be laid against each other. The same pair does not establish a legal property boundary or a survey-grade dimension. An outline on a map is a measurement of the image, not a boundary opinion.
      </p>
      <p>
        A large property can be documented the same way: structures, access routes, equipment, and the edges of visible work in one view. Questions about how an entrance relates to storage and to the work zone are often answered there before anyone needs a model. Repeat visits are covered in more detail in the article on{" "}
        <Link href="/blog/tracking-construction-progress-with-drone-mapping">tracking construction progress with drone mapping</Link>.
      </p>
      <h3>Explore the site: one construction orthomosaic</h3>
      <p>
        The shared map below is a single orthomosaic of a residential construction area, labeled in the viewer as a 65-acre orthophoto in a construction mapping example. Curved streets, rows of roofs, graded pads, exposed soil, and a dark pond are visible. One outlined portion of the map is labeled 4.67 acres. That label is a measurement stored with the viewer. It is not a surveyed area of the whole site, and it is not a quantity of earth moved.
      </p>
      <p>
        The share does not include a control for switching between mapping dates. A before-and-after comparison would require a second orthomosaic, processed so the two can be aligned, and then a check that the alignment is good enough for the claim being made. Seeing a new pad is not the same thing as reporting how many cubic yards were placed.
      </p>
      <DeferredViewer
        src="https://www.spearatlas.com/share/v/WdGKGxOC_7ZqaERbBLkRzBrsV-VNDN455tCsY_lOv-4/embed"
        openHref="https://www.spearatlas.com/share/v/WdGKGxOC_7ZqaERbBLkRzBrsV-VNDN455tCsY_lOv-4/embed"
        title="Interactive aerial orthomosaic of a residential construction site"
        caption="Single-layer orthomosaic of a residential construction area. Streets, roofs, graded ground, a pond, and one outlined area labeled 4.67 acres are visible. The share does not switch between mapping dates."
      />
      <p>
        Two maps can look registered because the roads fall in similar places. That appearance is not a positional check. Camera angle, overlap, ground control, and the reconstruction can shift a feature between visits. Treating the shift as a measured change calls for checkpoints or another independent comparison. How{" "}
        <Link href="/blog/rtk-ground-control-checkpoints-drone-mapping">ground control and checkpoints</Link>{" "}
        support that check is a separate subject. The maps in this article are not presented as having been evaluated under the ASPRS standards.
      </p>

      <h2>3D Drone Mapping: Measuring and Examining Site Geometry</h2>
      <p>
        A flat map is the wrong product when the question is about shape. A stockpile, an excavation, a tank, or a building has height, slope, and sides a nadir map never shows. Overlapping photographs can be reconstructed into a surface a reviewer can turn. The USGS techniques report treats that reconstruction, structure from motion, as a way to produce point clouds and elevation models from overlapping vertical photographs, and it lists issues the method has to manage (
        <Cite href={usgsSfm}>U.S. Geological Survey, “Structure from Motion Aided Photogrammetry”</Cite>).
        The processing steps themselves are covered in the existing notes on{" "}
        <Link href="/blog/3d_model">interactive 3D models</Link>{" "}
        and on{" "}
        <Link href="/blog/point-clouds-site-documentation">point clouds as site documentation</Link>.
        The point here is what the geometry is for.
      </p>
      <p>
        A stockpile is a clear case because an ordinary photograph cannot state its volume. Volume is the space between the reconstructed pile surface and a reference surface, often called the base. A flat plane drawn under the pile will not match a base that follows the ground the material was placed on. If the ground slopes, or if the pile sits in a depression, those two bases answer different questions. The result also changes when the surface is incomplete.
      </p>
      <h3>Interactive example: stockpile geometry</h3>
      <p>
        The model below is a demonstration mesh of material piles, conveyors, and equipment. Two piles are outlined and labeled 2,848.40 and 2,542.30 cubic yards. The measurement list also stores a net volume, the volume above and below the reference, and a footprint for each. Those figures belong to this demonstration model. They are not a checked pay quantity. The viewer shows the saved results. It is not a tool for defining a new base. Other piles in the model are visible and unlabeled, so no volume is shown for them.
      </p>
      <DeferredViewer
        src="https://www.spearatlas.com/share/v/p69l3A6a9AFFK6ngUbBpP1HzDxytiZRWI_s0Ru8bWko/embed"
        openHref="https://www.spearatlas.com/share/v/p69l3A6a9AFFK6ngUbBpP1HzDxytiZRWI_s0Ru8bWko/embed"
        title="Interactive 3D photogrammetry model of stockpiles with two saved volume labels"
        caption="Demonstration mesh of stockpiles and equipment. Two outlined piles are labeled 2,848.40 and 2,542.30 cubic yards. Those labels are stored with the model and are not a verified field quantity."
      />
      <p>
        The same limits apply beyond stockpiles. Vegetation, shadow, and surfaces the camera never saw leave holes or invented geometry. A steep excavation face can be blocked by the machine working in it. Glossy equipment and thin railings are easy to lose. Ground control and independent checkpoints decide whether a distance or an elevation is usable. The base surface is part of that decision for any volume.
      </p>
      <p>
        The same geometry serves an excavation, a tank farm, or a building exterior. A construction model can be kept as one date and compared later only if both captures support the comparison. Reviewers can orbit the model instead of relying on one photograph. It still does not replace a survey when the required accuracy is tighter than the reconstruction.
      </p>

      <h2>Terrestrial Reality Capture: Inspecting Spaces That Drones Cannot Fully Document</h2>
      <p>
        Aerial mapping stops at the roof and the open yard. Rooms, corridors, and the path between them need a capture made on the ground. Four records get confused. A Matterport walkthrough is a navigable set of interior views. A terrestrial laser scan measures surfaces and can support tighter dimensions when it is controlled for that purpose. Interior photogrammetry rebuilds a space from overlapping photographs. A conventional photograph records one view and does not connect that view to the next room. A Matterport capture is not a survey-grade laser scan.
      </p>
      <p>
        After property damage, the layout and the visible condition of finishes can be kept before cleanup. Fire and water losses change once demolition or drying starts, so the useful record is often the state of the space at the time of capture. Industrial hygiene work can show where a sample was collected and what equipment stood nearby. A renovation can preserve walls, fixtures, and equipment before they are removed. Facility staff can document rooms, access, and obstructions an aircraft will never see. Someone who was not on site can walk that captured condition again. The walk is a past visit, not a live view of the building today.
      </p>
      <h3>Interactive example: virtual review of a fire-damaged property</h3>
      <p>
        The model linked below is published under the title Severe Fire Damage. Open it to follow the paths the capture includes, to see how rooms connect, and to look at damage that is actually in the model. Use it to decide where a closer photograph or a measurement still needs to be made, and to show a colleague the arrangement of the space without sending that person back to the property.
      </p>
      <DeferredViewer
        src="https://my.matterport.com/show/?m=w5yFh9R7RYU"
        openHref="https://my.matterport.com/show/?m=w5yFh9R7RYU"
        title="Interactive Matterport virtual inspection of a fire-damaged property"
        allow="fullscreen; xr-spatial-tracking"
        caption="Matterport walkthrough titled Severe Fire Damage. The model preserves visible interior conditions from the capture. It does not establish fire origin or structural safety."
      />
      <p>
        Char, missing finishes, or a collapsed ceiling is not a finding about cause. A walkthrough does not establish origin, ignition source, the order of fire spread, or whether the structure is safe to enter. A measurement from the model depends on the capture method, the geometry collected, and the accuracy required. Areas the camera did not enter remain unknown. Interior scanning in safety work is discussed in{" "}
        <Link href="/blog/matterport-3d-scanning-safety-investigations">Matterport and 3D scanning for safety investigations</Link>.
      </p>

      <h2>Aerial Thermal Imaging: Finding Temperature Patterns That RGB Imagery Cannot Show</h2>
      <p>
        A visible-light camera records reflected light. A thermal camera records infrared radiation and displays apparent temperature. The value is inferred from the radiation received, the emissivity used, and reflected radiation in the scene. It is not automatically the object’s temperature. A colorized infrared picture does not always contain recoverable temperatures. Some files are pictures only. Radiometric files keep the measurement data. A georeferenced thermal map exists only when the flight and the processing were built to produce one.
      </p>
      <p>
        Emissivity is how efficiently a surface radiates heat. FLIR describes the theoretical scale as running from a perfect mirror at 0 to a perfect absorber at 1. Polished metal often sits near the low end, and many painted surfaces near 0.90. On a low-emissivity surface the camera can record radiation reflected from something else, including the person holding the instrument, instead of the target’s own temperature (
        <Cite href={flir}>FLIR, “How Does Emissivity Affect Thermal Imaging?”</Cite>).
        Viewing angle changes the same reading. So do solar heating, wind, the temperature of the air, the camera settings, and the size of the pixel relative to the component being judged. A bright patch is a pattern. It is not, by itself, a failed part or a hazard.
      </p>
      <p>
        On a photovoltaic array, the useful product is a pattern across modules, read next to a visible-light view of the same equipment and next to the conditions of that flight. On industrial equipment, a surface pattern can be handed to a qualified mechanical or electrical reviewer. It does not name the failure. On a roof or a building envelope, a thermal difference can mark a place to inspect more closely. Moisture, missing insulation, and a warm mechanical unit can look alike, and the image does not separate them. A map of a larger industrial area shows distribution under the conditions of that flight, not a diagnosis.
      </p>
      <h3>Interactive example: an infrared orthomosaic</h3>
      <p>
        The viewer below contains one layer, an infrared orthomosaic named IR-ortho, in a project titled DEMO 2 - Inspection Use case. There is no second layer for a visible-light map, and no site name beyond that project title. The map has no stored measurements. It does have one tag, named Hot Spots, whose note reads “Diode issues.” A tag marks a place a person annotated. It does not confirm a diode failure, a warranty condition, or an unsafe component.
      </p>
      <DeferredViewer
        src="https://www.spearatlas.com/share/v/BPbNzYkQTGf0T1pkrB_30VZRO5lB0kc5dBkSFwWJjIg/embed"
        openHref="https://www.spearatlas.com/share/v/BPbNzYkQTGf0T1pkrB_30VZRO5lB0kc5dBkSFwWJjIg/embed"
        title="Interactive infrared orthomosaic for an inspection example"
        caption="Single-layer infrared orthomosaic. One map tag is named Hot Spots and notes diode issues. The tag is an annotation, not a confirmed defect, and this viewer has no visible-light layer."
      />
      <p>
        The photographs that follow are a separate photovoltaic example, not the infrared map above. One frame stacks a thermal view over a visible-light view of the same module rows. The other places visible light on the left and thermal on the right. In both, one cluster of cells is brighter than the modules around it, and the visible-light half shows where that cluster sits. Neither image states a temperature or a cause. How those patterns are read on solar arrays is treated in{" "}
        <Link href="/blog/solar-thermal-anomalies-drone-based-pv-inspections">solar thermal anomalies in drone-based PV inspections</Link>,
        and the broader limits of industrial temperature imagery are in{" "}
        <Link href="/blog/thermal-imaging-industrial-investigations">thermal imaging in industrial investigations</Link>.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1756763537/HotSpotCS_q6d2pk.jpg"
        alt="Stacked thermal and visible-light views of photovoltaic module rows, with one brighter cluster of cells in the thermal view"
        caption="Paired views of the same photovoltaic rows. The thermal half shows a brighter cell cluster. The visible-light half shows where those modules sit. No temperature or defect cause is stated."
        width={2048}
        height={2048}
      />
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757025050/Screenshot_2025-09-04_172830_jenh1y.png"
        alt="Side-by-side visible-light and thermal views of photovoltaic modules, with the same brighter cell cluster on the thermal side"
        caption="The same array shown side by side, visible light on the left and thermal on the right. The brighter cluster can be tied to a location in the row. The pair is not the infrared orthomosaic above."
        width={1162}
        height={565}
      />

      <h2>Drone Photography and Video: When a Map or 3D Model Is Unnecessary</h2>
      <p>
        Many assignments never need a reconstruction. A roof, a façade, a piece of elevated steel, or the approach to a site can be documented with a photograph that a reviewer understands immediately. Photography is a deliverable in its own right, not a failed map.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1770831696/DJI_20250831081210_0009_V_v2v8rg.jpg"
        alt="High oblique aerial photograph of a residential construction area with framed houses, graded pads, a cul-de-sac, and a highway beyond"
        caption="High oblique view of residential construction. Framed houses, roof sheathing, bare pads, graded soil, a cul-de-sac, finished houses nearby, and a highway are visible. The camera file name encodes 31 August 2025. That stamp is not a project milestone."
        width={4032}
        height={3024}
      />
      <p>
        That frame is the kind used for a building exterior, a construction stage, or an industrial yard. After a storm or a fire, the same kind of photograph records exterior condition before tarps, demolition, or new work change it. Which road reaches the site, and what stands in the way, is often settled by the overview. People who will never open a point cloud can still use the picture.
      </p>
      <p>
        Motion adds the approach. A short flight can carry a viewer from the surrounding roads to the work area and around a structure, which a stack of still frames makes the viewer assemble. The clip below is a separate aerial recording. Its file name encodes 15 September 2025, a different day from the still photographs. Watch it for sequence and surroundings. Nothing in the clip should be scaled.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/video/upload/v1770831771/DJI_20250915035256_0002_S_lv6q4k.mp4"
        alt="Aerial video of a site recorded by drone. The camera file name encodes 15 September 2025."
        caption="Aerial video, separate from the still photographs. The file name encodes 15 September 2025. Use the player controls to start playback. The clip is not a georeferenced map."
        video
        loop
        controls
        playThreshold={0.5}
        width={1920}
        height={1080}
      />
      <p>
        A closer photograph shows sheathing, a connection, or a piece of equipment that a sitewide map reduces to a few pixels. The wider frame below is residential construction again: streets, houses underway, and graded ground. Its file name encodes 31 August 2025, a little more than a minute before the first photograph. The two frames can be read as views from that flight. They still do not locate a point in a coordinate system.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1757015631/DJI_20250831081054_0001_V_ojcwvj.jpg"
        alt="Wider aerial photograph of residential construction, with streets, houses under construction, and graded ground"
        caption="Wider view from the same camera-file date, about a minute earlier. Streets, houses under construction, and graded ground are visible. The frame is a photograph, not a scaled drawing."
        width={4032}
        height={3024}
      />
      <p>
        Perspective, lens distortion, and the lack of a scale keep these frames from acting as measurements. Camera positions were not recorded on a map, and coverage is only what the flight included. A distance, an area, a volume, or a comparison between dates calls for mapping or scanning instead.
      </p>

      <h2>Which Documentation Method Fits the Project?</h2>
      <p>
        The table matches common questions to a method, the product that method usually produces, and the limit that decides whether the product is enough. It is a scoping aid. It is not a specification.
      </p>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Project objective</th>
              <th>Suitable capture method</th>
              <th>Typical deliverable</th>
              <th>Important consideration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compare construction conditions across two dates</td>
              <td>Repeat 2D drone mapping</td>
              <td>Dated orthomosaics</td>
              <td>Control, processing, and alignment have to be checked before a visible difference is treated as a quantity</td>
            </tr>
            <tr>
              <td>Estimate stockpile volume</td>
              <td>3D photogrammetry</td>
              <td>Surface model and a volume relative to a base</td>
              <td>The base surface changes the result. A label stored on a demo model is not a pay quantity</td>
            </tr>
            <tr>
              <td>Review a fire-damaged interior remotely</td>
              <td>Matterport or other interior reality capture</td>
              <td>Virtual walkthrough</td>
              <td>Visible condition is not origin, cause, or a structural opinion</td>
            </tr>
            <tr>
              <td>Examine temperature patterns on solar modules</td>
              <td>Aerial thermal imaging with a visible-light record</td>
              <td>Thermal imagery and RGB context of the same equipment</td>
              <td>Apparent temperature depends on emissivity, reflections, and operating conditions</td>
            </tr>
            <tr>
              <td>Document a building exterior</td>
              <td>Drone photography</td>
              <td>Photographs of roofs, façades, and surroundings</td>
              <td>A photograph is not a scaled map</td>
            </tr>
            <tr>
              <td>Examine excavation geometry</td>
              <td>3D drone mapping</td>
              <td>Model or point cloud of the visible cut</td>
              <td>Coverage, occlusion, and checkpoints decide whether a dimension is usable</td>
            </tr>
            <tr>
              <td>Preserve an equipment room before it is altered</td>
              <td>Interior reality capture</td>
              <td>Walkthrough or scan of accessible space</td>
              <td>Locked and occluded areas stay undocumented</td>
            </tr>
            <tr>
              <td>Screen a roof or envelope for thermal differences</td>
              <td>Aerial or elevated thermal imaging</td>
              <td>Thermal imagery with notes on the conditions of the flight</td>
              <td>A warm pattern is a reason to inspect, not a moisture or defect finding</td>
            </tr>
            <tr>
              <td>Show how a site is reached and what surrounds it</td>
              <td>Drone photography or video</td>
              <td>Still frames and a short flight</td>
              <td>Useful for orientation. Not a substitute for coordinates</td>
            </tr>
            <tr>
              <td>Record a site before it is altered</td>
              <td>Whichever methods match the questions</td>
              <td>Photographs, a map, a model, or an interior record, kept as one set</td>
              <td>More products do not automatically make stronger evidence</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Some projects need more than one row. An industrial investigation might use photographs for the yard, an orthomosaic for layout, a model for exterior geometry, an interior capture for the rooms, and thermal images only where temperature is part of the question. A property-damage file might stop at photographs and a walkthrough if no one needs an area or a volume. Collecting every method because it is available adds files, not answers.
      </p>

      <h2>From Field Capture to Interactive Site Review</h2>
      <p>
        The aircraft, the camera, the scanner, and the processing produce the data. A reviewer still needs a way to open it. An orthomosaic supplies location. A model lets someone move around the geometry. A point cloud holds the reconstructed points. A virtual tour supports a remote interior walkthrough. A thermal record shows an apparent-temperature pattern. Photographs keep detail that a map generalizes.
      </p>
      <p>
        The maps and models in this article open in{" "}
        <Cite href="https://www.spearatlas.com/">SpearAtlas</Cite>.
        The shares used here show an orthomosaic with a saved measurement, a mesh with volume labels, and a thermal orthomosaic with a map tag. The construction project at the end groups a map, a 3D space, video, images, a PDF, and supporting files. SpearAtlas is where those products are reviewed. It is not the sensor that collected them, and it does not add accuracy the capture lacked.
      </p>

      <h2>Choosing the Record the Question Requires</h2>
      <p>
        An orthomosaic is the product for sitewide context and for comparing visible conditions once a second, compatible map exists. Three-dimensional photogrammetry supplies reconstructed geometry and can support distances, elevations, and volumes when the coverage, the control, and the base surface fit the question. Terrestrial capture, including a Matterport walkthrough, records interiors and other spaces an aircraft cannot enter. Thermal imaging documents apparent temperature patterns and does not diagnose a fault on its own. Photography and video remain the right record when the need is a clear view rather than a measurement.
      </p>
      <p>
        Most projects need a combination, and many need only one or two of these products. SterFlies documents sites with the method the question calls for, from aerial mapping and models to interior capture, thermal imaging, and photography. To talk through a scope,{" "}
        <Link href="/contact">contact SterFlies</Link>.
      </p>

      <h2>Explore a Complete Construction Mapping Project</h2>
      <p>
        Throughout this article, we have examined different methods of documenting physical environments, from aerial orthomosaics and three-dimensional models to terrestrial scanning and thermal imaging. The following SpearAtlas project provides an opportunity to explore construction mapping deliverables within an interactive environment.
      </p>
      <p>
        Rather than viewing isolated photographs, readers can navigate the available project data and examine how spatial documentation supports the review of construction site conditions. The shared project is titled Demo Project - Construction Mapping Example. Its page organizes an orthomosaic map, a 3D space, videos, images, a PDF report, and supporting files. This article does not assign measurements, dates, or a construction stage to that project.
      </p>
      <figure className="article-figure">
        <div className="border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-8 sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">SpearAtlas</p>
          <p className="mt-3 text-xl font-semibold tracking-tight">Demo Project - Construction Mapping Example</p>
          <p className="mt-3 max-w-[40rem] text-base leading-relaxed">
            The project page is hosted on SpearAtlas and is not embedded here, because the share does not allow outside sites to frame it. Open it to move among the map, the 3D space, and the other files in the project.
          </p>
          <a
            href="https://www.spearatlas.com/share/qJUqJh_IesegjqS8DKhE9jeXYwG_v8WC1XuaHFDkdNg"
            target="_blank"
            rel="noreferrer"
            className="construction-project-link mt-5 inline-flex min-h-11 items-center border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2 text-sm"
          >
            Explore Full Construction Mapping Project
          </a>
        </div>
        <figcaption className="article-caption">
          Interactive construction mapping project hosted on SpearAtlas. Explore the available site documentation, mapping data, and spatial information through the shared project viewer.
        </figcaption>
      </figure>

      <h2>Works Cited</h2>
      <p>
        American Society for Photogrammetry and Remote Sensing. “Positional Accuracy Standards.”{" "}
        <Cite href={asprs}>https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx</Cite>.
      </p>
      <p>
        FLIR. “How Does Emissivity Affect Thermal Imaging?”{" "}
        <Cite href={flir}>https://www.flir.com/discover/professional-tools/how-does-emissivity-affect-thermal-imaging/</Cite>.
      </p>
      <p>
        U.S. Geological Survey. “Aerial Imaging and Mapping.”{" "}
        <Cite href={usgsAerial}>https://www.usgs.gov/centers/whcmsc/science/aerial-imaging-and-mapping</Cite>.
      </p>
      <p>
        U.S. Geological Survey. “Creating 3D Point Clouds, Digital Elevation Models, and Orthomosaics from Historical Aerial Imagery through Structure from Motion Aided Photogrammetry.” Techniques and Methods 11-C11, 31 July 2026.{" "}
        <Cite href={usgsSfm}>https://pubs.usgs.gov/publication/tm11C11/full</Cite>.
      </p>
    </ArticleLayout>
  )
}
