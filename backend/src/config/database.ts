import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('todo_db', 'user', 'password', {
    host: 'db',
    dialect: 'mysql',
    port: 3306,
});

const connectDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection to the database has been established successfully.');
        await sequelize.sync();
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

export { sequelize, connectDatabase };