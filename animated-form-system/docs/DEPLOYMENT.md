# Deployment Guide

Complete guide for deploying the Animated Form System to production.

## 📋 Pre-Deployment Checklist

- [ ] All tests pass
- [ ] TypeScript compiles without errors
- [ ] ESLint shows no errors
- [ ] Build completes successfully
- [ ] Documentation is up to date
- [ ] Examples work correctly
- [ ] Performance is acceptable (LCP < 1.5s)
- [ ] Accessibility audit passes
- [ ] Cross-browser testing complete
- [ ] Mobile testing complete

## 🏗️ Build for Production

### 1. Install Dependencies

```bash
cd animated-form-system
npm install
```

### 2. Run Build

```bash
npm run build
```

This creates:
- `dist/animated-form.umd.js` - UMD bundle (for script tag embedding)
- `dist/animated-form.es.js` - ES module (for bundlers)
- `dist/index.es.js` - Main ES module export
- `dist/index.umd.js` - Main UMD export
- `dist/animated-form.css` - Bundled styles
- Source maps (`.map` files)

### 3. Verify Build

```bash
ls -lh dist/
```

Expected output:
```
animated-form.umd.js      (~150KB minified)
animated-form.es.js       (~140KB minified)
animated-form.css         (~20KB minified)
```

## 🌐 Deployment Options

### Option 1: CDN Deployment (Recommended)

#### Using a CDN Service (Cloudflare, AWS CloudFront, etc.)

1. **Upload files to CDN:**
```bash
# Example with AWS S3 + CloudFront
aws s3 sync dist/ s3://your-bucket/animated-form/v1.0.0/ \
  --exclude "*.map" \
  --cache-control "public, max-age=31536000, immutable"
```

2. **Update DNS/CDN configuration**

3. **Use in HTML:**
```html
<link rel="stylesheet" href="https://cdn.yoursite.com/animated-form/v1.0.0/animated-form.css">
<script src="https://cdn.yoursite.com/animated-form/v1.0.0/animated-form.umd.js"></script>
```

#### Benefits:
- ✅ Fast global delivery
- ✅ Automatic caching
- ✅ Version control
- ✅ Reduced server load

### Option 2: Self-Hosted

#### Deploy to Web Server

1. **Copy files to web server:**
```bash
scp -r dist/ user@yourserver.com:/var/www/html/animated-form/
```

2. **Configure web server:**

**Apache (.htaccess):**
```apache
# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/css application/javascript
</IfModule>

# Set cache headers
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>

# Gzip compression
<IfModule mod_gzip.c>
  mod_gzip_on Yes
  mod_gzip_item_include file \.(js|css)$
</IfModule>
```

**Nginx:**
```nginx
location /animated-form/ {
    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript;
    gzip_min_length 1000;
    
    # Cache headers
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

3. **Use in HTML:**
```html
<link rel="stylesheet" href="/animated-form/animated-form.css">
<script src="/animated-form/animated-form.umd.js"></script>
```

### Option 3: npm Package (Future)

```bash
npm publish
```

Then users can:
```bash
npm install @animated-form/core
```

## 🔒 Security Considerations

### 1. Content Security Policy (CSP)

Add to HTML `<head>`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self';
               script-src 'self' 'unsafe-inline' https://unpkg.com;
               style-src 'self' 'unsafe-inline';
               img-src 'self' data: https:;
               connect-src 'self' https://api.yoursite.com;
               font-src 'self' data:;">
```

### 2. Subresource Integrity (SRI)

Generate SRI hash:
```bash
openssl dgst -sha384 -binary dist/animated-form.umd.js | openssl base64 -A
```

Use in HTML:
```html
<script src="https://cdn.yoursite.com/animated-form.umd.js"
        integrity="sha384-YOUR_HASH_HERE"
        crossorigin="anonymous"></script>
```

### 3. CORS Configuration

**Server-side (if needed):**
```php
header('Access-Control-Allow-Origin: https://trusted-domain.com');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
```

## ⚡ Performance Optimization

### 1. Enable Compression

**Brotli (best):**
```bash
# Generate Brotli compressed files
for file in dist/*.js dist/*.css; do
  brotli -o "$file.br" "$file"
done
```

**Gzip:**
```bash
# Generate Gzip compressed files
for file in dist/*.js dist/*.css; do
  gzip -k "$file"
done
```

### 2. HTTP/2 Server Push

```html
<link rel="preload" href="/animated-form.css" as="style">
<link rel="preload" href="/animated-form.umd.js" as="script">
```

### 3. Resource Hints

```html
<link rel="dns-prefetch" href="https://unpkg.com">
<link rel="preconnect" href="https://unpkg.com" crossorigin>
```

## 📊 Monitoring

### 1. Error Tracking

**Setup Sentry (example):**
```javascript
// In your form initialization
AnimatedForm.render('#form', {
  ...props,
  onError: (error) => {
    // Log to error tracking service
    Sentry.captureException(error);
  }
});
```

