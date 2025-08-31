const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Patient = sequelize.define('Patient', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    age: { type: DataTypes.INTEGER, allowNull: false },
    gender: { type: DataTypes.ENUM('M','F','O'), allowNull: false },
    address: { type: DataTypes.TEXT, allowNull: true },
  }, {
    tableName: 'patients',
    timestamps: true,
  });
  return Patient;
};
