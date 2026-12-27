const url = new URL("ssh usuario@IP_DEL_UBUNTU cd /ruta/de/la/carpeta");
url.pathname = "/nuevo-nombre";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
