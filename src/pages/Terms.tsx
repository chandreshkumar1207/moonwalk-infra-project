import React from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
            Legal
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-slate-900 tracking-tight mb-4">
            Terms of Service
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Effective: 2 June 2026 · Last updated: 2 June 2026
          </p>
        </div>

        <div className="space-y-8 text-slate-600 font-medium leading-relaxed">
          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">1. Acceptance of terms</h2>
            <p>
              By accessing or using this website (moonwalkinfra.com), you agree to be bound by these Terms of
              Service. If you do not agree, please do not use this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">2. About this website</h2>
            <p>
              This website is operated by <strong className="text-slate-900">Moonwalk Infraprojects Pvt. Ltd.</strong>,
              a company incorporated in India with its registered office at Kila No. 19/2, Village Patauda,
              Tehsil &amp; Dist. Jhajjar, Haryana – 124108.
            </p>
            <p>
              The website provides information about our pre-engineered building (PEB), structural steel,
              fabrication and EPC services. It is intended for prospective clients, partners and other business
              users. Nothing on this website constitutes a binding offer to provide services or enter into a
              contract.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">3. Use of content</h2>
            <p>
              All content on this website — including text, graphics, logos, photographs, illustrations,
              project descriptions and the Moonwalk name and marks — is the property of Moonwalk Infraprojects
              Pvt. Ltd. or its licensors and is protected by Indian and international copyright, trademark and
              other intellectual property laws.
            </p>
            <p>
              You may view, download and print content from this website for personal, non-commercial
              reference. You may not republish, reproduce, distribute, modify, or create derivative works of
              any content without our prior written consent.
            </p>
            <p>
              Client names and logos displayed on this website remain the property of their respective owners
              and are shown solely to indicate completed engagements. Their display does not constitute a
              partnership, endorsement, or affiliation unless explicitly stated.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">4. Project information</h2>
            <p>
              Project specifications, tonnage figures, square footage, completion dates and client names shown
              on this website are presented as a general representation of our work. Specific project terms
              between Moonwalk and any client are governed exclusively by the written contract executed for
              that project.
            </p>
            <p>
              Capacity, capability and timeline indications are reference figures only. Actual delivery is
              quoted on a per-project basis and confirmed through a written work order.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">5. Enquiries and submissions</h2>
            <p>
              When you submit an enquiry through any form on this website, you confirm that the information you
              provide is accurate and that you are authorised to share it. We will use submitted information in
              accordance with our{' '}
              <Link to="/privacy" className="text-primary font-bold hover:underline">Privacy Policy</Link>.
            </p>
            <p>
              Receipt of an enquiry does not create an obligation on Moonwalk to provide services. We will
              respond to genuine enquiries within a reasonable timeframe.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">6. Third-party links and embeds</h2>
            <p>
              This website may contain links to third-party websites and embed third-party services (such as
              Google Maps for location display). We do not control these third parties and are not responsible
              for their content, availability, or privacy practices.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">7. Disclaimer of warranties</h2>
            <p>
              This website and its content are provided on an "as is" and "as available" basis. To the maximum
              extent permitted by Indian law, Moonwalk makes no representations or warranties of any kind,
              express or implied, regarding the operation of this website or the accuracy, completeness or
              currency of its content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">8. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by Indian law, Moonwalk will not be liable for any indirect,
              incidental, special, consequential or punitive damages arising out of or in connection with your
              use of, or inability to use, this website.
            </p>
            <p>
              Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under
              applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">9. Changes to these terms</h2>
            <p>
              We may revise these Terms of Service from time to time. The latest version will always be posted
              on this page with an updated "Last updated" date. Continued use of the website after such changes
              constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">10. Governing law and jurisdiction</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of India. Any dispute
              arising out of or in connection with these Terms or your use of this website shall be subject to
              the exclusive jurisdiction of the courts at Jhajjar, Haryana.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-3">11. Contact</h2>
            <p>
              Questions about these Terms can be sent to{' '}
              <a className="text-primary font-bold" href="mailto:moonwalk@moonwalkinfra.com">moonwalk@moonwalkinfra.com</a>{' '}
              or +91 98910 57773.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/privacy" className="hover:text-primary transition-colors">← Privacy Policy</Link>
          <Link to="/" className="hover:text-primary transition-colors">Back to Home →</Link>
        </div>
      </div>
    </div>
  );
};

export default Terms;
