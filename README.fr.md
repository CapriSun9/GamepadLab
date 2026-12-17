# Gamepad Lab

[English](README.md) · [Application complète](https://gamepad-lab.web.app/)

Cette bibliothèque extrait les mesures de Gamepad Lab. La démo fonctionne localement, sans compte ni télémétrie.

## Tester une manette

Télécharge et décompresse le dépôt. Dans son dossier, lance `python3 -m http.server 8080 --bind 127.0.0.1` puis ouvre [la démo](http://127.0.0.1:8080/). Le bouton FR permet de changer de langue.

1. Appuie sur un bouton. La démo sélectionne la première manette reconnue avec une disposition standard et quatre axes.
2. Relâche les sticks, clique sur **Mesurer la dérive** et attends deux secondes sans toucher la manette.
3. Fais tourner chaque stick contre le bord jusqu’à 100 % de couverture. Appuie sur chaque bouton puis relâche-le pour obtenir ✓.
4. Note les résultats et clique sur **Effacer** avant de recommencer dans les mêmes conditions.

Le décalage mesure la distance entre le centre théorique et la position moyenne au repos. Une zone morte peut masquer une dérive. La circularité utilise le rayon maximal dans chacun des 36 secteurs de 10°. L’erreur indique l’écart absolu moyen au rayon idéal en pourcentage. Une mesure isolée ne suffit pas à diagnostiquer une panne.

## Développer

Importe les fonctions depuis index.js. [Exemple et API](README.md#use-the-library). Lance `npm test` avec Node 22 ou 24. Pour [signaler un problème](https://github.com/CapriSun9/GamepadLab/issues), précise le modèle, la connexion, le système, le navigateur, les étapes et les résultats attendus et observés. Retire les numéros de série et données personnelles.

Licence MIT © CapriSun9
