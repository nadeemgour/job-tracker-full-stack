require('dotenv').config();
const sequelize = require('./src/config/sequelize');
const app = require('./src/app');
const cleanupExpiredTokens = require('./src/utils/cleanup-expired-tokens');
 
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();

        console.log('Database connected successfully');

        await cleanupExpiredTokens();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error);
    }
};

startServer();