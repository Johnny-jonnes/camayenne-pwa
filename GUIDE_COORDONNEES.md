# Guide de collecte des coordonnées GPS - Camayenne

## Méthode 1 : Application smartphone

### Sur Android
1. Ouvrir Google Maps
2. Appuyer longuement sur le lieu exact
3. Les coordonnées apparaissent en haut
4. Appuyer pour copier

### Sur iPhone
1. Ouvrir Plans Apple
2. Appuyer longuement sur le lieu
3. Glisser vers le haut pour voir les coordonnées

---

## Méthode 2 : Google Maps sur ordinateur

1. Aller sur https://maps.google.com
2. Naviguer jusqu'à Camayenne, Conakry
3. Clic droit sur le point précis
4. Cliquer sur les coordonnées pour copier

---

## Points à collecter

### Polygone (4 coins minimum)
- [ ] Coin Sud-Ouest de Camayenne
- [ ] Coin Sud-Est de Camayenne
- [ ] Coin Nord-Est de Camayenne
- [ ] Coin Nord-Ouest de Camayenne

### Repères majeurs
- [ ] Hôpital Donka (entrée principale)
- [ ] Université Gamal Abdel Nasser
- [ ] Mosquée Fayçal
- [ ] Marché de Dixinn
- [ ] Stade 28 Septembre
- [ ] Pont 8 Novembre

### Lieux essentiels - Santé
- [ ] CHU Donka
- [ ] Centre de Santé Camayenne
- [ ] Pharmacies principales

### Lieux essentiels - Sécurité
- [ ] Commissariat Dixinn
- [ ] Gendarmerie
- [ ] Protection civile

### Lieux essentiels - Administration
- [ ] Mairie de Dixinn
- [ ] État civil

### Lieux essentiels - Transport
- [ ] Gare routière principale
- [ ] Arrêts de bus majeurs
- [ ] Stations de taxi

---

## Format des coordonnées
Latitude : 9.XXXXX (nombre positif pour Conakry)
Longitude : -13.XXXXX (nombre négatif pour Conakry)

## Exemple
Hôpital Donka : 9.5352, -13.6768

Dans le code JavaScript :
```javascript
coords: { lat: 9.5352, lng: -13.6768 }

---

## ÉTAPE 4 : Test sur smartphone Android

### 📁 Fichier : `GUIDE_TEST.md`

```markdown
# Guide de test - PWA Camayenne

## Prérequis

- Smartphone Android (version 5.0+)
- Chrome ou Firefox
- Connexion internet (pour le premier chargement)
- GPS activé

---

## Test 1 : Installation PWA

1. Ouvrir Chrome sur Android
2. Aller sur l'URL de l'application
3. Attendre le message "Ajouter à l'écran d'accueil"
4. OU : Menu (⋮) → "Installer l'application"
5. Vérifier que l'icône apparaît sur l'écran d'accueil

**✅ Succès si :** L'application s'ouvre en plein écran sans barre d'adresse

---

## Test 2 : Géolocalisation

1. Ouvrir l'application
2. Autoriser l'accès à la position
3. Attendre l'affichage de l'adresse

**✅ Succès si :** 
- Message "Tu es à Camayenne, près de..." s'affiche
- OU "Tu n'es pas dans le quartier Camayenne" si hors zone

---

## Test 3 : Partage WhatsApp

1. Sur l'écran d'accueil, appuyer "Partager mon adresse"
2. Choisir "WhatsApp"
3. Sélectionner un contact
4. Envoyer

**✅ Succès si :** Le message contient l'adresse + lien Google Maps

---

## Test 4 : Carte

1. Appuyer sur "Voir sur la carte"
2. Vérifier l'affichage de :
   - Position utilisateur (point rouge)
   - Polygone Camayenne (bordure rouge)
   - Repères (icônes)

**✅ Succès si :** 
- La carte s'affiche
- Zoom limité à la zone Camayenne

---

## Test 5 : Lieux essentiels

1. Aller sur l'onglet "Lieux"
2. Filtrer par catégorie
3. Vérifier les distances
4. Appuyer "S'y rendre"

**✅ Succès si :** Google Maps s'ouvre avec l'itinéraire

---

## Test 6 : Mode hors connexion

1. Activer le mode avion
2. Fermer complètement l'application
3. Réouvrir l'application

**✅ Succès si :**
- L'application s'ouvre
- Dernière position affichée
- Carte partiellement visible (tuiles en cache)
- Bannière "Mode hors connexion" visible

---

## Test 7 : Performance

1. Vider le cache du navigateur
2. Ouvrir l'application
3. Chronométrer le chargement

**✅ Succès si :** Chargement < 3 secondes sur 3G

---

## Grille de validation

| Test | Résultat | Notes |
|------|----------|-------|
| Installation PWA | ⬜ | |
| Géolocalisation | ⬜ | |
| Partage WhatsApp | ⬜ | |
| Carte | ⬜ | |
| Lieux essentiels | ⬜ | |
| Mode hors connexion | ⬜ | |
| Performance | ⬜ | |

---

## Problèmes courants

### GPS ne fonctionne pas
- Vérifier que le GPS est activé
- Vérifier les permissions de l'application
- Aller en extérieur

### Carte ne s'affiche pas
- Vérifier la connexion internet
- Rafraîchir la page

### Position incorrecte
- Attendre 10 secondes pour meilleure précision
- Vérifier que le GPS haute précision est activé