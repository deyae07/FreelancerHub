import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Container,
  Divider,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const faqData = [
  {
    question: "Comment m'inscrire en tant que freelancer ?",
    answer:
      "Cliquez sur 'S'inscrire', sélectionnez 'Freelancer', remplissez vos informations professionnelles et validez. Vous recevrez un email de confirmation.",
  },
  {
    question: "Comment un client peut-il publier un projet ?",
    answer:
      "Après vous être connecté en tant que client, accédez à la section 'Créer un projet', décrivez votre besoin, fixez un budget et publiez.",
  },
  {
    question: "Quels sont les moyens de paiement ?",
    answer:
      "Cartes bancaires, PayPal et virements bancaires sont acceptés. Toutes les transactions sont sécurisées via chiffrement SSL.",
  },
  {
    question: "Comment fonctionne le système d’évaluation ?",
    answer:
      "Les clients peuvent évaluer les freelances après chaque mission. Ces notes renforcent la transparence et la confiance.",
  },
  {
    question: "Comment modifier ou supprimer mon profil ?",
    answer:
      "Allez dans votre tableau de bord, section 'Profil', pour modifier vos infos. Pour supprimer votre compte, rendez-vous dans les paramètres.",
  },
  {
    question: "Que faire en cas de litige ?",
    answer:
      "Un système de médiation est disponible. Contactez notre support avec les détails du projet et nous agirons rapidement.",
  },
  {
    question: "Comment assurer la sécurité de mes données ?",
    answer:
      "Nous utilisons le chiffrement des données, la vérification d'identité, et des audits réguliers pour garantir votre confidentialité.",
  },
  {
    question: "Où puis-je consulter la politique de confidentialité ?",
    answer:
      "En bas de page, cliquez sur 'Politique de confidentialité'. Vous y trouverez toutes les informations sur la gestion de vos données.",
  },
  {
    question: "Comment contacter l’assistance ?",
    answer:
      "Via le chat en direct, l’email ou le formulaire de contact. Notre équipe est disponible 7j/7.",
  },
];

const FAQ = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#0f172a',
        minHeight: '100vh',
        color: '#e2e8f0',
        padding: '60px 0',
      }}
    >
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Typography
            variant="h3"
            align="center"
            fontWeight="bold"
            gutterBottom
            sx={{ color: '#3b82f6' }}
          >
            Foire Aux Questions
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="gray"
            mb={5}
            fontWeight={400}
          >
            Voici les réponses aux questions les plus fréquemment posées par nos utilisateurs.
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {faqData.map((item, index) => (
            <motion.div variants={itemVariants} key={index}>
              <Accordion
                sx={{
                  backgroundColor: '#1e293b',
                  color: '#e2e8f0',
                  borderRadius: '10px',
                  marginBottom: '15px',
                  boxShadow: '0 6px 15px rgba(0,0,0,0.3)',
                  '&.Mui-expanded': {
                    backgroundColor: '#334155',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: '#3b82f6' }} />}
                >
                  <Typography fontWeight="600" fontSize="1.1rem">
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography fontSize="1rem" lineHeight={1.7}>
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </motion.div>

        <Divider sx={{ marginTop: '40px', borderColor: '#3b82f6' }} />
        <Box textAlign="center" mt={5}>
          <Typography variant="body2" color="gray">
            Besoin d’aide supplémentaire ? Contactez notre équipe à{" "}
            <a href="mailto:support@votreplateforme.com" style={{ color: '#60a5fa', textDecoration: 'none' }}>
              support@votreplateforme.com
            </a>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default FAQ;
