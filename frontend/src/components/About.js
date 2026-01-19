import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        maxWidth: '700px',
        margin: '50px auto',
        padding: '40px 35px',
        backgroundColor: '#1e2a38', // bleu foncé
        borderRadius: '20px',
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.25)',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#e0e0e0', // texte clair
        textAlign: 'left',
        fontWeight: '500',
        lineHeight: 1.6,
      }}
    >
      <h2 style={{ textAlign: 'center', fontWeight: '700', fontSize: '2.2rem', marginBottom: '25px', color: '#5393ca' }}>
        À propos de FreelanceHub
      </h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '25px' }}>
        FreelanceHub est une plateforme dédiée à la mise en relation entre freelances talentueux et entreprises en quête de compétences variées.
        Nous aidons les freelances à trouver des missions adaptées à leurs compétences et à leur rythme, tout en offrant aux entreprises un accès facile à un vivier de professionnels qualifiés.
      </p>

      <ul style={{ fontSize: '1.1rem', marginBottom: '30px', paddingLeft: '20px' }}>
        <li><strong>Accès rapide</strong> à des profils vérifiés et qualifiés dans divers domaines (dev, design, marketing, rédaction...)</li>
        <li><strong>Sécurité</strong> et transparence dans la gestion des contrats et paiements</li>
        <li><strong>Interface intuitive</strong> pensée pour simplifier la recherche et la gestion de projets</li>
        <li><strong>Support personnalisé</strong> pour freelances et entreprises</li>
      </ul>

      {showMore && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{ overflow: 'hidden', fontSize: '1.1rem', lineHeight: 1.5, color: '#a0c9ec' }}
        >
          <p>
            Nous croyons fermement à la flexibilité et à l'autonomie dans le travail indépendant. Notre mission est de faciliter la collaboration
            entre freelances et clients, en assurant un cadre sécurisé et équitable pour toutes les parties. Chaque freelance peut mettre en avant
            ses réalisations et obtenir des évaluations qui reflètent ses compétences réelles.
          </p>
          <p>
            Rejoignez FreelanceHub dès aujourd’hui et découvrez une nouvelle façon de travailler, adaptée à vos besoins et à vos ambitions !
          </p>
        </motion.div>
      )}

      <button
        onClick={() => setShowMore(!showMore)}
        style={{
          display: 'block',
          margin: '0 auto',
          marginTop: '25px',
          padding: '12px 30px',
          backgroundColor: '#2978b5',
          color: 'white',
          fontWeight: '700',
          fontSize: '1.1rem',
          border: 'none',
          borderRadius: '30px',
          cursor: 'pointer',
          boxShadow: '0 6px 12px rgba(41, 120, 181, 0.4)',
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#5393ca')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#2978b5')}
      >
        {showMore ? 'Réduire' : 'En savoir plus'}
      </button>
    </motion.div>
  );
}
