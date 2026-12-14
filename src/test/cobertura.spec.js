// Importa todos los archivos de src para que la cobertura los mida a todos.
// Si creas un archivo nuevo, agregalo a esta lista.
import "../App.jsx";
import "../components/Boleta.jsx";
import "../components/CartWidget.jsx";
import "../components/ProductCard.jsx";
import "../components/ProductDetail.jsx";
import "../components/RutaAdmin.jsx";
import "../context/AuthContext.jsx";
import "../context/CarritoContext.jsx";
import "../data/blogs.js";
import "../data/categorias.js";
import "../data/db.js";
import "../data/productos.js";
import "../data/regiones.js";
import "../data/usuarios.js";
import "../hooks/useCategoriasApi.js";
import "../hooks/useProductosApi.js";
import "../pages/BlogDetail.jsx";
import "../pages/Blogs.jsx";
import "../pages/Carrito.jsx";
import "../pages/Categoria.jsx";
import "../pages/Checkout.jsx";
import "../pages/CompraExitosa.jsx";
import "../pages/CompraFallida.jsx";
import "../pages/Contacto.jsx";
import "../pages/Home.jsx";
import "../pages/Login.jsx";
import "../pages/MisCompras.jsx";
import "../pages/Nosotros.jsx";
import "../pages/Ofertas.jsx";
import "../pages/Productos.jsx";
import "../pages/Registro.jsx";
import "../pages/admin/AdminCategorias.jsx";
import "../pages/admin/AdminLayout.jsx";
import "../pages/admin/AdminProductoForm.jsx";
import "../pages/admin/AdminProductos.jsx";
import "../pages/admin/AdminUsuarioForm.jsx";
import "../pages/admin/BoletaAdmin.jsx";
import "../pages/admin/Dashboard.jsx";
import "../pages/admin/Ordenes.jsx";
import "../pages/admin/ProductForm.jsx";
import "../pages/admin/ProductosCriticos.jsx";
import "../pages/admin/UsuariosAdmin.jsx";
import "../services/api.js";
import "../utils/inventario.js";
import "../utils/precios.js";

describe("Cobertura", () => {
  it("carga todos los archivos del proyecto", () => {
    expect(true).toBeTrue();
  });
});