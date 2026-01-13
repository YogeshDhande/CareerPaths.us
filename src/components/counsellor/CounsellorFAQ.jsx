import { BRAND_NAME } from "../utils/constants";
import SectionHeading from "../utils/SectionHeading";
import AccordionItem from "./AccordionItem";

const CounsellorFAQ = () => {
  const accordionData = [
    {
      id: 1,
      number: "01",
      title: `What is the ${BRAND_NAME} Counsellor Program?`,
      content: `
      It's a complete "business-in-a-box" solution that helps educators launch their own certified career counselling practice. You get certified, equipped with tools, and provided with clients to start earning immediately.
    `,
    },
    {
      id: 2,
      number: "02",
      title: "Who can join this program?",
      content: `
      Any teacher, tutor, or educator passionate about guiding students in their career journey can join. No prior counselling experience is required � we provide complete training and certification.
    `,
    },
    {
      id: 3,
      number: "03",
      title: "How much does it cost to join?",
      content: `
      The one-time investment is ₹7,000, which covers certification, a full professional toolkit, 100 guaranteed student clients, and ongoing leads.
    `,
    },
    {
      id: 4,
      number: "04",
      title: "What do I get in the kit?",
      content: `
      <p>You'll receive:</p>
  <ul>
    <li>Gold Certification & Professional Branding (blazer, ID, visiting cards)</li>
    <li>Counselling Toolkit (manuals, forms, brochures, ${BRAND_NAME} Report)</li>
    <li>Digital Dashboard & Leads (100 students + ongoing inquiries, chatbot, personal page)</li>
    <li>Marketing Materials (social media posts, flyers, email templates)</li>
    <li>Free Advanced Education (diploma/degree programs for continuous growth)</li>
    <li>Unlimited Success Coin (a signature token to share with students)</li>
  </ul>
    `,
    },
    {
      id: 5,
      number: "05",
      title: "How many students will I get?",
      content:
        "You are guaranteed 100 students to start with, plus continuous student inquiries from your local area through our platform.",
    },
    {
      id: 6,
      number: "06",
      title: "How much can I earn?",
      content: `<p>
    On average, counsellors earn around <b>₹3.75 Lakhs+</b> per year, broken down as:
  </p>
  <ul>
    <li>₹1.5 Lakhs from 100 counselling sessions</li>
    <li>₹1.75 Lakhs from commissions on premium training enrollments</li>
    <li>₹37,500 from ${BRAND_NAME} Report sales</li>
  </ul>
  <p>
    Your income can grow further with more clients and leads.
  </p>`,
    },
    {
      id: 7,
      number: "07",
      title: "Do I need to handle marketing myself?",
      content:
        "No. We take care of marketing and lead generation. You simply focus on counselling students.",
    },
    {
      id: 8,
      number: "08",
      title: "Can I work part-time?",
      content:
        "Yes! You can conduct counselling sessions online or offline, on your own schedule. Many educators run this alongside their current teaching roles.",
    },
    {
      id: 9,
      number: "09",
      title: "How is this different from other certification programs?",
      content:
        "Unlike regular courses, this isn't just training it's a complete business model. You get certification, branding, tools, clients, and marketing support, similar to a franchise, but without high franchise fees.",
    },
    {
      id: 10,
      number: "10",
      title: "What kind of support will I receive after joining?",
      content: `<ul>
    <li>Ongoing student leads from our platform</li>
    <li>Free digital marketing resources</li>
    <li>Access to diploma/degree upskilling programs</li>
    <li>Community and mentor support</li>
  </ul>`,
    },
    {
      id: 11,
      number: "11",
      title: "How do I register?",
      content: `<p>Follow these simple steps:</p>
  <ol>
    <li>Click the registration button</li>
    <li>Choose your preferred 3-day training batch</li>
    <li>Secure your spot with the one-time ₹7,000 fee</li>
  </ol>
  <p><b>Bonus:</b> The first 100 enrollees also get a free personalized landing page and a 1-hour strategy session with our top counsellor.</p>`,
    },
    {
      id: 12,
      number: "12",
      title: "Who do I contact for questions?",
      content: `<p>You can reach us anytime via:</p>
  <ul>
    <li><i className="fab fa-whatsapp text-success me-2"></i> Call/WhatsApp: +91 7977693348</li>
    <li><i className="fas fa-envelope text-primary me-2"></i> Email: support@successblueprint.in</li>
  </ul>`,
    },
  ];
  return (
    <>
      <SectionHeading HeadingName={"FAQ"} />
      <div className="container  d-flex justify-content-center">
        <div
          className="accordion accordion-icon accordion-bg-light  w-100 mx-auto"
          style={{ maxWidth: "720px" }}
          id="accordionExample2"
        >
          {accordionData.map(({ id, number, title, content }) => (
            <AccordionItem key={id} id={id} parentId={number} title={title}>
              {/* Render HTML safely */}
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </AccordionItem>
          ))}
        </div>
      </div>
    </>
  );
};

export default CounsellorFAQ;
