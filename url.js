const url = new URL("http://localhost/dashboard/nochedeluna/index.html");
url.pathname = "/nuevo-nombre";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
