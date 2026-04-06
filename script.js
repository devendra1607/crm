$(function () {
  function renderBars(multiplier) {
    $("#chartBars .bar").each(function () {
      const baseValue = Number($(this).data("value"));
      const scaled = Math.max(30, Math.round(baseValue * multiplier));
      $(this).css("height", `${scaled}%`);
    });
  }

  renderBars(1);

  $("#menuToggle").on("click", function () {
    $("#sidebar").toggleClass("open");
  });

  $("#periodFilter").on("change", function () {
    const mapping = {
      30: 1,
      90: 0.85,
      365: 0.7
    };

    renderBars(mapping[$(this).val()] || 1);
  });

  $("#notificationBtn").on("click", function () {
    const $toast = $("#toast");
    $toast.addClass("show");
    setTimeout(() => $toast.removeClass("show"), 2200);
  });

  $("#searchInput").on("input", function () {
    const query = $(this).val().toLowerCase().trim();

    $("#dealRows tr").each(function () {
      const rowText = $(this).text().toLowerCase();
      $(this).toggle(rowText.includes(query));
    });
  });
});
