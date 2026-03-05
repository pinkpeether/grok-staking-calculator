# 🚀 Deployment Guide - Grok-Stake-Sim

This guide covers deploying Grok-Stake-Sim to **ptdt.taxi** production server.

---

## Prerequisites

- Node.js 16+ installed
- Access to ptdt.taxi server (SSH/FTP)
- Built production bundle (`npm run build`)

---

## Step 1: Build Production Bundle

```bash
cd grok-stake-sim
npm install
npm run build
```

**Output**: `dist/` folder containing:
- `index.html` (entry point)
- `assets/` (bundled JS + CSS with hashed filenames)

---

## Step 2: Test Production Build Locally

```bash
npm run preview
```

Open `http://localhost:4173` and verify:
- ✅ Particle canvas animates
- ✅ Navigation links work
- ✅ Form validates correctly
- ✅ Simulation runs (mock Grok API)
- ✅ Results display with charts
- ✅ Footer links functional
- ✅ Responsive on mobile (DevTools)

---

## Step 3: Upload to ptdt.taxi

### Option A: Direct Server Upload (SSH/SCP)

```bash
# From project root
scp -r dist/* user@ptdt.taxi:/var/www/ptdt.taxi/grok-stake-sim/

# Or compress first
cd dist
tar -czf grok-stake-sim.tar.gz *
scp grok-stake-sim.tar.gz user@ptdt.taxi:/tmp/

# On server
ssh user@ptdt.taxi
cd /var/www/ptdt.taxi/
mkdir -p grok-stake-sim
cd grok-stake-sim
tar -xzf /tmp/grok-stake-sim.tar.gz
rm /tmp/grok-stake-sim.tar.gz
```

### Option B: FTP Upload (FileZilla/Cyberduck)

1. Connect to ptdt.taxi FTP
2. Navigate to `/public_html/` or `/www/`
3. Create folder: `grok-stake-sim/`
4. Upload entire `dist/*` contents

### Option C: Git Deploy (Automated)

```bash
# On server, setup Git deployment
cd /var/www/ptdt.taxi/
git clone https://github.com/pinkpeether/grok-stake-sim.git
cd grok-stake-sim
npm install
npm run build
ln -s dist/* ../grok-stake-sim-live/
```

---

## Step 4: Configure Web Server

### For Apache (.htaccess)

Create `.htaccess` in `grok-stake-sim/` folder:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /grok-stake-sim/

  # Redirect all to index.html (SPA)
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /grok-stake-sim/index.html [L]
</IfModule>

# Cache static assets
<FilesMatch "\.(js|css|png|jpg|jpeg|gif|svg|woff|woff2|ttf)$">
  Header set Cache-Control "max-age=31536000, public"
</FilesMatch>

# Compress text files
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

### For Nginx

Add to Nginx config (`/etc/nginx/sites-available/ptdt.taxi`):

```nginx
location /grok-stake-sim/ {
    alias /var/www/ptdt.taxi/grok-stake-sim/;
    try_files $uri $uri/ /grok-stake-sim/index.html;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|svg|woff|woff2|ttf)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Reload Nginx:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## Step 5: Verify Live Deployment

1. **Visit**: https://ptdt.taxi/grok-stake-sim/ (or `/grok-stake-sim.html`)

2. **Check Console**:
   - No 404 errors for assets
   - No CORS errors
   - No JavaScript errors

3. **Test Functionality**:
   - Form submission
   - Tier selection
   - Mock API simulation (2s delay)
   - Results display
   - Chart rendering
   - CTA link to stake.html

4. **Mobile Test**:
   - Open on phone/tablet
   - Check responsive layout
   - Test touch interactions

---

## Step 6: Update Navigation Links

### Add to ptdt.taxi Main Navigation

Edit navigation on main pages to include Grok-Stake-Sim:

```html
<!-- In ptdt.taxi header nav -->
<a href="/grok-stake-sim/" class="nav-link">🧮 Stake Sim</a>
```

### Update Grokfare Navigation

Edit `grokfare.html` to add link:

```html
<a href="/grok-stake-sim/" class="nav-link grok-tab">🧮 Stake Sim</a>
```

---

## Step 7: SEO & Social Integration

### Google Search Console

1. Submit new URL: `https://ptdt.taxi/grok-stake-sim/`
2. Request indexing
3. Verify sitemap includes new page

### Update Sitemap

Add to `sitemap.xml`:

```xml
<url>
  <loc>https://ptdt.taxi/grok-stake-sim/</loc>
  <lastmod>2026-03-05</lastmod>
  <changefreq>weekly</changefreq>
  <priority>0.8</priority>
</url>
```

### Social Media Announcement

**Twitter/X Post Template**:
```
🧮 NEW TOOL: Grok-Stake-Sim is LIVE! 

Calculate your $PTDT staking rewards with AI-powered projections.

✅ 3 Tiers: Bronze/Silver/Gold
✅ Real tokenomics: 60% burn + 40% yield
✅ Grok AI integration ready
✅ 30-day reward charts

Try it: https://ptdt.taxi/grok-stake-sim/

#PTDT #DeFi #GrokAI #Staking
```

---

## Step 8: Performance Optimization

### Measure Performance

```bash
# Lighthouse audit
npm install -g lighthouse
lighthouse https://ptdt.taxi/grok-stake-sim/ --view
```

**Target Scores**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

### Optimize if Needed

1. **Compress Images** (if any added later)
2. **Minify JS/CSS** (Vite does this automatically)
3. **Enable Gzip** (Apache/Nginx config)
4. **CDN** (optional: Cloudflare)

---

## Step 9: Monitoring & Analytics

### Add Google Analytics (Optional)

In `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Track Key Events

In `App.jsx`:

```javascript
// After successful simulation
gtag('event', 'simulation_complete', {
  'tier': tier,
  'amount': amount
});
```

---

## Step 10: Real Grok API Activation (Future)

When Grok API key is ready:

1. **Update Environment Variable**:
   ```bash
   # On server
   echo "VITE_GROK_API_KEY=your_actual_key" > .env.production
   ```

2. **Rebuild**:
   ```bash
   npm run build
   ```

3. **Upload**:
   ```bash
   scp -r dist/* user@ptdt.taxi:/var/www/ptdt.taxi/grok-stake-sim/
   ```

4. **Test Real API**:
   - Submit simulation
   - Verify Grok response format
   - Check error handling

---

## Rollback Plan

If deployment has issues:

```bash
# On server, backup current version first
mv /var/www/ptdt.taxi/grok-stake-sim /var/www/ptdt.taxi/grok-stake-sim.backup

# To rollback
rm -rf /var/www/ptdt.taxi/grok-stake-sim
mv /var/www/ptdt.taxi/grok-stake-sim.backup /var/www/ptdt.taxi/grok-stake-sim
```

---

## Maintenance Checklist

- [ ] Weekly: Check for broken links
- [ ] Monthly: Update dependencies (`npm update`)
- [ ] Quarterly: Review analytics data
- [ ] Annually: Renew SSL certificate (if not auto)

---

## Support

**Issues?** Contact:
- Email: dev@ptdt.taxi
- Telegram: @PeetherPTDT

---

**Deployment Complete! 🎉**

Your Grok-Stake-Sim is now live at: https://ptdt.taxi/grok-stake-sim/
