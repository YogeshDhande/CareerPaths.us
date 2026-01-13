import AboutPage from "../pages/AboutPage";
import CancellationAndRefundPolicyPage from "../pages/CancellationAndRefundPolicyPage";
import CareerInsightPage from "../pages/CareerInsightPage";
import CheckoutPaymentPage from "../pages/CheckoutPaymentPage";
import ContactPage from "../pages/ContactPage";
import CoursesPage from "../pages/CoursesPage";
import EECLandingPage from "../pages/EECLandingPage";
import EECRegisterPage from "../pages/EECRegisterPage";
import FAQPage from "../pages/FAQPage";
import FranchiseBenifitsPage from "../pages/FranchiseBenifitsPage";
import FranchisePage from "../pages/FranchisePage";
import HomePage from "../pages/HomePage";
import OfferingPages from "../pages/OfferingPages";
import EECPlansListPage from "../pages/paymentPages/EECPlansListPage";
import PlansPage from "../pages/PlansPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import ResourceCenterPage from "../pages/ResourceCenterPage";
import ShippingDeliveryPolicyPage from "../pages/ShippingDeliveryPolicyPage";
import StudentRegisterPage from "../pages/StudentRegisterPage";
import StudentTestimonialsPage from "../pages/StudentTestimonialsPage";
import SucessBlureprintPage from "../pages/SucessBlureprintPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";
import TopCounsellorPage from "../pages/TopCounsellorPage";
import StudentPlanPage from "../pages/StudentPlanPage";
import ProtectedRoute from "../components/ProtectedRoute";

const routes = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/dolphin_edtech_counsellor",
    element: <EECLandingPage />,
  },
  {
    path: "/top-counsellor",
    element: <TopCounsellorPage />,
  },
  {
    path: "/dec-register",
    element: <EECRegisterPage />,
  },
  {
    path: "/your-careerpath",
    element: <SucessBlureprintPage />,
  },
  {
    path: "/career-insight",
    element: <CareerInsightPage />,
  },
  {
    path: "/student-testimonials",
    element: <StudentTestimonialsPage />,
  },
  {
    path: "/plans",
    element: <PlansPage />,
  },
  {
    path: "/courses",
    element: <CoursesPage />,
  },
  {
    path: "/franchise-benfits",
    element: <FranchiseBenifitsPage />,
  },
  {
    path: "/franchise",
    element: <FranchisePage />,
  },
  {
    path: "/offerings",
    element: <OfferingPages />,
  },
  {
    path: "/resource-center",
    element: <ResourceCenterPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/dec-plans-list",
    element: (
      <ProtectedRoute>
        <EECPlansListPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/student-plans-list",
    element: (
      <ProtectedRoute>
        <StudentPlanPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/student-register",
    element: <StudentRegisterPage />,
  },
  {
    path: "/privacy-policy",
    element: <PrivacyPolicyPage />,
  },
  {
    path: "/termsAndConditions",
    element: <TermsAndConditionsPage />,
  },
  {
    path: "/cancellationAndRefundPolicy",
    element: <CancellationAndRefundPolicyPage />,
  },
  {
    path: "/shippingAndDeliveryPolicy",
    element: <ShippingDeliveryPolicyPage />,
  },
  {
    path: "/faq",
    element: <FAQPage />,
  },
  {
    path: "/checkout",
    element: (
      <ProtectedRoute>
        <CheckoutPaymentPage />
      </ProtectedRoute>
    ),
  },
];

export default routes;
