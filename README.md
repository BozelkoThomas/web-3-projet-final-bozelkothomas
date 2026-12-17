# Crimes sous pression

Lien du site web: https://bozelkothomas.github.io/crimes-sous-pression/

## Utilisation de l'IA

J'ai utilisé Copilot intégré sur VSCode lorsque je voulais dupliquer des modifications que je voulais apporter à travers plusieurs composants de plusieurs pages.

**Exemple:**
Modifie le padding de toutes les sections en le remplacent par px-6. / Mets les classes text-3xl et sm:text-5xl sur tout les h2 de début de sections.

J'ai utilisé une fois Gemini pour comprendre comment utiliser la fonction "for each" pour mon animation GSAP de fade in pour mes sections et il m’a donné la structure.

**Requête:** Comment utiliser "for each" pour sélectionner plusieurs composants auquel appliquer une animation GSAP. Donne moi la structure.

**Réponse:**

// 1. Sélectionner tous les composants ayant la même classe


const composants = gsap.utils.toArray(".mon-composant");


// 2. Boucler sur chaque composant
composants.forEach((composant) => {

  
  // 3. Appliquer l'animation GSAP à l'élément en cours

  
  gsap.from(composant, {
    y: 50,
    opacity: 0,
    duration: 0.8
  })
});
