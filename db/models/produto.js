module.exports = (sequelize, DataTypes) => {
  const Produto = sequelize.define(
    'Produto',
    {
      nome: { type: DataTypes.STRING, allowNull: false },
      preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
    },
    { tableName: 'produtos', timestamps: true }
  );

  Produto.associate = models => {
    Produto.belongsToMany(models.Pedido, {
      through: 'pedido_produtos',
      foreignKey: 'produtoId',
      as: 'pedidos'
    });
  };

  return Produto;
};
