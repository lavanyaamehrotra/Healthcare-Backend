const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || '';

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});

const User = require('./user')(sequelize);
const Patient = require('./patient')(sequelize);
const Doctor = require('./doctor')(sequelize);
const Mapping = require('./mapping')(sequelize);

// Associations
User.hasMany(Patient, { foreignKey: 'createdById' });
Patient.belongsTo(User, { foreignKey: 'createdById', as: 'createdBy' });

User.hasMany(Doctor, { foreignKey: 'createdById' });
Doctor.belongsTo(User, { foreignKey: 'createdById', as: 'createdBy' });

Patient.belongsToMany(Doctor, { through: Mapping, foreignKey: 'patientId', otherKey: 'doctorId' });
Doctor.belongsToMany(Patient, { through: Mapping, foreignKey: 'doctorId', otherKey: 'patientId' });

Mapping.belongsTo(User, { foreignKey: 'addedById', as: 'addedBy' });
User.hasMany(Mapping, { foreignKey: 'addedById' });

module.exports = {
  sequelize,
  User,
  Patient,
  Doctor,
  Mapping
};
