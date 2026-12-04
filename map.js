(function () {
  var PARTNERS = [
    { id: "terreno", n: 1, name: "El Terreno Club", cat: "cat-wellness", area: "El Terreno, Palma", lat: 39.5664, lng: 2.6262, href: "el-terreno.html" },
    { id: "padel", n: 2, name: "Padel Social Palma", cat: "cat-sport", area: "Ponent, Palma", lat: 39.5786, lng: 2.6236, href: "#" },
    { id: "fusion", n: 3, name: "Fusion Pilates", cat: "cat-wellness", area: "Centre, Palma", lat: 39.5725, lng: 2.6503, href: "#" },
    { id: "catalina", n: 4, name: "Catalina Bike Rental", cat: "cat-sport", area: "Centre, Palma", lat: 39.5698, lng: 2.6486, href: "#" },
    { id: "foodtours", n: 5, name: "Food Tours Mallorca", cat: "cat-lifestyle", area: "Palma", lat: 39.5719, lng: 2.6432, href: "#" },
    { id: "hollyday", n: 6, name: "HOLLYDAY running", cat: "cat-sport", area: "Centre, Palma", lat: 39.5727, lng: 2.6456, href: "#" }
  ];

  var TILES = "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";
  var ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  function pinIcon(n, active) {
    return L.divIcon({
      className: "map-pin" + (active ? " is-active" : ""),
      html: "<span><b>" + n + "</b></span>",
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -30]
    });
  }

  function popupHtml(p) {
    var link = p.href === "#" ? "" : '<a href="' + p.href + '">View partner →</a>';
    return '<div class="map-popup"><strong>' + p.name + "</strong><span>" + p.area + "</span>" + link + "</div>";
  }

  function makeMap(el, center, zoom) {
    var map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView(center, zoom);
    var tiles = L.tileLayer(TILES, { attribution: ATTRIBUTION, subdomains: "abcd", maxZoom: 19 }).addTo(map);
    tiles.once("load", function () {
      el.classList.remove("map-loading");
      el.classList.add("map-ready");
    });
    map.on("focus", function () { map.scrollWheelZoom.enable(); });
    map.on("blur", function () { map.scrollWheelZoom.disable(); });
    return map;
  }

  function failSoft() {
    document.querySelectorAll(".map-loading").forEach(function (el) {
      el.classList.remove("map-loading");
      el.classList.add("map-failed");
    });
  }

  function initProfileMap() {
    var el = document.getElementById("location-map");
    if (!el) return;
    var p = PARTNERS[0];
    var map = makeMap(el, [p.lat, p.lng], 15);
    L.marker([p.lat, p.lng], { icon: pinIcon(p.n, true), title: p.name, keyboard: true })
      .addTo(map)
      .bindPopup(popupHtml(p));
  }

  function initPartnersMap() {
    var el = document.getElementById("partners-map");
    if (!el) return;
    var map = makeMap(el, [39.5715, 2.6380], 14);
    var markers = {};

    PARTNERS.forEach(function (p) {
      markers[p.id] = L.marker([p.lat, p.lng], { icon: pinIcon(p.n, false), title: p.name, keyboard: true })
        .addTo(map)
        .bindPopup(popupHtml(p));
    });

    var bounds = L.latLngBounds(PARTNERS.map(function (p) { return [p.lat, p.lng]; }));
    map.fitBounds(bounds, { padding: [48, 48] });

    function setActive(id, on) {
      var p = PARTNERS.find(function (x) { return x.id === id; });
      if (p && markers[id]) markers[id].setIcon(pinIcon(p.n, on));
    }

    document.querySelectorAll(".p-card[data-id]").forEach(function (card) {
      var id = card.getAttribute("data-id");
      card.addEventListener("mouseenter", function () { setActive(id, true); });
      card.addEventListener("mouseleave", function () { setActive(id, false); });
      var btn = card.querySelector(".pin-no");
      if (btn) {
        btn.addEventListener("click", function () {
          var p = PARTNERS.find(function (x) { return x.id === id; });
          map.flyTo([p.lat, p.lng], 16, { duration: 0.8 });
          markers[id].openPopup();
        });
      }
    });

    function applyFilter() {
      var checked = document.querySelector('input[name="cat"]:checked');
      var cat = checked ? checked.id : "cat-all";
      var visible = [];
      PARTNERS.forEach(function (p) {
        var show = cat === "cat-all" || p.cat === cat;
        if (show) {
          markers[p.id].addTo(map);
          visible.push([p.lat, p.lng]);
        } else {
          map.removeLayer(markers[p.id]);
        }
      });
      if (visible.length) map.flyToBounds(L.latLngBounds(visible), { padding: [48, 48], maxZoom: 16, duration: 0.6 });
    }

    document.querySelectorAll('input[name="cat"]').forEach(function (r) {
      r.addEventListener("change", applyFilter);
    });

    var split = document.getElementById("view-split");
    document.querySelectorAll('input[name="view"]').forEach(function (r) {
      r.addEventListener("change", function () {
        if (split.checked) setTimeout(function () { map.invalidateSize(); applyFilter(); }, 60);
      });
    });
  }

  function start() {
    if (typeof L === "undefined") { failSoft(); return; }
    initProfileMap();
    initPartnersMap();
    setTimeout(function () {
      if (document.querySelector(".map-loading")) failSoft();
    }, 20000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
