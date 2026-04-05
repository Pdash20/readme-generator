const generateBtn = document.getElementById('generateBtn');
const outputBox = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');

generateBtn.addEventListener('click', () => {
    const name = document.getElementById('projectName').value;
    const desc = document.getElementById('description').value;
    const stack = document.getElementById('techStack').value;
    const features = document.getElementById('features').value;
    const install = document.getElementById('installation').value;
    const author = document.getElementById('author').value;

    if (!name || !desc) {
        alert("Please fill in the Project Name and Description!");
        return;
    }

    const readme = `# ${name}

> ${desc}

## 🛠️ Built With
${stack.split(',').map(s => `- ${s.trim()}`).join('\n')}

## ✨ Features
${features.split('\n').map(f => `- ${f.trim()}`).join('\n')}

## 🚀 Installation
\`\`\`bash
${install || 'npm install\nnpm start'}
\`\`\`

## 👤 Author
- GitHub: [@${author || 'username'}](https://github.com/${author || ''})
`;

    outputBox.textContent = readme;
});

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(outputBox.textContent);
    copyBtn.textContent = "✅ Copied!";
    setTimeout(() => copyBtn.textContent = "📋 Copy", 2000);
});