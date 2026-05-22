# 🎨 Portfolio Customization Templates

## Quick Copy-Paste Code Snippets

### 📝 Add a New Project Card

Copy this code and paste it in the projects section of index.html:

```html
<div class="project-card">
    <div class="project-header">
        <div class="project-icon">🎯</div>
        <h3>Your Project Name</h3>
    </div>
    <p class="project-description">
        Brief description of what your project does, what problem it solves, 
        and what technologies you used. Keep it concise and impactful.
    </p>
    <div class="tech-tags">
        <span class="tech-tag">Technology 1</span>
        <span class="tech-tag">Technology 2</span>
        <span class="tech-tag">Technology 3</span>
    </div>
    <div class="project-links">
        <a href="https://github.com/yourname/project-name" target="_blank" class="project-link">
            <i class="fab fa-github"></i> GitHub
        </a>
    </div>
</div>
```

**What to customize:**
- Replace `🎯` with relevant emoji for your project
- Change "Your Project Name" to actual project name
- Write compelling project description
- Update technology tags to match your tech stack
- Replace GitHub link with your actual project repository
- (Optional) Add live demo link

---

### 💪 Add a New Skill

Copy this code and paste it in the skills section:

```html
<div class="skill-card">
    <div class="skill-icon">🔧</div>
    <h4>Skill Name</h4>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
    <span class="skill-percent">85%</span>
</div>
```

**What to customize:**
- Change emoji to relevant icon for skill
- Replace "Skill Name" with actual skill name
- Update width percentage (0-100%) based on proficiency
- Update displayed percentage to match width

**Common Proficiency Levels:**
- Expert: 90-100%
- Advanced: 75-89%
- Intermediate: 60-74%
- Beginner: 40-59%

---

### 🎓 Add Achievement/Certification

Copy this code and paste in achievements section:

```html
<div class="achievement-item">
    <i class="fas fa-trophy"></i>
    <div>
        <h4>Achievement Title</h4>
        <p>Brief description of your achievement, certificate, or award</p>
    </div>
</div>
```

**What to customize:**
- Change icon (fas fa-trophy) to relevant Font Awesome icon
- Add achievement title
- Describe what it represents

**Common Icons:**
- `fas fa-trophy` - Awards/prizes
- `fas fa-star` - Achievements
- `fas fa-medal` - Honors
- `fas fa-graduation-cap` - Education
- `fas fa-certificate` - Certificates
- `fas fa-rocket` - Milestones

---

### 🔗 Add Social Link

Copy this code and add to social links:

```html
<a href="https://your-profile-url.com" target="_blank" class="social-icon" title="Platform Name">
    <i class="fab fa-platform-name"></i>
</a>
```

**What to customize:**
- Replace URL with your actual profile
- Change "Platform Name" to actual platform
- Update icon class with Font Awesome icon

**Common Platforms:**
- GitHub: `fab fa-github`
- LinkedIn: `fab fa-linkedin`
- Twitter: `fab fa-twitter`
- Instagram: `fab fa-instagram`
- Email: `fas fa-envelope`
- Portfolio: `fas fa-globe`
- CodePen: `fab fa-codepen`

---

### 📧 Contact Card Template

```html
<div class="contact-card">
    <i class="fas fa-icon"></i>
    <div>
        <h4>Category</h4>
        <a href="https://link">Your Contact Info</a>
    </div>
</div>
```

**Examples:**

**Email:**
```html
<div class="contact-card">
    <i class="fas fa-envelope"></i>
    <div>
        <h4>Email</h4>
        <a href="mailto:your@email.com">your@email.com</a>
    </div>
</div>
```

**Phone:**
```html
<div class="contact-card">
    <i class="fas fa-phone"></i>
    <div>
        <h4>Phone</h4>
        <a href="tel:+1234567890">+91 XXXX XXXX XX</a>
    </div>
</div>
```

**Location:**
```html
<div class="contact-card">
    <i class="fas fa-map-marker-alt"></i>
    <div>
        <h4>Location</h4>
        <p>City, State, Country</p>
    </div>
</div>
```

---

## 🎨 Color Scheme Templates

