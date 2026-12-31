// アクセス解析（Google アナリティクス）。番号はここ1か所だけ。空なら何もしない。広告向けの機能は止める
(function(){
  var ID='G-PCSZ7HNK8Z';
  if(!ID||location.hostname.replace(/^www\./,'')!=='admoat.net')return;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  gtag('js',new Date());
  gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  document.head.appendChild(s);
})();
