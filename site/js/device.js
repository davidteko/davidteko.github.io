// Phone frame markup shared by the My apps concepts. Device.html(inner) returns a full phone around `inner`
// (images or a video filling the 390×844 app area). Device.mount() fills every [data-phone] placeholder.
(function () {
  const sig = '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
  const wifi = '<svg viewBox="0 0 16 12"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.4l1.3-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.7 1.9l1.3 1.3c.9-.9 2.1-1.4 3.4-1.4Zm0 3.6c-.5 0-1 .2-1.3.6L8 11.4l1.3-1.4c-.3-.4-.8-.6-1.3-.6Z"/></svg>';
  const batt = '<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><path d="M24 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2Z" opacity=".5"/></svg>';
  const html = (inner, time = '9:41', viewId = '') => `<div class="phone"><i class="btn-s b-action"></i><i class="btn-s b-vup"></i><i class="btn-s b-vdn"></i><i class="btn-s b-pwr"></i>
    <div class="body"></div><div class="bezel"></div>
    <div class="screen"><div class="sbar"><span class="tm">${time}</span><span class="ic">${sig}${wifi}${batt}</span></div><span class="island"></span><div class="view"${viewId ? ` id="${viewId}"` : ''}>${inner}</div><i class="home"></i></div></div>`;
  window.Device = {
    html,
    mount(root = document) {
      root.querySelectorAll('[data-phone]').forEach(el => { el.outerHTML = html(el.innerHTML, el.dataset.time, el.id); });
    },
  };
})();
