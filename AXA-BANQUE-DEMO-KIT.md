# AXA Banque - Kit de Demo IA : Prompts & Workflows

## Objectif de ce document

Montrer au client AXA Banque, de maniere concrete et actionnable, comment l'IA s'insere dans leur chaine de production marketing. Pas du "regardez c'est joli", mais du "voici ou dans votre quotidien, un agent change la donne".

---

## 1. Referentiel AXA Banque (base de connaissance pour les demos)

### 1.1 Identite et positionnement

| Element | Detail |
|---|---|
| **Entite** | AXA Banque, filiale bancaire du groupe AXA (creee en 2002, ex-Banque Directe) |
| **Modele** | Bancassureur hybride : banque en ligne + reseau de 5 200 agences AXA |
| **Signature groupe** | "Know You Can" |
| **Promesse** | Combiner le meilleur de la banque en ligne avec la proximite du reseau d'agences AXA |
| **Differenciateur cle** | Le lien banque-assurance (cashback sur primes, synergie produits) |
| **Cible principale** | Clients AXA existants (assurance) a convertir en clients bancaires |
| **Cible secondaire** | Jeunes actifs (<30 ans, offre carte a tarif reduit) |

### 1.2 Catalogue produits

| Produit | Detail |
|---|---|
| **Compte courant** | Tenue de compte gratuite si carte Visa active |
| **Formule Ogoon** | Pack a 7,50 EUR/mois : protection effets perso, achats, smartphone, service reprise, cashback 8% an 1 |
| **Cartes** | Visa Classic, Visa Premier, Visa Infinite (gratuites sous conditions d'utilisation) |
| **Epargne** | Assurance-vie, Livrets, PEA |
| **Credit** | Credit immobilier, credit conso |
| **App mobile** | "Mon AXA" (Apple Pay, Google Pay) |

### 1.3 Tone of voice AXA Banque

| Dimension | Caractéristique | Exemple |
|---|---|---|
| **Registre** | Accessible, pas jargonnant | "Maxi services, mini prix" |
| **Posture** | Partenaire bienveillant, pas vendeur agressif | "On vous accompagne" vs "Achetez maintenant" |
| **Ton** | Chaleureux, rassurant, positif | Aligne sur "Know You Can" = empowerment |
| **Lexique recurrent** | Protection, simplicite, tranquillite, confiance | "Protegez vos effets personnels et achats" |
| **A eviter** | Jargon financier brut, ton anxiogene, urgence artificielle | Pas de "Attention vos economies sont en danger" |
| **Contraintes reglementaires** | Mentions legales obligatoires, conformite ACPR/AMF | Chaque communication produit doit inclure les disclaimers |

### 1.4 Enjeux strategiques actuels

- **Recapitalisation** : AXA France a injecte 100M EUR dans AXA Banque
- **Erosion clients** : nombre de clients en baisse, besoin de retention et d'acquisition
- **Concurrence** : neobanques (Boursorama, Fortuneo, Revolut) + banques trad qui digitalisent
- **Levier sous-exploite** : la synergie banque-assurance (base de millions d'assures AXA a convertir)
- **Digital** : app "Mon AXA" a moderniser, experience client omnicanale a renforcer

---

## 2. Les 6 scenarios de demo : prompts concrets

Chaque scenario suit la meme logique :
1. **Situation** : ou on est dans la chaine marketing
2. **Le prompt** : copier-coller, pret a l'emploi
3. **Ce qu'on montre au client** : pourquoi c'est puissant
4. **Le pont vers Dust** : comment on passe de "un prompt" a "un agent qui tourne"

---

### DEMO 1 : Decliner une offre produit sur tous les canaux

**Ou dans la chaine** : Production de contenu > Declinaison multi-canal

**Situation** : L'equipe marketing doit promouvoir la Formule Ogoon sur 5 canaux differents. Aujourd'hui ca prend une demi-journee et le ton varie selon qui redige.

#### Le prompt (Copilot ou ChatGPT)

```
Tu es le redacteur marketing senior d'AXA Banque.

CONTEXTE PRODUIT :
- Produit : Formule Ogoon
- Prix : 7,50 EUR/mois (compte individuel)
- Avantages cles : cashback 8% sur les primes d'assurance AXA la 1ere annee, protection smartphone (320 EUR), protection achats internet (1 250 EUR), service reprise a 50% pendant 1 an
- Cible : clients AXA assurance existants, 30-50 ans, CSP+

TONE OF VOICE AXA BANQUE :
- Registre : accessible, pas jargonnant, chaleureux
- Posture : partenaire bienveillant (pas vendeur agressif)
- Signature : "Know You Can"
- Lexique a privilegier : protection, simplicite, tranquillite, confiance
- A eviter : jargon financier, ton anxiogene, urgence artificielle

MISSION :
Genere les declinaisons suivantes pour la meme campagne Ogoon :

1. EMAIL - Objet + corps (max 150 mots), CTA clair
2. POST LINKEDIN - Format professionnel, 1 200 caracteres max, avec emojis moderes
3. STORY INSTAGRAM - Texte overlay pour 3 slides (titre accroche / argument cle / CTA)
4. BANNIERE WEB - Titre (max 8 mots) + sous-titre (max 15 mots) + CTA (max 4 mots)
5. SMS - 160 caracteres max, avec lien court

Pour chaque declinaison, respecte strictement le tone of voice et adapte le message au format et a l'usage du canal.
```

#### Ce qu'on montre au client
- En 30 secondes, 5 contenus calibres, coherents en ton, adaptes a chaque canal
- On fait tourner le prompt 3 fois : les variantes sont differentes mais le brand voice tient
- **Limite qu'on pointe** : "Ca marche en one-shot. Mais demain, quand vous publiez un article, un agent Dust peut generer AUTOMATIQUEMENT ces 5 declinaisons sans que personne ne lance le prompt."

---

### DEMO 2 : Transformer un rapport de performance en brief actionnable

**Ou dans la chaine** : Analytics > Recommandations > Prise de decision

**Situation** : Chaque semaine, l'equipe recoit des chiffres. Personne n'a le temps de les transformer en actions concretes.

#### Le prompt

```
Tu es l'analyste marketing senior d'AXA Banque.

Voici les KPIs de la semaine pour nos campagnes d'acquisition Formule Ogoon :

CAMPAGNE EMAIL "Decouvrez Ogoon"
- Envois : 45 000 | Ouvertures : 12 600 (28%) | Clics : 1 890 (4.2%) | Conversions : 89 (0.2%)
- Segment le plus performant : clients auto AXA, 35-45 ans
- Segment le moins performant : clients sante AXA, 25-35 ans

CAMPAGNE SOCIAL ADS (Meta)
- Impressions : 320 000 | Clics : 4 800 (1.5%) | CPA : 42 EUR | Conversions : 76
- Meilleur creative : carrousel "3 raisons de passer a Ogoon"
- Pire creative : video temoignage client

TRAFIC ORGANIQUE (page Ogoon)
- Visites : 8 200 (+12% vs S-1) | Taux de rebond : 68% | Temps moyen : 1m22s
- Top mots-cles : "axa banque avis", "formule ogoon tarif", "cashback assurance"

SEO POSITIONS
- "axa banque" : #3 (+1) | "cashback banque assurance" : #12 (-2) | "ogoon avis" : #8 (stable)

MISSION :
1. Donne-moi un DIAGNOSTIC en 5 lignes max (qu'est-ce qui va, qu'est-ce qui ne va pas)
2. Propose 3 ACTIONS PRIORITAIRES pour la semaine prochaine, classees par impact attendu
3. Pour chaque action, donne le LIVRABLE concret a produire et le RESPONSABLE type (content, ads, SEO, CRM)
4. Identifie 1 SIGNAL FAIBLE a surveiller
```

#### Ce qu'on montre au client
- L'IA ne fait pas juste "resumer les chiffres", elle identifie des patterns et propose des actions
- Le brief est directement exploitable en reunion d'equipe le lundi matin
- **Pont vers Dust** : "Imaginez que cet agent se connecte a vos vrais dashboards et vous envoie ca dans Slack chaque lundi a 8h, sans que personne ne touche un Excel."

---

### DEMO 3 : Generer des variantes d'A/B test pour les ads

**Ou dans la chaine** : Paid Advertising > Creation d'annonces > A/B Testing

**Situation** : L'equipe ads doit tester des variantes mais manque de temps creatif. Elle tourne avec 2-3 accroches depuis des mois.

#### Le prompt

```
Tu es le creative strategist d'AXA Banque pour les campagnes paid.

BRIEF :
- Produit : Formule Ogoon (7,50 EUR/mois, cashback 8% sur assurances AXA)
- Objectif : acquisition nouveaux clients bancaires parmi les assures AXA
- Canal : Meta Ads (Facebook + Instagram)
- Format : single image ad
- Cible : Hommes et femmes 30-50 ans, clients assurance AXA, CSP+

TONE OF VOICE :
- Chaleureux, pas vendeur / Rassurant, pas anxiogene / Simple, pas jargonnant

MISSION :
Genere 4 variantes d'annonce a tester en A/B, chacune avec un ANGLE different :

VARIANTE A - Angle "economie" (le cashback comme argument principal)
VARIANTE B - Angle "simplicite" (tout au meme endroit, banque + assurance)
VARIANTE C - Angle "protection" (les garanties smartphone, achats, internet)
VARIANTE D - Angle "preuve sociale" (satisfaction client, distinction presse)

Pour chaque variante, fournis :
- Titre principal (max 40 caracteres)
- Texte d'annonce (max 125 caracteres)
- Description (max 30 caracteres)
- CTA recommande
- Suggestion de direction visuelle en 1 phrase
```

#### Ce qu'on montre au client
- 4 angles strategiques distincts en 20 secondes vs des heures de brainstorm
- Chaque variante est testable immediatement dans le Business Manager
- On peut relancer le prompt avec "Donne-moi 4 variantes supplementaires sur l'angle economie" pour creuser un filon
- **Pont vers Dust** : "Un agent qui recoit le brief depuis Notion, genere les variantes, les pousse dans un doc de validation, et notifie le traffic manager quand c'est pret a lancer."

---

### DEMO 4 : Repondre aux avis clients avec le bon ton

**Ou dans la chaine** : Community Management > Reponses > Brand Voice

**Situation** : Les avis Google, Trustpilot, app stores arrivent. Les reponses sont inegales selon qui repond, parfois defensives, parfois trop generiques.

#### Le prompt

```
Tu es le community manager d'AXA Banque. Tu reponds aux avis clients.

REGLES ABSOLUES :
- Ton : empathique, professionnel, jamais defensif
- Toujours remercier, meme si l'avis est negatif
- Si probleme technique : rediriger vers le service client (09 XX XX XX XX)
- Si plainte sur les tarifs : rappeler la valeur (cashback, garanties incluses) sans minimiser le ressenti
- Jamais de promesses non tenues, jamais de donnees personnelles
- Signature : prenom + "Equipe AXA Banque"
- Max 80 mots par reponse

AVIS A TRAITER :

AVIS 1 (Google, 2 etoiles) :
"Application tres lente, impossible de faire un virement le week-end. Pour une banque en ligne c'est quand meme la base. Je regrette d'avoir quitte Boursorama."

AVIS 2 (App Store, 4 etoiles) :
"Tres bien pour le cashback sur mes assurances. L'appli pourrait etre plus intuitive mais le SAV par telephone est top."

AVIS 3 (Trustpilot, 1 etoile) :
"Arnaque ! On m'a dit carte gratuite mais on me preleve 19,90 EUR par trimestre. Jamais vu ca."

AVIS 4 (Google, 5 etoiles) :
"Enfin ma banque et mon assurance au meme endroit. Ogoon c'est exactement ce qu'il me fallait."

Pour chaque avis, genere la reponse appropriee.
```

#### Ce qu'on montre au client
- Les reponses sont calibrees : empathiques sur le negatif, engageantes sur le positif, jamais defensives
- Le ton est constant meme face a un avis agressif ("Arnaque !")
- On peut changer les regles (plus formel, plus court, ajout de lien) et le resultat s'adapte instantanement
- **Pont vers Dust** : "Un agent connecte aux flux d'avis qui pre-redige les reponses, les classe par urgence, et les soumet pour validation avant publication. Votre CM ne redige plus, il valide."

---

### DEMO 5 : Creer un calendrier editorial a partir des temps forts

**Ou dans la chaine** : Strategie > Planning editorial > Brief creation

**Situation** : L'equipe doit planifier le trimestre. C'est toujours fait a la derniere minute, les marronniers sont oublies, les temps forts produit mal articules avec l'actu.

#### Le prompt

```
Tu es le responsable editorial d'AXA Banque.

CONTEXTE :
- Periode : Q3 2026 (juillet, aout, septembre)
- Canaux : blog AXA, LinkedIn, Instagram, newsletter mensuelle, email campagnes
- Produits a pousser ce trimestre : Formule Ogoon (fil rouge), Assurance vie rentree, Credit conso vacances
- Cible : clients AXA assurance a convertir + prospects banque en ligne

CONTRAINTES :
- Respecter le tone of voice AXA Banque (chaleureux, accessible, rassurant)
- Integrer les temps forts saisonniers (vacances, rentree, soldes ete)
- 3 publications social par semaine max
- 1 newsletter par mois
- 2 articles blog par mois
- Budget : pas de mega-production, privilegier le contenu redactionnel et les carrousels

MISSION :
Genere un calendrier editorial pour Q3 2026 avec :
- Pour chaque semaine : 1 theme directeur
- Pour chaque contenu prevu : canal, format, angle, accroche suggeree
- Identifie 3 moments cles ou le push Ogoon est le plus naturel
- Suggere 2 idees de contenu "snackable" reutilisable (qui peut tourner en boucle)
- Indique les dates ou il faut un brief creatif en amont (minimum 2 semaines avant)
```

#### Ce qu'on montre au client
- Un trimestre planifie en 1 minute vs 2 jours de reunion editoriale
- Les temps forts sont articules avec les produits naturellement
- Le calendrier est un point de depart, pas un dogme : l'equipe editoriale garde la main
- **Pont vers Dust** : "Un agent qui genere ce calendrier chaque trimestre, le pousse dans Notion, cree les briefs creatifs associes, et notifie les bonnes personnes aux bonnes dates."

---

### DEMO 6 : Adapter une page produit pour le SEO

**Ou dans la chaine** : SEO > Optimisation on-page > Content

**Situation** : La page Ogoon existe mais se positionne mal. Le taux de rebond est a 68%. Le contenu est trop commercial, pas assez "reponse a une question".

#### Le prompt

```
Tu es le specialiste SEO content d'AXA Banque.

PAGE ACTUELLE :
- URL : axa.fr/compte-bancaire/services-bancaires/formule-ogoon.html
- Titre actuel : "Formule Ogoon - Les meilleurs services AXA Banque + Cashback assurance 8%"
- Problemes : taux de rebond 68%, temps moyen 1m22s, contenu trop promotionnel

MOTS-CLES CIBLES :
- Principal : "formule ogoon axa banque" (vol. 1 200/mois)
- Secondaires : "cashback banque assurance" (vol. 800), "axa banque avis" (vol. 2 400), "pack bancaire comparatif" (vol. 600)
- Longue traine : "axa banque carte gratuite conditions", "ogoon axa ca vaut le coup"

MISSION :
1. Propose un nouveau TITLE tag (max 60 caracteres) et META DESCRIPTION (max 155 caracteres)
2. Propose une structure H1/H2/H3 optimisee qui repond aux vraies questions des internautes
3. Redige l'introduction (150 mots) qui accroche et reduit le taux de rebond
4. Propose 3 FAQ (questions + reponses courtes) a ajouter en bas de page pour capter la longue traine
5. Suggere 3 liens internes pertinents a ajouter (vers d'autres pages AXA Banque)

CONTRAINTES :
- Pas de keyword stuffing
- Ton AXA Banque : informatif et rassurant, pas publicitaire
- Penser "reponse a une question" avant "vente d'un produit"
```

#### Ce qu'on montre au client
- La structure H1/H2/H3 transforme une page commerciale en page qui repond a des vraies questions
- Les FAQ captent la longue traine et sont un boost SEO immediat
- Le title/meta sont optimises pour le CTR dans les SERP
- **Pont vers Dust** : "Un agent qui audite vos pages produit chaque mois, detecte les baisses de position, et genere des recommandations d'optimisation automatiquement."

---

## 3. Synthese : la montee en puissance

### Ce que ces demos prouvent

| Niveau | Ce qu'on fait | Outil | Valeur |
|---|---|---|---|
| **Niveau 1 : Le prompt** | Un humain lance un prompt, obtient un resultat | Copilot / ChatGPT | Gain de temps individuel |
| **Niveau 2 : Le template** | Des prompts standardises, partages en equipe | Copilot + library de prompts | Coherence de brand voice |
| **Niveau 3 : L'agent** | Un workflow automatise qui se declenche seul | **Dust** | Gain systemique, scalable |

### La proposition commerciale naturelle

```
"Aujourd'hui on vous a montre le Niveau 1.

Vous avez vu que ca marche, que c'est concret, que ca s'applique
a VOS produits, VOTRE ton, VOS enjeux.

Maintenant, imaginez que ca tourne TOUT SEUL.

Que chaque article publie genere automatiquement ses declinaisons.
Que chaque lundi votre equipe recoit son brief de performance.
Que chaque avis client a une reponse pre-redigee en 30 secondes.
Que votre calendrier editorial se genere et se distribue seul.

C'est le Niveau 3. C'est ce qu'on deploie avec Dust.
Et on commence par un audit de 2 semaines pour identifier
vos 3 workflows prioritaires.

On y va ?"
```

---

## 4. Checklist de preparation pour la demo

- [ ] Tester chaque prompt 3 fois, garder les meilleurs outputs
- [ ] Preparer des screenshots ou enregistrements en plan B
- [ ] Si possible, utiliser des VRAIS chiffres AXA Banque (demander au client en amont)
- [ ] Avoir Dust ouvert avec au moins 1 agent fonctionnel (brief-to-content ou repurposing)
- [ ] Preparer le referentiel brand voice dans un doc separe a montrer ("voici ce qu'on a injecte")
- [ ] Anticiper la question "et la confidentialite des donnees ?" (Dust = hebergement EU, conformite RGPD)
