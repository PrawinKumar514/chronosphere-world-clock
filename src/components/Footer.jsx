import React from 'react';
import {
    FiGithub,
    FiLinkedin,
    FiHeart,
    FiGlobe,
} from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-dark-border/30 py-6 px-4 light:border-light-border/30">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Left */}
                <div className="text-center md:text-left">
                    <p className="text-sm text-dark-text-dim/70 light:text-light-text-dim/70">
                        © {currentYear}{' '}
                        <span className="font-semibold text-neon-green">
                            Chronosphere
                        </span>
                    </p>

                    <p className="mt-1 text-xs text-dark-text-dim/50 light:text-light-text-dim/50 flex items-center justify-center md:justify-start gap-1">
                        Built with
                        <FiHeart className="text-red-400" />
                        by Prawin Kumar C
                    </p>
                </div>

                {/* Center */}
                <div className="flex items-center gap-5">

                    <a
                        href="https://github.com/PrawinKumar514"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="transition-all duration-300 hover:text-neon-green hover:scale-110"
                    >
                        <FiGithub className="w-5 h-5" />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/prawin-kumar-974a2334b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B3hd1GVl%2FQtWHeUCFFQkNkg%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="transition-all duration-300 hover:text-neon-green hover:scale-110"
                    >
                        <FiLinkedin className="w-5 h-5" />
                    </a>

                    <a
                        href="https://prawin-portfolio-website.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Website"
                        className="transition-all duration-300 hover:text-neon-green hover:scale-110"
                    >
                        <FiGlobe className="w-5 h-5" />
                    </a>

                </div>

                {/* Right */}
                <div className="text-xs text-dark-text-dim/40 light:text-light-text-dim/40 text-center md:text-right">
                    Chronosphere v1.0.0
                </div>

            </div>
        </footer>
    );
};

export default Footer;