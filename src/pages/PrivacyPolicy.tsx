import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
            Legal
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-slate-900 tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Effective: 2 June 2026 · Last updated: 2 June 2026
          </p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">1. Who we are</h2>
            <p>
              This website (moonwalkinfra.com) is operated by <strong className="text-slate-900">Moonwalk
              Infraprojects Pvt. Ltd.</strong> ("Moonwalk", "we", "us", "our"), registered office at Kila No. 19/2,
              Village Patauda, Tehsil &amp; Dist. Jhajjar, Haryana – 124108, India.
            </p>
            <p>
              For any matter relating to this policy or your personal data, contact us at{' '}
              <a className="text-primary font-bold" href="mailto:moonwalk@moonwalkinfra.com">moonwalk@moonwalkinfra.com</a>{' '}
              or +91 98910 57773.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">2. What this policy covers</h2>
            <p>
              This Privacy Policy describes how we collect, use, store, share and protect the personal data of
              visitors to this website. It is published in compliance with the Digital Personal Data Protection
              Act, 2023 (DPDP Act) and the Information Technology (Reasonable Security Practices and Procedures
              and Sensitive Personal Data or Information) Rules, 2011.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">3. Personal data we collect</h2>
            <p>We collect personal data only when you provide it to us voluntarily. Specifically:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-slate-900">Contact form submissions:</strong> name, email address,
                phone number (optional), project type, and the contents of your message.</li>
              <li><strong className="text-slate-900">Consultation requests:</strong> name, email, project type,
                and message.</li>
              <li><strong className="text-slate-900">Email / phone enquiries:</strong> whatever data you choose
                to share when you contact us directly.</li>
            </ul>
            <p>
              We do not knowingly collect data from children under 18. We do not collect sensitive personal data
              (such as financial account information, biometric data, or health data) through this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">4. Cookies &amp; tracking</h2>
            <p>
              This website does not currently use analytics, advertising cookies, or non-essential tracking. Any
              embedded third-party content (such as Google Maps) is loaded directly from those providers and is
              subject to their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">5. How we use your data</h2>
            <p>We use the personal data you submit only for the purposes you submitted it:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Responding to your enquiry, providing a project quote, or scheduling a consultation.</li>
              <li>Following up on prior correspondence relating to your enquiry.</li>
              <li>Maintaining internal business records of customer enquiries.</li>
            </ul>
            <p>
              We do not use your data for marketing communications without your explicit consent, and we do not
              sell, rent or trade your personal data with third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">6. Sharing your data</h2>
            <p>We may share personal data only in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>With service providers acting on our behalf (such as email hosting and IT support providers),
                bound by confidentiality obligations.</li>
              <li>Where required by Indian law, court order or a request from a lawful authority.</li>
              <li>In connection with a corporate transaction (merger, acquisition, or restructuring), in which
                case the receiving party will continue to honour this policy.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">7. How long we keep it</h2>
            <p>
              We retain personal data only for as long as is necessary to fulfil the purpose for which it was
              collected, or as required by applicable law. Inactive enquiries are typically purged within 24
              months. Project-related correspondence is retained as part of our contractual record-keeping for
              the duration required under Indian commercial and tax law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">8. Your rights (DPDP Act)</h2>
            <p>Under the DPDP Act, 2023, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request a summary of your personal data we hold.</li>
              <li>Request correction of inaccurate or incomplete personal data.</li>
              <li>Request erasure of your personal data, subject to legal retention requirements.</li>
              <li>Withdraw consent at any time (this will not affect the lawfulness of processing carried out
                before the withdrawal).</li>
              <li>Nominate another individual to exercise these rights on your behalf in the event of your
                death or incapacity.</li>
              <li>File a grievance with our Grievance Officer (see section 11 below) or with the Data
                Protection Board of India.</li>
            </ul>
            <p>
              To exercise any of these rights, write to{' '}
              <a className="text-primary font-bold" href="mailto:moonwalk@moonwalkinfra.com">moonwalk@moonwalkinfra.com</a>{' '}
              with the subject line "DPDP request". We will respond within 30 days of receiving a valid request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">9. Data security</h2>
            <p>
              We implement reasonable security practices and procedures to safeguard personal data against
              unauthorised access, alteration, disclosure or destruction, including secure email hosting,
              access controls on internal systems, and confidentiality obligations on staff.
            </p>
            <p>
              No method of transmission over the internet is fully secure. While we strive to protect your
              personal data, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">10. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Any material change will be posted on this page with
              an updated "Last updated" date. Continued use of the website after such changes constitutes
              acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">11. Grievance Officer</h2>
            <p>
              In accordance with the DPDP Act, 2023 and the Information Technology Act, 2000, the contact for
              data protection grievances is:
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 not-italic">
              <p className="font-bold text-slate-900 mb-2">Grievance Officer — Moonwalk Infraprojects Pvt. Ltd.</p>
              <p className="text-sm">Kila No. 19/2, Village Patauda, Tehsil &amp; Dist. Jhajjar, Haryana – 124108</p>
              <p className="text-sm">Email: <a className="text-primary font-bold" href="mailto:moonwalk@moonwalkinfra.com">moonwalk@moonwalkinfra.com</a></p>
              <p className="text-sm">Phone: +91 98910 57773</p>
              <p className="text-xs text-slate-400 mt-4 italic">
                [To be replaced with the name and direct contact of the designated officer.]
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">12. Governing law</h2>
            <p>
              This Privacy Policy is governed by and construed in accordance with the laws of India. Any
              dispute relating to this policy shall be subject to the exclusive jurisdiction of the courts at
              Jhajjar, Haryana.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-primary transition-colors">← Back to Home</Link>
          <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service →</Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
