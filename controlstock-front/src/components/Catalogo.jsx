import axios from "axios";
import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { Plus, Edit2, Trash2, AlertCircle, X, Search, PackageOpen, Minus } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const EMPTY_FORM = {
  name: "",
  precio: "",
  cantidad_stock: "",
  sku: "",
  descripcion: "",
  categoria: "",
  stock_minimo: "5",
};

export const Catalogo = () => {
  const [productos, setProductos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [busqueda, setBusqueda] = useState("");
  const [barcodeBuffer, setBarcodeBuffer] = useState("");

  // Ref for the timeout to clear barcode buffer
  const barcodeTimeoutRef = useRef(null);

  const isEditing = editandoId !== null;

  const fetchProductos = async () => {
    try {
      const response = await axios.get(`${API_URL}/productos`);
      setProductos(response.data);
    } catch (error) {
      console.error("Error fetching productos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que querés eliminar este producto?")) return;
    try {
      await axios.delete(`${API_URL}/productos/${id}`);
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error deleting producto:", error);
    }
  };

  const handleOpenModal = useCallback((producto = null, prefilledSku = "") => {
    if (producto) {
      setEditandoId(producto.id);
      setFormData(producto);
    } else {
      setEditandoId(null);
      setFormData({ ...EMPTY_FORM, sku: prefilledSku });
    }
    setMostrarModal(true);
  }, []);

  const handleCloseModal = () => {
    setMostrarModal(false);
    setEditandoId(null);
    setFormData(EMPTY_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const response = await axios.put(`${API_URL}/productos/${editandoId}`, formData);
        setProductos((prev) => prev.map((p) => (p.id === editandoId ? response.data : p)));
      } else {
        const response = await axios.post(`${API_URL}/productos`, formData);
        setProductos((prev) => [...prev, response.data]);
      }
      handleCloseModal();
    } catch (error) {
      console.error("Error saving producto:", error);
    }
  };

  const handleStockChange = async (producto, change) => {
    const newStock = Number(producto.cantidad_stock) + change;
    if (newStock < 0) return; // Prevent negative stock

    try {
      // Create a temporary updated object for the DB
      const updatedProduct = { ...producto, cantidad_stock: newStock };
      const response = await axios.put(`${API_URL}/productos/${producto.id}`, updatedProduct);

      // Update local state
      setProductos((prev) => prev.map((p) => (p.id === producto.id ? response.data : p)));
    } catch (error) {
      console.error("Error updating stock quickly:", error);
    }
  };

  // Barcode Scanner Event Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't capture if user is typing in an input or textarea
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      // If "Enter" is pressed and we have a buffer, process the barcode
      if (e.key === "Enter" && barcodeBuffer.length > 2) {
        const scannedSku = barcodeBuffer;

        // Find if product exists
        const foundProduct = productos.find(p => p.sku === scannedSku);
        if (foundProduct) {
          handleOpenModal(foundProduct);
        } else {
          // Open new product with prefilled SKU
          handleOpenModal(null, scannedSku);
        }

        // Clear buffer
        setBarcodeBuffer("");
        if (barcodeTimeoutRef.current) clearTimeout(barcodeTimeoutRef.current);
        return;
      }

      // Accept alphanumeric characters for barcode (some scanners emit special keys, we filter them out)
      if (e.key.length === 1 && e.key.match(/^[a-zA-Z0-9_-]+$/)) {
        setBarcodeBuffer(prev => prev + e.key);

        // Clear buffer if typing is too slow (human typing vs scanner)
        // Scanners usually type characters < 50ms apart
        if (barcodeTimeoutRef.current) clearTimeout(barcodeTimeoutRef.current);
        barcodeTimeoutRef.current = setTimeout(() => {
          setBarcodeBuffer("");
        }, 100); // 100ms timeout between keystrokes to reset buffer
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (barcodeTimeoutRef.current) clearTimeout(barcodeTimeoutRef.current);
    };
  }, [barcodeBuffer, productos, handleOpenModal]);

  useEffect(() => {
    fetchProductos();
  }, []);

  const stockBajo = (p) => Number(p.cantidad_stock) <= Number(p.stock_minimo);

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) =>
      p.name.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(busqueda.toLowerCase())) ||
      (p.categoria && p.categoria.toLowerCase().includes(busqueda.toLowerCase()))
    );
  }, [productos, busqueda]);

  const stats = {
    total: productos.length,
    lowStock: productos.filter(stockBajo).length,
  };

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Catálogo de Productos</h1>
          <p className="text-slate-500 text-sm mt-1">
            Gestiona tu inventario. Escanea un código de barras para buscar o crear rápidamente.
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm shadow-indigo-200 transition-all flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          <span>Nuevo Producto</span>
        </button>
      </div>

      {/* Stats & Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-6 w-full lg:w-auto">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <PackageOpen size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium leading-none">Total</p>
              <p className="text-lg font-bold text-slate-800">{stats.total}</p>
            </div>
          </div>
          {stats.lowStock > 0 && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 rounded-lg text-red-600">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium leading-none">Stock Bajo</p>
                <p className="text-lg font-bold text-red-600">{stats.lowStock}</p>
              </div>
            </div>
          )}
        </div>

        <div className="relative w-full lg:w-96">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, SKU o categoría..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100/80 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Producto</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Precio</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {productosFiltrados.length > 0 ? (
                productosFiltrados.map((producto) => (
                  <tr key={producto.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800">{producto.name}</p>
                      {producto.descripcion && (
                        <p className="text-xs text-slate-400 truncate max-w-[200px] mt-0.5">{producto.descripcion}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                      {producto.sku || "-"}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">
                      ${Number(producto.precio).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {/* Minus button */}
                        <button
                          onClick={() => handleStockChange(producto, -1)}
                          disabled={Number(producto.cantidad_stock) <= 0}
                          className="p-1 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Disminuir stock"
                        >
                          <Minus size={14} />
                        </button>

                        <div className={`flex items-center justify-center min-w-12 px-2 py-1 rounded-md text-xs font-semibold ${stockBajo(producto) ? "bg-red-50 text-red-700 ring-1 ring-red-200/50" : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/50"
                          }`}>
                          {stockBajo(producto) && <AlertCircle size={12} className="mr-1" />}
                          <span>{producto.cantidad_stock}</span>
                        </div>

                        {/* Plus button */}
                        <button
                          onClick={() => handleStockChange(producto, 1)}
                          className="p-1 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors"
                          title="Aumentar stock"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                        {producto.categoria || "Sin categoría"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenModal(producto)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(producto.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <PackageOpen size={48} className="text-slate-300 mb-2" />
                      <p className="text-lg font-medium text-slate-700">No se encontraron productos</p>
                      <p className="text-sm">Intenta ajustar tu búsqueda o crea un nuevo producto.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Float Modal Form */}
      {mostrarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">
                {isEditing ? "Editar Producto" : "Nuevo Producto"}
              </h2>
              <button type="button" onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">Nombre *</label>
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">SKU / Código</label>
                  <input
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">Precio *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.precio}
                      onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                      required
                      className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">Categoría</label>
                  <input
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">Stock Inicial</label>
                  <input
                    type="number"
                    value={formData.cantidad_stock}
                    onChange={(e) => setFormData({ ...formData, cantidad_stock: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-700">Stock Mínimo</label>
                  <input
                    type="number"
                    value={formData.stock_minimo}
                    onChange={(e) => setFormData({ ...formData, stock_minimo: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Descripción</label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
                >
                  {isEditing ? "Guardar Cambios" : "Crear Producto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
