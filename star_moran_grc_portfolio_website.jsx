import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

function MetaTags({ title, description, url }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Star Moran" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="/images/og-preview.jpg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="/images/og-preview.jpg" />
      <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Star Moran",
          "jobTitle": "GRC & Cybersecurity Leader",
          "address": {"@type": "PostalAddress", "addressLocality": "Atlanta", "addressRegion": "GA"},
          "email": "ssmoran@gmail.com",
          "url": "https://www.linkedin.com/in/ssmoran/",
          "sameAs": ["https://www.linkedin.com/in/ssmoran/"]
        }
      `}</script>
    </Helmet>
  );
}

function Home() {
  return (
    <section className="container mx-auto px-6 py-12">
      <MetaTags title="Star Moran | GRC & Cybersecurity Leader" description="Governance, Risk & Compliance leader helping organizations mature their cybersecurity and risk programs." url="/" />
      <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Strategic GRC & Cybersecurity Leader</h2>
      <p className="mt-4 text-gray-700 max-w-3xl">
        I help companies design and scale Governance, Risk, and Compliance programs that reduce operational risk, accelerate M&A integrations, and deliver audited compliance with standards like ISO 27001, SOC2, PCI-DSS, NIST, and HIPAA.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/contact" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Work with me</Link>
        <Link to="/services" className="px-4 py-2 border border-slate-300 rounded-md">See services</Link>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="container mx-auto px-6 py-12">
      <MetaTags title="GRC Services | Star Moran" description="GRC advisory, audit readiness, privacy and compliance services offered by Star Moran." url="/services" />
      <h3 className="text-2xl font-semibold">Services</h3>
      <p className="mt-2 text-gray-600">Advisory and hands-on execution across the GRC lifecycle.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h4 className="font-semibold">GRC Program Design & Maturity</h4>
          <p className="mt-2 text-sm text-gray-600">Framework selection (NIST, ISO, COBIT), control mapping, KPI reporting, leadership governance.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h4 className="font-semibold">Audit Readiness & Compliance</h4>
          <p className="mt-2 text-sm text-gray-600">SOC, ISO, PCI, SOX readiness, evidence collection, remediation tracking, external audit support.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h4 className="font-semibold">Privacy & Data Protection</h4>
          <p className="mt-2 text-sm text-gray-600">Privacy program implementation, DPIAs, OneTrust configuration, GDPR/CCPA mapping.</p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="container mx-auto px-6 py-12">
      <MetaTags title="Experience | Star Moran" description="Highlights of Star Moran’s experience leading GRC, privacy, and security programs for Fortune 500 organizations." url="/experience" />
      <h3 className="text-2xl font-semibold">Selected Experience</h3>
      <div className="mt-4 space-y-6">
        <article className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold">Senior Director of GRC & Privacy</h4>
              <p className="text-sm text-gray-600">The Channel Company — Aug 2023 – Apr 2025</p>
            </div>
            <div className="text-sm text-gray-500">Atlanta, GA</div>
          </div>
          <ul className="mt-3 list-disc list-inside text-sm text-gray-700">
            <li>Secured ISO 27001 & 27701 within 12 months; reduced enterprise risk ranking by 65% through ISMS governance.</li>
            <li>Harmonized controls across SOX, GDPR, and PCI, improving compliance reporting metrics by 75%.</li>
          </ul>
        </article>
        <article className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold">Lead, Security & Compliance Program Management</h4>
              <p className="text-sm text-gray-600">Amazon — Aug 2020 – Aug 2023</p>
            </div>
            <div className="text-sm text-gray-500">Atlanta, GA</div>
          </div>
          <ul className="mt-3 list-disc list-inside text-sm text-gray-700">
            <li>Embedded compliance into product lifecycle, reducing delays by 30%.</li>
            <li>Launched security awareness initiatives that improved risk visibility by 60%.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="container mx-auto px-6 py-12">
      <MetaTags title="Contact | Star Moran" description="Connect with Star Moran for GRC consulting, cybersecurity leadership, or compliance program strategy." url="/contact" />
      <h3 className="text-2xl font-semibold">Contact</h3>
      <p className="mt-2 text-gray-600">Interested in advisory, fractional CISO, or program leadership roles? Send a message or schedule a consultation.</p>
      <form className="mt-4 grid md:grid-cols-2 gap-4">
        <input className="p-3 border rounded-md" placeholder="Your name" />
        <input className="p-3 border rounded-md" placeholder="Your email" />
        <textarea className="p-3 border rounded-md md:col-span-2" rows={4} placeholder="How can I help?" />
        <button type="submit" className="md:col-span-2 px-4 py-3 bg-indigo-600 text-white rounded-md">Send message</button>
      </form>
      <div className="mt-6 text-sm text-gray-700">
        <p><strong>Email:</strong> ssmoran@gmail.com</p>
        <p><strong>Phone:</strong> 404-849-4519</p>
        <p><strong>LinkedIn:</strong> <a className="text-indigo-600 underline" href="https://www.linkedin.com/in/ssmoran/">linkedin.com/in/ssmoran</a></p>
      </div>
    </section>
  );
}

export default function StarMoranWebsite() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="bg-white shadow-md">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-semibold">SM</div>
              <div>
                <h1 className="text-lg font-bold">Star Moran</h1>
                <p className="text-sm text-gray-600">GRC & Cybersecurity Leader — Atlanta, GA</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6 text-sm">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/services" className="hover:underline">Services</Link>
              <Link to="/experience" className="hover:underline">Experience</Link>
              <Link to="/contact" className="hover:underline">Contact</Link>
              <a href="/Star_Moran_ATS_GRC_Resume.docx" className="px-4 py-2 bg-slate-900 text-white rounded-md text-sm">Download Resume</a>
            </nav>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="mt-12 text-center text-sm text-gray-500 py-4">
          <p>© {new Date().getFullYear()} Star Moran — GRC & Cybersecurity Consulting.</p>
        </footer>
      </div>
    </Router>
  );
}
