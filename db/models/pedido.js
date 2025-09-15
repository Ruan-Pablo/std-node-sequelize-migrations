module.exports = (sequelize, DataTypes) => {
  const Pedido = sequelize.define(
    'Pedido',
    {
      total: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
    },
    { tableName: 'pedidos', timestamps: true }
  );

  Pedido.associate = models => {
    Pedido.belongsTo(models.Cliente, {
      foreignKey: 'clienteId',
      as: 'cliente'
    });
    Pedido.belongsToMany(models.Produto, {
      through: 'pedido_produtos',
      foreignKey: 'pedidoId',
      as: 'produtos'
    });
  };

  return Pedido;
};
