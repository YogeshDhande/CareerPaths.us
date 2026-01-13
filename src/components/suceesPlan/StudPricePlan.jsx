import PricingPlansCard from "./PricingPlansCard";

const StudPricePlan = () => {
  const plans = [
    {
      name: "Achiever’s Report",
      description:
        "This is where the journey begins. The Beginner’s Report provides the fundamental tools to awaken your child's success mindset. ",
      price: 199,
      totalValue: 331,
      youSave: 132,
      plan: "basic",
      planCTA: "Build My Career Blueprint",
      features: {
        careerBlueprint: {
          available: true,
          label: "Concise",
        },
        // dolphinSuccessCoin: {
        //   available: true,
        //   label: "",
        //   value: 2100,
        // },
        everythingInCareerClarityReport: {
          available: true,
          label: "",
          value: 1500,
        },
        expertCareerCounselingSession: {
          available: true,
        },
        personalizedQAndA: {
          available: true,
        },
        CareerPlanningStrategyDiscussion: {
          available: true,
        },
      },
    },
    // {
    //   name: "Achiever’s Report",
    //   description:"Built upon the foundation of the Basic Report, the Achievers tier takes the journey to the next level, providing a richer, more detailed roadmap to success. ",
    //   price: 6500,
    //   totalValue: 11600,
    //   youSave: 5100,
    //   plan: "standard",
    //   features: {
    //     successBlueprint: {
    //       available: true,
    //       label: "30-page (Full)",
    //     },
    //     dolphinSuccessCoin: {
    //       available: true,
    //       label: " ₹2,100 (Free)",
    //       value: 2100,
    //     },
    //     lifeManual: {
    //       available: true,
    //       label: " ₹1,500 (Free)",
    //       value: 1500,
    //     },
    //     selfTrainingManual: {
    //       available: true,
    //       label: " ₹1,500 (Free)",
    //       value: 1500,
    //     },
    //     parentalGuidanceManual: {
    //       available: false,
    //     },
    //     counsellorSupport: {
    //       available: false,
    //     },
    //     executiveFolder: {
    //       available: false,
    //     },
    //   },
    // },
    {
      features: {
        careerBlueprint: {
          available: true,
          label: "Comprehensive",
        },
        // dolphinSuccessCoin: {
        //   available: true,
        //   label: "",
        //   value: 2100,
        // },
        fullAssessmentAndDetailedReport: {
          available: true,
          label: "",
          value: 1500,
        },
        TwoOneOnOneCounselingSessions: {
          available: true,
          label: "",
          value: 1500,
        },
        personalizedCareerRoadmap: {
          available: true,
          label: "",
          value: 1500,
        },
        AcademicSkillAndFuturePlanningGuidance: {
          available: true,
          label: "",
          value: 1500,
        },
        FollowupClaritySession: {
          available: true,
          label: "",
          value: 450,
        },
      },
      name: "Master’s Report",
      description:
        "This is the ultimate toolkit for true transformation. The Master’s Report is a full-scale commitment to your child's future, offering a complete ecosystem of support.",
      price: 299,
      totalValue: 498,
      youSave: 199,
      plan: "premium",
      planCTA: "Get Complete Guidance",
    },
  ];

  return (
    <section className="py-5 price-wrap">
      <div className="container">
        <div className="row g-4 position-relative mb-4">
          {/* SVG decoration */}
          <figure className="position-absolute top-0 start-0 d-none d-sm-block">
            <svg width="22px" height="22px" viewBox="0 0 22 22">
              <polygon
                className="fill-purple"
                points="22,8.3 13.7,8.3 13.7,0 8.3,0 8.3,8.3 0,8.3 0,13.7 8.3,13.7 8.3,22 13.7,22 13.7,13.7 22,13.7 "
              ></polygon>
            </svg>
          </figure>

          {/* Title and Search */}
          <div className="col-lg-10 mx-auto text-center position-relative">
            {/* SVG decoration */}
            <figure className="position-absolute top-50 end-0 translate-middle-y d-none d-md-block">
              <svg width="27px" height="27px">
                <path
                  className="fill-orange"
                  d="M13.122,5.946 L17.679,-0.001 L17.404,7.528 L24.661,5.946 L19.683,11.533 L26.244,15.056 L18.891,16.089 L21.686,23.068 L15.400,19.062 L13.122,26.232 L10.843,19.062 L4.557,23.068 L7.352,16.089 L-0.000,15.056 L6.561,11.533 L1.582,5.946 L8.839,7.528 L8.565,-0.001 L13.122,5.946 Z"
                ></path>
              </svg>
            </figure>
            {/* Title */}
            <h1>Affordable Pricing Packages</h1>
            <p className="mb-4 pb-1">
              Perceived end knowledge certainly day sweetness why cordially
            </p>
          </div>
        </div>

        {/* Pricing START */}
        <div className="row g-4 justify-content-center">
          {plans.map((plan, index) => (
            <div key={index} className="col-md-6 col-xl-4 d-flex">
              <PricingPlansCard
                plan={plan}
                index={index}
                isDisabled={plan.plan === "premium"}
              />
            </div>
          ))}
          {/* Pricing END */}
        </div>
      </div>
    </section>
  );
};

export default StudPricePlan;
