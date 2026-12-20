import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaPhp, FaLaravel, FaPython, FaGitAlt, FaGithub, FaDatabase } from 'react-icons/fa'
import { SiMysql } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const links = {
  email: 'wiamtamoussine5@gmail.com',
  github: 'https://github.com/wiamtamoussine5-sys',
  linkedin: 'https://www.linkedin.com/in/wiam-tamoussine',
  cv: '/documents/Wiam_Tamoussine_CV.pdf',
}

export const nav = [
  ['accueil', 'Accueil'], ['apropos', 'À propos'], ['competences', 'Compétences'],
  ['projets', 'Projets'], ['parcours', 'Parcours'], ['contact', 'Contact'],
]

export const skills = [
  { name: 'HTML5', cat: 'Frontend', Icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS3', cat: 'Frontend', Icon: FaCss3Alt, color: '#1572B6' },
  { name: 'JavaScript', cat: 'Frontend', Icon: FaJs, color: '#F7DF1E' },
  { name: 'React', cat: 'Frontend', Icon: FaReact, color: '#61DAFB' },
  { name: 'Bootstrap', cat: 'Frontend', Icon: FaBootstrap, color: '#7952B3' },
  { name: 'PHP', cat: 'Backend', Icon: FaPhp, color: '#777BB4' },
  { name: 'Laravel', cat: 'Backend', Icon: FaLaravel, color: '#FF2D20' },
  { name: 'Python', cat: 'Backend', Icon: FaPython, color: '#3776AB' },
  { name: 'MySQL', cat: 'Database', Icon: SiMysql, color: '#4479A1' },
  { name: 'SQL', cat: 'Database', Icon: FaDatabase, color: '#702F3D' },
  { name: 'Git', cat: 'Tools', Icon: FaGitAlt, color: '#F05032' },
  { name: 'GitHub', cat: 'Tools', Icon: FaGithub, color: '#181717' },
  { name: 'VS Code', cat: 'Tools', Icon: VscVscode, color: '#007ACC' },
]

// Mettez vos captures dans public/images/ (ex: taskflow.png). Sans image, un aperçu de fenêtre s'affiche.
// Ajoutez "github" / "demo" uniquement quand vous avez les vrais liens.
export const projects = [
  { id: 'memory', name: 'Memory Game', img: '/images/memory.png', desc: 'Memory Bloom : jeu de mémoire où l’on retrouve les paires de cartes identiques, avec choix de la difficulté et option son.', tech: ['HTML5', 'CSS3', 'JavaScript'], demo: 'https://memory-game-ten-tau-33.vercel.app/' },
  { id: 'alfajer', name: 'Al Fajr', img: '/images/alfajer.png', desc: 'Site de présentation et de vente de bijoux en or, avec une interface élégante qui met les produits en valeur.', tech: ['HTML5', 'CSS3'], demo: 'https://wiamtamoussine5-sys.github.io/Alfajer_accessoire/' },
  { id: 'terra', name: 'Terra', img: '/images/terra.png', desc: 'Site de poterie et d’artisanat : une interface esthétique et moderne qui met en valeur les produits.', tech: ['HTML5', 'CSS3'], demo: 'https://wiamtamoussine5-sys.github.io/Tarra/' },
  { id: 'daratay', name: 'Dar Atay', img: '/images/daratay.png', desc: 'Site d’un salon de thé traditionnel à Casablanca, avec une identité visuelle marocaine et une réservation de table.', tech: ['HTML5', 'CSS3'], demo: 'https://wiamtamoussine5-sys.github.io/Dar1/' },
  { id: 'portfolio', name: 'Portfolio Personnel', img: '/images/portfolio.png', desc: 'Mon portfolio de développeuse : intro animée, vidéo de présentation, compétences et projets.', tech: ['React', 'Vite', 'Framer Motion', 'CSS3'] },
]

export const timeline = [
  { year: '2024', title: 'Baccalauréat en Sciences Physiques', place: 'Lycée Errazi' },
  { year: '2024 – 2025', title: 'Première année en Physique Appliquée', place: 'Faculté des Sciences Ben M’Sik, Casablanca' },
  { year: '2025 – 2027', title: 'Technicien Spécialisé en Développement Digital, Web Full Stack', place: 'ISTA Roches Noires, OFPPT, Casablanca', text: 'HTML, CSS, JavaScript, React, PHP, Laravel, Python, MySQL, Git et GitHub.' },
  { year: 'En cours', title: 'Projets personnels et académiques', place: 'Memory Game, Al Fajr, Terra, Dar Atay, Portfolio', text: 'Certifications : PHP (Great Learning), JavaScript et jQuery (W3Schools), Cybersécurité (Cisco), AI Week 2026 (Orange Digital Center).' },
]
