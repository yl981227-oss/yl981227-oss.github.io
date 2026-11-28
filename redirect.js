// 旧的 GitHub Pages 网址（yl981227-oss.github.io/my-menu/...）跳到现在的网址。
// 店里、传单上印的旧二维码都指向 /my-menu/，这里只负责跳转，没有任何店铺资料。
(function () {
  // 不是 /my-menu/ 下面的地址：去 Dragon Oro 官网
  if (!/^\/my-menu(\/|$)/.test(location.pathname)) { location.replace('https://dragonoro.cl/'); return; }
  var path = location.pathname.replace(/^\/my-menu/, '') || '/';
  var q = new URLSearchParams(location.search);
  var shop = (q.get('shop') || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  var file = path.replace(/^\/+/, '');
  var to;
  if (/^(admin|dashboard|platform)\.html$/.test(file)) to = 'https://admin.dragonoro.cl/' + file + location.search;
  else if (shop && shop !== 'china-ideal') { q.delete('shop'); var r = q.toString(); to = 'https://' + shop + '.dragonoro.cl/' + (/^(privacidad|terminos)\.html$/.test(file) ? file : '') + (r ? '?' + r : ''); }
  else if (/^(privacidad|terminos)\.html$/.test(file)) to = 'https://www.chinaideal.cl/' + file;
  else if (/^(instalar|dragonoro)\.html$/.test(file) || /^apk\//.test(file)) to = 'https://dragonoro.cl/' + file;
  else { q.delete('shop'); var rest = q.toString(); to = 'https://www.chinaideal.cl/' + (rest ? '?' + rest : '') + location.hash; }
  location.replace(to);
})();
