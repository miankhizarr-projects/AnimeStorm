import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const TermsPage: React.FC = () => {
  return (
    <div className="bg-[#181a20] text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-sm mb-8">
          <ReactRouterDOM.Link to="/" className="hover:text-white">Home</ReactRouterDOM.Link>
          <span className="mx-2 text-gray-500">•</span>
          <span className="text-white">Terms and Conditions</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">AnimeStorm Anime Website Terms and Conditions of Use</h1>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Terms</h2>
            <p>
              By accessing this Website, accessible from https://animestorm.netlify.app, you are agreeing to be bound by these Website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site. The materials contained in this Website are protected by copyright and trade mark law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials on AnimeStorm Anime's Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title and under this license you may not:
            </p>
            <ul className="list-disc list-inside mt-4 pl-4 space-y-2">
              <li>modify or copy the materials;</li>
              <li>use the materials for any commercial purpose or for any public display;</li>
              <li>attempt to reverse engineer any software contained on AnimeStorm Anime's Website;</li>
              <li>remove any copyright or other proprietary notations from the materials; or</li>
              <li>transferring the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
            <p className="mt-4">
              This will let AnimeStorm Anime terminate upon violations of any of these restrictions. Upon termination, your viewing right will also be terminated and you should destroy any downloaded materials in your possession whether it is printed or electronic format. These Terms of Service has been created with the help of the Terms of Service Generator and the Privacy Policy Generator.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Disclaimer</h2>
            <p>
              All the materials on AnimeStorm Anime's Website are provided "as is". AnimeStorm Anime makes no warranties, may it be expressed or implied, therefore negates all other warranties. Furthermore, AnimeStorm Anime does not make any representations concerning the accuracy or reliability of the use of the materials on its Website or otherwise relating to such materials or any sites linked to this Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Limitations</h2>
            <p>
              AnimeStorm Anime or its suppliers will not be held accountable for any damages that will arise with the use or inability to use the materials on AnimeStorm Anime's Website, even if AnimeStorm Anime or an authorize representative of this Website has been notified, orally or written, of the possibility of such damage. Some jurisdiction does not allow limitations on implied warranties or limitations of liability for incidental damages, these limitations may not apply to you.
            </p>
          </section>

           <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Third-Party Resources</h2>
            <p>
              This website does not store any of the video content on its servers. All anime streaming resources, including video streams and metadata, are provided by third-party websites through the use of the HiAnime API. AnimeStorm is not responsible for the availability, quality, or legality of this content. By using this website, you acknowledge and agree that your access to the content is dependent on these third-party services and that AnimeStorm is not liable for any issues, interruptions, or damages arising from their use.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Revisions and Errata</h2>
            <p>
              The materials appearing on AnimeStorm Anime's Website may include technical, typographical, or photographic errors. AnimeStorm Anime will not promise that any of the materials in this Website are accurate, complete, or current. AnimeStorm Anime may change the materials contained on its Website at any time without notice. AnimeStorm Anime does not make any commitment to update the materials.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Links</h2>
            <p>
              AnimeStorm Anime has not reviewed all of the sites linked to its Website and is not responsible for the contents of any such linked site. The presence of any link does not imply endorsement by AnimeStorm Anime of the site. The use of any linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Site Terms of Use Modifications</h2>
            <p>
              AnimeStorm Anime may revise these Terms of Use for its Website at any time without prior notice. By using this Website, you are agreeing to be bound by the current version of these Terms and Conditions of Use.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Your Privacy</h2>
            <p>
              Please read our Privacy Policy.
            </p>
          </section>
          
           <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Governing Law</h2>
            <p>
              Any claim related to AnimeStorm Anime's Website shall be governed by the laws of bq without regards to its conflict of law provisions.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default TermsPage;
