const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  page.on('console', msg => {
    const text = msg.text();
    // Only print our custom store/ui logs or errors
    if (text.includes('[STORE]') || text.includes('[UI]') || msg.type() === 'error') {
      console.log(`[BROWSER LOG] ${text}`);
    }
  });

  console.log('Navigating to app...');
  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');
  console.log('App loaded.');

  // Click the test button a few times
  console.log('Clicking Test Add Node button twice...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const testBtn = buttons.find(b => b.textContent === 'Test Add Node');
    if (testBtn) {
      testBtn.click();
      setTimeout(() => testBtn.click(), 500);
    }
  });

  await new Promise(r => setTimeout(r, 1500));

  // Now simulate drag and drop
  console.log('Simulating Drop 1...');
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'llm' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 300,
      clientY: 300,
      dataTransfer
    });
    
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });

  await new Promise(r => setTimeout(r, 1000));

  console.log('Simulating Drop 2...');
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customOutput' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 500,
      clientY: 300,
      dataTransfer
    });
    
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });

  await new Promise(r => setTimeout(r, 2000));

  // Check final nodes in DOM
  const nodeCount = await page.evaluate(() => {
    return document.querySelectorAll('.react-flow__node').length;
  });
  console.log(`Final nodes in DOM: ${nodeCount}`);

  await browser.close();
})();
