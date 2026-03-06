// Configuración de Firebase para Store de x7sebaspanel
(function () {
  // Configuración del proyecto Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyDoMnlTZVdd9ulkZlGjGUwXzKtmlnUCfXc",
    authDomain: "x7sebaspanel.firebaseapp.com",
    projectId: "x7sebaspanel",
    storageBucket: "x7sebaspanel.firebasestorage.app",
    messagingSenderId: "11380640205",
    appId: "1:11380640205:web:bb007307f7c4c2411b5c84"
  };

  // Inicializar Firebase solo si no está inicializado
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  // Inicializar Firestore
  window.db = firebase.firestore();

  // Habilitar persistencia offline
  window.db.enablePersistence({ synchronizeTabs: true })
    .catch(function(err) {
      if (err.code === 'failed-precondition') {
        console.warn('Persistencia: múltiples pestañas abiertas');
      } else if (err.code === 'unimplemented') {
        console.warn('Persistencia: navegador no soportado');
      }
    });

  console.log('Firebase y Firestore inicializados correctamente');
})();
