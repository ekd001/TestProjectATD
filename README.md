# 🚀 TEST PROJECTS

Ce dépôt regroupe **4 projets** réalisés avec différentes technologies modernes :  
- **Angular** (Frontend – To Do List)  
- **Next.js** (Frontend – Quiz)  
- **Odoo** (ERP – Gestion des Produits)  
- **Django** (Backend – API To Do List)  

---

## 📌 1. Angular – To Do List
### 🎯 Description
Application Angular permettant de gérer une liste de tâches avec une interface intuitive.

### ⚙️ Fonctionnalités
- ✅ Ajouter une tâche avec titre + description  
- ✏️ Modifier une tâche  
- ❌ Supprimer une tâche  
- 🔎 Rechercher/filtrer des tâches  
- 📱 Interface responsive  

### ▶️ Lancer le projet
```bash
cd angular-todo
npm install
ng serve
```
### Accéder à : http://localhost:4200


## 📌 2. Next.js – Quiz App
### 🎯 Description
Application web Next.js qui propose un quiz simple sur les bases de l’informatique.

### ⚙️ Fonctionnalités

- 📄 Affichage des questions une par une
- ✅ Sélection de la bonne réponse (QCM)
- 🏆 Calcul du score final
- 🔄 Navigation fluide grâce à Next.js

## ▶️ Lancer le projet
```bash
cd quiz-app
npm install
npm run dev
```
### Accéder à : http://localhost:3000


## 📌 3. Odoo – Gestion des Produits

### 🎯 Description
Module Odoo personnalisé permettant de gérer un catalogue de produits avec un CRUD simple (ajout, modification, suppression).

### ⚙️ Fonctionnalités
- ➕ Ajouter un produit (Nom, Prix, Stock)  
- 🔢 Calcul automatique de la valeur du stock (`prix × stock`)  
- 📋 Affichage en **liste** et en **formulaire**  
- 📂 Menu dédié **Gestion Produits** dans Odoo  

### ▶️ Lancer le projet
1. Copier le module `product_manager` dans le dossier `custom_addons/` d’Odoo.  
2. Créer ou éditer le fichier de configuration `odoo.conf` avec le chemin vers `custom_addons` :  
```bash
cd ~/odoo-dev/odoo
./odoo-bin -c ../odoo.conf -d test_db -u product_manager
```
### Accéder à : http://localhost:8069


# 📌 3.Django – Backend pour la To Do List

### 🎯 Description
API backend Django qui gère les tâches de la To Do List Angular.


### ⚙️ Fonctionnalités
- API REST avec Django Rest Framework (DRF)
- Endpoints CRUD :
    - GET /tasks/ → liste des tâches
    - POST /tasks/ → ajouter une tâche
    - PUT /tasks/{id}/ → modifier une tâche
    - DELETE /tasks/{id}/ → supprimer une tâche
- Base de données SQLite

### ▶️ Lancer le projet
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```