### Preset Color Schemes

Replace the `:root` variables in `styles.css` with these:

**Modern Cyan (Current)**
```css
:root {
    --primary-color: #00d9ff;
    --secondary-color: #7c3aed;
    --accent-color: #ec4899;
}
```

**Tech Purple**
```css
:root {
    --primary-color: #a78bfa;
    --secondary-color: #7c3aed;
    --accent-color: #06b6d4;
}
```

**Ocean Blue**
```css
:root {
    --primary-color: #0ea5e9;
    --secondary-color: #1e40af;
    --accent-color: #06b6d4;
}
```

**Sunset Orange**
```css
:root {
    --primary-color: #fb923c;
    --secondary-color: #ea580c;
    --accent-color: #dc2626;
}
```

**Mint Green**
```css
:root {
    --primary-color: #10b981;
    --secondary-color: #059669;
    --accent-color: #06b6d4;
}
```

**Neon Pink**
```css
:root {
    --primary-color: #ec4899;
    --secondary-color: #db2777;
    --accent-color: #a78bfa;
}
```

---

## ✍️ Content Templates

### About Section Template

Replace your about section with this structure:

```html
<p>
    I'm a <strong>motivated AI & ML student</strong> at [Your College], 
    with a strong foundation in [your strengths]. My passion lies in 
    [your passion area].
</p>

<p>
    Beyond academics, I'm a [your personality trait] who 
    [relevant achievement or characteristic]. I approach every project with 
    [your approach/mindset].
</p>

<p>
    I'm particularly interested in:
</p>

<ul class="interest-list">
    <li><span class="bullet">→</span> Interest 1</li>
    <li><span class="bullet">→</span> Interest 2</li>
    <li><span class="bullet">→</span> Interest 3</li>
    <li><span class="bullet">→</span> Interest 4</li>
</ul>
```

---

### Hero Description Template

```html
<p class="hero-description">
    [Your job title] passionate about [your interests], 
    [what you do], and [your goals]. 
    [Optional: Add a unique characteristic or achievement].
</p>
```

**Examples:**

Option 1:
```
AI/ML Engineering Student passionate about building intelligent systems, 
solving complex problems, and creating innovative software solutions that 
make an impact.
```

Option 2:
```
Full Stack Developer passionate about web technologies, machine learning 
applications, and end-to-end project development. Always learning, 
always building.
```

Option 3:
```
AI Engineer passionate about automation, smart systems, and applying 
cutting-edge technology to real-world challenges.
```

---

## 📊 Statistics Templates

### Update Counter Values

In the About section, modify these numbers:

```html
<div class="stat-card">
    <div class="stat-number" data-count="20">0</div>
    <div class="stat-label">Projects Completed</div>
</div>

<div class="stat-card">
    <div class="stat-number" data-count="150">0</div>
    <div class="stat-label">GitHub Contributions</div>
</div>

<div class="stat-card">
    <div class="stat-number" data-count="500">0</div>
    <div class="stat-label">Hours Coding</div>
</div>
```

**Tips for realistic numbers:**
- **Projects**: Count academic + personal projects
- **GitHub Contributions**: Check your GitHub profile
- **Hours**: 2-3 hours/day × 365 days = 730-1095 hours/year
- **LinkedIn Connections**: 50-200+ is good for students

---

## 🎯 Text Content Ideas

### Project Descriptions - Formula

**[What it does] + [Technologies] + [Impact/Learning]**

Examples:

```
1. Web application for managing apartment societies built with Python 
Django and MySQL. Handles tenant management, bill tracking, and complaint 
resolution for 50+ residents.

2. Booking platform for cricket grounds with real-time availability 
management. Built with React frontend and Node.js backend with Stripe 
integration.

3. Machine learning model that predicts equipment maintenance needs with 
85% accuracy, reducing downtime by 40%.
```

### Skill Tags Ideas

**Must-Have:**
- Languages: Python, JavaScript, Java, C++
- Databases: SQL, MySQL, MongoDB
- Web: HTML, CSS, React, Node.js

