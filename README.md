# 7 Months Anniversary Interactive Website 💖

A beautiful, interactive web experience to celebrate 7 months of love. Features a password-protected entry, interactive animations, and a heartfelt message card.

## 🌟 Features

- **Password Protection**: Secure lock screen with custom password
- **Interactive Journey**: 5-stage progression with animations
- **Touch-Friendly**: Optimized for both desktop and mobile devices
- **Beautiful Design**: Romantic gradients and smooth animations
- **Photo Gallery**: Polaroid-style memories with captions
- **Flip Card**: Final message card with scrollable content
- **Confetti Effects**: Celebration animations throughout

## 📁 Project Structure

```
PremiiIdiot-7Months/
├── index.html           # Password lock screen (entry point)
├── seven_months.html    # Main anniversary experience
├── styles.css           # Custom styles and animations
├── script.js            # Interactive functionality
├── images/              # Photo gallery images
│   ├── cover.jpg
│   ├── longing.png
│   ├── wating.jpg
│   ├── missing.jpg
│   └── distance.jpg
└── README.md           # This file
```

## 🚀 Getting Started

### 1. Setup

Simply open `index.html` in a web browser to start the experience.

### 2. Customize Password

Edit `index.html` and find this line (around line 119):

```javascript
const correctPassword = "20025";
```

Change `"20025"` to your desired password.

### 3. Update Hint

Find this section in `index.html`:

```html
<p class="mt-6 text-white/30 text-xs">
    Hint: Your code name ✨
</p>
```

Change the hint text to match your password clue.

### 4. Replace Images

Add your own photos to the `images/` folder:
- `cover.jpg` - Card front image
- `longing.png` - First polaroid
- `wating.jpg` - Second polaroid
- `missing.jpg` - Third polaroid
- `distance.jpg` - Fourth polaroid

### 5. Customize Message

Edit `seven_months.html` and find the card back content (around line 145) to personalize your message.

## 🎨 Customization Options

### Change Colors

Edit `styles.css` to modify the color scheme:
- Background gradients (lines 1-10)
- Glow effects (lines 12-15)
- Card colors (lines 68-77)

### Modify Stages

Each stage is a separate `<div id="stage-X">` in `seven_months.html`. You can:
- Add/remove stages
- Change text content
- Modify animations
- Update timing in `script.js`

### Adjust Animations

Edit `script.js` to change:
- Hold duration (line 16)
- Transition timing (lines 5-10)
- Confetti effects (lines 24, 38)

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS/Android)

## 🛠️ Technologies Used

- HTML5
- CSS3 (with animations)
- JavaScript (ES6+)
- [Tailwind CSS](https://tailwindcss.com/) (via CDN)
- [Canvas Confetti](https://github.com/catdad/canvas-confetti) (celebrations)
- [Google Fonts](https://fonts.google.com/) (Shantell Sans)

## 💡 Tips

1. **Test the password** before sharing
2. **Check all images load** properly
3. **Test on mobile** to ensure touch interactions work
4. **Proofread your message** in the final card
5. **Consider hosting** on GitHub Pages or Netlify for easy sharing

## 🌐 Hosting Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Push your files
3. Enable GitHub Pages in settings
4. Share the URL

### Netlify (Free)
1. Drag and drop your folder
2. Get instant deployment
3. Share the provided URL

### Local Sharing
- Send the entire folder via email/cloud
- Recipient opens `index.html` locally

## 📝 License

This is a personal project. Feel free to use and modify for your own romantic gestures! ❤️

## 💌 Credits

Created with love for a special someone. 

---

**Password**: `20025`  
**Hint**: Your code name ✨
