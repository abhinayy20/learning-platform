const admin = require('firebase-admin');
const path = require('path');

let credentialObj;
if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON_BASE64) {
  const decoded = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_JSON_BASE64, 'base64').toString('utf8');
  credentialObj = JSON.parse(decoded);
} else if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  credentialObj = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} else {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './config/firebase-service-account.json';
  const serviceAccount = require(path.resolve(serviceAccountPath));
  credentialObj = serviceAccount;
}
let db;
try {
  admin.initializeApp({
    credential: admin.credential.cert(credentialObj),
    databaseURL: process.env.FIREBASE_DATABASE_URL || "https://your-project-default-rtdb.firebaseio.com/"
  });
  db = admin.database();
} catch (e) {
  const createInMemoryDb = () => {
    const store = {};
    const ref = (path) => {
      const parts = path.split('/').filter(Boolean);
      let node = store;
      for (const p of parts) {
        if (!node[p]) node[p] = {};
        node = node[p];
      }
      return {
        once: async () => ({ val: () => node }),
        child: (key) => ({
          set: async (value) => { node[key] = value; }
        })
      };
    };
    return { ref };
  };
  db = createInMemoryDb();
}

module.exports = { admin, db };
