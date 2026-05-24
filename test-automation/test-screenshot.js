const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1280, height: 800 });

  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');

  // Drag first node
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customInput' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 300,
      clientY: 300,
      dataTransfer
    });
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });
  
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'after_first.png' });

  // Drag second node
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'llm' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 500,
      clientY: 300,
      dataTransfer
    });
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });
  
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'after_second.png' });

  // Drag third node
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customOutput' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 700,
      clientY: 300,
      dataTransfer
    });
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });
  
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'after_third.png' });

  await browser.close();
})();
