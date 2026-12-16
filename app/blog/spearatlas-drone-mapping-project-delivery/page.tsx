import Image from "next/image"
import Link from "next/link"
import ArticleFigure from "@/app/components/article/ArticleFigure"
import ArticleLayout from "@/app/components/article/ArticleLayout"
import ReducedMotionVideo from "@/app/components/media/ReducedMotionVideo"
import { articleMetadata } from "@/app/lib/articles"

export const metadata = articleMetadata("spearatlas-drone-mapping-project-delivery")

const home = "https://www.spearatlas.com/"
const about = "https://www.spearatlas.com/about"
const news = "https://www.spearatlas.com/news"
const pricing = "https://www.spearatlas.com/pricing"
const blog = "https://www.spearatlas.com/blog"
const useCases = "https://www.spearatlas.com/use-cases"
const shareGuide =
  "https://www.spearatlas.com/blog/how-to-share-mapping-deliverables-with-clients"
const deliverables =
  "https://www.spearatlas.com/blog/drone-mapping-deliverables-explained"
const orthoGuide = "https://www.spearatlas.com/blog/what-is-an-orthomosaic"
const cloudGuide = "https://www.spearatlas.com/blog/what-is-a-point-cloud"
const progressGuide =
  "https://www.spearatlas.com/blog/construction-progress-documentation"
const cloudReview =
  "https://www.spearatlas.com/blog/review-point-cloud-before-delivery"
const crsGuide = "https://www.spearatlas.com/blog/coordinate-systems-drone-mapping"
const demo =
  "https://www.spearatlas.com/share/iOOhfrCzSwoAluhGhPWITcdUkn9XP3_rEQ779Hb-Fs8"

function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http")
  if (!external) return <Link href={href}>{children}</Link>
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function Shot({
  src,
  alt,
  width,
  height,
}: {
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <a href={src} target="_blank" rel="noreferrer">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 420px, 100vw"
        className="h-auto w-full"
      />
    </a>
  )
}

