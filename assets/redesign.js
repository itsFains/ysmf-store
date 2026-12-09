/* Accessible navigation and bag behaviour, independent of catalogue loading. */
(() => {
  const menu=document.querySelector('[data-mobile-menu]');
  const toggle=document.querySelector('[data-menu-toggle]');
  const header=document.querySelector('.site-header');
  const focusable=root=>[...root.querySelectorAll('a[href],button:not([disabled]),input,select,[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.closest('[inert]'));
  let cartOpener=null;
  function closeMenu(returnFocus=false){
    if(!menu||!toggle)return;
    menu.classList.remove('open');document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');
    if(returnFocus)toggle.focus();
  }
  toggle?.addEventListener('click',()=>{
    const open=menu.classList.toggle('open');document.body.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    if(open){menu.style.top=`${header.getBoundingClientRect().bottom}px`;focusable(menu)[0]?.focus();}
  });
  menu?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  window.addEventListener('resize',()=>{if(innerWidth>1000)closeMenu();else if(menu?.classList.contains('open'))menu.style.top=`${header.getBoundingClientRect().bottom}px`;});
  document.querySelectorAll('[data-cart-open]').forEach(button=>button.addEventListener('pointerdown',()=>cartOpener=button));
  document.addEventListener('ysmf:cart-open',()=>{if(!cartOpener)cartOpener=document.activeElement;closeMenu();});
  document.addEventListener('ysmf:cart-close',()=>{(cartOpener?.getClientRects().length?cartOpener:document.querySelector('.mobile-bag')?.getClientRects().length?document.querySelector('.mobile-bag'):document.querySelector('[data-cart-open]'))?.focus();cartOpener=null;});
  document.addEventListener('keydown',e=>{
    const cart=document.querySelector('[data-cart-overlay].open');
    const navOpen=menu?.classList.contains('open');
    if(e.key==='Escape'){e.target.closest?.('[data-nav-dropdown]')?.querySelector('[data-dropdown-toggle]')?.focus();if(cart)cart.querySelector('[data-cart-close]').click();else if(navOpen)closeMenu(true);}
    if(e.key!=='Tab')return;
    const items=cart?focusable(cart):navOpen?[toggle,...focusable(menu)]:[];
    if(!items.length)return;
    const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&(document.activeElement===first||!items.includes(document.activeElement))){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&(document.activeElement===last||!items.includes(document.activeElement))){e.preventDefault();first.focus();}
  });
  // FORM collection link in the navigation (9 Dec 2026). The header is
  // duplicated across every page, so the link is added here instead of
  // editing each file. Runs on every page that loads this script.
  const desktopNav=document.querySelector('.desktop-nav');
  const desktopMidnight=desktopNav?.querySelector('a[href="/midnight-luxe/"]');
  if(desktopNav&&desktopMidnight&&!desktopNav.querySelector('a[href="/form/"]')){
    const formLink=document.createElement('a');
    formLink.setAttribute('data-nav-link','');formLink.href='/form/';formLink.textContent='FORM';
    desktopMidnight.after(formLink);
  }
  const mobileMenu=document.querySelector('[data-mobile-menu]');
  const mobileMidnight=mobileMenu?.querySelector('a[href="/midnight-luxe/"]');
  if(mobileMenu&&mobileMidnight&&!mobileMenu.querySelector('a[href="/form/"]')){
    const formLink=document.createElement('a');
    formLink.href='/form/';formLink.textContent='FORM';
    mobileMidnight.after(formLink);
  }
  // An old campaign link now resolves to the dedicated Softer Side page.
  if(location.pathname==='/minimal/'&&location.hash==='#softer-side')document.getElementById('softer-side')?.scrollIntoView();
})();
