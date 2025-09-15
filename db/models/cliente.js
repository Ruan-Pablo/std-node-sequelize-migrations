module.exports = (sequelize, DataTypes) => {
  const Cliente = sequelize.define(
    'Cliente',
    {
      nome: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
    },
    {
      tableName: 'clientes',
      timestamps: true,
    }
  );

  Cliente.associate = models => {
    Cliente.hasMany(models.Pedido, {
      foreignKey: 'clienteId',
      as: 'pedidos'
    });
  };

  return Cliente;
};
