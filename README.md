// banana
# Créer un dossier et se placer dedans
```bash
mkdir mon-projet-ts-express

cd mon-projet-ts-express
```
# Initialiser le projet Node.js
```bash
npm init -y
```
Express 
```bash
npm install express@5
```
# TypeScript

 TypeScript (version 5 : ts-jest n'accepte pas encore TypeScript 7) (selon claude. (enlevez le @5 pour avoir la derniere version du typescript))
```bash
npm install --save-dev typescript@5 @types/node @types/express tsx
```
#  configurer typescript Générer le fichier tsconfig.json

```bash
npx tsc --init
```
 tsc --init active "verbatimModuleSyntax": true : npm run build échoue (erreur TS1295). Le passer à false dans tsconfig.json.

# installer jest pour les tests

```bash
npm install --save-dev jest@30 ts-jest ts-node @jest/globals supertest@7 @types/supertest
```

# Qualité du code 
```bash
npm install --save-dev eslint@9 @eslint/js@9 globals@16 eslint-config-prettier@10
``` 

```bash
npm install --save-dev --save-exact prettier@3
```



# 🔧 remplacer le contenu de tsconfig.json par :
```json
{
  "compilerOptions": {
    "target": "ES2022",               // version de JS générée
    "module": "nodenext",             // modules adaptés à Node
    "moduleResolution": "nodenext",   // résolution des imports comme Node
    "rootDir": "src",                 // code source TypeScript
    "outDir": "dist",                 // JavaScript compilé (npm run build)
    "esModuleInterop": true,          // permet import express from 'express'
    "strict": true                    // vérifications de typage strictes
  },
  "include": ["src/**/*.ts"]          // seuls les fichiers de src sont compilés
}
```

# creer index.ts et app.ts
```bash
touch src/index.ts
touch src/app.ts
```

` a mettre dans src app `
```ts
// src/app.ts

import express from 'express';
 
const app = express();
 
app.use(express.json());
 
//contenu d'exemple
app.get('/', (_req, res) => {
  res.send('Hello TypeScript + Express!');
});
 
app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

// Nouvelles routes ici

export default app;
```


`src/index.ts` : le démarrage du serveur.
 
```ts
import app from './app';
 
const port = 3000;
 
app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
```



# ajouter le fichier jest.config.ts

```ts
export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  // on exclut le point d'entrée (app.listen) non testé
  collectCoverageFrom: ['src/**/*.ts', '!src/index.ts'],
  // seuil minimum de coverage 70%
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};
```

# faire un fichier test

`tests/app.test.ts` :
 
```ts
import { test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app';
 
test('GET / répond 200', async () => {
  const res = await request(app).get('/').expect(200);
  expect(res.text).toBe('Hello TypeScript + Express!');
});
 
test('GET /health répond 200 et ok', async () => {
  const res = await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200);
  expect(res.body).toEqual({ ok: true });
});
 
```


# ajouter dans package.json

```json
"scripts": {
  "build": "tsc",
  "start": "node dist/index.js",
  "dev": "tsx watch src/index.ts",
  "test": "jest",
  "test:coverage": "jest --coverage",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier . --write",
  "format:check": "prettier . --check",
  "check": "npm run lint && npm run format:check && npm test"
}
```


# configurer eslint
```js
//créer eslint.config.mjs
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['coverage/**', 'dist/**'] },
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
    rules: {
        'prefer-const': 'error',
        eqeqeq: ['error', 'always'],
        'no-unused-vars': ['error',
            { argsIgnorePattern: '^_' }],
        },
    },
    {
        files: ['**/*.test.ts'],
        languageOptions: { globals: globals.jest },
    },
    prettier,
];
```

`.prettierrc.json` :

```json
{
  "singleQuote": true,
  "semi": true,
  "tabWidth": 2
}
```

`.prettierignore` :
 
```text
node_modules/
coverage/
dist/
README.md
```


## 8. Lancer et vérifier
 
```bash
npm run dev            # développement, rechargement automatique (Ctrl+C pour arrêter)
npm run build          # compile vers dist/
npm start              # lance le code compilé
npm run format         # met le code en forme
npm run check          # lint + format + tests
npm run test:coverage  # couverture (seuil : 70 %)
```


## 9. Mettre le projet sur Git et GitHub
 
# commandes de base
git init 	Initialise un nouveau dépôt Git local
git clone <url> 	Clone un dépôt distant sur ta machine
git add <fichier> 	Ajoute un fichier à l’index (staging area)
git commit -m "message" 	Enregistre les modifications avec un message
git push origin <branche> 	Envoie les commits vers le dépôt distant
git pull origin <branche> 	Récupère les modifications du dépôt distant
# branches
git branch 	Liste les branches locales
git branch <nom> 	Crée une nouvelle branche
git checkout <nom> 	Bascule vers une branche existante
git switch <nom> 	Alternative moderne à checkout pour changer de branche
git checkout -b <nom> 	Crée et bascule vers une nouvelle branche
git merge <branche> 	Fusionne une branche dans la branche courante
git branch -d <nom> 	Supprime une branche locale (si fusionnée)
git push origin <branche> 	Pousse une branche vers le dépôt distant
git pull origin <branche> 	Récupère les modifications du dépôt distant

`.gitignore` :
 
```text
node_modules/
dist/
logs/
coverage/
```
 
> Ne pas ignorer `package-lock.json` : il fixe les versions installées et doit être versionné.
 
Créer un dépôt **vide** sur GitHub, puis :
 
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <url_du_depot>
git push -u origin main
```

 
Inviter les membres du groupe : **Settings → Collaborators**.




| Préfixe     | Usage                            | Exemple                 |
| ----------- | -------------------------------- | ----------------------- |
| `feature/`  | Nouvelle fonctionnalité          | `feature/user-login`    |
| `fix/`      | Correction de bug                | `fix/cart-total`        |
| `hotfix/`   | Correction urgente en production | `hotfix/login-500`      |
| `chore/`    | Outillage, dépendances           | `chore/setup-jest`      |
| `docs/`     | Documentation                    | `docs/api-readme`       |
| `refactor/` | Restructuration                  | `refactor/order-service` |
| `test/`     | Tests                            | `test/user-service`     |


```bash
git checkout -b feature/ma-route
# modifier le code et ajouter un test
npm run format
npm run check
git diff
git add .
git commit -m "feat: ajoute la route /ma-route"
git push -u origin feature/ma-route
git branch -m feature/1-example-item # renomer la branche
git push -u origin feature/1-example-item # push la branche
```



Sur GitHub :
 
1. **Compare & pull request** (`base: main` ← `compare: feature/ma-route`), titre et description.
2. Ajouter un reviewer, puis **Create pull request**.
3. Le reviewer lit **Files changed**, commente, puis **Approve**.
4. **Merge pull request → Confirm merge → Delete branch**.
 
Ensuite, chez tout le monde :
 
```bash
git checkout main
git pull
npm install
```
 
Puis, chez l'auteur de la PR : `git branch -d feature/ma-route`.
 
### Résoudre un conflit
 
Depuis sa branche : `git pull origin main`. En cas de conflit, ouvrir le fichier dans VS Code, choisir **Current**, **Incoming** ou **Both**, vérifier qu'il ne reste aucun marqueur `<<<<<<<`, `=======`, `>>>>>>>`, puis :
 
```bash
npm run check
git add <fichier>
git commit -m "merge: résout le conflit avec main"
git push
```
 
## 11. Revenir en arrière
 
```bash
git log --oneline          # trouver l'identifiant du commit
git revert <id_du_commit>  # annule sans réécrire l'historique (recommandé)
git push
git reflog                 # retrouver un commit après un reset
```
 
> `git reset --hard <id>` supprime les changements locaux. Sur une branche partagée, éviter de réécrire l'historique ; si c'est indispensable : `git push --force-with-lease`.
 
## Architecture finale
 
```text
mon-projet-ts-express/
├── src/
│   ├── app.ts
│   └── index.ts
├── tests/
│   └── app.test.ts
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── eslint.config.mjs
├── jest.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

# Faire la pipeline github action

- new project
-kanban
-create
-add item to backlog
-le bouger et créer une branche ou en attacher une
-allez dans action, créer un workflow, commit le yml

-proteger ses branches a un moment qqpart dans settings 
