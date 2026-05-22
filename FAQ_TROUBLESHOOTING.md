# ❓ FAQ & Troubleshooting Guide

## 🆘 Common Issues & Solutions

### Issue 1: Portfolio not loading at all

**Problem:** Page shows blank or error
**Solutions:**
1. Refresh page (Ctrl+F5 or Cmd+Shift+R)
2. Clear browser cache
3. Try different browser
4. Check internet connection
5. Verify all files are in same folder

---

### Issue 2: Styles look broken/unstyled

**Problem:** No colors, fonts, or layout
**Solutions:**
1. Clear browser cache completely
   - Chrome: Ctrl+Shift+Del → Clear all
   - Firefox: Ctrl+Shift+Delete → Clear All
   
2. Hard refresh page
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

3. Check if `styles.css` is in same folder

4. Verify file path in HTML:
   ```html
   <link rel="stylesheet" href="styles.css">
   ```

5. Check browser console for errors (F12)

---

### Issue 3: Icons not displaying

**Problem:** Emojis show as blank boxes or Font Awesome icons missing

**Solutions:**

For Font Awesome icons:
1. Check internet connection (loading from CDN)
2. Verify CDN link in HTML:
   ```html
   <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
   ```

For emojis:
1. Make sure file is UTF-8 encoded
2. Verify emojis copied correctly from template
3. Try in different browser

---

### Issue 4: Fonts not loading

**Problem:** Fonts look generic/different from design

**Solutions:**
1. Check internet (Google Fonts loaded from CDN)
2. Wait for fonts to load (takes 2-3 seconds)
3. Hard refresh page
4. Check Google Fonts link:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
   ```

---

### Issue 5: Animations not working

**Problem:** Smooth animations don't play

**Solutions:**

1. **Slow Computer:**
   - Reduce particle count in HTML
   - Reduce animation complexity in CSS

2. **Browser Performance:**
   - Disable browser extensions
   - Close other tabs
   - Restart browser

3. **Disabled Animations:**
   - Check OS settings for "Reduce motion"
   - Enable animations in browser settings

4. **JavaScript Not Running:**
   - Check console (F12) for errors
   - Verify `script.js` is in correct location
   - Ensure JavaScript is enabled in browser

---

### Issue 6: Mobile view looks wrong

**Problem:** Layout broken on phone, menu not working

**Solutions:**

1. **Check Viewport Meta Tag:**
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```
   Should be in `<head>` section

2. **Test Responsive View:**
   - Press F12 in browser
   - Click device icon (toggle device toolbar)
   - Select different device sizes

3. **Common Mobile Issues:**
   - Font too small: Check media queries
   - Hamburger menu broken: Clear cache
   - Text overlapping: Adjust padding in CSS

4. **Fix Hamburger Menu:**
   In CSS, check:
   ```css
   .hamburger {
       display: flex;  /* Should be flex on mobile */
   }
   ```

---

### Issue 7: Links not working

**Problem:** Clicking social links, email, or GitHub doesn't work

**Solutions:**

1. **Check URL Format:**
   ```html
   <!-- Correct -->
   <a href="https://github.com/yourname">

   <!-- Wrong -->
   <a href="github.com/yourname">  <!-- Missing https:// -->
   ```

2. **Email Links:**
   ```html
   <a href="mailto:your@email.com">  <!-- Correct -->
   <a href="your@email.com">         <!-- Wrong -->
   ```

3. **Phone Links:**
   ```html
   <a href="tel:+1234567890">        <!-- Correct -->
   <a href="+1234567890">            <!-- Wrong -->
   ```

4. **Test Each Link:**
   - Right-click → Open in new tab
   - Verify destination is correct

---

### Issue 8: Form not working

**Problem:** Contact form submission does nothing

**This is intentional!**

The form uses mailto to open your email client. It:
- ✅ Opens your email app
- ✅ Populates with their message
- ✅ No backend needed
- ✅ Simple and reliable

If you want email integration:
1. Use Formspree (free tier available)
2. Use Basin.js
3. Use Netlify Forms (if deployed there)

---

### Issue 9: Resume download doesn't work

**Problem:** Download button does nothing

**Solutions:**

1. **Verify Resume File:**
   ```html
   <a href="./yakshresume__2_.pdf" download>
   ```
   File must be in same folder as HTML

2. **Check File Name:**
   - Is it exactly spelled the same?
   - Check capital letters
   - No spaces in file name (use hyphens)

3. **Test Download:**
   - Right-click link → Save as
   - Check Downloads folder

4. **Use Different Filename:**
   - Rename to: `resume.pdf`
   - Update HTML: `<a href="./resume.pdf" download>`

---

### Issue 10: Page loads too slowly

**Problem:** Takes 5+ seconds to load

**Solutions:**

1. **Reduce Particles:**
   Remove some `<div class="particle">` in HTML

2. **Disable Heavy Animations:**
   In CSS, reduce animation complexity

3. **Optimize Images:**
   - Use compressed images
   - Use modern formats (WebP)
   - Not needed here (no images)

4. **Minimize JavaScript:**
   Remove unused features from `script.js`

5. **Check Connection:**
   - Load speed depends on internet
   - Slower on 3G/4G

---

## ❓ FAQ - Frequently Asked Questions

### Q1: Do I need to host the portfolio?

