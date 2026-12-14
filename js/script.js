var bottone = document.getElementById("bottone-menu");
var menu = document.getElementById("menu");

if (bottone) {
  bottone.onclick = function () {
    menu.classList.toggle("aperto");
  };
}

// ----- Filtri della pagina Modelli -----
var lista = document.getElementById("lista-modelli");

if (lista) {
  var carte = lista.getElementsByClassName("card");
  var filtri = ["marca", "tipo", "epoca", "batteria"];

  function aggiorna() {
    var visibili = 0;

    for (var i = 0; i < carte.length; i++) {
      var mostra = true;

      for (var j = 0; j < filtri.length; j++) {
        var scelta = document.getElementById("filtro-" + filtri[j]).value;
        var valore = carte[i].getAttribute("data-" + filtri[j]);
        if (scelta !== "" && scelta !== valore) {
          mostra = false;
        }
      }

      if (mostra) {
        carte[i].style.display = "block";
        visibili = visibili + 1;
      } else {
        carte[i].style.display = "none";
      }
    }

    document.getElementById("conteggio").textContent = visibili + " modelli";
    if (visibili === 0) {
      document.getElementById("nessuno").style.display = "block";
    } else {
      document.getElementById("nessuno").style.display = "none";
    }
  }

  function ordina() {
    var criterio = document.getElementById("ordine").value;
    var elenco = Array.prototype.slice.call(carte);

    elenco.sort(function (a, b) {
      if (criterio === "anno") {
        return a.getAttribute("data-anno") - b.getAttribute("data-anno");
      }
      var x = Number(a.getAttribute("data-autonomia")) || 0;
      var y = Number(b.getAttribute("data-autonomia")) || 0;
      return y - x;
    });

    for (var i = 0; i < elenco.length; i++) {
      lista.appendChild(elenco[i]);
    }
  }

  for (var k = 0; k < filtri.length; k++) {
    document.getElementById("filtro-" + filtri[k]).onchange = aggiorna;
  }
  document.getElementById("ordine").onchange = ordina;

  aggiorna();
}
