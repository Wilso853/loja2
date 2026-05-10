LOJA DIGITAL - FIREBASE REAL

1. No Firebase Console, ativa:
   - Authentication > Sign-in method > Email/Password
   - Firestore Database
   - Storage

2. Adiciona um app Web no Firebase:
   Project settings > General > Your apps > Web app
   Copia os dados para public/firebase-config.js

3. Primeiro admin:
   - Cria conta normal pelo login.html
   - Firestore > users > documento do teu usuário
   - muda role de "client" para "admin"

4. Publicar:
   firebase deploy --only hosting --project lucifer-e83b3
