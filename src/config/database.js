import Sequelize from 'sequelize';
import pg from 'pg';

const useUrl = Boolean(process.env.DATABASE_URL);






const sequelize = useUrl
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      process.env.DB_NAME || 'proyectos',
      process.env.DB_USER || 'postgres',
      process.env.DB_PASSWORD || '4510',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        dialect: 'postgres',
        dialectModule: pg,
        logging: false,
      }
    );

export default sequelize;