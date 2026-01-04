// FAQ Data for Hachi wa AI Chatbot
export const faqData = [
  {
    id: 1,
    category: 'Getting Started',
    question: 'How do I install Web Foundation?',
    answer: 'You can install Web Foundation in three ways:\n\n1. **NPX (Recommended)**: `npx @hachiwastudios/web-foundation my-project`\n2. **NPM**: `npm install @hachiwastudios/web-foundation`\n3. **CDN**: Add the CSS link to your HTML: `<link rel="stylesheet" href="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/css/utility.css">`',
    tags: ['installation', 'setup', 'beginner']
  },
  {
    id: 2,
    category: 'Getting Started',
    question: 'Is Web Foundation free to use?',
    answer: 'Yes! Web Foundation is completely free and open source under the MIT license. You can use it for personal projects, commercial applications, or anything else without any restrictions.',
    tags: ['license', 'free', 'beginner']
  },
  {
    id: 3,
    category: 'Getting Started',
    question: 'Can I use this for commercial projects?',
    answer: 'Absolutely! Web Foundation is released under the MIT license, which means you can use it for any purpose, including commercial projects, without any attribution requirements (though we always appreciate credit!).',
    tags: ['license', 'commercial', 'beginner']
  },
  {
    id: 4,
    category: 'Features',
    question: 'How many themes are available?',
    answer: 'Web Foundation comes with 15 professionally designed themes: default, dark, portfolio, girly, gaming, hacker, corporate, nature, creative, minimal, sunset, tech, pastel, ocean, and retro. You can switch themes easily using the `data-theme` attribute.',
    tags: ['themes', 'design', 'features']
  },
  {
    id: 5,
    category: 'Features',
    question: 'What utility classes are included?',
    answer: 'Web Foundation includes 800+ utility classes covering:\n- Typography (font sizes, weights, alignment)\n- Spacing (margins, padding)\n- Layout (flexbox, grid)\n- Colors (semantic and theme-aware)\n- Borders, shadows, and effects\n- Responsive utilities\n\nCheck the documentation for the complete list!',
    tags: ['utilities', 'classes', 'features']
  },
  {
    id: 6,
    category: 'Features',
    question: 'Does it support custom values like Tailwind?',
    answer: 'Yes! Web Foundation supports bracket syntax for custom values. For example:\n- `text-[38px]` for custom font size\n- `w-[420px]` for custom width\n- `gap-[2.5rem]` for custom gap\n\nYou can use any valid CSS value inside brackets!',
    tags: ['custom values', 'tailwind', 'features']
  },
  {
    id: 7,
    category: 'JavaScript',
    question: 'What JavaScript features are included?',
    answer: 'Web Foundation includes 20+ JavaScript utilities:\n- Typewriter effects (4 styles)\n- Scroll animations\n- Modals and popups\n- Accordions\n- Tabs\n- Theme switcher\n- Form validation\n- Hamburger menu\n- Tooltips, dropdowns, and more!\n\nAll features auto-initialize on page load.',
    tags: ['javascript', 'features', 'animations']
  },
  {
    id: 8,
    category: 'JavaScript',
    question: 'How do I use the typewriter effect?',
    answer: 'Add the `data-typewriter` attribute to any element:\n\n```html\n<h1 data-typewriter="Hello, World!" \n    data-typewriter-speed="100"\n    data-typewriter-style="default">\n</h1>\n```\n\nAvailable styles: default, realistic, cmd, hacker.\nSpeed is in milliseconds (default: 100).',
    tags: ['typewriter', 'javascript', 'animations']
  },
  {
    id: 9,
    category: 'Troubleshooting',
    question: 'The styles are not working. What should I check?',
    answer: '1. Make sure you\'ve included the correct CDN link or installed the package properly\n2. Check that the `data-theme` attribute is set on your `<html>` tag\n3. Verify your class names are spelled correctly\n4. Clear your browser cache\n5. Check the browser console for any errors',
    tags: ['troubleshooting', 'styles', 'debug']
  },
  {
    id: 10,
    category: 'Troubleshooting',
    question: 'How do I report bugs?',
    answer: 'Please open an issue on our GitHub repository at github.com/hachiwastudios/web-foundation. Include:\n- A clear description of the bug\n- Steps to reproduce\n- Expected vs actual behavior\n- Browser and version\n- Code examples if possible',
    tags: ['bugs', 'issues', 'github', 'support']
  },
  {
    id: 11,
    category: 'Advanced',
    question: 'Can I customize the themes?',
    answer: 'Yes! You can override CSS custom properties to customize themes:\n\n```css\n[data-theme="dark"] {\n  --primary-500: #your-color;\n  --bg-body: #your-background;\n  /* Add more overrides */\n}\n```\n\nOr create entirely new themes by defining all the necessary CSS variables.',
    tags: ['customization', 'themes', 'advanced']
  },
  {
    id: 12,
    category: 'Advanced',
    question: 'Is there React support?',
    answer: 'React support is planned for version 2.0! For now, you can use Web Foundation with React by:\n1. Importing the CSS file in your React app\n2. Using the utility classes on your components\n3. Manually initializing JavaScript features if needed\n\nA dedicated React package is coming soon!',
    tags: ['react', 'framework', 'roadmap', 'future']
  },
  {
    id: 13,
    category: 'Contributing',
    question: 'Can I contribute to the project?',
    answer: 'Yes! We welcome contributions:\n- Report bugs and request features on GitHub\n- Submit pull requests with improvements\n- Share your projects in the showcase\n- Help improve documentation\n- Spread the word!\n\nCheck our GitHub repository for contribution guidelines.',
    tags: ['contribute', 'community', 'github']
  },
  {
    id: 14,
    category: 'Troubleshooting',
    question: 'Do I need build tools to use Web Foundation?',
    answer: 'No! Web Foundation works without any build tools. Just include the CSS and JS files via CDN or npm, and you\'re good to go. No webpack, no babel, no configuration needed!',
    tags: ['build tools', 'setup', 'beginner']
  },
  {
    id: 15,
    category: 'Features',
    question: 'Is Web Foundation responsive?',
    answer: 'Yes! Web Foundation includes responsive utilities with breakpoint prefixes:\n- `sm:` for small screens (640px+)\n- `md:` for medium screens (768px+)\n- `lg:` for large screens (1024px+)\n- `xl:` for extra large screens (1280px+)\n\nExample: `class="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`',
    tags: ['responsive', 'mobile', 'features']
  }
];

// Export categories for filtering
export const faqCategories = ['All', 'Getting Started', 'Features', 'JavaScript', 'Troubleshooting', 'Advanced', 'Contributing'];