export default function SpearAtlasDeliveryArticle() {
  return (
    <ArticleLayout
      slug="spearatlas-drone-mapping-project-delivery"
      wordCount={3442}
      cta={{
        heading: "Explore SpearAtlas",
        body: "Open the workspace to see how orthomosaics, models, imagery, and reports can be delivered as one project. A separate guide walks through handing those files to a client.",
        href: home,
        action: "Explore SpearAtlas",
        secondaryHref: shareGuide,
        secondaryAction: "Learn How to Share Mapping Deliverables With Clients",
      }}
    >
      <h2>When the Mapping Is Finished, the Delivery Work Begins</h2>
      <p>
        A mapping flight is done. The processor has written a large orthomosaic, a textured mesh, and a point cloud. The folder also holds site photographs, a short inspection video, and a PDF. The person who flew the mission can open those files. The person who asked for the map often cannot.
      </p>
      <p>
        A shared folder will move the bytes. It will not open a GeoTIFF, a LAS file, or a mesh package in a browser, and it will not show how the map relates to the model or the report. Screenshots are easier to send, and they throw away the ability to pan, orbit, or measure. Delivering spatial data is a different job from delivering an ordinary document.
      </p>
      <p>
        <Cite href={home}>SpearAtlas</Cite> was built around that handoff. SterFlies captures and processes site documentation. SpearAtlas is a separate, browser-based workspace for organizing the finished outputs and giving a recipient one place to review them. It does not fly the aircraft, run the photogrammetric solve, or certify the result.
      </p>

      <h2>What Is SpearAtlas?</h2>
      <p>
        SpearAtlas is a project-delivery environment for drone mapping and reality-capture work. An operator uploads the files a mission already produced. The platform places supported outputs in a structured project, opens them in the viewer that matches the file, and packages that project as a link a client can open without installing GIS or mesh software (
        <Cite href={about}>about SpearAtlas</Cite>).
      </p>
      <p>
        A typical project is more than one map. It may hold a GeoTIFF orthomosaic, an OBJ mesh, a LAS or LAZ point cloud, JPEG photographs, MP4 video, a PDF report, a spreadsheet, and a hosted reference. Construction mapping often needs the overhead record and the photographs that show a particular pad. An industrial inspection may need the exterior model, close photographs, a thermal clip, and the written notes. Those records answer different questions. They belong to the same site.
      </p>
      <p>
        The workspace is organized as rooms inside a mission: maps, a 3D space, images, video, reports, plans, and supporting files, with titles the operator can set. Before a link goes out, the operator can open a client delivery preview and see the project as the recipient will see it. That preview is part of the handoff, not a substitute for checking the data.
      </p>
      <p>
        SpearAtlas does not replace the software that created the files. Pix4D and other photogrammetry applications, CAD, GIS, and a survey check still do their own work. A separate photogrammetry application, SpearAtlas Mapper, is in development and is not the delivery workspace described here. Today the product is the place those finished files are reviewed and sent (
        <Cite href={news}>SpearAtlas release notes</Cite>).
      </p>

      <h2>The Problem With Delivering Mapping Projects as Separate Files</h2>
      <h3>Specialized formats</h3>
      <p>
        GeoTIFF, LAS, LAZ, OBJ, GLB, and Gaussian-splat packages are the right containers for people who process maps. A superintendent who needs to see which lots have pads, or an attorney who needs to see where equipment stood, should not have to install a point-cloud editor to answer that question.{" "}
        <Cite href={deliverables}>Drone mapping deliverables explained</Cite>{" "}
        is the longer account of what those files contain. The delivery problem is narrower: the professional file and the client view are not the same object. A browser viewer can present a supported orthomosaic, mesh, or cloud. It does not mean every spatial format opens natively, and it does not turn a download into a surveyed drawing.
      </p>
      <h3>Related files that arrive unrelated</h3>
      <p>
        The orthomosaic is the overhead record. The mesh is the reconstructed surface. The video is one flight path through the visible site. The PDF is somebody’s reading of those records. Sent as four links, they ask the recipient to rebuild the project. Sent as one mission, the map, the model, the clip, and the report stay attached to the same site even when each one lives in its own room.
      </p>
      <h3>The questions that follow a folder</h3>
      <p>
        After a folder goes out, the same practical questions tend to come back. Which map is current? Where is the model? Can this area be measured? Is there a photograph of that inlet? Can this be opened without new software? Can another reviewer have the same link? A delivery workspace does not make those questions disappear. It gives them a place to be answered from the project instead of from a chain of emails.
      </p>
      <h3>A project is not a dump of the working directory</h3>
      <p>
        Processing folders contain intermediate rasters, rejected clouds, and exports the client was never meant to open. A client-facing project is a selection. SpearAtlas’s own handoff guide separates that choice from the transfer itself: decide what the recipient will open, keep each format in its native role, put the job in one project, and look at the share before it is sent (
        <Cite href={shareGuide}>sharing mapping deliverables with clients</Cite>
        ). An organized project is that selection, with a viewer in front of it.
      </p>

      <h2>Interactive Orthomosaics and Construction Progress Review</h2>
      <p>
        A conventional aerial photograph is one frame from one camera position. A georeferenced orthomosaic is assembled so the site can be panned and zoomed in map space. SterFlies has already covered{" "}
        <Link href="/blog/orthomosaic_blog">what an orthomosaic is</Link>.
        The delivery question is what a reviewer can do with the finished map.
      </p>
      <p>
        In the orthomosaic room, a hosted GeoTIFF can be reviewed at site scale and at the scale of a single pad. When the map is georeferenced, the room can report distance, area, and a coordinate for a chosen point. More than one map layer can be switched during review. The comparison below is that kind of switch made visible: two construction orthomosaics of the same residential ground, side by side, with roads, houses, bare soil, and a pond available in both frames. Visible change is not a quantity. A grader may have moved soil. The pair of images does not, by itself, report how many cubic yards moved.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1788279874/spearatlas_construction_progress_side_by_side_tsrpmi.png"
        alt="Side-by-side aerial construction orthomosaics displayed in SpearAtlas for comparing site conditions across mapping dates."
        caption="Side-by-side construction orthomosaics displayed through SpearAtlas. Comparing separate mapping records can help reviewers identify visible changes in site conditions and development activity."
        width={4108}
        height={1090}
      />
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1788280891/Screenshot_2026-09-01_114112_y2aw1z.png"
        alt="SpearAtlas orthomosaic room showing a residential development with a control for two map layers and a date field."
        caption="SpearAtlas orthomosaic viewer displaying a residential development. The room indicates two layers and a date field, so more than one mapping record can be kept with the project."
        width={1315}
        height={1264}
      />
      <p>
        Repeated visits are how a construction record stays current.{" "}
        <Link href="/blog/tracking-construction-progress-with-drone-mapping">
          Tracking construction progress with drone mapping
        </Link>{" "}
        is about the flights.{" "}
        <Cite href={progressGuide}>Construction progress documentation</Cite>{" "}
        on the SpearAtlas site is about keeping those dates in a project a reviewer can reopen. Annotations on the map, where the operator has added them, can mark a lot, a stockpile, or a note without leaving the image. The date control and the layer count belong to the project. They are not a substitute for writing down which flight is which.
      </p>

      <h2>Reviewing 3D Models Instead of Sending Static Screenshots</h2>
      <p>
        A photograph of a stockpile shows a face. A mesh lets a reviewer orbit the pile, see the conveyors beside it, and judge how the reconstructed ground meets the equipment. That orbit is a viewing function. The mesh itself was built in the operator’s photogrammetry workflow and then loaded into the 3D space. SpearAtlas did not create the geometry.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1784589416/Screenshot_2026-07-20_181644_ce31rm.png"
        alt="SpearAtlas 3D viewer showing a textured mesh of stockpiles and conveyors, with the point-cloud layer marked as registration not verified."
        caption="Three-dimensional earthwork model displayed in SpearAtlas. The mesh can be examined from different viewpoints. The point-cloud layer in this view is off, and the interface marks its registration as not verified."
        width={1570}
        height={891}
      />
      <p>
        The same viewer is useful on other surfaces that are hard to read from a single elevation: an excavation, a building pad, a piece of equipment sitting against a structure.{" "}
        <Link href="/blog/3d_model">Interactive 3D models</Link>{" "}
        on this site describe how those models are made. Here the point is the handoff. A screenshot can be emailed. It cannot be turned to see the back of the pile. An interactive model can, provided the recipient opens the project rather than a flattened export.
      </p>
      <p>
        The layer list in that earthwork view is worth reading before anyone trusts a number. The textured mesh is on. Annotations and measurements can be toggled. The point cloud is present as an optional layer and is labeled as a preview whose registration has not been verified. A model that looks complete is still only as sound as the capture, the control, and the processing that produced it.
      </p>

      <h2>Measurements, Volumes, and Spatial Annotations</h2>
      <p>
        Displaying a mesh and measuring it are different operations. On a textured OBJ mesh, the 3D space can store distance, area, height, slope, and volume measurements with the project, so the number sits on the surface instead of in a separate markup file. The May 2026 release notes are explicit about the boundary: those tools apply to the mesh. Point-cloud measurement controls stay off until registration is verified, and volume tools on a dense cloud stay disabled. An approximate alignment is enough to look at the cloud. It is not treated as measurement-ready (
        <Cite href={news}>SpearAtlas release notes</Cite>
        ).{" "}
        <Cite href={cloudReview}>Reviewing a point cloud before delivery</Cite>{" "}
        is the practical check on the file itself.{" "}
        <Link href="/blog/point-clouds-site-documentation">Point clouds</Link>{" "}
        as a documentation product are covered separately here.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1784589869/Screenshot_2026-07-20_182414_yr8zhr.png"
        alt="SpearAtlas mesh viewer with a stockpile outlined and a mesh-volume measurement shown on the surface."
        caption="A stockpile outlined on a reconstructed earthwork surface, with a mesh-volume measurement stored on the model. The interface labels the result mesh-relative. It is not an independently checked quantity."
        width={1900}
        height={904}
      />
      <p>
        A stockpile is a useful example because the shape is irregular and a single photograph cannot close it. A mesh can. The volume still depends on the calibration of the model, how completely the surface was reconstructed, which base or reference surface closes the shape, and whether any of that geometry was checked against control. The viewer in the figure above marks the measurement as mesh-relative and leaves the point cloud unverified. A number drawn on a plausible surface can be wrong in cubic yards while looking tidy on screen.
      </p>
      <p>
        Orthomosaic measurements have their own limit. Distance and area on a georeferenced map describe the map, in the units and coordinate system the file carries. They are not a boundary survey and they are not an earthwork quantity. Slope and height on a mesh describe that mesh. If the job needs a quantity someone will pay against, the measurement has to be validated outside the viewer.
      </p>

      <h2>Adding Context to 3D Models With Annotations and Video</h2>
      <p>
        Geometry does not say why a reviewer should look at a door, a conveyor, or a roof penetration. Annotations in the project can hold a note, a tag, a measurement, or a piece of media on the map, the image, or the model. The note stays with the deliverable instead of in an email that nobody can match to a location later (
        <Cite href={about}>about SpearAtlas</Cite>).
      </p>
      <p>
        A video file in a download folder is a clip. A video reference opened from the model is a clip tied to a place on that model. The reviewer can see the reconstructed building and the flight footage of the same roof without guessing which file belonged to which face. The annotation is still an observation the operator attached. It is not a verified defect, and an empty description field means nobody has written the finding yet.
      </p>
      <figure className="article-figure">
        <div className="grid items-start gap-4 md:grid-cols-2">
          <Shot
            src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1787104534/Screenshot_2026-08-18_205505_b3ulvo.png"
            alt="Video reference window open on a 3D model of a blue building, with aerial footage of the same structure attached."
            width={1043}
            height={730}
          />
          <Shot
            src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1787104066/Screenshot_2026-08-18_204714_syomxl.png"
            alt="3D model of a blue structure with vertical and horizontal measurement lines labeled in feet."
            width={1105}
            height={727}
          />
        </div>
        <figcaption className="article-caption">
          A video reference and dimensional lines on a reconstructed structure. The media and the measurements are attached to the model. The displayed lengths are only as reliable as the mesh.
        </figcaption>
      </figure>

      <h2>Organizing Aerial Photography, Thermal Imagery, and Supporting Media</h2>
      <p>
        Many jobs leave the map behind. High-resolution photographs, a thermal clip, a progress video, and a PDF are part of the same assignment, and they get lost when each one is a separate share. Image and video rooms keep that material on the mission, with the file list visible and a way to open or download an item. Annotations can be added on a photograph when a reviewer needs a mark on a particular frame.
      </p>
      <figure className="article-figure">
        <div className="grid items-start gap-4 md:grid-cols-2">
          <Shot
            src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1786294038/Screenshot_2026-08-09_114704_r2zpcr.png"
            alt="SpearAtlas image room showing an oblique aerial photograph of a residential construction site and an empty annotations panel."
            width={2536}
            height={1345}
          />
          <Shot
            src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1786294147/Screenshot_2026-08-09_114854_x5twoh.png"
            alt="SpearAtlas video room playing a colorized thermal view of a rooftop solar array."
            width={2542}
            height={1351}
          />
        </div>
        <figcaption className="article-caption">
          Project media in SpearAtlas: an aerial photograph in the image room, and a thermal inspection clip in the video room. Both stay with the same mission. The thermal colors are not a defect call.
        </figcaption>
      </figure>
      <p>
        An RGB frame records what the camera saw. A thermal frame records an infrared-derived pattern, drawn in a palette. The palette can make one module look hotter than its neighbors. It does not, by itself, establish a failed cell or a verified surface temperature. Organizing the clip next to the visible photograph lets a reviewer ask which asset was in the frame. It does not analyze the array. How those patterns are read is a different subject, covered in{" "}
        <Link href="/blog/how-to-identify-solar-pv-thermal-anomalies">
          identifying thermal anomalies in solar PV systems
        </Link>
        .
      </p>

      <h2>Thermal Inspection Documentation With Spatial Context</h2>
      <p>
        A thermal inspection is hard to review as a stack of color images with no site. Someone has to know which roof, which row, and whether a visible-light frame exists for the same modules. Notes have to say what was observed, as distinct from what was concluded. The illustration below is a conceptual view of that idea: a rooftop model on one side of the screen and a thermal frame on the other. It is not a SpearAtlas screenshot, and it is not an automated diagnosis.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1784590801/ChatGPT_Image_Jul_20_2026_06_39_44_PM_wal3xf.png"
        alt="Illustrative split view of a rooftop solar model beside a thermal image of photovoltaic modules."
        caption="Illustrative visualization of a rooftop model beside a thermal frame. It shows the kind of spatial context a thermal inspection needs. It is not a capture from SpearAtlas, and it does not diagnose a module."
        width={1672}
        height={941}
      />
      <p>
        SpearAtlas can hold the photograph, the thermal clip, the model, and the note in one project. It does not process radiometric data or decide that a hotspot is a failed bypass diode. That judgment stays with the person qualified to make it, using the imagery and the electrical record together.
      </p>

      <h2>Coordinate Information and Geospatial References</h2>
      <p>
        A map can look registered and still be in a coordinate system the next dataset does not share. Geographic coordinates and projected coordinates are not interchangeable, and an EPSG code is the label for a defined system, not a stamp of accuracy. SpearAtlas can show that label with a clicked point: the CRS identifier, the projected coordinates, a latitude and longitude, and the units. In the panel below, the CRS is EPSG:32615, with a projected pair and a geographic pair on the same point.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1788471124/Screenshot_2026-09-03_163037_yaeqbn.png"
        alt="SpearAtlas coordinate panel showing EPSG:32615, projected coordinates, latitude and longitude, and US imperial units."
        caption={
          <>
            Coordinate information for a point on a SpearAtlas map, including an EPSG identifier, projected coordinates, and a latitude and longitude. Displaying the code does not verify positional accuracy.{" "}
            <a href="https://res.cloudinary.com/dzlmoyomq/image/upload/v1788471124/Screenshot_2026-09-03_163037_yaeqbn.png" target="_blank" rel="noreferrer">
              Open this screenshot at full size
            </a>
            .
          </>
        }
        width={444}
        height={225}
      />
      <p>
        Use the identifier when you line this map up with another file. Do not treat it as a check against ground control. Datums, projections, and why two “correct” files fail to overlap are explained in{" "}
        <Cite href={crsGuide}>SpearAtlas’s coordinate-system guide</Cite>.
        The viewer reports what the dataset says. It does not re-survey the site.
      </p>

      <h2>From Excavations to Industrial Facilities</h2>
      <p>
        The delivery problem shows up wherever the output is spatial and the audience is mixed. An excavation review may need the reconstructed hole, the slope the mesh suggests, the fence and spoil pile around it, and a measurement only if the model supports one. A trench illustration can show those relationships at a glance. The dimensions drawn on it are references on the model. They are not a checked depth or width.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1790115766/trench_3d_model_xqdpek.png"
        alt="Illustrative 3D trench model with measurement lines labeled in feet along the floor and wall."
        caption="Illustrative three-dimensional trench model with measurement references on the reconstructed excavation. Any dimension has to be judged against the accuracy of the underlying data."
        width={1586}
        height={992}
      />
      <p>
        An industrial job splits the other way. The exterior may be an aerial photograph and a site model. The interior may be a scan of a process room, with equipment, elevations, and marks for the components someone has to find again. Reports and photographs sit beside those models. The composite below is an illustration of that set of deliverables, including a workspace of project rooms on a monitor. It is not one verified SterFlies assignment, and the platform is not performing the mechanical or structural analysis.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797018296/Industrial_Facility_Reality_Capture_Showcase_ipncpa.png"
        alt="Illustrative collage of an industrial plant, interior 3D scans with measurement labels, and a project workspace on a monitor."
        caption="Illustrative collection of industrial reality-capture outputs: aerial context, interior models, measurement references, and a project workspace. The collage is not a single confirmed field assignment."
        width={1672}
        height={941}
      />
      <p>
        <Cite href={useCases}>SpearAtlas use cases</Cite>{" "}
        group this kind of work under surveying, reality capture, inspection, and construction. The common piece is the handoff, not a claim that one viewer replaces the engineer.
      </p>

      <h2>Delivering Matterport and Interior Reality Capture Projects</h2>
      <p>
        Exterior drone mapping does not record the rooms inside a plant or an office floor. Interior capture can: the layout, the equipment a person can walk to, and a navigable record of existing conditions. A complete site file often needs both. SterFlies describes that pairing in{" "}
        <Link href="/blog/exterior-photogrammetry-interior-reality-capture">
          exterior photogrammetry and interior reality capture
        </Link>
        .
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1793826800/matterport_scan_facility_dj2xf2.jpg"
        alt="Dollhouse view of a multi-room interior scan with colored markers in several spaces."
        caption="Matterport-style interior view of a large facility. This kind of walkthrough documents rooms for remote review. It is shown here as an example of interior capture, not as a native SpearAtlas mesh."
        width={711}
        height={400}
      />
      <p>
        SpearAtlas missions can include embeds alongside maps, models, and reports (
        <Cite href={about}>about SpearAtlas</Cite>
        ). That is the opening for an interior walkthrough: the operator places the hosted tour in the project so a reviewer can reach it from the same mission as the exterior map. The platform does not convert a Matterport scan into its own mesh or point cloud. The walkthrough remains the hosted tour. The map remains the map.
      </p>

      <h2>See an Annotated 3D Model in Action</h2>
      <p>
        Still screenshots freeze one camera position. The clip below moves through an annotated rooftop model: a solar array, a marker on the reconstructed roof, and the annotation list open beside the view. It is a demonstration of inspection in the viewer, not a finding about any module.
      </p>
      <div className="article-figure">
        <div className="mx-auto" style={{ maxWidth: "28rem" }}>
          <ReducedMotionVideo
            src="https://res.cloudinary.com/dzlmoyomq/video/upload/v1797452240/Loose_DEMO_vgk1hb.mp4"
            label="Annotated three-dimensional model of a rooftop solar array in SpearAtlas, with a marker on the roof and the annotation panel open."
            width={1080}
            height={1920}
            controls
            threshold={0.5}
          />
        </div>
        <p className="article-caption article-caption-plain">
          Video 1. Demonstration of an annotated three-dimensional rooftop model. The camera moves around the array and a marker stays with the surface. Playback stays muted unless you use the controls.
        </p>
      </div>

      <h2>Sharing a Complete Project With Clients</h2>
      <p>
        The flight and the processing can be finished while the delivery is still a pile of exports. A practical handoff has four parts.
      </p>
      <p>
        <strong>Choose the client-facing set.</strong> A contractor may need the current orthomosaic and the progress photographs. An engineer may need the mesh, the measurement notes, and the files behind them. An investigator may need the spatial record and the documents that say what was observed. Intermediate rasters can stay off the share.
      </p>
      <p>
        <strong>Organize the project.</strong> Put the map, the model, the media, and the report in the rooms a recipient can recognize. Name them for the site and the date, not for the export preset. Keep processing outputs distinct from the material you intend someone else to open.
      </p>
      <p>
        <strong>Review it as the recipient.</strong> Open the delivery preview. Confirm the expected viewer loads, the current map is the one on screen, supporting files are reachable, and measurements are labeled for what they are. Confirm that a working file you meant to withhold is actually withheld.
      </p>
      <p>
        <strong>Issue one link.</strong> The share control creates a read-only, project-scoped external link. It can be revoked. Revoking invalidates that URL so a later visit with the old address does not open the project. Generating again creates a new URL. Revocation does not reach into someone else’s downloads, and the dialog does not describe the link as password-protected or encrypted. Treat the URL according to how sensitive the project is. A revocable link is not a legal evidence protocol.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1784589950/Screenshot_2026-07-20_182540_s34qxl.png"
        alt="SpearAtlas project share dialog describing a read-only revocable link, with Generate Link and Revoke Link controls."
        caption="SpearAtlas project-sharing dialog. The link is described as read-only, project-scoped, and revocable, with controls to generate or revoke it."
        width={817}
        height={378}
      />
      <p>
        Plan limits change, and they are listed on{" "}
        <Cite href={pricing}>SpearAtlas plans</Cite>{" "}
        rather than in this article. Storage, the number of active projects, and how sharing is allotted differ by plan. The pricing page is the current account of those limits.
      </p>

      <h2>Who SpearAtlas Is For</h2>
      <p>
        A drone operator who has to deliver an orthomosaic, a model, site photographs, and a PDF is the straightforward case. A photogrammetry practice that needs to hand over a textured reconstruction without asking the client to install a mesh tool is the same problem with heavier files. Reality-capture specialists often leave a job with a mesh, a cloud, and an exterior or interior tour that should not be three unrelated links.
      </p>
      <p>
        Inspection work adds thermal clips and close photographs to that set. Construction documentation adds the next flight: another date, another layer, the same project. Consultants who have to put a spatial record in front of an engineer, an owner, or counsel need the files and the context in one place, with a way to take the link back if the audience changes. None of those users need every room on every job. The workspace matters when the deliverable is spatial and the recipient should not have to assemble it.
      </p>
      <p>
        <Cite href={blog}>SpearAtlas technical guides</Cite>{" "}
        go further on{" "}
        <Cite href={orthoGuide}>understanding orthomosaics</Cite>{" "}
        and{" "}
        <Cite href={cloudGuide}>understanding point clouds</Cite>{" "}
        than this article does.{" "}
        <Link href="/blog/remote-site-review-spatial-context-reality-capture">
          Remote site review
        </Link>{" "}
        on SterFlies is about what a spatial record still lets someone examine after the site has changed. SpearAtlas is one place that record can be opened.
      </p>

      <h2>What SpearAtlas Does Not Replace</h2>
      <p>
        The viewer does not collect the data, run the photogrammetric solve, set control, or check the result against independent points. It does not perform an engineering analysis, a CAD design, or a GIS overlay beyond what the loaded file already contains. It does not supply professional judgment, and it does not become a chain-of-custody system because a link can be revoked.
      </p>
      <p>
        An inaccurate mesh stays inaccurate when it is easy to orbit. A volume computed on a mesh that was scaled wrong, or closed against the wrong base, is still the wrong volume when the interface prints a number. A thermal frame stored in the video room does not become a failed module because it is next to a PDF.
      </p>
      <p>
        Use the platform for what the files support: a coherent project, a browser view, notes and measurements attached to the surface that was actually loaded, and a link you can withdraw. Validate anything that has to be right in yards, degrees, or degrees Celsius outside the viewer. A Gaussian splat can be loaded for viewing, and a point-cloud layer can sit beside the mesh. The release notes keep point-cloud measurement and cloud volumetrics behind a registration check that the earthwork screenshot in this article has not passed.
      </p>

      <h2>Better Project Delivery Begins With Making the Data Usable</h2>
      <p>
        Capturing the site and processing it are half of the assignment. Someone else still has to see the work. The orthomosaic answers where things sit in plan. The mesh answers how the reconstructed surface is shaped. The point cloud holds a dense spatial sample, with measurement reserved until that cloud is actually registered. Photographs and video hold the detail a map smooths over. Notes and reports say what a reviewer was asked to notice.
      </p>
      <p>
        SpearAtlas is useful when those pieces can be opened together by someone who does not keep a photogrammetry license on the laptop. It is a delivery workspace for files the operator has already made. The{" "}
        <Cite href={shareGuide}>guide to sharing mapping deliverables</Cite>{" "}
        is the short version of the handoff. The project link is the long version.
      </p>

      <h2>Explore a Complete SpearAtlas Demo Project</h2>
      <p>
        Screenshots freeze the interface. The public demonstration opens the project itself, so the map, the model, and the other rooms can be reviewed in the browser. This site does not embed that project: the share is restricted to SpearAtlas’s own pages. Use the link to open it there.
      </p>
      <p>
        <a className="btn btn-primary construction-project-link" href={demo} target="_blank" rel="noreferrer">
          Explore the Interactive SpearAtlas Demo
        </a>
      </p>

      <h2>Works Cited</h2>
      <p>
        SpearAtlas. “About SpearAtlas.”{" "}
        <Cite href={about}>https://www.spearatlas.com/about</Cite>.
        Accessed 16 Dec. 2026.
      </p>
      <p>
        SpearAtlas. “Coordinate Systems in Drone Mapping: CRS, Datums, EPSG Codes, and Elevation Explained.” 3 Sept. 2026,{" "}
        <Cite href={crsGuide}>https://www.spearatlas.com/blog/coordinate-systems-drone-mapping</Cite>.
      </p>
      <p>
        SpearAtlas. “How to Review a LAS or LAZ Point Cloud Before Client Delivery.”{" "}
        <Cite href={cloudReview}>https://www.spearatlas.com/blog/review-point-cloud-before-delivery</Cite>.
        Accessed 16 Dec. 2026.
      </p>
      <p>
        SpearAtlas. “How to Share Mapping Deliverables with a Client.” 18 Aug. 2026,{" "}
        <Cite href={shareGuide}>https://www.spearatlas.com/blog/how-to-share-mapping-deliverables-with-clients</Cite>.
      </p>
      <p>
        SpearAtlas. “News.” “Measurements on 3D Deliverables,” 28 May 2026,{" "}
        <Cite href={news}>https://www.spearatlas.com/news</Cite>.
        Accessed 16 Dec. 2026.
      </p>
    </ArticleLayout>
  )
}
