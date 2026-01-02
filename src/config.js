module.exports = {
  PORT: process.env.PORT || 3220,
  ALLOWED_APPS: ['academico', 'inventario', 'pos'],
  EVENTS: [
    'cash-collected-create',
    'cash-collected-confirmed',
    'stock-updated',
  ]
};