**A:** Not required!
- You can open `index.html` directly (file://)
- But better to deploy online:
  - GitHub Pages (free)
  - Netlify (free)
  - Vercel (free)
- Takes 5 minutes to deploy

---

### Q2: Will my portfolio work offline?

**A:** Mostly yes
- Static HTML works offline
- But needs internet for:
  - Loading fonts (Google Fonts)
  - Loading icons (Font Awesome)
  - Social media links
  - External resources

**Solution:** Download fonts locally for offline use

---

### Q3: Can I use this portfolio for multiple projects?

**A:** Yes!
- Create separate folders: `portfolio-v1`, `portfolio-v2`
- Each with its own files
- Deploy each separately

---

### Q4: How often should I update portfolio?

**A:**
- **Monthly:** Fix bugs, add small updates
- **Quarterly:** Add new projects
- **Annually:** Major redesign if needed

---

### Q5: Should I use dark or light theme?

**A:** Stick with dark!
- Current design is dark theme
- Professional for tech roles
- Easier on eyes
- Trendy in 2024-2025

---

### Q6: Can I add a blog to portfolio?

**A:** Yes, multiple options:
1. **Medium Integration** (Embed articles)
2. **Dev.to Integration** (Auto-import posts)
3. **Build Blog Section** (Add HTML pages)
4. **Link External Blog** (Medium, Dev.to, etc.)

---

### Q7: How do I add a custom domain?

**A:**
1. Buy domain (₹99-500/year)
   - GoDaddy
   - Namecheap
   - Google Domains
   
2. Point to hosting:
   - GitHub Pages
   - Netlify
   - Vercel

3. Add CNAME file for custom domain

---

### Q8: Can I sell this template?

**A:** No!
- This is a custom portfolio created for you
- You can modify and use it
- But not sell or redistribute
- Build your own portfolio

---

### Q9: How do I add analytics?

**A:** Add Google Analytics:
1. Create GA account
2. Add this to HTML:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```
3. Replace `GA_ID` with your ID

---

### Q10: How do I add dark/light theme toggle?

**A:** This requires more coding:
1. Create new CSS class for light theme
2. Add toggle button
3. Use JavaScript to switch

**Recommendation:** Stick with dark theme for now

---

## 🐛 Debug Checklist

When something breaks:

1. **Check Browser Console** (F12)
   - Look for red errors
   - Google the error message

2. **Verify File Paths**
   - All files in same folder?
   - File names spelled correctly?

3. **Clear Cache**
   - Ctrl+Shift+Del
   - Select "All Time"
   - Check all boxes

4. **Try Different Browser**
   - Chrome, Firefox, Safari, Edge

5. **Check Internet**
   - For external fonts, icons
   - Open offline tools

6. **Restore Original Files**
   - Undo recent changes
   - Test original version

---

## 📞 Getting Help

### Where to Ask Questions

1. **Stack Overflow**
   - Best for coding issues
   - Tag: html, css, javascript

2. **MDN Web Docs**
   - Official web standards
   - https://developer.mozilla.org

3. **GitHub Issues**
   - Ask on portfolio repo

4. **AI Assistants**
   - ChatGPT, Claude, Gemini
   - Paste error message

### How to Ask Effectively

Include:
- Error message (if any)
- What you tried to do
- What you've already tried
- Screenshot (if visual issue)
- Browser and OS info

---

## 🔒 Security & Privacy

### Is this safe to deploy?

✅ Yes!
- No backend code
- No database
- No user data stored
- Pure frontend

### Privacy for Contact Form

- Form opens email client locally
- No data sent to servers
- Your email not visible in code
- Safe to share publicly

---

## ⚙️ Advanced Troubleshooting

### JavaScript Not Running

Check for errors:
```
1. Press F12
2. Go to Console tab
3. Look for red error messages
4. Note exact error
5. Search error message online
```

### CSS Not Applied

Check:
```
1. File location correct?
2. Filename matches: styles.css
3. Link tag in HTML correct?
4. No typos in CSS?
5. Browser cache cleared?
```

### Performance Issues

Check:
```
1. Too many particles? Reduce
2. Too many animations? Disable some
3. Large images? Optimize
4. Old computer? Simplify design
5. Slow internet? May load slowly
```

---

## 💡 Pro Debugging Tips

1. **Use Browser DevTools**
   - Right-click → Inspect (F12)
   - Check Elements tab for HTML
   - Check Console for JavaScript errors
   - Check Network for loading issues

2. **Test Step by Step**
   - Comment out sections
   - Test different parts
   - Find exact problem area

3. **Undo Recent Changes**
   - Save backup
   - Revert changes
   - Add back one at a time

4. **Google the Error**
   - Copy exact error message
   - Search on Google
   - Usually found on Stack Overflow

5. **Ask for Help**
   - Provide minimal example
   - Explain what you changed
   - Show error message

---

## 🆘 Emergency Contact

If stuck:
1. Clear all cache (Ctrl+Shift+Del)
2. Refresh page (Ctrl+F5)
3. Restart browser
4. Restart computer
5. Try different browser
6. Delete `styles.css` and download again
7. Restore from backup

---

## 📝 Final Tips

✅ **Do:**
- Keep backups
- Test changes
- Read error messages
- Search solutions online
- Ask for help when stuck

❌ **Don't:**
- Make too many changes at once
- Ignore error messages
- Edit files without saving backup
- Share sensitive information in HTML

---

**Still stuck? Remember:** Most issues are solved by:
1. Clearing cache
2. Hard refreshing
3. Restarting browser

Good luck! 🚀
