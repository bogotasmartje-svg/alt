const url = new URL("ssh ja@ja-To-Be-Filled-By-O-E-M cd /opt/lampp/htdocs/dashboard/nochedeluna/index.html");
url.pathname = "/nuevo-nombre";
url.searchParams.set("vista", "resumen"); // agrega o sobrescribe

window.history.replaceState({}, "", url.toString());
