
const features = [
  {
    id: '01',
    title: 'Career Assessment for Students',
    desc:
      'Identify strengths, interests, and personality traits through a structured, easy-to-complete assessment.',
    iconClass: 'bi-lightbulb',
    gradientFrom: '#ff79a9',
    gradientTo: '#ff4e85',
    accent: '#ff5c9c',
  },
  {
    id: '02',
    title: 'Personalized Career Guidance',
    desc:
      'Get career recommendations aligned with who you are — not generic suggestions.',
    iconClass: 'bi-brush',
    gradientFrom: '#a58bff',
    gradientTo: '#6f56ff',
    accent: '#7c5cff',
  },
  {
    id: '03',
    title: 'Clear Career Roadmaps',
    desc:
      'Understand education options, skill requirements, and next steps for each career path.',
    iconClass: 'bi-check2',
    gradientFrom: '#43d3d1',
    gradientTo: '#14b7b6',
    accent: '#16b3b1',
  },
];

const ValueProposition = () => {
  return (
    <section style={{ background: '#f4f7fb' }} className="py-5 mt-4">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2" style={{ fontSize: 36 }}>
            A Smarter Way to Plan Your Career
          </h2>
          <p
            className="text-black mx-auto"
            style={{ maxWidth: 820, lineHeight: 1.8, fontWeight: 300 }}
          >
            CareerPaths is a career discovery and planning platform that helps
            students make informed career decisions based on skills, interests,
            and real-world pathways.
          </p>
        </div>

        <div className="row g-4">
          {features.map((f) => (
            <div key={f.id} className="col-12 col-md-4 d-flex">
              {/* card flex-fill makes all cards equal height because parent column is d-flex */}
              <article
                className="card flex-fill shadow-sm position-relative border-0"
                style={{
                  borderRadius: '18px',
                  paddingTop: '3rem',
                  paddingBottom: '3rem',
                  paddingRight: '1.25rem',
                  paddingLeft: '1.25rem', // reserve space for left ribbon
                }}
                aria-labelledby={`vp-title-${f.id}`}
              >
                {/* Left ribbon / bar */}
                <div
                  className="position-absolute top-0 bottom-0 start-0"
                  style={{
                    width: '0px',
                    borderRadius: '0px 18px 18px 0px',
                    overflow: 'visible',
                    background: `linear-gradient(180deg, ${f.gradientFrom} 0%, ${f.gradientTo} 100%)`,
                    boxShadow: '0 10px 24px rgba(22,34,45,0.04)',
                  }}
                >
                  {/* Top numeric badge (notch) */}
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '18px 0px 18px 0',
                      marginTop: 0,
                      marginLeft: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 18,
                      boxShadow: '0 8px 20px rgba(22,34,45,0.06)',
                      background: 'inherit', // same gradient
                    }}
                    aria-hidden="true"
                  >
                    {f.id}
                  </div>
                </div>

                {/* Card content */}
                <div className="text-center mx-auto" style={{ maxWidth: 320 }}>
                  {/* icon from bootstrap-icons; color via inline style so it matches ribbon */}
                  <i
                    className={`bi ${f.iconClass} mb-3`}
                    style={{ fontSize: '3.2rem', color: f.accent }}
                    aria-hidden="true"
                  />
                  <h5
                    id={`vp-title-${f.id}`}
                    className="fw-semibold"
                    style={{ marginTop: 6, marginBottom: 6 }}
                  >
                    {f.title}
                  </h5>
                  <p
                    className="text-black"
                    style={{ maxWidth: 300,fontWeight: 300, lineHeight: 1.85 }}
                  >
                    {f.desc}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
