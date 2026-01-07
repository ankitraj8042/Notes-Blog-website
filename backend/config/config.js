// Configuration settings for the API
module.exports = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
  JWT_EXPIRES_IN: '24h',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb+srv://ankitrajj23_db_user:1234567890aA@assignment3.xbvpvmm.mongodb.net/notesapp?retryWrites=true&w=majority&appName=assignment3'
};
