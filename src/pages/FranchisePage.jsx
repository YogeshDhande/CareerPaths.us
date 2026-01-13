import React from "react";
import image1 from "../assets/images/State_Franchisee.webp"
import image2 from "../assets/images/District_Franchisee.webp"
import image3 from "../assets/images/Local_Franchisee.webp"
import { BRAND_NAME } from "../components/utils/constants";

// Section component
const Section = ({ title, children }) => (
  <section className="section">
    <h2 className="section-title">{title}</h2>
    {children}
  </section>
);

// Franchise table component
const FranchiseTable = ({ data }) => (
  <div className="table-responsive">
    <table className="franchise-table">
      <thead>
        <tr>
          <th>Franchisee Type</th>
          <th>Geographic Scope</th>
          <th>Primary Role & Focus</th>
          <th>Key Revenue Streams</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            <td>{row.type}</td>
            <td>{row.scope}</td>
            <td>{row.role}</td>
            <td>{row.revenue}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Franchisee detail component
const FranchiseeDetail = ({ title, responsibilities, benefits, profile, image }) => (
  <div className="franchisee-detail">
    <img src={image} alt={title} className="franchisee-image h-20 w-20" />
    <div className="franchisee-info">
      <h3 className="franchisee-title">{title}</h3>
      <div className="franchisee-responsibilities">
        <h4>Key Responsibilities:</h4>
        <ul>
          {responsibilities.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="franchisee-benefits">
        <h4>Benefits:</h4>
        <ul>
          {benefits.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="franchisee-profile">
        <h4>Ideal Profile:</h4>
        <p>{profile}</p>
      </div>
    </div>
  </div>
);

// Main Franchise Page
const FranchisePage = () => {
  const franchiseTableData = [
    {
      type: "State Franchisee",
      scope: "Exclusive Rights for an entire State (e.g., UP, Gujrat)",
      role: "Business Development & Management. Responsible for building the network (recruiting District/Unit Franchisees and Counsellors).",
      revenue: "Franchise Fees, Sales Commission on all State Sales, Recurring Revenue from network.",
    },
    {
      type: "District Franchisee",
      scope: "Exclusive Rights for a defined District or Region (e.g., Delhi, Hyderabad)",
      role: "Sales, Marketing, & Local Team Building. Responsible for local B2B/B2C sales and supporting Counsellor recruitment.",
      revenue: `Sales Commissions (${BRAND_NAME}), Counsellor Recruitment Fees, Event Management Fees.`,
    },
    {
      type: "Unit Franchisee",
      scope: "Exclusive Rights for a specific PIN Code",
      role: "Direct Sales & Service Delivery. Focused on direct outreach, workshops, and marketing within their hyper-local area.",
      revenue: `Sales Commissions (${BRAND_NAME}), Workshop/Seminar Fees, Direct Service Revenue.`,
    },
  ];

  return (
    <div className="franchise-page">
      <Section title="Franchisee Types & Revenue">
        <FranchiseTable data={franchiseTableData} />
      </Section>

      <Section title="Detailed Franchisee Information">
        <FranchiseeDetail
          title="State Franchisee: The Regional Leader"
          image={image1}
          responsibilities={[
            "Franchise Development: Recruit, onboard, and manage the network of District and Unit Franchisees within the state.",
            "Strategy & Marketing: Develop and execute high-level marketing campaigns, brand building, and corporate tie-ups across the state's educational sector.",
            "Training & Oversight: Provide ongoing training and support to all Franchisees and Counsellors under your jurisdiction, ensuring unified quality standards.",
            "Revenue Generation: Achieve state-wide sales and revenue targets.",
          ]}
          benefits={[
            "Exclusive Territory: Own the exclusive rights for the entire state.",
            "High Earning Potential: Generate significant revenue from Franchise Fees paid by District/Unit partners, Sales Commissions on all sales within the state, and recurring revenue streams.",
            "Scalable Model: Build a sustainable, highly scalable business with deep penetration into the education market.",
          ]}
          profile="Proven experience in business leadership, sales, and marketing, a deep understanding of the local educational landscape, strong leadership skills, and sufficient capital to invest and support growth."
        />

        <FranchiseeDetail
          title="District Franchisee: The Local Manager"
          image={image2}
          responsibilities={[
            `Local Sales & Marketing: Develop and execute local strategies to promote the ${BRAND_NAME} Report and programs in schools and communities within the district.`,
            "Relationship Building: Establish and maintain strong relationships with local schools, teachers, counsellors, and parents.",
            `Counsellor Recruitment: Recruit and support ${BRAND_NAME} Counsellors within the district territory.`,
            "Events & Workshops: Organize local workshops, seminars, and events to drive brand visibility and sales.",
            "Reporting: Track sales, analyse local market trends, and provide regular reports to the State Franchisee.",
          ]}
          benefits={[
            "Exclusive District Territory: Exclusive rights to market and sell products within the assigned district.",
            "Strong Revenue Model: High earning potential primarily through sales commissions and fees from organizing local events.",
            "Flexible Operations: Potential to operate the franchise from a home or small office with flexible hours.",
          ]}
          profile="Proven experience in sales, marketing, or business development, strong local knowledge of the district's educational setup, excellent communication skills, and ability to build strong relationships."
        />

        <FranchiseeDetail
          title="Unit Franchisee: The Hyper-Local Expert (PIN Code)"
          image={image3}
          responsibilities={[
            `Direct Sales & Outreach: Directly market and sell the ${BRAND_NAME} Report and other services to individuals, families, and small coaching centers within their assigned PIN code area.`,
            "Workshop Execution: Conduct and host micro-events, informational seminars, and counselling sessions for students and parents in their local community.",
            "Customer Service: Provide high-quality, personalized customer service and follow-up to families in their area.",
            "Local Brand Ambassador: Act as the primary brand representative, leveraging local networking and community engagement.",
          ]}
          benefits={[
            "Hyper-Local Focus: Minimal marketing cost due to focus on a very specific, high-potential area (PIN Code).",
            "Direct Commission: Generate revenue quickly through direct sales commissions and fees from organizing local workshops.",
            "Low Investment: Requires the lowest initial investment and working capital compared to District or State models.",
          ]}
          profile="Strong passion for education, excellent grassroots marketing ability, strong communication and relationship-building skills within a local community, and a high level of customer-centricity."
        />
      </Section>
    </div>
  );
};

export default FranchisePage;
