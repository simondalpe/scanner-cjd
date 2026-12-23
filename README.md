# Scanner CJD

Lecteur de codes en continu (caméra en direct) pour Arsenal CJD.

- Ouvrir la page dans Safari sur l'iPhone, toucher « Démarrer la caméra », puis promener la caméra devant les étiquettes : chaque code lu fait un bip et s'ajoute à la liste.
- « Envoyer au panier » ouvre Arsenal avec les codes lus (adresse `#scan-…`), qui les met au panier de transfert.
- Plan B : « Copier », puis coller dans Arsenal (Scanner > Coller des codes copiés dans Scanner CJD).
- La page ne contient aucune donnée d'inventaire : elle lit seulement les codes.

Lecteur : zxing-wasm 2.2.4 (licence dans LICENSE-zxing-wasm.txt).

## Page de démarrage `ouvrir.html` (position du cellulaire)

L'app Claude refuse la position aux pages d'artifact. L'icône Arsenal peut donc ouvrir `ouvrir.html` dans Safari : la page lit le GPS (6 s au plus), puis affiche le bouton « Ouvrir Arsenal » (iOS exige un toucher pour passer à l'app Claude) qui porte `#gps-<lat×1e6>-<lon×1e6>-<précision m>-<heure s>` (« n » = négatif). Sans position, Arsenal s'ouvre quand même. `?d=essai` ouvre la copie d'essai. DÉSACTIVÉE (Simon, 2026-12-20 : trop gênant) : l'icône officielle ouvre Arsenal directement ; la page reste pour une version hébergée future.

## Rappel de 5 h `arsenal/rappel-inspection.ics`

Événement de calendrier « Inspection avant départ », à 5 h (heure de Montréal) chaque jour ouvré de la CCQ, du 11 janvier 2027 au 22 décembre 2028. Ouvrir https://simondalpe.github.io/scanner-cjd/arsenal/rappel-inspection.ics dans Safari sur l'iPhone, puis toucher « Ajouter ». Arsenal ne peut pas envoyer d'avis quand il est fermé : c'est le Calendrier de l'iPhone qui avertit. À refaire avec les dates de 2029 et plus quand la CCQ les publie.
