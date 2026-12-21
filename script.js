// WeBizWithYou.com — minimal site script.
//
// The strategy-call form submits through FormSubmit's AJAX endpoint,
// which delivers each submission to the WeBiz inbox as an email with the
// subject "New strategy call lead — webizwithyou.com". On success the
// visitor sees a real confirmation; on failure they get an honest error
// and a direct email fallback instead of a silent dead end.
(function () {
  var form = document.getElementById('strategy-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  var ENDPOINT = 'https://formsubmit.co/ajax/gmacktheceo@gmail.com';

  function show(message) {
    status.hidden = false;
    status.textContent = message;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    var originalLabel = button ? button.textContent : '';
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    show('Sending your request…');

    var smsBox = form.elements['sms_consent'];
    var payload = {
      name: form.elements['name'].value,
      business: form.elements['business'].value,
      email: form.elements['email'].value,
      phone: form.elements['phone'].value,
      needs: form.elements['needs'].value,
      sms_text_alerts: (smsBox && smsBox.checked)
        ? 'Yes — opted in to WeBiz account notification text messages'
        : 'No',
      _subject: 'New strategy call lead — webizwithyou.com',
      _template: 'table',
      _captcha: 'false',
      _replyto: form.elements['email'].value
    };

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (response) { return response.json().catch(function () { return {}; }); })
      .then(function (data) {
        if (data && (data.success === true || data.success === 'true')) {
          form.reset();
          show('Thank you — your strategy call request is in. We received it and will reach out shortly to schedule your call.');
        } else {
          show('Sorry — your request did not go through. Please email gmacktheceo@gmail.com and we will book your strategy call directly.');
        }
      })
      .catch(function () {
        show('Sorry — your request did not go through. Please email gmacktheceo@gmail.com and we will book your strategy call directly.');
      })
      .finally(function () {
        if (button) {
          button.disabled = false;
          button.textContent = originalLabel;
        }
      });
  });
})();
