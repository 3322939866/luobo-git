const pptxgen = require('pptxgenjs');
const html2pptx = require('C:/Users/luobo、/.claude/skills/pptx/scripts/html2pptx');
const path = require('path');

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Claude';
  pptx.title = '义乌外贸整体流程';

  const slides = [
    'slide01_title.html',
    'slide02_intro.html',
    'slide03_overview.html',
    'slide04_step1.html',
    'slide05_step2.html',
    'slide06_step3.html',
    'slide07_step4.html',
    'slide08_step5.html',
    'slide09_step6.html',
    'slide10_step7.html',
    'slide11_summary.html',
    'slide12_end.html',
  ];

  for (const file of slides) {
    const filePath = path.join(__dirname, file);
    console.log(`Processing: ${file}`);
    await html2pptx(filePath, pptx);
  }

  const outputPath = path.join(__dirname, '..', '义乌外贸整体流程.pptx');
  await pptx.writeFile({ fileName: outputPath });
  console.log(`Done: ${outputPath}`);
}

build().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
