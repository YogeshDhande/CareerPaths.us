
import { Link } from "react-router-dom";
import SectionHeading from "../utils/SectionHeading";
import { BRAND_NAME } from "../utils/constants";

const CounsellorCourseSection = () => {
  return (
    <section className="pt-0">
      <div className="container">
        {/* Title */}
        <SectionHeading HeadingName={"Course Curriculum"} />

        <div className="row g-4">
          <div className="col-lg-8">
            {/* Accordion START */}
            <div
              className="accordion accordion-icon accordion-bg-light"
              id="accordionExample2"
            >
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-2">
                  <button
                    className="accordion-button fw-bold collapsed roundedd-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-2"
                    aria-expanded="false"
                    aria-controls="collapse-2"
                  >
                    <span className="me-3 font-plex-semi">Session 1:</span>
                    Workshop Opening & Icebreaker
                  </button>
                </h6>

                <div
                  id="collapse-2"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-2"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Facilitator Content */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Facilitator Content (5 min):
                    </p>
                    <ul>
                      <li>Warm welcome.</li>
                      <li>
                        Introduce the course goal: 
                        <em>
                          “To learn how to interpret your {BRAND_NAME} Report by
                          understanding its strengths, limitations, and how to turn its insights into a practical personal growth plan.”
                        </em>
                      </li>
                      <li>
                        Explain the 12‑session format and the use of the workbook.
                      </li>
                    </ul>

                    {/* Icebreaker Activity */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Activity of Icebreaker (15 min):
                    </p>
                    <ul>
                      <li>
                        <strong>Prompt:</strong>
                         “What is one strength you believe you have, and why?”
                      </li>
                      <li>Individual reflection (2 min)</li>
                      <li>Pair‑and‑share with another participant (5 min)</li>
                      <li>Brief group sharing (3 volunteers, 3 min total)</li>
                    </ul>

                    {/* Debrief & Link */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Debrief & Link (5 min):
                    </p>
                    <p>
                      Link the activity to the <b>{BRAND_NAME} report</b>: 
                      <em>
                        “We all have intuitions about our strengths. This report gives us a
                        structured way to look at them, but our own reflection is what makes the
                        information meaningful.”
                      </em>
                    </p>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div> 

              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-3">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap text-start"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-3"
                    aria-expanded="false"
                    aria-controls="collapse-3"
                  >
                    <span className="me-3 font-plex-semi">Session 2:</span>
                    Decoding the Report and its Structure & Components (Part 1)
                  </button>
                </h6>

                <div
                  id="collapse-3"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-3"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (15 min):
                    </p>
                    <ul>
                      <li>
                        Walk through the first half of the 
                        <b>{BRAND_NAME} Report</b> structure:
                        <ul>
                          <li>
                            Chakras &amp; Aura (Spiritual / Reflective categories)
                          </li>
                          <li>Karmas (positive, negative, balanced)</li>
                          <li>
                            Innate Abilities (physical, mental, emotional, intellectual, spiritual)
                          </li>
                        </ul>
                      </li>
                    </ul>

                    {/* Facilitator Script */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Facilitator Script:
                    </p>
                    <p>
                      <em>
                        “Notice how the report mixes different types of categories. Some are spiritual, some are about potential. Our job is to learn from all of them without confusing belief with scientific fact.”
                      </em>
                    </p>

                    {/* Activity */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Activity (10 min):
                    </p>
                    <ul>
                      <li>
                        Participants skim these sections in their own reports.
                      </li>
                      <li>
                        Workbook Task: Note down one item from these sections that resonates with you and one that surprises or puzzles you.
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-4">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-4"
                    aria-expanded="false"
                    aria-controls="collapse-4"
                  >
                    <span className="me-3 font-plex-semi">Session 3:</span>
                    Decoding the Report, its Structure &amp; Components (Part 2)
                  </button>
                </h6>

                <div
                  id="collapse-4"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-4"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (15 min):
                    </p>
                    <ul>
                      <li>
                        Walk through the second half of the 
                        <b>{BRAND_NAME} Report</b> structure:
                        <ul>
                          <li>
                            5 OCEAN Personality Traits (Scientific / Psychometric)
                          </li>
                          <li>
                            9 Multiple Intelligences (Educational / Psychological)
                          </li>
                          <li>7 Career Groups (Applied Suggestions)</li>
                        </ul>
                      </li>
                    </ul>

                    {/* Facilitator Script */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Facilitator Script:
                    </p>
                    <p>
                      <em>
                        “These sections are often based on more established models. Compare how these feel compared to the more spiritual sections we saw last session.”
                      </em>
                    </p>

                    {/* Activity */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Activity (10 min):
                    </p>
                    <ul>
                      <li>
                        Participants skim these sections in their reports.
                      </li>
                      <li>
                        Workbook Task: Quickly note your top intelligence and one career group that appears. Do you have an initial reaction (curiosity, agreement, disagreement)?
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-5">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-5"
                    aria-expanded="false"
                    aria-controls="collapse-5"
                  >
                    <span className="me-3 font-plex-semi">Session 4:</span>
                    Personal Snapshot Exercise
                  </button>
                </h6>

                <div
                  id="collapse-5"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-5"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Workbook Exercise */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Workbook Exercise with Snapshot Page (20 min):
                    </p>
                    <p>
                      Based on their entire report so far, participants fill in:
                    </p>
                    <ul>
                      <li>3 key Strengths</li>
                      <li>3 key Weaknesses / Growth Areas</li>
                      <li>3 Career Suggestions that stand out</li>
                    </ul>

                    {/* Discussion */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Discussion (5 min):
                    </p>
                    <p>
                      <strong>Facilitator Prompt:</strong>{" "}
                      <em>
                        “Looking at your snapshot, what feels immediately accurate to you? What feels generic or not quite right?”
                      </em>{" "}
                      Emphasize that it is valid to disagree with the report.
                    </p>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-6">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-6"
                    aria-expanded="false"
                    aria-controls="collapse-6"
                  >
                    <span className="me-3 font-plex-semi">Session 5:</span>
                    Critical Thinking with Pros of the {BRAND_NAME} Report
                  </button>
                </h6>

                <div
                  id="collapse-6"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-6"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (10 min):
                    </p>
                    <p>
                      Discuss the Pros of using the 
                      <b>{BRAND_NAME} Report</b>:
                    </p>
                    <ul>
                      <li>Encourages structured self‑reflection.</li>
                      <li>
                        Provides a common language for discussing potential.
                      </li>
                      <li>
                        Can inspire motivation and a sense of possibility.
                      </li>
                    </ul>

                    {/* Guided Reflection */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Guided Reflection (15 min):
                    </p>
                    <ul>
                      <li>
                        <strong>Workbook Exercise – Section 3A:</strong> 
                        “Which of these pros is most true for you? Write about one insight from the report that genuinely made you think differently about yourself.”
                      </li>
                      <li>
                        Participants can share one sentence from their reflection if comfortable.
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-7">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-7"
                    aria-expanded="false"
                    aria-controls="collapse-7"
                  >
                    <span className="me-3 font-plex-semi">Session 6:</span>
                    Critical Thinking with Cons &amp; Limitations of the {BRAND_NAME} Report
                  </button>
                </h6>

                <div
                  id="collapse-7"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-7"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (10 min):
                    </p>
                    <p>
                      Discuss the Cons and limitations of the 
                      <b>{BRAND_NAME} Report</b>:
                    </p>
                    <ul>
                      <li>
                        Mixes science with spirituality without clear distinction.
                      </li>
                      <li>
                        Can be overgeneralized (one‑size‑fits‑all descriptions).
                      </li>
                      <li>Career advice can be vague.</li>
                      <li>Often uses marketing‑heavy language.</li>
                    </ul>

                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Facilitator Script:
                    </p>
                    <p>
                      <em>
                        “We don't throw the whole report away, nor do we accept it blindly. The power is in questioning it.”
                      </em>
                    </p>

                    {/* Guided Reflection */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Guided Reflection (15 min):
                    </p>
                    <ul>
                      <li>
                        <strong>Workbook Exercise – Section 3B:</strong> 
                        “Which of these cons do you see in your report? Identify one statement that feels overgeneralized or vague. How could you test its truth?”
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-8">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-8"
                    aria-expanded="false"
                    aria-controls="collapse-8"
                  >
                    <span className="me-3 font-plex-semi">Session 7:</span>
                    Critical Thinking and Debate Preparation
                  </button>
                </h6>

                <div
                  id="collapse-8"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-8"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Activity Introduction */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Activity Introduction (5 min):
                    </p>
                    <ul>
                      <li>
                        Explain the debate:{" "}
                        <em>
                          “Is the {BRAND_NAME} Scan a valuable tool for self‑discovery?”
                        </em>
                      </li>
                      <li>
                        Divide participants into two groups: 
                        <strong>Team Science</strong>
                         (focusing on limitations, vagueness, lack of evidence) and 
                        <strong>Team Belief</strong>
                         (focusing on reflective value, inspiration, holistic view).
                      </li>
                    </ul>

                    {/* Debate Preparation */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Debate Preparation (20 min):
                    </p>
                    <ul>
                      <li>
                        Teams work separately to prepare their main arguments.
                      </li>
                      <li>
                        Each team prepares 3 key points supporting their side, using examples from their reports and workbook notes.
                      </li>
                      <li>
                        Facilitator circulates to help groups formulate ideas.
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-9">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-9"
                    aria-expanded="false"
                    aria-controls="collapse-9"
                  >
                    <span className="me-3 font-plex-semi">Session 8:</span>
                    Critical Thinking: The Debate
                  </button>
                </h6>

                <div
                  id="collapse-9"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-9"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* The Debate */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      The Debate (20 min):
                    </p>
                    <ul>
                      <li>
                        Round 1: Team Science presents their case (4 min).
                      </li>
                      <li>Round 2: Team Belief presents their case (4 min).</li>
                      <li>
                        Rebuttals: Each team responds to the other’s points (3 min each).
                      </li>
                      <li>Open Floor: Facilitated open discussion (6 min).</li>
                    </ul>

                    {/* Debrief */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Debrief (5 min):
                    </p>
                    <ul>
                      <li>
                        <strong>Facilitator Prompt:</strong> 
                        <em>
                          “Where is the balance? What is the key takeaway?”
                        </em>
                      </li>
                      <li>
                        <strong>Conclusion:</strong> 
                        <em>
                          “The goal is to treat the report as a mirror for reflection, not a prophecy to be obeyed.”
                        </em>
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-10">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-10"
                    aria-expanded="false"
                    aria-controls="collapse-10"
                  >
                    <span className="me-3 font-plex-semi">Session 9:</span>
                    From Insights to Action to Mapping Strengths
                  </button>
                </h6>

                <div
                  id="collapse-10"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-10"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (5 min):
                    </p>
                    <ul>
                      <li>
                        Introduce the concept: 
                        <em>
                          “Strengths are not just labels; they are tools. The goal is to leverage them.”
                        </em>
                      </li>
                    </ul>

                    {/* Workbook Exercise */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Workbook Exercise – Strengths Map (20 min):
                    </p>
                    <ul>
                      <li>
                        Participants create a mind‑map of their key abilities drawn from the 
                        <b>OCEAN Traits</b>, <b>Multiple Intelligences</b>, and 
                        <b>Innate Abilities</b> sections.
                      </li>
                      <li>
                        <strong>Facilitator Script:</strong> 
                        <em>
                          “These are your unique building blocks. How can you use one of these strengths more intentionally in your daily life or studies this week?”
                        </em>
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-11">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-11"
                    aria-expanded="false"
                    aria-controls="collapse-11"
                  >
                    <span className="me-3 font-plex-semi">Session 10:</span>
                    From Insights to Action for Analysing Growth Gaps
                  </button>
                </h6>

                <div
                  id="collapse-11"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-11"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (5 min):
                    </p>
                    <ul>
                      <li>
                        Introduce the concept of <b>Gap Analysis</b>
                        : comparing where you are  (<em>Present</em>
                        ) with where you want to be (<em>Required</em>).
                      </li>
                      <li>
                        Explain <b>SMART Goals</b>
                         – Specific, Measurable, Achievable, Relevant, Time‑bound.
                      </li>
                    </ul>

                    {/* Workbook Exercise */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Workbook Exercise – Gap Analysis &amp; SMART Goals (20 min):
                    </p>
                    <ul>
                      <li>
                        Participants select 1 or 2 significant gaps from their report.
                      </li>
                      <li>For each gap, they draft a SMART goal.</li>
                      <li>
                        <strong>Example:</strong> 
                        “Gap: Difficulty with focus. SMART Goal: I will improve my focus by practicing meditation for 10 minutes, every day after breakfast, for the next 30 days.”
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-12">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-12"
                    aria-expanded="false"
                    aria-controls="collapse-12"
                  >
                    <span className="me-3 font-plex-semi">Session 11:</span>
                    Exploring Career Pathways
                  </button>
                </h6>

                <div
                  id="collapse-12"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-12"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Content Presentation */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Content Presentation (5 min):
                    </p>
                    <ul>
                      <li>
                        Review the <b>{BRAND_NAME} Career Groups</b>
                         (e.g., Banking, Tech, Healthcare, Creative, Management).
                      </li>
                      <li>
                        <strong>Facilitator Script:</strong> 
                        <em>
                          “The report suggests, but YOU decide. Use these as starting points for research, not final answers.”
                        </em>
                      </li>
                    </ul>

                    {/* Workbook Activity */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Workbook Activity – Career Reality Check (20 min):
                    </p>
                    <ul>
                      <li>
                        Participants pick 2 career directions suggested by their report.
                      </li>
                      <li>
                        For each, they quickly research / note down:
                        <ul>
                          <li>
                            <strong>Key Skills required</strong>
                          </li>
                          <li>
                            <strong>Typical Lifestyle</strong>
                             (e.g., work environment, hours)
                          </li>
                          <li>
                            <strong>Their Personal Interest Fit</strong>
                             (High / Medium / Low and why)
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-13">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-13"
                    aria-expanded="false"
                    aria-controls="collapse-13"
                  >
                    <span className="me-3 font-plex-semi">Session 12:</span>
                    Action Planning &amp; Course Closing
                  </button>
                </h6>

                <div
                  id="collapse-13"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-13"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    {/* Duration */}
                    <p>
                      <strong className="font-poppins-medium fw-bold">
                        Duration:
                      </strong>
                       25 minutes
                    </p>

                    {/* Workbook Activity */}
                    <p className="mb-2 font-poppins-medium fw-bold">
                      Workbook Activity – My Action Plan (15 min):
                    </p>
                    <p>
                      Participants finalize their personal plan by summarizing:
                    </p>
                    <ul>
                      <li>3 Strengths to use more.</li>
                      <li>
                        2 Weaknesses / Gaps to improve (with SMART goals).
                      </li>
                      <li>1 Career Direction to explore further.</li>
                      <li>A simple Habit Tracker for the next 30 days.</li>
                    </ul>

                    {/* Closing Reflection */}
                    <p className="mt-3 mb-2 font-poppins-medium fw-bold">
                      Closing Reflection &amp; Commitment (10 min):
                    </p>
                    <ul>
                      <li>
                        <strong>Facilitator Ask:</strong>{" "}
                        <em>
                          “What is one specific action you commit to starting within the next 48 hours?”
                        </em>
                      </li>
                      <li>
                        Allow 2‑3 participants to share their commitments.
                      </li>
                      <li>
                        <strong>Final Message:</strong>{" "}
                        <em>
                          “This report is a mirror. You have the power to shape your own story. Use these insights as a guide, not a blueprint. Thank you for your engaged participation.”
                        </em>
                      </li>
                    </ul>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>
              {/* Item */}
              <div className="accordion-item mb-3 font-poppins-regular">
                <h6 className="accordion-header" id="heading-14">
                  <button
                    className="accordion-button fw-bold collapsed rounded d-flex flex-wrap"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-14"
                    aria-expanded="false"
                    aria-controls="collapse-14"
                  >
                    <span className="me-3 font-plex-semi">Session 13:</span>
                    Assessment
                  </button>
                </h6>

                <div
                  id="collapse-14"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading-14"
                  data-bs-parent="#accordionExample2"
                >
                  {/* Accordion body START */}
                  <div className="accordion-body mt-3">
                    <p>
                      This final assessment session allows participants to demonstrate what they’ve learned and apply it through a comprehensive evaluation activity.
                      The assessment ensures understanding of key concepts covered across previous modules.
                    </p>
                    {/* Assessment assignment */}
                    <a className="h6 fw-normal p-0 mb-0 align-items-center d-block">
                      <i className="fas fa-file-signature fa-fw me-2"></i>
                      Assignment 13 – Final Assessment Submission
                    </a>
                    <hr /> {/* Divider */}
                    {/* Assessment slides */}
                    <a className="h6 fw-normal p-0 mb-0 align-items-center d-block">
                      <i className="fas fa-file-alt fa-fw me-2"></i>
                      Slide Deck – Assessment Guidelines &amp; Evaluation Criteria
                    </a>
                  </div>
                  {/* Accordion body END */}
                </div>
              </div>

              {/* Item */}
            </div>
            {/* Accordion END */}
          </div>

          {/* Price tag */}

          {/* Price tag */}
          <div className="col-lg-4">
            <div className="card card-body text-center bg-dark text-white p-5">
              <h6 className="text-danger mb-3">
                <i className="bi bi-hourglass-split me-2"></i>Hurry! Limited
                Seat Available
              </h6>

              <h4 className="text-white">
                From Teacher to Trusted Career Counsellor
              </h4>
              <small>Oct 10 - Nov 5, 2025</small>

              {/* One-Time Payment heading */}
              <h5 className="fw-normal mt-4">One-Time Payment</h5>

              {/* Original price struck through */}
              <p
                className="text-muted mb-1"
                style={{ textDecoration: "line-through", fontSize: "1.5rem" }}
              >
                ₹ 51,000/-
              </p>

              {/* Discounted price with 30% OFF */}
              <h5 className="text-white ">
                ₹ 7,000/- 
                {/* <small className="text-success fs-5">(30% OFF)</small> */}
              </h5>

              <Link to={"/dec-register"} className="btn btn-success mb-2">
                Enroll Now
              </Link>

              <small className="mb-0">
                By clicking 'Enroll Now', you agree to our{" "}
                <Link
                  to={"/termsAndConditions"}
                  className="text-decoration-underline"
                >
                  Terms of Service and Privacy Policy.
                </Link>
              </small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounsellorCourseSection;
