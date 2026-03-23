export function generateWebsite(prompt: string): string {
  const lower = prompt.toLowerCase();

  if (
    lower.includes("restaurant") ||
    lower.includes("food") ||
    lower.includes("cafe") ||
    lower.includes("bistro")
  ) {
    return restaurantTemplate(prompt);
  }
  if (
    lower.includes("portfolio") ||
    lower.includes("personal") ||
    lower.includes("designer") ||
    lower.includes("developer")
  ) {
    return portfolioTemplate(prompt);
  }
  if (
    lower.includes("shop") ||
    lower.includes("store") ||
    lower.includes("ecommerce") ||
    lower.includes("e-commerce") ||
    lower.includes("product")
  ) {
    return ecommerceTemplate(prompt);
  }
  if (
    lower.includes("blog") ||
    lower.includes("news") ||
    lower.includes("article") ||
    lower.includes("magazine")
  ) {
    return blogTemplate(prompt);
  }
  if (
    lower.includes("agency") ||
    lower.includes("studio") ||
    lower.includes("creative")
  ) {
    return agencyTemplate(prompt);
  }
  // Default: SaaS / startup
  return saasTemplate(prompt);
}

function saasTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SaaS Platform</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', system-ui, sans-serif; background: #0a0a0a; color: #f5f5f5; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 60px; border-bottom: 1px solid #1f1f1f; }
  .logo { font-size: 22px; font-weight: 700; color: #ef4444; letter-spacing: -0.5px; }
  nav ul { list-style: none; display: flex; gap: 32px; }
  nav ul li a { color: #a0a0a0; text-decoration: none; font-size: 14px; transition: color 0.2s; }
  nav ul li a:hover { color: #fff; }
  .btn-nav { background: #ef4444; color: #fff; padding: 8px 20px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; border: none; }
  .hero { text-align: center; padding: 120px 60px 80px; max-width: 900px; margin: 0 auto; }
  .badge { display: inline-block; background: rgba(239,68,68,0.15); color: #ef4444; border: 1px solid rgba(239,68,68,0.3); border-radius: 999px; padding: 6px 16px; font-size: 13px; font-weight: 600; margin-bottom: 28px; }
  h1 { font-size: 64px; font-weight: 800; line-height: 1.1; letter-spacing: -2px; margin-bottom: 20px; background: linear-gradient(135deg, #fff 30%, #a0a0a0); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .subtitle { font-size: 20px; color: #888; margin-bottom: 48px; line-height: 1.6; }
  .cta-group { display: flex; gap: 16px; justify-content: center; margin-bottom: 80px; }
  .cta-primary { background: #ef4444; color: #fff; padding: 14px 32px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; border: none; transition: opacity 0.2s; }
  .cta-secondary { background: transparent; color: #fff; padding: 14px 32px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; border: 1px solid #333; transition: border-color 0.2s; }
  .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 60px; max-width: 1100px; margin: 0 auto; }
  .feature-card { background: #111; border: 1px solid #1f1f1f; border-radius: 16px; padding: 32px; }
  .feature-icon { width: 48px; height: 48px; background: rgba(239,68,68,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; font-size: 24px; }
  .feature-card h3 { font-size: 18px; font-weight: 700; margin-bottom: 10px; }
  .feature-card p { font-size: 14px; color: #888; line-height: 1.6; }
  footer { text-align: center; padding: 40px; border-top: 1px solid #1f1f1f; color: #555; font-size: 14px; margin-top: 60px; }
</style>
</head>
<body>
<nav>
  <div class="logo">⚡ SiteGenius</div>
  <ul><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Docs</a></li></ul>
  <button class="btn-nav">Get Started Free</button>
</nav>
<div class="hero">
  <div class="badge">✨ Now in Public Beta</div>
  <h1>The Future of<br/>Software is Here</h1>
  <p class="subtitle">Built for teams who want to move fast.<br/>Automate, collaborate, and ship faster than ever before.</p>
  <div class="cta-group">
    <button class="cta-primary">Start Free Trial</button>
    <button class="cta-secondary">Watch Demo →</button>
  </div>
</div>
<div class="features">
  <div class="feature-card"><div class="feature-icon">🚀</div><h3>Blazing Fast</h3><p>Deploy globally in seconds with our edge-first infrastructure. Zero cold starts, always-on performance.</p></div>
  <div class="feature-card"><div class="feature-icon">🔒</div><h3>Enterprise Security</h3><p>SOC2 compliant, end-to-end encrypted, with SSO and advanced audit logs built in from day one.</p></div>
  <div class="feature-card"><div class="feature-icon">⚡</div><h3>AI-Powered</h3><p>Smart automations that learn from your workflow. Let AI handle the repetitive tasks so you can focus.</p></div>
</div>
<footer>Built with SiteGenius AI — the smartest way to build websites.</footer>
</body>
</html>`;
}

function portfolioTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Portfolio</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', system-ui, sans-serif; background: #fafaf9; color: #1c1c1c; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 24px 60px; }
  .logo { font-size: 20px; font-weight: 700; }
  nav ul { list-style: none; display: flex; gap: 32px; }
  nav ul li a { color: #555; text-decoration: none; font-size: 15px; }
  .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; padding: 80px 60px; max-width: 1200px; margin: 0 auto; }
  .hero-text .tag { display: inline-block; background: #fef2f2; color: #ef4444; border-radius: 6px; padding: 4px 12px; font-size: 13px; font-weight: 600; margin-bottom: 20px; }
  h1 { font-size: 56px; font-weight: 800; line-height: 1.1; letter-spacing: -2px; margin-bottom: 20px; }
  .hero-text p { font-size: 18px; color: #666; line-height: 1.7; margin-bottom: 36px; }
  .cta { display: inline-flex; gap: 12px; }
  .btn-primary { background: #1c1c1c; color: #fff; padding: 13px 28px; border-radius: 10px; font-size: 15px; font-weight: 600; border: none; cursor: pointer; }
  .btn-secondary { background: transparent; color: #1c1c1c; padding: 13px 28px; border-radius: 10px; font-size: 15px; font-weight: 600; border: 1.5px solid #ddd; cursor: pointer; }
  .hero-image { background: linear-gradient(135deg, #fef2f2 0%, #fde8d8 100%); border-radius: 24px; height: 380px; display: flex; align-items: center; justify-content: center; font-size: 80px; }
  .work { padding: 80px 60px; max-width: 1200px; margin: 0 auto; }
  .work h2 { font-size: 36px; font-weight: 800; margin-bottom: 8px; }
  .work .sub { color: #888; margin-bottom: 40px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .project-card { border-radius: 16px; overflow: hidden; background: #fff; border: 1px solid #eee; transition: transform 0.2s; }
  .project-card:hover { transform: translateY(-4px); }
  .project-thumb { height: 180px; display: flex; align-items: center; justify-content: center; font-size: 48px; }
  .project-info { padding: 20px; }
  .project-info h3 { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
  .project-info p { font-size: 13px; color: #888; }
  footer { text-align: center; padding: 40px; border-top: 1px solid #eee; color: #999; font-size: 14px; margin-top: 40px; }
</style>
</head>
<body>
<nav>
  <div class="logo">Alex Chen</div>
  <ul><li><a href="#">Work</a></li><li><a href="#">About</a></li><li><a href="#">Contact</a></li></ul>
</nav>
<div class="hero">
  <div class="hero-text">
    <span class="tag">Available for freelance</span>
    <h1>Designer &<br/>Developer</h1>
    <p>I craft beautiful digital experiences that connect brands with their audiences. 5+ years of expertise in UI/UX and frontend development.</p>
    <div class="cta">
      <button class="btn-primary">View My Work</button>
      <button class="btn-secondary">Download CV</button>
    </div>
  </div>
  <div class="hero-image">🎨</div>
</div>
<div class="work">
  <h2>Selected Work</h2>
  <p class="sub">Projects I'm proud of</p>
  <div class="grid">
    <div class="project-card"><div class="project-thumb" style="background:linear-gradient(135deg,#fef2f2,#fde8d8)">🛍️</div><div class="project-info"><h3>Luxe Commerce</h3><p>E-commerce redesign • 2024</p></div></div>
    <div class="project-card"><div class="project-thumb" style="background:linear-gradient(135deg,#eff6ff,#dbeafe)">📱</div><div class="project-info"><h3>FinTrack App</h3><p>Mobile app design • 2024</p></div></div>
    <div class="project-card"><div class="project-thumb" style="background:linear-gradient(135deg,#f0fdf4,#dcfce7)">🌿</div><div class="project-info"><h3>GreenSpace</h3><p>Brand identity • 2023</p></div></div>
  </div>
</div>
<footer>Built with SiteGenius AI</footer>
</body>
</html>`;
}

function restaurantTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Restaurant</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Georgia', serif; background: #1a0a00; color: #f5e6d3; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 24px 60px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .logo { font-size: 26px; font-weight: 700; color: #d4a853; letter-spacing: 2px; text-transform: uppercase; }
  nav ul { list-style: none; display: flex; gap: 36px; }
  nav ul li a { color: #c9b8a8; text-decoration: none; font-size: 14px; letter-spacing: 1px; text-transform: uppercase; }
  .hero { position: relative; height: 600px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: linear-gradient(180deg, #1a0a00 0%, #2d1500 50%, #1a0a00 100%); overflow: hidden; }
  .hero::before { content: '🍽️'; font-size: 200px; position: absolute; opacity: 0.06; }
  .hero .sub { color: #d4a853; letter-spacing: 4px; text-transform: uppercase; font-size: 13px; margin-bottom: 20px; }
  .hero h1 { font-size: 72px; font-weight: 700; line-height: 1.1; margin-bottom: 24px; }
  .hero p { font-size: 18px; color: #c9b8a8; max-width: 500px; line-height: 1.7; margin-bottom: 40px; }
  .btn-res { background: #d4a853; color: #1a0a00; padding: 15px 40px; border-radius: 6px; font-size: 14px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; border: none; cursor: pointer; }
  .menu { padding: 80px 60px; max-width: 1100px; margin: 0 auto; }
  .menu h2 { font-size: 42px; text-align: center; color: #d4a853; margin-bottom: 60px; letter-spacing: -1px; }
  .menu-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
  .menu-item { display: flex; gap: 20px; padding: 24px; background: rgba(255,255,255,0.04); border-radius: 12px; border: 1px solid rgba(212,168,83,0.15); }
  .menu-emoji { font-size: 48px; }
  .menu-item h3 { font-size: 20px; margin-bottom: 6px; }
  .menu-item p { font-size: 14px; color: #c9b8a8; line-height: 1.5; }
  .menu-item .price { color: #d4a853; font-size: 18px; font-weight: 700; margin-top: 8px; }
  footer { text-align: center; padding: 40px; border-top: 1px solid rgba(255,255,255,0.08); color: #888; font-size: 14px; margin-top: 60px; }
</style>
</head>
<body>
<nav>
  <div class="logo">La Maison</div>
  <ul><li><a href="#">Menu</a></li><li><a href="#">About</a></li><li><a href="#">Reserve</a></li></ul>
</nav>
<div class="hero">
  <div class="sub">Fine Dining Experience</div>
  <h1>Where Every Meal<br/>Tells a Story</h1>
  <p>Award-winning cuisine crafted with locally sourced ingredients. A dining experience unlike any other in the heart of the city.</p>
  <button class="btn-res">Reserve a Table</button>
</div>
<div class="menu">
  <h2>Signature Dishes</h2>
  <div class="menu-grid">
    <div class="menu-item"><div class="menu-emoji">🥩</div><div><h3>Wagyu Tenderloin</h3><p>A5 Japanese wagyu, truffle butter, roasted asparagus, red wine reduction</p><div class="price">$89</div></div></div>
    <div class="menu-item"><div class="menu-emoji">🦞</div><div><h3>Lobster Bisque</h3><p>Maine lobster, cream, cognac, chive oil, artisan bread</p><div class="price">$42</div></div></div>
    <div class="menu-item"><div class="menu-emoji">🍝</div><div><h3>Black Truffle Pasta</h3><p>Hand-rolled tagliatelle, black truffle, parmesan, brown butter</p><div class="price">$56</div></div></div>
    <div class="menu-item"><div class="menu-emoji">🍮</div><div><h3>Crème Brûlée</h3><p>Vanilla bean custard, caramelized sugar, seasonal berry coulis</p><div class="price">$18</div></div></div>
  </div>
</div>
<footer>Built with SiteGenius AI</footer>
</body>
</html>`;
}

function ecommerceTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Store</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', system-ui, sans-serif; background: #fff; color: #111; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 60px; border-bottom: 1px solid #f0f0f0; }
  .logo { font-size: 22px; font-weight: 800; color: #111; }
  nav ul { list-style: none; display: flex; gap: 32px; }
  nav ul li a { color: #555; text-decoration: none; font-size: 15px; }
  .nav-right { display: flex; gap: 16px; align-items: center; }
  .cart-btn { background: #111; color: #fff; padding: 9px 20px; border-radius: 8px; font-size: 14px; font-weight: 600; border: none; cursor: pointer; }
  .hero { background: linear-gradient(135deg, #fff5f5 0%, #fff 60%); padding: 80px 60px; display: flex; justify-content: space-between; align-items: center; }
  .hero-text h1 { font-size: 58px; font-weight: 800; line-height: 1.1; letter-spacing: -2px; max-width: 500px; margin-bottom: 20px; }
  .hero-text h1 span { color: #ef4444; }
  .hero-text p { font-size: 18px; color: #666; margin-bottom: 36px; line-height: 1.6; }
  .shop-btn { background: #ef4444; color: #fff; padding: 15px 36px; border-radius: 10px; font-size: 16px; font-weight: 700; border: none; cursor: pointer; }
  .hero-image { font-size: 160px; }
  .products { padding: 80px 60px; max-width: 1200px; margin: 0 auto; }
  .products h2 { font-size: 36px; font-weight: 800; margin-bottom: 40px; }
  .product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .product-card { border-radius: 16px; overflow: hidden; border: 1px solid #f0f0f0; transition: all 0.2s; cursor: pointer; }
  .product-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
  .product-image { height: 200px; display: flex; align-items: center; justify-content: center; font-size: 72px; }
  .product-info { padding: 16px; }
  .product-info h3 { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
  .product-info p { font-size: 13px; color: #888; margin-bottom: 12px; }
  .product-footer { display: flex; justify-content: space-between; align-items: center; }
  .price { font-size: 18px; font-weight: 800; color: #ef4444; }
  .add-btn { background: #111; color: #fff; padding: 7px 16px; border-radius: 7px; font-size: 13px; font-weight: 600; border: none; cursor: pointer; }
  footer { text-align: center; padding: 40px; border-top: 1px solid #f0f0f0; color: #999; font-size: 14px; margin-top: 40px; }
</style>
</head>
<body>
<nav>
  <div class="logo">LUXE</div>
  <ul><li><a href="#">New In</a></li><li><a href="#">Collections</a></li><li><a href="#">Sale</a></li></ul>
  <div class="nav-right"><button class="cart-btn">🛒 Cart (0)</button></div>
</nav>
<div class="hero">
  <div class="hero-text">
    <h1>Style That<br/>Speaks <span>Volumes</span></h1>
    <p>Curated fashion for the modern individual. Free shipping on all orders over $75.</p>
    <button class="shop-btn">Shop the Collection</button>
  </div>
  <div class="hero-image">👗</div>
</div>
<div class="products">
  <h2>Featured Products</h2>
  <div class="product-grid">
    <div class="product-card"><div class="product-image" style="background:#fef2f2">👜</div><div class="product-info"><h3>Classic Tote Bag</h3><p>Premium leather, multiple colors</p><div class="product-footer"><span class="price">$129</span><button class="add-btn">Add to Cart</button></div></div></div>
    <div class="product-card"><div class="product-image" style="background:#eff6ff">🧥</div><div class="product-info"><h3>Wool Blazer</h3><p>Italian merino wool blend</p><div class="product-footer"><span class="price">$289</span><button class="add-btn">Add to Cart</button></div></div></div>
    <div class="product-card"><div class="product-image" style="background:#f0fdf4">👟</div><div class="product-info"><h3>Canvas Sneakers</h3><p>Minimalist everyday style</p><div class="product-footer"><span class="price">$89</span><button class="add-btn">Add to Cart</button></div></div></div>
    <div class="product-card"><div class="product-image" style="background:#fefce8">⌚</div><div class="product-info"><h3>Minimalist Watch</h3><p>Swiss movement, sapphire glass</p><div class="product-footer"><span class="price">$399</span><button class="add-btn">Add to Cart</button></div></div></div>
  </div>
</div>
<footer>Built with SiteGenius AI</footer>
</body>
</html>`;
}

function blogTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>The Journal</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Georgia', serif; background: #fafaf8; color: #1c1c1c; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 24px 80px; border-bottom: 1px solid #e8e4df; }
  .logo { font-size: 24px; font-weight: 700; letter-spacing: -0.5px; }
  nav ul { list-style: none; display: flex; gap: 32px; }
  nav ul li a { color: #555; text-decoration: none; font-size: 14px; font-family: system-ui, sans-serif; }
  .subscribe-btn { background: #1c1c1c; color: #fff; padding: 9px 20px; border-radius: 7px; font-size: 13px; font-family: system-ui, sans-serif; font-weight: 600; border: none; cursor: pointer; }
  .hero { text-align: center; padding: 80px 60px 60px; max-width: 800px; margin: 0 auto; }
  .hero .cat { color: #ef4444; font-size: 13px; font-family: system-ui; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 16px; }
  .hero h1 { font-size: 52px; line-height: 1.15; margin-bottom: 20px; letter-spacing: -1.5px; }
  .hero .meta { font-family: system-ui; font-size: 14px; color: #888; margin-bottom: 40px; }
  .hero .excerpt { font-size: 20px; color: #555; line-height: 1.7; }
  .posts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; padding: 60px 80px; max-width: 1300px; margin: 0 auto; }
  .posts h2 { grid-column: 1/-1; font-size: 28px; font-weight: 700; margin-bottom: 8px; }
  .post-card { cursor: pointer; }
  .post-card:hover .post-title { color: #ef4444; }
  .post-thumb { height: 180px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 60px; margin-bottom: 16px; }
  .post-cat { font-family: system-ui; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #ef4444; margin-bottom: 8px; }
  .post-title { font-size: 20px; line-height: 1.3; margin-bottom: 10px; transition: color 0.2s; }
  .post-meta { font-family: system-ui; font-size: 13px; color: #999; }
  footer { text-align: center; padding: 40px; border-top: 1px solid #e8e4df; color: #999; font-size: 14px; font-family: system-ui; margin-top: 40px; }
</style>
</head>
<body>
<nav>
  <div class="logo">The Journal</div>
  <ul><li><a href="#">Technology</a></li><li><a href="#">Design</a></li><li><a href="#">Culture</a></li></ul>
  <button class="subscribe-btn">Subscribe</button>
</nav>
<div class="hero">
  <div class="cat">Featured Story</div>
  <h1>The Rise of AI-First Design: What It Means for Creators</h1>
  <div class="meta">By Sarah Mitchell · March 22, 2026 · 8 min read</div>
  <p class="excerpt">As artificial intelligence reshapes every industry, designers and creators are discovering new ways to amplify their creative vision—not replace it.</p>
</div>
<div class="posts">
  <h2>Latest Articles</h2>
  <div class="post-card"><div class="post-thumb" style="background:#fef2f2">💻</div><div class="post-cat">Technology</div><h3 class="post-title">How LLMs Are Changing the Way We Write Code</h3><p class="post-meta">Mar 18, 2026 · 5 min</p></div>
  <div class="post-card"><div class="post-thumb" style="background:#f0fdf4">🎨</div><div class="post-cat">Design</div><h3 class="post-title">Brutalism is Back: The Return of Raw Interfaces</h3><p class="post-meta">Mar 15, 2026 · 7 min</p></div>
  <div class="post-card"><div class="post-thumb" style="background:#eff6ff">🚀</div><div class="post-cat">Startups</div><h3 class="post-title">From Zero to Launch: Building a SaaS in 30 Days</h3><p class="post-meta">Mar 12, 2026 · 10 min</p></div>
</div>
<footer>Built with SiteGenius AI</footer>
</body>
</html>`;
}

function agencyTemplate(_prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Creative Agency</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', system-ui, sans-serif; background: #f8f5f0; color: #1c1c1c; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 28px 60px; }
  .logo { font-size: 20px; font-weight: 800; letter-spacing: -0.5px; }
  nav ul { list-style: none; display: flex; gap: 40px; }
  nav ul li a { color: #555; text-decoration: none; font-size: 15px; }
  .contact-btn { background: #1c1c1c; color: #f8f5f0; padding: 10px 24px; border-radius: 999px; font-size: 14px; font-weight: 600; border: none; cursor: pointer; }
  .hero { padding: 80px 60px; max-width: 1100px; margin: 0 auto; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: #fff; border: 1px solid #e8e4df; border-radius: 999px; padding: 8px 16px; font-size: 13px; color: #ef4444; font-weight: 600; margin-bottom: 32px; }
  h1 { font-size: 80px; font-weight: 900; line-height: 0.95; letter-spacing: -4px; margin-bottom: 40px; }
  h1 em { font-style: italic; color: #ef4444; }
  .hero-footer { display: flex; justify-content: space-between; align-items: flex-end; }
  .hero-desc { font-size: 18px; color: #666; max-width: 400px; line-height: 1.7; }
  .cta-group { display: flex; gap: 12px; }
  .btn-dark { background: #1c1c1c; color: #fff; padding: 14px 32px; border-radius: 10px; font-size: 15px; font-weight: 600; border: none; cursor: pointer; }
  .btn-light { background: transparent; color: #1c1c1c; padding: 14px 32px; border-radius: 10px; font-size: 15px; font-weight: 600; border: 1.5px solid #ccc; cursor: pointer; }
  .work { padding: 80px 60px; }
  .work-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
  .work h2 { font-size: 36px; font-weight: 800; }
  .work-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 20px; }
  .work-item { border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 80px; }
  .work-item.tall { grid-row: span 2; height: 400px; }
  .work-item.short { height: 180px; }
  footer { text-align: center; padding: 40px; color: #999; font-size: 14px; margin-top: 40px; border-top: 1px solid #e8e4df; }
</style>
</head>
<body>
<nav>
  <div class="logo">FORMA</div>
  <ul><li><a href="#">Work</a></li><li><a href="#">Services</a></li><li><a href="#">About</a></li></ul>
  <button class="contact-btn">Start a Project</button>
</nav>
<div class="hero">
  <div class="hero-tag">✦ Creative Studio</div>
  <h1>We Build<br/><em>Bold</em><br/>Brands.</h1>
  <div class="hero-footer">
    <p class="hero-desc">A multidisciplinary creative studio specializing in brand identity, digital experiences, and campaign strategy.</p>
    <div class="cta-group">
      <button class="btn-dark">Our Work</button>
      <button class="btn-light">Get in Touch</button>
    </div>
  </div>
</div>
<div class="work">
  <div class="work-header"><h2>Recent Work</h2><a href="#" style="color:#ef4444;font-size:14px;font-weight:600">View All →</a></div>
  <div class="work-grid">
    <div class="work-item tall" style="background:linear-gradient(135deg,#fef2f2,#fde8d8)">🎨</div>
    <div class="work-item short" style="background:linear-gradient(135deg,#eff6ff,#dbeafe)">📐</div>
    <div class="work-item short" style="background:linear-gradient(135deg,#f0fdf4,#dcfce7)">🖥️</div>
    <div class="work-item short" style="background:linear-gradient(135deg,#fefce8,#fef9c3)">📷</div>
    <div class="work-item short" style="background:linear-gradient(135deg,#fdf4ff,#fae8ff)">✍️</div>
  </div>
</div>
<footer>Built with SiteGenius AI</footer>
</body>
</html>`;
}
