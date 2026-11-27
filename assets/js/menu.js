/* ===== Menu structure — AgroPanel ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Gestão Agrícola',
      items: [
        { label: 'Talhões', icon: 'map-pin', href: 'talhoes.html' },
        { label: 'Culturas', icon: 'leaf', href: 'culturas.html' },
        { label: 'Colheitas', icon: 'wheat', href: 'colheitas.html' },
        { label: 'Rebanho', icon: 'cow', href: 'rebanho.html' },
        { label: 'Insumos', icon: 'warehouse', href: 'insumos.html' },
      ],
    },
    {
      title: 'Financeiro',
      items: [
        {
          label: 'Financeiro',
          icon: 'dollar',
          children: [
            { label: 'Faturas', icon: 'dollar', href: 'invoice.html' },
            { label: 'Cobrança', icon: 'tag', href: 'billing.html' },
          ],
        },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
