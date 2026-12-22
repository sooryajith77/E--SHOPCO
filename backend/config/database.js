





// // // const { Sequelize } = require('sequelize');
// // // require('dotenv').config();

// // // const sequelize = new Sequelize(
// // //   process.env.DB_NAME,
// // //   process.env.DB_USER,
// // //   process.env.DB_PASSWORD,
// // //   {
// // //     host: process.env.DB_HOST,
// // //     port: process.env.DB_PORT || 5432,
// // //     dialect: 'postgres',
// // //     logging: false,
// // //     pool: {
// // //       max: 5,
// // //       min: 0,
// // //       acquire: 30000,
// // //       idle: 10000
// // //     }
// // //   }
// // // );

// // // module.exports = sequelize;




// // const { Sequelize } = require('sequelize');
// // require('dotenv').config();

// // const sequelize = new Sequelize(process.env.DATABASE_URL, {
// //   dialect: 'postgres',
// //   logging: false,
// //   dialectOptions: {
// //     ssl: {
// //       require: true,
// //       rejectUnauthorized: false,
// //     },
// //   },
// //   pool: {
// //     max: 5,
// //     min: 0,
// //     acquire: 30000,
// //     idle: 10000,
// //   },
// // });

// // module.exports = sequelize;




// const dns = require('dns');
// dns.setDefaultResultOrder('ipv4first');

// const { Sequelize } = require('sequelize');
// require('dotenv').config();

// const sequelize = new Sequelize(
//   process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL,
//   {
//     dialect: 'postgres',
//     logging: false,
//     dialectOptions: {
//       ssl: {
//         require: true,
//         rejectUnauthorized: false,
//       },
//     },
//     pool: {
//       max: 2,
//       min: 0,
//       acquire: 30000,
//       idle: 10000,
//     },
//   }
// );

// module.exports = sequelize;

const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const { Sequelize } = require('sequelize');

if (process.env.NODE_ENV !== 'production') {
  const dotenv = require('dotenv');
  dotenv.config();
  try { dotenv.config({ path: '.env.local' }); } catch {}
}

const connectionUrl =
  process.env.DATABASE_URL_POOLED ||
  process.env.DATABASE_URL;

if (!connectionUrl) {
  throw new Error('No DATABASE_URL or DATABASE_URL_POOLED found in env');
}

const sequelize = new Sequelize(connectionUrl, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  pool: {
    max: 2,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

module.exports = sequelize;