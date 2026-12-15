import React, { useMemo, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatBRL, STITCH_IMAGES } from '../../data/initialData';
import { MenuCategoryId, MenuItem } from '../../types';
import { useModalFocusTrap } from '../ui/MotionPrimitives';
import { SmartImage } from '../ui/SmartImage';
import { AdminLayout } from './AdminLayout';

export const AdminInventory: React.FC = () => {
  const {
    menuItems,
    toggleMenuItemStatus,
    restockMenuItem,
    updateMenuItem,
    addMenuItem,
  } = useApp();

  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState('32,90');
  const [newStock, setNewStock] = useState('20');
  const [newCat, setNewCat] = useState<MenuCategoryId>('artesanais');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(showNewModal, modalRef, () => setShowNewModal(false));

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return menuItems;
    return menuItems.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.categoryLabel.toLowerCase().includes(q),
    );
  }, [menuItems, search]);

  const activeCount = menuItems.filter((i) => i.status !== 'paused').length;
  const lowCount = menuItems.filter((i) => i.status === 'low' || (i.stock > 0 && i.stock <= 5)).length;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2200);
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setEditPrice(item.price.toFixed(2).replace('.', ','));
    setEditStock(String(item.stock));
  };

  const saveEdit = (item: MenuItem) => {
    const parsedPrice = parseFloat(editPrice.replace(',', '.'));
    const parsedStock = parseInt(editStock, 10);
    const nextPrice = isNaN(parsedPrice) || parsedPrice <= 0 ? item.price : parsedPrice;
    const nextStock = isNaN(parsedStock) || parsedStock < 0 ? item.stock : parsedStock;
    const nextStatus =
      nextStock === 0 ? 'paused' : nextStock <= 5 ? 'low' : 'active';

    updateMenuItem(item.id, {
      price: nextPrice,
      stock: nextStock,
      status: nextStatus,
    });
    setEditingId(null);
    showToast(`${item.name} atualizado!`);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const price = parseFloat(newPrice.replace(',', '.')) || 29.9;
    const stock = Math.max(0, parseInt(newStock, 10) || 15);
    const catMap: Record<MenuCategoryId, string> = {
      hamburgueres: 'Hambúrgueres',
      artesanais: 'Artesanais',
      combos: 'Combos',
      porcoes: 'Porções',
      acai: 'Açaí',
    };

    addMenuItem({
      name: newName.trim(),
      description: newDesc.trim() || 'Preparado na brasa na hora.',
      price,
      category: newCat,
      categoryLabel: catMap[newCat],
      image: STITCH_IMAGES.duploBacon,
      stock,
      status: stock === 0 ? 'paused' : stock <= 5 ? 'low' : 'active',
    });

    setNewName('');
    setNewDesc('');
    setShowNewModal(false);
    showToast('Novo produto adicionado ao cardápio!');
  };

  return (
    <AdminLayout
      title="Estoque & Cardápio"
      searchPlaceholder="Buscar produto ou insumo..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <main className="p-4 lg:p-6 flex flex-col gap-6">
        {/* Top Summary & Alert */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-full bg-white border border-[#E5DDD5] font-label text-label-md text-[#1F1B17] tabular-nums">
              {activeCount} itens ativos
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E01E26]/10 border border-[#E01E26]/30 font-headline text-label-md text-[#1F1B17] tabular-nums">
              <span className="material-symbols-outlined text-[#E01E26] text-title-md" aria-hidden="true">
                warning
              </span>
              <span>
                {lowCount} {lowCount === 1 ? 'item acabando' : 'itens acabando'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="min-h-[44px] px-5 rounded-full bg-[#E01E26] text-white font-headline text-label-md flex items-center gap-2 sp-press"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Novo produto</span>
          </button>
        </div>

        {/* Product & Stock Table (scrollable horizontally on mobile) */}
        <section className="rounded-lg bg-white border border-[#E5DDD5] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-[#E5DDD5] bg-[#F7F3EE]">
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59]">Produto</th>
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59]">Categoria</th>
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59]">Preço</th>
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59]">Estoque</th>
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59]">Status</th>
                <th className="py-3 px-4 font-headline text-label-md text-[#645D59] text-right">
                  Ação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD5]">
              {filteredItems.map((item) => {
                const isEditing = editingId === item.id;
                const isPaused = item.status === 'paused';
                const isLow = item.status === 'low';

                return (
                  <tr
                    key={item.id}
                    className={`transition-colors duration-200 ${
                      isLow ? 'bg-[#FFCC00]/5' : 'hover:bg-[#F7F3EE]/60'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          className={`w-12 h-12 rounded-md object-cover shrink-0 transition-all duration-200 ${
                            isPaused ? 'grayscale opacity-60' : ''
                          }`}
                        />
                        <span className="font-headline text-title-md text-[#1F1B17]">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-body text-body-md text-[#645D59]">
                      {item.categoryLabel}
                    </td>

                    <td className="py-3 px-4">
                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`Preço de ${item.name}`}
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-24 min-h-[38px] rounded-md border border-[#E5DDD5] bg-[#F7F3EE] px-2 font-price text-body-md tabular-nums"
                        />
                      ) : (
                        <span className="font-price text-title-md text-[#1F1B17] tabular-nums">
                          {formatBRL(item.price)}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      {isEditing ? (
                        <input
                          type="number"
                          min={0}
                          aria-label={`Estoque de ${item.name}`}
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-20 min-h-[38px] rounded-md border border-[#E5DDD5] bg-[#F7F3EE] px-2 font-body text-body-md tabular-nums"
                        />
                      ) : (
                        <span
                          className={`text-body-md tabular-nums ${
                            isLow
                              ? 'font-headline text-[#E01E26]'
                              : isPaused
                                ? 'font-body text-[#645D59]'
                                : 'font-body text-[#1F1B17]'
                          }`}
                        >
                          {item.stock} un {isLow ? '(baixo)' : ''}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => {
                          toggleMenuItemStatus(item.id);
                          showToast(
                            isPaused
                              ? `${item.name} ativado na loja!`
                              : `${item.name} pausado (aparece como esgotado na loja).`,
                          );
                        }}
                        aria-label={`Alternar status de ${item.name}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm sp-press transition-all duration-200 ${
                          isPaused
                            ? 'bg-[#E01E26] text-white'
                            : isLow
                              ? 'bg-[#FFCC00]/30 text-[#1F1B17]'
                              : 'bg-[#22C55E]/20 text-[#1F1B17]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isPaused
                              ? 'bg-white'
                              : isLow
                                ? 'bg-[#E01E26]'
                                : 'bg-[#22C55E]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          {isPaused ? 'Pausado' : isLow ? 'Acabando' : 'Ativo'}
                        </span>
                      </button>
                    </td>

                    <td className="py-3 px-4 text-right">
                      {isEditing ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => saveEdit(item)}
                            className="px-3 py-1.5 min-h-[36px] rounded-full bg-[#22C55E] text-[#072B14] font-headline text-label-md sp-press"
                          >
                            Salvar
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 min-h-[36px] rounded-full border border-[#E5DDD5] font-label text-label-md sp-press"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          {isLow && (
                            <button
                              type="button"
                              onClick={() => {
                                restockMenuItem(item.id, 20);
                                showToast(`+20 unidades repostas em ${item.name}`);
                              }}
                              className="px-3 py-1.5 min-h-[36px] rounded-full border border-[#E5DDD5] font-label text-label-md text-[#1F1B17] hover:bg-[#F7F3EE] sp-press"
                            >
                              Repor
                            </button>
                          )}
                          {isPaused ? (
                            <button
                              type="button"
                              onClick={() => {
                                toggleMenuItemStatus(item.id);
                                showToast(`${item.name} reativado no cardápio!`);
                              }}
                              className="px-3 py-1.5 min-h-[36px] rounded-full border border-[#E5DDD5] font-label text-label-md text-[#1F1B17] hover:bg-[#F7F3EE] sp-press"
                            >
                              Ativar
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              className="px-3 py-1.5 min-h-[36px] rounded-full border border-[#E5DDD5] font-label text-label-md text-[#1F1B17] hover:bg-[#F7F3EE] sp-press"
                            >
                              Editar
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </main>

      {/* New Product Modal */}
      {showNewModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-sp-fade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNewModal(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-product-title"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="w-full max-w-md rounded-2xl bg-white border border-[#E5DDD5] p-6 flex flex-col gap-4 animate-sp-modal"
          >
            <div className="flex items-center justify-between">
              <h2 id="new-product-title" className="font-headline text-title-lg text-[#1F1B17]">
                Novo produto no cardápio
              </h2>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="Fechar modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F7F3EE] sp-press"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="np-name" className="font-label text-label-md text-[#645D59]">
                  Nome do produto
                </label>
                <input
                  id="np-name"
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex.: Braseiro Cheddar Melt"
                  className="w-full min-h-[44px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="np-desc" className="font-label text-label-md text-[#645D59]">
                  Descrição
                </label>
                <input
                  id="np-desc"
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Ingredientes principais..."
                  className="w-full min-h-[44px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="np-price" className="font-label text-label-md text-[#645D59]">
                    Preço (R$)
                  </label>
                  <input
                    id="np-price"
                    type="text"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full min-h-[44px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-price text-body-md tabular-nums"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="np-stock" className="font-label text-label-md text-[#645D59]">
                    Estoque inicial
                  </label>
                  <input
                    id="np-stock"
                    type="number"
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="w-full min-h-[44px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md tabular-nums"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="np-cat" className="font-label text-label-md text-[#645D59]">
                  Categoria
                </label>
                <select
                  id="np-cat"
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as MenuCategoryId)}
                  className="w-full min-h-[44px] rounded-md bg-[#F7F3EE] border border-[#E5DDD5] px-3 font-body text-body-md"
                >
                  <option value="artesanais">Artesanais</option>
                  <option value="hamburgueres">Hambúrgueres</option>
                  <option value="combos">Combos</option>
                  <option value="porcoes">Porções</option>
                  <option value="acai">Açaí</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="min-h-[44px] px-4 rounded-full border border-[#E5DDD5] font-label text-label-md sp-press"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 rounded-full bg-[#E01E26] text-white font-headline text-label-md sp-press"
                >
                  Salvar produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 px-4 py-3 rounded-full bg-[#1F1B17] text-white font-label text-label-md shadow-lg flex items-center gap-2 transition-all duration-200 ${
          toastMsg
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-[#22C55E]" aria-hidden="true">
          check_circle
        </span>
        <span>{toastMsg || 'Atualizado'}</span>
      </div>
    </AdminLayout>
  );
};
