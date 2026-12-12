// WeBizWithYou.com — minimal site script.
//
// The strategy-call form is not wired to a submission endpoint yet
// (see the TODO comment above the form in index.html). Until it is,
// intercept the submit so a visitor never hits a dead end, and point
// them honestly instead of pretending it sent.
(function () {
  var form = document.getElementById('strategy-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.hidden = false;
    status.textContent =
      'Thanks — this form is being connected right now, so it has not sent yet. Please check back shortly to book your strategy call.';
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