### 2. Performance Monitoring

```javascript
// Track render time
const startTime = performance.now();

AnimatedForm.render('#form', {
  ...props,
  onSuccess: () => {
    const renderTime = performance.now() - startTime;
    // Log to analytics
    analytics.track('Form Rendered', { time: renderTime });
  }
});
```

### 3. Analytics

```javascript
AnimatedForm.render('#form', {
  ...props,
  onSubmit: async (values) => {
    // Track submission
    analytics.track('Form Submitted', {
      formType: 'contact',
      fields: Object.keys(values).length
    });
    
    // Your submission logic
  }
});
```

## 🚀 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to CDN
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        run: |
          aws s3 sync dist/ s3://your-bucket/animated-form/${{ github.ref_name }}/ \
            --cache-control "public, max-age=31536000, immutable"
```

## 📦 Versioning Strategy

### Semantic Versioning

- **Major (1.0.0):** Breaking changes
- **Minor (1.1.0):** New features, backward compatible
- **Patch (1.1.1):** Bug fixes

### Version URLs

Structure CDN URLs with versions:
```
https://cdn.yoursite.com/animated-form/v1.0.0/animated-form.umd.js
https://cdn.yoursite.com/animated-form/v1.1.0/animated-form.umd.js
https://cdn.yoursite.com/animated-form/latest/animated-form.umd.js
```

### Update Process

1. **Update version** in `package.json`
2. **Update CHANGELOG.md**
3. **Build:** `npm run build`
4. **Tag release:** `git tag v1.1.0`
5. **Deploy:** Push to CDN/server
6. **Update docs:** Link to new version

## 🔄 Rollback Strategy

### Quick Rollback

If issues arise:

1. **Revert CDN to previous version:**
```bash
aws s3 sync s3://your-bucket/animated-form/v1.0.0/ \
            s3://your-bucket/animated-form/latest/
```

2. **Or update HTML to use specific version:**
```html
<!-- Rollback from v1.1.0 to v1.0.0 -->
<script src="https://cdn.yoursite.com/animated-form/v1.0.0/animated-form.umd.js"></script>
```

## 🧪 Production Testing

### 1. Smoke Tests

After deployment, verify:

```bash
# Check files are accessible
curl -I https://yoursite.com/animated-form/animated-form.umd.js

# Check file size
curl -s https://yoursite.com/animated-form/animated-form.umd.js | wc -c

# Check compression
curl -H "Accept-Encoding: gzip" -I https://yoursite.com/animated-form/animated-form.umd.js
```

### 2. Integration Tests

Test on actual pages:
- [ ] Form renders correctly
- [ ] Submissions work
- [ ] Validation functions
- [ ] Animations work
- [ ] Mobile responsive
- [ ] No console errors

### 3. Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 10 https://yoursite.com/contact-form

# Using k6
k6 run load-test.js
```

## 📱 Mobile Optimization

### 1. Reduce Bundle Size

```bash
# Analyze bundle
npm run build -- --mode production --report
```

### 2. Lazy Loading

```javascript
// Load form only when needed
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadAnimatedForm();
      observer.disconnect();
    }
  });
  observer.observe(document.getElementById('form-container'));
}
```

## 🌍 Multi-Environment Setup

### Development
```javascript
// dev.config.js
export default {
  apiUrl: 'http://localhost:3000',
  enableDebug: true,
  enableSourceMaps: true
};
```

### Staging
```javascript
// staging.config.js
export default {
  apiUrl: 'https://staging-api.yoursite.com',
  enableDebug: true,
  enableSourceMaps: true
};
```

### Production
```javascript
// prod.config.js
export default {
  apiUrl: 'https://api.yoursite.com',
  enableDebug: false,
  enableSourceMaps: false
};
```

## 🔧 Troubleshooting

### Issue: Files not loading

1. Check network tab in browser DevTools
2. Verify CORS headers
3. Check file paths
4. Verify CDN/server configuration

### Issue: Performance slow

1. Check if compression is enabled
2. Verify cache headers
3. Use CDN if self-hosted
4. Check bundle size

### Issue: Styles not applying

1. Check if CSS file is loaded
2. Verify no CSS conflicts
3. Check browser console for errors
4. Test in incognito mode

## 📞 Support

For deployment issues:
- Check [documentation](../README.md)
- Review [troubleshooting guide](./API.md#troubleshooting)
- Open [GitHub issue](https://github.com/yourrepo/issues)

## ✅ Post-Deployment Checklist

- [ ] All files accessible via CDN/server
- [ ] Compression enabled and working
- [ ] Cache headers set correctly
- [ ] HTTPS working
- [ ] Forms submit successfully
- [ ] No console errors
- [ ] Performance metrics acceptable
- [ ] Mobile testing complete
- [ ] Error tracking configured
- [ ] Analytics working
- [ ] Documentation updated
- [ ] Team notified

---

**Congratulations! Your Animated Form System is now live! 🎉**
