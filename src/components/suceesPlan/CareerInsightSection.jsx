import CareerInsightsCard from '../suceesPlan/CareerInsightsCard';
import CareerOne from "../../assets/images/career-1.webp";
import CareerTwo from "../../assets/images/career-2.webp";
import CareerThree from "../../assets/images/career-3.webp";
import CareerFour from "../../assets/images/career-4.webp";
import CareerFive from "../../assets/images/career-5.webp";
import CareerSix from "../../assets/images/career-6.webp";
import CareerSeven from "../../assets/images/career-7.webp";
const CareerInsightSection = () => {
    const technicalScientificCareer = {
        title: "Technical & Scientific Careers",
        image: `${CareerOne}`, // 👈 replace with your actual image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Data Scientist, Engineer, Researcher",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Identifies suitability for technical fields through strengths in logical reasoning, scientific observation, and design thinking.",
            },
            {
                iconClass: "fa-regular fa-map fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Sharpen analytical skills to interpret complex data.",
                    "Develop programming expertise for innovative solutions.",
                    "Enhance spatial intelligence for success in engineering and architecture.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "A student discovers a natural aptitude for data analysis and contributes to AI research.",
            },
        ],
    };

    const creativeMediaCareer = {
        title: "Creative & Media Careers",
        image: `${CareerTwo}`, // 👈 replace with correct image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Graphic Designer, Film Director, Content Creator",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Highlights potential for thriving in creative industries based on artistic sensitivity, storytelling ability, and adaptability.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Develop compelling storytelling skills.",
                    "Enhance artistic vision.",
                    "Cultivate teamwork skills for dynamic environments.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "A student becomes a successful film director creating thought-provoking movies.",
            },
        ],
    };

    const healthcareLifeSciencesCareer = {
        title: "Healthcare & Life Sciences Careers",
        image: `${CareerThree}`, // 👈 replace with correct image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Doctor, Medical Researcher, Pharmacist",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Suggests a fit for healthcare through compassion, strong observational skills, and critical thinking abilities.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Nurture empathy and communication skills for patient care.",
                    "Develop scientific observation and analytical skills for research.",
                    "Cultivate resilience for demanding medical environments.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "A student becomes a skilled and compassionate doctor, providing exceptional patient care.",
            },
        ],
    };

    const publicServiceGovernmentCareer = {
        title: "Public Service & Government Careers",
        image: `${CareerFour}`, // 👈 replace with correct image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "IAS Officer, Diplomat, Social Worker",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Points towards potential for impactful careers through leadership skills, ethical awareness, and a desire to serve.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Develop leadership skills for effective governance.",
                    "Strengthen communication to advocate for communities.",
                    "Develop ethical decision-making.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "A student commits to public service and rises to become a successful IAS Officer.",
            },
        ],
    };

    const managementCorporateCareer = {
        title: "Management & Corporate Careers",
        image: `${CareerFive}`, // 👈 replace with correct image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Entrepreneur, Marketing Manager, Business Consultant",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Highlights candidates with strong leadership, negotiation skills, and communication abilities for management roles.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Nurture team spirit and communication skills.",
                    "Enhance analytical and listening skills for quick growth.",
                    "Improve business skills with ethical decision-making.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    `A student guided by the ${BRAND_NAME} rises to become a successful entrepreneur.`,
            },
        ],
    };

    const bankingMoneyManagementCareer = {
        title: "Banking & Money Management Careers",
        image: `${CareerSix}`, // 👈 update with correct path if needed
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Chartered Accountant, Investment Banker, Financial Analyst",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Hones traits like precision and strategic thinking which are key for banking roles.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Develop analytical thinking and numerical aptitude.",
                    "Practice decision-making under uncertainty.",
                    "Gain domain knowledge in finance and accounting.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "A student clears chartered accountant exams and excels as an expert in their field.",
            },
        ],
    };

    const practicalFieldWorkCareer = {
        title: "Practical & Field Work Careers",
        image: `${CareerSeven}`, // 👈 replace with actual image path
        items: [
            {
                iconClass: "fas fa-user-tie fs-5",
                bgClass: "bg-orange bg-opacity-10",
                textClass: "text-orange",
                title: "Examples",
                description: "Architect, Civil Engineer, Sports Coach",
            },
            {
                iconClass: "fas fa-book fs-5",
                bgClass: "bg-info bg-opacity-10",
                textClass: "text-info",
                title: "The Insight",
                description:
                    "Designed for those who thrive on hands-on work — this program enhances practical intelligence, adaptability and coordination.",
            },
            {
                iconClass: "bi bi-alarm-fill fs-5",
                bgClass: "bg-success bg-opacity-10",
                textClass: "text-success",
                title: "The Path",
                description: [
                    "Gain real-time field experience and internships.",
                    "Strengthen special intelligence and problem-solving skills.",
                    "Build coordination and project management capabilities.",
                ],
            },
            {
                iconClass: "fas fa-university fs-5",
                bgClass: "bg-purple bg-opacity-10",
                textClass: "text-purple",
                title: "Potential Success Story",
                description:
                    "Through the program an engineer learns to plan, implement and deliver an effective infrastructure project.",
            },
        ],
    };
    return (
        <>
            <CareerInsightsCard
                title={technicalScientificCareer.title}
                image={technicalScientificCareer.image}
                items={technicalScientificCareer.items}
            />
            <CareerInsightsCard
                title={creativeMediaCareer.title}
                image={creativeMediaCareer.image}
                items={creativeMediaCareer.items}
            />
            <CareerInsightsCard
                title={healthcareLifeSciencesCareer.title}
                image={healthcareLifeSciencesCareer.image}
                items={healthcareLifeSciencesCareer.items}
            />
            <CareerInsightsCard
                title={publicServiceGovernmentCareer.title}
                image={publicServiceGovernmentCareer.image}
                items={publicServiceGovernmentCareer.items}
            />
            <CareerInsightsCard
                title={managementCorporateCareer.title}
                image={managementCorporateCareer.image}
                items={managementCorporateCareer.items}
            />
            <CareerInsightsCard
                title={bankingMoneyManagementCareer.title}
                image={bankingMoneyManagementCareer.image}
                items={bankingMoneyManagementCareer.items}
            />
            <CareerInsightsCard
                title={practicalFieldWorkCareer.title}
                image={practicalFieldWorkCareer.image}
                items={practicalFieldWorkCareer.items}
            />
        </>
    );
}

export default CareerInsightSection