const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Mapping = sequelize.define('Mapping', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  }, {
    tableName: 'mappings',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['patientId','doctorId'] }
    ]
  });
  return Mapping;
};
