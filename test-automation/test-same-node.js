const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  page.on('console', msg => {
    const text = msg.text();
    // Print specifically the node IDs from UI
    if (text.includes('Generated nodeID')) {
      console.log(`[BROWSER LOG] ${text}`);
    }
  });

  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');

  // Drag 3 of the SAME node
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => {
      const dataTransfer = new DataTransfer();
      dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customInput' }));
      
      const dropEvent = new DragEvent('drop', {
        bubbles: true,
        cancelable: true,
        clientX: 300 + Math.random() * 50,
        clientY: 300 + Math.random() * 50,
        dataTransfer
      });
      document.querySelector('.react-flow').dispatchEvent(dropEvent);
    });
    await new Promise(r => setTimeout(r, 500));
  }

  // Check final nodes in DOM and their data-id attributes
  const nodeIds = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.react-flow__node')).map(n => n.getAttribute('data-id'));
  });
  console.log(`Final nodes in DOM: ${nodeIds.join(', ')}`);

  await browser.close();
})();
