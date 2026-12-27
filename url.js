const ip = "192.168.1.50";
const puerto = 3000;
const ruta = "/api/datos";

// Armar la URL completa
const url = new URL(`http://${ip}:${puerto}${ruta}`);
console.log(url.href); // http://192.168.1

// Reemplazar el host de una URL existente por una IP
const actual = new URL("http://mi-servidor.local");
actual.hostname = ip; // conserva puerto, ruta y parámetros
console.log(actual.href); // http://192.168.1