**Good-to-Have:**
- ML/AI: TensorFlow, Scikit-learn, Pandas
- Tools: Git, Docker, Linux
- Other: REST APIs, Firebase, AWS

**Nice-to-Have:**
- Advanced: Deep Learning, NLP, Computer Vision
- Cloud: AWS, GCP, Azure
- DevOps: Docker, Kubernetes, CI/CD

---

## 🚀 Animation Customization

### Adjust Typing Speed

In `script.js`, find this section:

```javascript
setTimeout(typeText, isDeleting ? 50 : 100);
```

Change numbers to adjust speed:
- 50ms = very fast
- 100ms = normal (current)
- 150ms = slow
- 200ms = very slow

### Adjust Counter Animation Speed

Find this in `script.js`:

```javascript
const duration = 2000;
```

Change 2000 to:
- 1000 = 1 second (very fast)
- 2000 = 2 seconds (normal, current)
- 3000 = 3 seconds (slow)
- 4000 = 4 seconds (very slow)

### Change Particle Count

In `index.html`, add more particles:

```html
<div class="particle" style="--x: 30%; --y: 70%; --size: 130px;"></div>
<div class="particle" style="--x: 60%; --y: 40%; --size: 110px;"></div>
<div class="particle" style="--x: 90%; --y: 50%; --size: 140px;"></div>
```

More particles = more visually impressive but slower performance

---

## 📱 Mobile Optimization

### Adjust Mobile Font Sizes

In `styles.css`, find the mobile media queries and modify:

```css
@media (max-width: 768px) {
    .hero-title {
        font-size: 42px;  /* Change this */
    }
    
    .hero-subtitle {
        font-size: 18px;  /* Change this */
    }
}
```

### Adjust Mobile Padding

For smaller devices:

```css
@media (max-width: 480px) {
    .container {
        padding: 0 15px;  /* Change from 0 20px */
    }
    
    section {
        padding: 40px 0;  /* Change from 60px 0 */
    }
}
```

---

## 🎨 Typography Customization

### Change Primary Font

In `index.html`, find:

```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
```

And in `styles.css`:

```css
body {
    font-family: 'Space Grotesk', sans-serif;
}
```

**Alternative Fonts:**

Google Fonts alternatives:
- Poppins (modern, friendly)
- Inter (clean, minimal)
- Outfit (geometric, professional)
- Commissioner (unique, bold)
- Work Sans (versatile)

### Change Font Sizing

In `styles.css`:

```css
.hero-title {
    font-size: 64px;  /* Change this for title size */
}

.hero-subtitle {
    font-size: 24px;  /* Change this for subtitle */
}

.section-header h2 {
    font-size: 48px;  /* Change for section headers */
}
```

---

## ✅ Customization Checklist

- [ ] Updated all personal information
- [ ] Changed all social media links
- [ ] Added your projects
- [ ] Updated your skills
- [ ] Changed colors (if desired)
- [ ] Updated resume link
- [ ] Tested on mobile
- [ ] Checked all links work
- [ ] No spelling mistakes
- [ ] Tested in different browsers

---

## 🔗 Useful Resources

### Icons
- Font Awesome: https://fontawesome.com/icons
- Emoji: https://emojipedia.org

### Colors
- Color Picker: https://colorpicker.com
- Gradient Generator: https://gradientgenerator.com
- Color Schemes: https://coolors.co

### Fonts
- Google Fonts: https://fonts.google.com
- Font Pairing Guide: https://www.fontpairings.com

### Inspiration
- Dribbble: https://dribbble.com
- Behance: https://behance.net
- CodePen: https://codepen.io

---

## 🎯 Pro Tips

1. **Keep it Consistent**: Use same fonts, colors, spacing throughout
2. **Less is More**: Don't overcomplicate - simple is professional
3. **Mobile First**: Always check mobile view first
4. **Fast Loading**: Optimize images and remove unnecessary animations
5. **Regular Updates**: Add new projects every 3 months
6. **Proofread**: Check spelling and grammar multiple times

---

**Happy Customizing! 🚀**

Remember: Your portfolio should reflect YOUR personality and work. 
Make it unique, keep it updated, and share it proudly!
