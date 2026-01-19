// frontend/src/components/Footer.js
import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#1e1e1e', // fond sombre
        color: '#e0e0e0',           // texte clair
        padding: '50px 20px',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        fontSize: '1rem',
        lineHeight: 1.6,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '50px',
        }}
      >
        {/* Présentation du site */}
        <div style={{ flex: '1 1 280px', minWidth: '280px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '20px', color: '#2978b5' }}>
            FreelanceHub
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '15px', color: '#a0a0a0' }}>
            La plateforme dédiée aux freelancers et clients, facilitant la mise en relation,
            la gestion de projets, et la réussite professionnelle.
          </p>
          <p style={{ color: '#c0c0c0' }}>
            Que vous soyez développeur, graphiste, rédacteur ou consultant, rejoignez une
            communauté dynamique pour trouver des missions adaptées à vos compétences.
          </p>
        </div>

        {/* Contact */}
        <div style={{ flex: '1 1 250px', minWidth: '250px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '20px', color: '#2978b5' }}>
            Contactez-nous
          </h3>
          <p style={{ marginBottom: '12px', color: '#c0c0c0' }}>
            <FaMapMarkerAlt style={{ marginRight: '10px' }} />
            123 Rue de la Liberté, 75000 Paris, France
          </p>
          <p style={{ marginBottom: '12px', color: '#c0c0c0' }}>
            <FaPhoneAlt style={{ marginRight: '10px' }} />
            +33 1 23 45 67 89
          </p>
          <p style={{ marginBottom: '12px', color: '#c0c0c0' }}>
            <FaEnvelope style={{ marginRight: '10px' }} />
            support@freelancehub.com
          </p>
          <p style={{ color: '#c0c0c0' }}>
            <FaEnvelope style={{ marginRight: '10px' }} />
            contact@freelancehub.com
          </p>
        </div>

        {/* Liens utiles */}
        <div style={{ flex: '1 1 200px', minWidth: '200px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '20px', color: '#2978b5' }}>
            Liens utiles
          </h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Accueil', 'Services', 'Comment ça marche', 'FAQ', 'Blog', 'Conditions générales', 'Politique de confidentialité'].map(item => (
              <li
                key={item}
                style={{
                  marginBottom: '15px',
                  cursor: 'pointer',
                  color: '#e0e0e0',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#5393ca')}
                onMouseLeave={e => (e.currentTarget.style.color = '#e0e0e0')}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div style={{ flex: '1 1 220px', minWidth: '220px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '20px', color: '#2978b5' }}>
            Suivez-nous
          </h3>
          <p style={{ marginBottom: '20px', color: '#a0a0a0' }}>
            Retrouvez-nous sur les réseaux sociaux pour ne rien manquer de nos dernières offres, conseils, et événements.
          </p>
          <div style={{ display: 'flex', gap: '25px' }}>
            {[
              { href: 'https://www.facebook.com/freelancehub', icon: <FaFacebookF />, color: '#4267B2' },
              { href: 'https://www.instagram.com/freelancehub', icon: <FaInstagram />, color: '#E1306C' },
              { href: 'https://www.twitter.com/freelancehub', icon: <FaTwitter />, color: '#1DA1F2' },
              { href: 'https://www.linkedin.com/company/freelancehub', icon: <FaLinkedinIn />, color: '#0A66C2' },
            ].map(({ href, icon, color }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={href}
                style={{
                  color: '#e0e0e0',
                  fontSize: '1.8rem',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = color)}
                onMouseLeave={e => (e.currentTarget.style.color = '#e0e0e0')}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <hr
        style={{
          marginTop: '20px',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: '1px 0 0 0',
        }}
      />
      <p
        style={{
          textAlign: 'center',
          paddingTop: '12px',
          fontSize: '0.9rem',
          opacity: 0.6,
        }}
      >
        © 2025 FreelanceHub. Tous droits réservés. — Made with ❤️ by DHHS
      </p>
    </footer>
  );
}
