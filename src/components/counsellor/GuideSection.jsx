import GuideOne from "../../assets/images/create-account.svg"
import GuideTwo from "../../assets/images/add-course.svg"
import GuideThree from "../../assets/images/earn-money.svg"
import { BRAND_NAME } from "../utils/constants"

const GuideSection = () => {
    return (
        <section>
            <div className="container">
                {/* Title */}
                <div className="row mb-4">
                    <div className="col-sm-10 col-xl-6 text-center mx-auto">
                        <h2>You can be your guiding star with our help</h2>
                        <p className="mb-0">
                           It's a complete "business-in-a-box" solution that helps educators launch their own certified career counselling practice. You get certified, equipped with tools, and provided with clients to start earning immediately.
                        </p>
                    </div>
                </div>

                {/* Work process */}
                <div className="row g-4 g-md-5">
                    {/* Item */}
                    <div className="col-md-4 text-center">
                        <img src={GuideOne} className="h-200px" alt="" />
                        <h4 className="mt-3">Create Account</h4>
                        <p className="text-truncate-2 mb-0">
                            Start your journey in just a few clicks. Create your {BRAND_NAME} account to access personalized tools, resources, and step-by-step guidance designed to unlock your potential.
                        </p>
                    </div>

                    {/* Item */}
                    <div className="col-md-4 text-center">
                        <img src={GuideTwo} className="h-200px" alt="" />
                        <h4 className="mt-3">Complete Course</h4>
                        <p className="text-truncate-2 mb-0">
                            Follow through the full {BRAND_NAME} learning path. Completing the course unlocks certifications, practical skills, and the knowledge you need to step confidently into your career.
                        </p>
                    </div>

                    {/* Item */}
                    <div className="col-md-4 text-center">
                        <img src={GuideThree} className="h-200px" alt="" />
                        <h4 className="mt-3">Start Earning Money</h4>
                        <p className="text-truncate-2 mb-0">
                           Put your skills to work. Once you’ve completed the program, you can start earning through counselling sessions, commissions, and exciting opportunities from our platform.
                        </p>
                    </div>
                </div> {/* Row END */}
            </div>
        </section>
    )
}

export default GuideSection