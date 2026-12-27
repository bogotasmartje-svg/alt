const url = new URL("ssh ja@ja-To-Be-Filled-By-O-E-M cd /ruta/de/la/carpeta");
url.pathname = "/nuevo-nombre";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
