import Link from "next/link"
import ArticleFigure from "@/app/components/article/ArticleFigure"
import ArticleLayout from "@/app/components/article/ArticleLayout"
import { articleMetadata } from "@/app/lib/articles"

export const metadata = articleMetadata(
  "workplace-incident-scene-documentation-before-cleanup",
)

const oshaGuide =
  "https://www.osha.gov/sites/default/files/IncInvGuide4Empl_Dec2015.pdf"
const oshaOverview = "https://www.osha.gov/incident-investigation/"
const oshaFact =
  "https://www.osha.gov/sites/default/files/publications/OSHA3895.pdf"
const nijGuide =
  "https://www.ojp.gov/library/publications/crime-scene-investigation-guide-law-enforcement"
const nijCustody =
  "https://nij.ojp.gov/nij-hosted-online-training-courses/crime-scene-and-dna-basics-forensic-analysts/evidence-crime-scene/documentation-chain-custody"
const spear =
  "https://jespear.com/incident-investigations-a-problem-solving-process/"

function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function WorkplaceIncidentSceneArticle() {
  return (
    <ArticleLayout
      slug="workplace-incident-scene-documentation-before-cleanup"
      wordCount={2785}
      cta={{
        heading: "Record the scene that is still there",
        body: "SterFlies documents workplace and industrial scenes with aerial photography, drone mapping, and ground photographs so investigators can review the conditions that were visible at the time of capture.",
      }}
    >
      <h2>The Site Does Not Remain Unchanged</h2>
      <p>
        A boom lift is damaged beside an unfinished steel frame. The injured person has been cared for, the area is taped off, and the contractor still has to reopen the haul road. Someone will move the machine, pick up the debris, and grade the ruts back into the road.
      </p>
      <p>
        Investigators may later need the machine’s visible position, the ground around the tires, and its relationship to columns, barriers, and the route it was traveling. A photograph taken after the lift has been towed records a different arrangement. The earlier article on{" "}
        <Link href="/blog/why-site-conditions-should-be-documented-before-they-are-altered-blog">
          why site conditions should be recorded before they are altered
        </Link>{" "}
        explains what disappears. This article is the field sequence: what to establish when documentation starts, what to capture before the next change, and how to keep the files usable. A useful record states what was documented, where those conditions were, and when the work occurred. It does not explain why the incident happened. Photography does not come ahead of emergency response, medical care, hazard control, or a duty to notify an agency.
      </p>

      <h2>Before Documentation Begins: Safety, Access, and Scene Status</h2>
      <p>
        Technical documentation follows the response already underway. The site operator controls the property. Emergency responders control rescue and hazard operations while they are on scene. Investigators, whether they work for the employer, an insurer, or counsel, decide what questions the record needs to answer. Documentation personnel record the conditions they are authorized to see. They do not secure the scene, direct the emergency, or decide that entry is safe.
      </p>
      <p>
        OSHA’s employer guide puts preservation first in an incident investigation: keep material evidence from being removed or altered, then document the facts, including with video, photographs, and sketches (
        <Cite href={oshaGuide}>Occupational Safety and Health Administration, A Guide for Employers</Cite>
        ). That publication is written for the employer’s program. It does not authorize a mapping crew to close a road or to enter an area the site representative has not released.
      </p>
      <p>
        The visit starts with a status check. Which areas can be walked, which hazards remain, and what must change because the operation cannot wait? Notes should record when documentation begins, who authorized access, and which areas were not entered. Camera clocks are often wrong, so the project record needs its own start time. If a machine was shut down, a hose isolated, or a panel opened before arrival, write that down as a reported change. The photographs still show only the later condition.
      </p>
      <p>
        Consider a damaged aerial work platform that has to be moved so deliveries can reach the building. Before that authorized move, the responsible parties may ask for a record of its visible position, the direction it faces, the ground under and around it, and the nearby structure. The team records what can be observed from the released area. The resulting photographs show where the platform was sitting when they were taken. They do not establish why it was damaged, whether a component failed, or where it stood at the moment of the incident.
      </p>

      <h2>What Should Be Documented Before Anything Moves?</h2>
      <p>
        Priorities follow the incident and the change that is coming next. A blocked gate, a leaking fitting, and a set of tire tracks do not have the same urgency. The useful question is which visible conditions will be gone, or will mean something different, after the next necessary action.
      </p>
      <h3>Equipment position</h3>
      <p>
        Record the visible position and orientation of machinery, vehicles, attachments, and nearby equipment. For a boom lift, include where the base sits, which way the boom points, whether the platform is raised, and how the machine meets the steel, the slab, or the tape. Outriggers, forks, and loose attachments belong in that coverage when they are visible. One three-quarter view often shows the damage and hides the direction of travel.
      </p>
      <h3>Nearby structures</h3>
      <p>
        Document how the machine sits against columns, walls, platforms, access roads, barriers, excavations, and adjacent machinery. A lift under a beam is a different record from a lift in an open yard, even when the damaged component looks the same up close. Include enough of the surrounding frame that a reviewer can tell which face of the building, which bay, or which side of the road was involved.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797007829/Damaged_Boom_Lift_at_Construction_Site_iid0i3.png"
        alt="Illustrative damaged blue boom lift at a construction site with safety barriers and surrounding industrial structures."
        caption="Illustrative industrial incident scene involving damaged aerial work equipment. Documenting the visible position, the surrounding structure, and the ground can provide spatial context for later technical review. This is not a photograph from an actual incident, and it does not indicate a cause."
        width={1536}
        height={1024}
      />
      <h3>Ground conditions</h3>
      <p>
        Ground is often the first surface to be repaired. Document ruts, depressions, surface damage, debris, accumulated material, and other visible disturbances while they are still there. A rut may be from the incident or from ordinary traffic the week before. A photograph can preserve the mark’s appearance and, paired with a wider view, its location. It does not establish how the mark formed or when.
      </p>
      <h3>Temporary conditions</h3>
      <p>
        Barriers, stored material, and work-zone layout move on the construction schedule. Tape, cones, fencing, scaffold, and staged pipe can be gone by the next shift because the work requires it. If they matter to the questions being asked, capture them in the same visit and note that they are temporary.
      </p>
      <h3>Scene alterations</h3>
      <p>
        Known changes are a separate record from the conditions observed on site. If the platform was already dragged clear of a doorway, write that down as a report from site personnel or as a fact supported by an earlier photograph. Do not build a reconstructed “original” view and present it as a photograph of the scene. A model can show the arrangement that was captured. It cannot be relabeled as the arrangement that existed before the team arrived.
      </p>

      <h2>Establishing the Larger Scene With Aerial Documentation</h2>
      <p>
        A close photograph of damaged equipment can be exact about a crushed guard and silent about the road, the excavation, and the other machines. Aerial documentation supplies that missing arrangement. Four products are easy to treat as the same thing, and they are not.
      </p>
      <p>
        An aerial overview is one frame from one camera position. Several frames can show access routes, the incident location inside a larger work area, equipment, structures, visible terrain, open excavations, and temporary staging. A georeferenced orthomosaic is a processed overhead map in a common scale. A three-dimensional photogrammetric model reconstructs visible surfaces so a reviewer can look around the site rather than only down on it. Ground photographs still carry the details those products hide. Straightforward aerial photographs are enough when the question is arrangement and nobody is asking for a dimension. Mapping is warranted when later review depends on layout or on returning after repairs. How that mapping is used is covered in{" "}
        <Link href="/blog/drone-mapping-forensic-site-investigations">
          drone mapping for forensic site investigations
        </Link>
        . An excavation can be backfilled on a short schedule. That setting is discussed in{" "}
        <Link href="/blog/documenting-excavation-trenching-incidents-before-site-changes">
          documenting excavation and trenching scenes before the site changes
        </Link>
        .
      </p>
      <p>
        Drone imagery is not a survey. A convincing picture can still have unchecked distances. A machine sitting north of a column is a visible relationship, not a verified dimension. Where a measurement will be relied on, the capture needs an appropriate method, control, and an independent check.{" "}
        <Link href="/blog/rtk-ground-control-checkpoints-drone-mapping">
          Ground control and checkpoints
        </Link>{" "}
        are the subject of a separate article. An orthomosaic without that check can still be a clear record of layout. It should not be described as survey-grade because the pixels look sharp.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797007848/Aerial_Excavation_Evidence_Scene_hkxwjs.png"
        alt="Illustrative overhead construction site view showing an excavation, heavy equipment, surrounding terrain, and numbered reference markers."
        caption="Illustrative aerial view of a construction site showing excavation geometry, equipment placement, access areas, and numbered markers. The markers are part of the illustration. They are not evidence identifiers, and the image does not document an actual accident."
        width={1254}
        height={1254}
      />

      <h2>Recording Details That a Sitewide Map Cannot Show</h2>
      <p>
        An overhead map can place a machine in the yard and still fail to show a torn label, a separated pin, a hose fitting, or the edge of a ground impression. Close-range photographs cover those surfaces. They do not replace the map. Each one needs a path back to the location it came from.
      </p>
      <p>
        OSHA’s photograph guidance for employer investigations starts with distance views and then moves closer, with additional angles so the relationship of objects is not left to a single frame (
        <Cite href={oshaGuide}>Occupational Safety and Health Administration, A Guide for Employers</Cite>
        ). The same order works on an industrial site. Begin with a view that shows the area, then the object in that area, then the component or the surface. A photograph of a ground impression can establish what the mark looked like. A wider photograph, or the aerial record, is what shows where the mark was. Without that link, the close-up becomes a picture of soil that could have been taken anywhere on the job.
      </p>
      <p>
        The same guide suggests an object of known size in the frame, plus notes on photograph type, time, location, and who took it. A scale bar helps a reviewer judge relative size. It does not turn the picture into a measured drawing, and scaling from a ruler in the frame is not a checked measurement. If the reference is tilted, buried, or far from the feature, say so rather than reading a dimension off the image. Dedicated frames are also warranted for texture, labels, nameplates, connections, and material condition when those details are visible. A photograph of a housing does not document the parts inside it.
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797007831/Cracked_Construction_Soil_with_Scale_Bar_gpszcv.png"
        alt="Illustrative close-up of disturbed construction soil, tire impressions, surface cracking, and a photographic scale reference."
        caption="Illustrative close-range view of disturbed soil, tire impressions, surface cracking, and a photographic scale reference. A detailed photograph can preserve surface features that are difficult to read in a wider site image. The impressions are not identified with a particular machine, and no measurement is stated."
        width={1448}
        height={1086}
      />

      <h2>Documenting Changes That Happened Before the Site Visit</h2>
      <p>
        Many assignments start after the scene has already been worked. Crews stabilize equipment, move a vehicle out of a live lane, place dunnage, wash a spill, or cover an opening. Treating everything in the frame as the incident scene mixes observations with events the team did not see.
      </p>
      <p>
        The notes should keep five categories apart.
      </p>
      <ol>
        <li>Conditions observed during the visit, which the photographs and spatial data can show.</li>
        <li>Conditions reportedly present earlier, which depend on someone else’s account.</li>
        <li>Changes described by site personnel, including what was moved and why, as a report rather than as a captured fact.</li>
        <li>Conditions supported by earlier photographs, video, drawings, or other records that predate the visit.</li>
        <li>Conditions that cannot be independently established from the material in hand.</li>
      </ol>
      <p>
        If the damaged platform was moved before arrival, the team can document where it sits now and what the surrounding ground and structure look like. An earlier photograph, a daily report, or a witness account may help investigators consider the previous arrangement. The later scan does not prove that arrangement. Photogrammetry reconstructs surfaces the cameras saw. It does not rewind a move or replace a part that was already gone.
      </p>

      <h2>Preserving the Digital Record After Field Capture</h2>
      <p>
        Original camera files should be kept apart from exports, crops, and enhanced copies. A brightened frame that makes a label readable is a derivative. The file from the card is the capture. Both can be useful. The derivative should not overwrite the original.
      </p>
      <p>
        Date, time, equipment, and a project identifier belong in the project record where the team can stand behind them. Embedded metadata can be missing, set to the wrong zone, or rewritten when a file is resaved. A date in a file header is a clue, not a verified capture time. If the camera clock was checked, that check belongs in the notes.
      </p>
      <p>
        Names and folders should tie each frame to the project, the date, and the subject, so a close-up can be found with the wider view that locates it. Label processed files as what they are: orthomosaic, three-dimensional model, point cloud, annotated image, or measurement report. An annotation is an interpretation laid on an image, and the unmarked file should remain. A revised model needs its own name. Overwriting the previous file leaves no way to tell which geometry an earlier review used.
      </p>
      <p>
        Checksums, controlled storage, access records, and backups can show that an archived file still matches the copy in storage and that another copy exists if a drive fails. Those are general methods for file integrity. They are not a statement that a particular evidence protocol was followed.
      </p>
      <p>
        An organized folder is not a chain of custody. A National Institute of Justice module treats documentation and chain of custody as related parts of evidence handling (
        <Cite href={nijCustody}>National Institute of Justice, “Documentation - Chain of Custody”</Cite>
        ). Maintaining a file history can show how the digital set was stored and shared. That history does not record who possessed a physical item, and it is not a certification that a record meets a legal standard. The investigators and counsel on the matter decide what custody record the case requires.
      </p>

      <h2>Making Site Documentation Useful for Later Technical Review</h2>
      <p>
        Reviewers need each product tied to the question it can answer.
      </p>
      <p>
        A sitewide aerial photograph or an orthomosaic can establish the visible layout of the work area at the time of capture. A ground photograph can preserve a mechanical detail or a surface condition. A three-dimensional model can let a reviewer look at reconstructed spatial relationships from more than one direction. A point cloud can carry geometric samples of the surfaces that were imaged, and the reliability of any measurement taken from it depends on how the data were captured and checked. Annotated views and capture notes explain what the team was asked to cover and what was already altered. None of these products determines why the incident occurred.
      </p>
      <p>
        SpearAtlas, at{" "}
        <a href="https://www.spearatlas.com/" target="_blank" rel="noreferrer">
          spearatlas.com
        </a>
        , can group an orthomosaic, a three-dimensional mesh, photographs, video, and supporting files for authorized review, including measurements saved on the project when the capture supports them. It organizes the available data. It does not add accuracy the capture lacked. Reviewing a scene after the physical conditions have changed is discussed in{" "}
        <Link href="/blog/remote-site-review-spatial-context-reality-capture">
          remote site review and spatial context
        </Link>
        .
      </p>
      <ArticleFigure
        src="https://res.cloudinary.com/dzlmoyomq/image/upload/v1797007826/Drone_Mapping_Workspace_s5ctc6.png"
        alt="Illustrative computer workstation displaying a 3D construction site model and aerial orthomosaic alongside drone equipment and field notes."
        caption="Illustrative technical review workspace with a three-dimensional construction site view beside an overhead site image. Organizing spatial deliverables can help reviewers examine site geometry after field work is complete. The software on the screen is not SpearAtlas, and the model is not a SterFlies project."
        width={1672}
        height={941}
      />

      <h2>What Site Documentation Can and Cannot Establish</h2>
      <p>
        A careful record supports later analysis. It does not perform it. Spear &amp; Lancaster describes an incident investigation as a problem-solving process directed at causes (
        <Cite href={spear}>Spear, “Incident Investigations: A Problem-Solving Process”</Cite>
        ). OSHA’s overview makes a related point: stopping at the first apparent cause, such as a missed procedure, leaves out the contributing conditions (
        <Cite href={oshaOverview}>Occupational Safety and Health Administration, “Incident Investigation”</Cite>
        ). The agency’s root-cause fact sheet states that its guidance does not substitute for statutes or regulations (
        <Cite href={oshaFact}>Occupational Safety and Health Administration, “The Importance of Root Cause Analysis”</Cite>
        ). Scene documentation supplies visible facts. Investigators interpret those facts with witness accounts, equipment history, and the applicable requirements.
      </p>
      <p>
        A National Institute of Justice handbook for law enforcement separates arrival, preliminary documentation, processing, completion of the record, and equipment (
        <Cite href={nijGuide}>National Institute of Justice, Crime Scene Investigation</Cite>
        ). The transferable point is that those stages stay distinct. SterFlies does not conduct law-enforcement investigations.
      </p>
      <p>
        Depending on capture quality and the information available, documentation may establish the visible positions of equipment, the layout of the work area, observable physical conditions, spatial relationships among the features that were imaged, certain measurements where the data have been validated, and the state of the site at the documented time.
      </p>
      <p>
        The same record does not automatically establish why the incident occurred, who was responsible, whether equipment met a requirement, or whether a regulation was violated. It does not establish what happened before the visit, whether a component failed, whether a condition caused an injury, or whether processed geometry meets an accuracy standard unless that check was performed and reported.{" "}
        <Link href="/blog/forensic-mapping-incident-investigations">
          Forensic mapping for incident investigations
        </Link>{" "}
        addresses that boundary in more detail. Causation is a separate conclusion.
      </p>

      <h2>A Practical Order for Incident Site Documentation</h2>
      <p>
        The sequence below fits a typical industrial or construction scene. It is not an incident-command procedure, an evidence protocol, a safety rule, or legal advice. Hazards, or a condition about to be lost, can require a different order.
      </p>
      <ol>
        <li>Emergency response, hazard control, and authorized access come first.</li>
        <li>Establish the scene’s current status, including what has already been moved and which areas are off limits.</li>
        <li>Identify the conditions most likely to change, and document those before the change.</li>
        <li>Capture overall views of the work area, on the ground and from the air when an overview is needed.</li>
        <li>Record equipment positions, orientations, and the surrounding structures and routes.</li>
        <li>Document significant details, from the wider view down to the component or the surface.</li>
        <li>Take measurements where they are authorized and the method supports them.</li>
        <li>Write known alterations in their own notes, separate from what the cameras recorded.</li>
        <li>Keep original files intact, named, and distinct from processed versions.</li>
        <li>Organize the set so a later reviewer can tell what each product shows and what it does not.</li>
      </ol>

      <h2>A Record of the Site as It Was Documented</h2>
      <p>
        A sharp photograph of the wrong moment, with no note of what had already been moved, is a clear picture of a scene the incident did not leave behind. Timing, coverage, plain descriptions, file organization, and stated limits decide whether a reviewer can use the record.
      </p>
      <p>
        The record answers a narrow question well: what was visible, where it was, and when it was documented. Cause, responsibility, and compliance are answered by investigators and technical specialists using that record among other evidence. SterFlies provides the documentation itself, including aerial photography, drone mapping, photogrammetry, ground photography, and interactive spatial files when the project calls for them. Teams that need a scene recorded before cleanup can{" "}
        <Link href="/contact">contact SterFlies</Link>.
      </p>

      <h2>Works Cited</h2>
      <p>
        National Institute of Justice. <em>Crime Scene Investigation: A Guide for Law Enforcement</em>. Office of Justice Programs, Sept. 2013.{" "}
        <Cite href={nijGuide}>https://www.ojp.gov/library/publications/crime-scene-investigation-guide-law-enforcement</Cite>.
      </p>
      <p>
        National Institute of Justice. “Documentation - Chain of Custody.” <em>Crime Scene and DNA Basics for Forensic Analysts</em>, archived training module.{" "}
        <Cite href={nijCustody}>https://nij.ojp.gov/nij-hosted-online-training-courses/crime-scene-and-dna-basics-forensic-analysts/evidence-crime-scene/documentation-chain-custody</Cite>.
        Accessed 11 Dec. 2026.
      </p>
      <p>
        Occupational Safety and Health Administration. <em>Incident [Accident] Investigations: A Guide for Employers</em>. U.S. Department of Labor, Dec. 2015.{" "}
        <Cite href={oshaGuide}>https://www.osha.gov/sites/default/files/IncInvGuide4Empl_Dec2015.pdf</Cite>.
      </p>
      <p>
        Occupational Safety and Health Administration. “Incident Investigation.” U.S. Department of Labor.{" "}
        <Cite href={oshaOverview}>https://www.osha.gov/incident-investigation/</Cite>.
        Accessed 11 Dec. 2026.
      </p>
      <p>
        Occupational Safety and Health Administration. “The Importance of Root Cause Analysis During Incident Investigation.” Fact Sheet FS-3895, Oct. 2016.{" "}
        <Cite href={oshaFact}>https://www.osha.gov/sites/default/files/publications/OSHA3895.pdf</Cite>.
      </p>
      <p>
        Spear, Jerome E. “Incident Investigations: A Problem-Solving Process.” Spear &amp; Lancaster LLC.{" "}
        <Cite href={spear}>https://jespear.com/incident-investigations-a-problem-solving-process/</Cite>.
        Accessed 11 Dec. 2026.
      </p>
    </ArticleLayout>
  )
}
