# Le Compagnon du MJ

Assistant numérique en français pour maîtres du jeu : campagnes, one-shots originaux, cartes, dialogues, voix enregistrées et aides de jeu.

## Utilisation

- Ouvrir le site GitHub Pages du dépôt. Aucune connexion requise.
- Les campagnes et préférences sont enregistrées localement. Les sauvegardes JSON permettent le transfert d'un appareil à l'autre.
- Dans Documents, consulter les liens officiels CO-DRS ou importer des PDF et archives ZIP de PDF. Les fichiers privés et leurs textes sont traités localement. Les fichiers privés sont stockés dans IndexedDB sur l'appareil, jamais ajoutés au dépôt. Conserver les originaux et réimporter les PDF si le stockage du navigateur est effacé.
- Le menu CO-DRS indexe les titres et liens des références publiques COF V1 (règles, voies, capacités, bestiaire et équipement). Les favoris sont propres à la campagne active. Les fiches de créatures préparées à partir de cet index doivent être complétées d’après la source avant un combat.
- Documents recense aussi les écrans du MJ, les fiches de personnages et les cartes communautaires, avec filtre par univers. Les liens ne garantissent pas la disponibilité permanente de chaque fichier. Le téléchargement PowerShell récupère les originaux directement auprès de CO-DRS, pour un usage privé.
- Les documents CO-DRS restent la propriété de leurs auteurs respectifs ; ce dépôt contient uniquement les métadonnées et les liens publics vers les sources. Aucune copie des PDF personnels, de leur texte ou de leurs pages n'est publiée.
- Les contenus de jeu originaux sont distincts des ouvrages de référence. Les voix enregistrées correspondent aux phrases prédéfinies ; les autres textes utilisent les voix proposées par le navigateur. Les PDF privés ne sont lus qu’avec les voix françaises locales de l’appareil.

## Bibliothèque AideDD (V14)
- Références françaises issues des listes et filtres publics d'AideDD : D&D 2014 (5.0), D&D 2024 (5.5) et aides communes.
- Les favoris et brouillons de monstres sont réservés aux campagnes D&D de l'édition correspondante. Le mode combat du Compagnon reste un outil de suivi générique, pas un moteur complet des règles D&D.
- Les cartes et PDF restent chez leurs auteurs ; le fichier de commandes télécharge les fichiers publics sur l'ordinateur de l'utilisateur. Aucun ouvrage, texte de règles complet ou illustration AideDD n'est recopié dans le dépôt.
- Vérifier les règles et la disponibilité sur https://www.aidedd.org/ ; les liens sources peuvent changer.

## Publication

Dans Settings > Pages, choisir Deploy from a branch, branche main et dossier / (root), puis Save.

Le lecteur PDF utilise PDF.js (Mozilla), version 5.6.205, sous licence Apache-2.0. Les licences des polices sont incluses dans `vendor/pdfjs/standard_fonts`.
