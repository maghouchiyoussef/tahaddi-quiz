// طبقة الإعلانات (AdMob). على الويب كتولي بلا مفعول.
(function(){
  'use strict';
  const N = window.Native;
  const C = window.ADS_CONFIG || {};
  const native = !!(N && N.isNative);

  let ready = false;
  let bannerShown = false;
  let bannerWanted = false;
  let interstitialLoaded = false;
  let rewardedLoaded = false;
  let privacyRequired = false;
  let roundsSinceInterstitial = 0;

  function setBannerSpace(px){
    document.documentElement.style.setProperty('--banner-h', (px || 0) + 'px');
  }

  // ارتفاع احتياطي للبانر (adaptive): ~60dp فالتيليفون، ~90dp فالتابلت
  const fallbackH = () => (Math.min(innerWidth, innerHeight) >= 600 ? 90 : 60);

  async function init(){
    if(!native) return;
    const A = N.AdMob;
    try{
      await A.initialize({ initializeForTesting: !!C.TEST_MODE });
      // موافقة المستخدم (GDPR / UMP)
      try{
        let info = await A.requestConsentInfo();
        if(info.isConsentFormAvailable && info.status === 'REQUIRED'){
          info = await A.showConsentForm();
        }
        privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
        if(info.canRequestAds === false){ return; }
      }catch(e){ /* نكملو حتى إلا فشلات الموافقة */ }

      A.addListener(N.BannerAdPluginEvents.SizeChanged, (s) => { const h = s && s.height; setBannerSpace(h && h >= 32 ? Math.ceil(h) : fallbackH()); });
      A.addListener(N.BannerAdPluginEvents.FailedToLoad, () => setBannerSpace(0));
      A.addListener(N.InterstitialAdPluginEvents.Dismissed, () => { interstitialLoaded = false; loadInterstitial(); });
      A.addListener(N.InterstitialAdPluginEvents.FailedToLoad, () => { interstitialLoaded = false; });
      A.addListener(N.RewardAdPluginEvents.FailedToLoad, () => { rewardedLoaded = false; });

      ready = true;
      loadInterstitial();
      loadRewarded();
      if(bannerWanted) showBanner();
      document.dispatchEvent(new CustomEvent('ads-ready'));
    }catch(e){ ready = false; }
  }

  async function loadInterstitial(){
    if(!ready) return;
    try{ await N.AdMob.prepareInterstitial({ adId: C.INTERSTITIAL_ID, isTesting: !!C.TEST_MODE }); interstitialLoaded = true; }
    catch(e){ interstitialLoaded = false; }
  }
  async function loadRewarded(){
    if(!ready) return;
    try{ await N.AdMob.prepareRewardVideoAd({ adId: C.REWARDED_ID, isTesting: !!C.TEST_MODE }); rewardedLoaded = true; }
    catch(e){ rewardedLoaded = false; }
  }

  async function showBanner(){
    if(!C.BANNER_ID) return; // banner disabled
    bannerWanted = true;
    if(!ready) return;
    setBannerSpace(fallbackH());
    try{
      if(bannerShown){ await N.AdMob.resumeBanner(); return; }
      await N.AdMob.showBanner({
        adId: C.BANNER_ID, adSize: N.BannerAdSize.ADAPTIVE_BANNER,
        position: N.BannerAdPosition.BOTTOM_CENTER, margin: 0, isTesting: !!C.TEST_MODE,
      });
      bannerShown = true;
    }catch(e){}
  }
  async function hideBanner(){
    bannerWanted = false;
    setBannerSpace(0);
    if(!ready || !bannerShown) return;
    try{ await N.AdMob.hideBanner(); }catch(e){}
  }

  // كيتعيط عليها من بعد كل جولة كاملة
  // returns a promise that resolves after the ad is closed (true) or right away if no ad (false)
  async function maybeInterstitial(){
    roundsSinceInterstitial++;
    if(!ready || !interstitialLoaded) return false;
    if(roundsSinceInterstitial < (C.INTERSTITIAL_EVERY_N_ROUNDS || 2)) return false;
    roundsSinceInterstitial = 0;
    return new Promise(async (resolve) => {
      let done = false; const hs = [];
      const fin = (v) => { if(done) return; done = true; hs.forEach(h => { try{ h.remove(); }catch(e){} }); resolve(v); };
      try{
        hs.push(await N.AdMob.addListener(N.InterstitialAdPluginEvents.Dismissed, () => fin(true)));
        hs.push(await N.AdMob.addListener(N.InterstitialAdPluginEvents.FailedToShow, () => fin(false)));
        await N.AdMob.showInterstitial();
      }catch(e){ loadInterstitial(); fin(false); }
      setTimeout(() => fin(false), 60000);
    });
  }

  function rewardedAvailable(){ return ready && rewardedLoaded; }

  // كترجع true إلا المستخدم خذا المكافأة
  function showRewarded(){
    return new Promise(async (resolve) => {
      if(!rewardedAvailable()){ resolve(false); return; }
      let rewarded = false, done = false;
      const A = N.AdMob;
      const h1 = await A.addListener(N.RewardAdPluginEvents.Rewarded, () => { rewarded = true; });
      const h2 = await A.addListener(N.RewardAdPluginEvents.Dismissed, finish);
      const h3 = await A.addListener(N.RewardAdPluginEvents.FailedToShow, finish);
      function finish(){
        if(done) return; done = true;
        [h1,h2,h3].forEach(h => { try{ h.remove(); }catch(e){} });
        rewardedLoaded = false; loadRewarded();
        resolve(rewarded);
      }
      try{ await A.showRewardVideoAd(); rewarded = true; }catch(e){ finish(); }
    });
  }

  async function showPrivacyOptions(){
    if(!ready) return;
    try{ await N.AdMob.showPrivacyOptionsForm(); }catch(e){}
  }

  window.Ads = {
    init, showBanner, hideBanner, maybeInterstitial, rewardedAvailable, showRewarded, showPrivacyOptions,
    get isNative(){ return native; },
    get privacyRequired(){ return privacyRequired; },
  };
})();
