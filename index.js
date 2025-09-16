//Creating database structure
const db = new Dexie("AgendaDB");
db.version(1).stores({ contactos: "++id, nombre, telefono, correo"});

const tablaBody = document.querySelector("tbody");
const searchInput = document.querySelector("#search");
const formAgregar = document.querySelector("#formAgregar");

const mostrarContactos = async (filtro = "") => {
  let contactos = await db.contactos.toArray();

  if (filtro.trim() !== "") {
    contactos = contactos.filter(c =>
      c.nombre.toLowerCase().includes(filtro.toLowerCase())
    );
  }

  tablaBody.innerHTML = contactos
    .map(
      (c) => `
      <tr>
        <td>${c.nombre}</td>
        <td>${c.telefono}</td>
        <td>${c.correo}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-danger" onclick="eliminarContacto(${c.id})">
            <i class="bi bi-trash"></i> Eliminar
          </button>
        </td>
      </tr>
    `
    )
    .join("");
};

const eliminarContacto = async (id) => {
  await db.contactos.delete(id);
  mostrarContactos(searchInput.value);
};

formAgregar.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.querySelector("#nombre").value;
  const telefono = document.querySelector("#telefono").value;
  const correo = document.querySelector("#correo").value;

  await db.contactos.add({ nombre, telefono, correo });

  formAgregar.reset();
  const modal = bootstrap.Modal.getInstance(document.querySelector("#modalAgregar"));
  modal.hide();

  mostrarContactos(searchInput.value);
});


searchInput.addEventListener("input", (e) => {
  mostrarContactos(e.target.value);
});

window.onload = () => mostrarContactos();
