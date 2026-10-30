import assert from 'assert';
import {
  validarProducto,
  validarUsuario,
  validarLogin,
  validarVenta,
} from '../src/Middleware/validaciones.middleware';

// Uso: npx ts-node tests/validacionestest.ts
let pasadas = 0;
function prueba(nombre: string, fn: () => void) {
  fn();
  pasadas++;
  console.log(`  ok  ${nombre}`);
}

prueba('producto válido', () => {
  assert.strictEqual(validarProducto({ nombre: 'Martillo', precio: 8.5, stock: 10 }).valido, true);
});
prueba('producto con precio 0 es inválido', () => {
  assert.strictEqual(validarProducto({ nombre: 'Martillo', precio: 0, stock: 10 }).valido, false);
});
prueba('producto con stock negativo es inválido', () => {
  assert.strictEqual(validarProducto({ nombre: 'Martillo', precio: 5, stock: -1 }).valido, false);
});
prueba('usuario con correo mal escrito es inválido', () => {
  assert.strictEqual(
    validarUsuario({ nombre: 'Ana', email: 'ana', password: '123456' }).valido,
    false
  );
});
prueba('usuario con contraseña corta es inválido', () => {
  assert.strictEqual(
    validarUsuario({ nombre: 'Ana', email: 'ana@mail.com', password: '123' }).valido,
    false
  );
});
prueba('login válido', () => {
  assert.strictEqual(validarLogin({ email: 'a@b.com', password: 'x' }).valido, true);
});
prueba('venta sin items es inválida', () => {
  assert.strictEqual(validarVenta({ items: [] }).valido, false);
});
prueba('venta con cantidad 0 es inválida', () => {
  assert.strictEqual(validarVenta({ items: [{ productoId: 1, cantidad: 0 }] }).valido, false);
});
prueba('venta válida', () => {
  assert.strictEqual(validarVenta({ items: [{ productoId: 1, cantidad: 2 }] }).valido, true);
});

console.log(`\n${pasadas} pruebas pasaron`);
