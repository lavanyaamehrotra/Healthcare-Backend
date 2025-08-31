const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Doctor = sequelize.define('Doctor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    specialization: { type: DataTypes.STRING, allowNull: false },
    yearsOfExperience: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: true },
  }, {
    tableName: 'doctors',
    timestamps: true,
  });
  return Doctor;
};
