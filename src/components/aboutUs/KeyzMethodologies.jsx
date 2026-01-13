import bg_meth_1 from "../../assets/images/bg_methodology_1.webp";
import bg_meth_5 from "../../assets/images/bg_methodology_5.webp";
import bg_meth_3 from "../../assets/images/bg_methodology_3.webp";
import bg_meth_4 from "../../assets/images/bg_methodology_4.webp";
import SectionHeading from "../utils/SectionHeading";
const KeyzMethodologies = () => {
  return (
    <section>
      <div className="container">
        {/* Title */}
        <SectionHeading
          HeadingName={"Here's a Breakdown of Key Methodologies"}
        />

        <div className="row g-3">
          {/* Card 1 */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div
              className=" text-white d-flex flex-column align-items-center p-4 "
              style={{
                backgroundImage: `url(${bg_meth_1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                borderRadius: "0.5rem",
                height: "100%",
                minHeight: "450px",
              }}
            >
              {/* Overlay effect for readability */}
              <h2 className="fs-1 text-black">Data Collection</h2>
              <p className="mb-0 text-black">
                {/* This first stage lays the groundwork for the entire methodology by focusing on accuracy and authenticity of the input. It involves gathering individual details such as birth information, demographic background, and the learner’s personal and educational context. Structured surveys and validated questionnaires are used to ensure information is relevant, systematic, and easy to interpret. Cross‑checking and quality filters are applied to maintain the integrity of the data, preventing duplication or ambiguity. Together, these processes create the reliable raw material that will later generate meaningful insights and understanding. */}
                The journey begins with accurate and authentic data. We collect
                key details such as birth information, background, and learning
                context through structured and validated questionnaires. Every
                input is verified for quality and precision to ensure that each
                Blueprint is built on a strong and reliable foundation.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div
              className="text-white d-flex flex-column align-items-center p-4 "
              style={{
                backgroundImage: `url(${bg_meth_5})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                borderRadius: "0.5rem",
                height: "100%",
                minHeight: "450px",
              }}
            >
              {/* Overlay effect for readability */}
              <h2 className="fs-1 text-black">Data Insights & Analysis</h2>
              <p className="mb-0 text-black">
                {/* This stage, raw facts transform into understanding through analytical and reflective frameworks. Scientific tools such as psychometrics, statistical correlation, and name‑pattern analysis interpret personality, aptitude, and potential. Reflective approaches like chakra or energy mapping provide emotional and cognitive context, giving depth beyond numbers. Every parameter is examined against established benchmarks to verify consistency and reliability. As a result, this phase produces structured insights that reveal an individual’s strengths, developmental areas, and unique behavioural patterns */}
                This is where data turns into understanding. Using tools like
                psychometrics, statistical models, and energy mapping, we
                uncover a child’s personality, aptitude, and emotional patterns.
                This blend of science and reflection helps reveal true
                strengths, learning styles, and areas for growth.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div
              className="text-white d-flex flex-column align-items-center p-4 "
              style={{
                backgroundImage: `url(${bg_meth_3})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                borderRadius: "0.5rem",
                height: "100%",
                minHeight: "450px",
              }}
            >
              {/* Overlay effect for readability */}
              <h2 className="fs-1 text-black">Combining Forces</h2>
              <p className="mb-0 text-black">
                {/* At this point, the analytical outcomes are merged with human observation to build a unified profile. Artificial‑intelligence algorithms and counsellor interpretation work together, blending the precision of data with the empathy of human understanding. Diverse findings from multiple tools are aligned into one coherent picture that explains both measurable traits and intuitive tendencies. Visual charts and relational diagrams illustrate how different qualities influence performance and decision‑making. The result is a balanced, holistic perspective that bridges science, experience, and intuition for credible recommendations. */}
                Here, science meets empathy. AI algorithms and expert
                counsellors work together to align measurable data with human
                insight. The result is a clear and coherent profile that
                explains not just what a child can do but how and why they do
                it.
              </p>
            </div>
          </div>
          {/* Card 4 */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div
              className="text-white d-flex flex-column align-items-center p-4 "
              style={{
                backgroundImage: `url(${bg_meth_4})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                borderRadius: "0.5rem",
                height: "100%",
                minHeight: "450px",
              }}
            >
              {/* Overlay effect for readability */}
              <h2 className="fs-1 text-black">AI-Powered Insights</h2>
              <p className="mb-0 text-black">
                {/* In the final stage, artificial intelligence refines all collected information into dynamic, actionable guidance. Advanced algorithms generate personalized career suggestions, study plans, and growth strategies tailored to each individual’s pattern. Machine‑learning models discover subtle relationships within the data, continuously improving accuracy and predicting emerging strengths. Real‑time feedback allows insights to evolve with the person’s new experiences, ensuring recommendations remain current. This concluding phase transforms information into empowerment—offering clear direction, renewed confidence, and measurable progress toward personal and professional goals. */}
                In the final stage, artificial intelligence refines everything
                into clear and actionable guidance. Personalised career paths,
                study plans, and growth strategies are created using machine
                learning. As a child evolves, the insights grow with them,
                offering direction, confidence, and lasting clarity.
              </p>
            </div>
          </div>
        </div>
        {/* Row END */}
      </div>
    </section>
  );
};

export default KeyzMethodologies;
