import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const DmcaPage: React.FC = () => {
  return (
    <div className="bg-[#181a20] text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-sm mb-8">
          <ReactRouterDOM.Link to="/" className="hover:text-white">Home</ReactRouterDOM.Link>
          <span className="mx-2 text-gray-500">•</span>
          <span className="text-white">DMCA</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">DMCA takedown request requirements</h1>
        <p className="text-gray-400 mb-8">
          We take the intellectual property rights of others seriously and require that our users do the same. The Digital Millennium Copyright Act (DMCA) established a process for addressing claims of copyright infringement. If you own a copyright or have the authority to act on behalf of a copyright owner and want to report a claim that a third party is infringing that material on or through AnimeStorm, please submit a DMCA report on our Contact page, and we will take appropriate action.
        </p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">DMCA Report requirements</h2>
            <ul className="list-disc list-inside space-y-3 pl-4">
              <li>A description of the copyrighted work that you claim is being infringed;</li>
              <li>A description of the material you claim is infringing and that you want removed or access to which you want disabled and the URL or other location of that material;</li>
              <li>Your name, title (if acting as an agent), address, telephone number, and email address;</li>
              <li>The following statement: "I have a good faith belief that the use of the copyrighted material I am complaining of is not authorized by the copyright owner, its agent, or the law (e.g., as a fair use)";</li>
              <li>The following statement: "The information in this notice is accurate and, under penalty of perjury, I am the owner, or authorized to act on behalf of the owner, of the copyright or of an exclusive right that is allegedly infringed";</li>
              <li>An electronic or physical signature of the owner of the copyright or a person authorized to act on the owner's behalf.</li>
            </ul>
          </section>

          <section>
            <p>
              Your DMCA takedown request should be submitted here: <a href="https://animestorm.netlify.app/#/contact" className="text-[#ff4e4e] hover:underline">animestorm.netlify.app/#/contact</a>
            </p>
            <p className="mt-2">
              We will then review your DMCA request and take proper actions, including removal of the content from the website.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DmcaPage;