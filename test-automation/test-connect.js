const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  page.on('console', msg => {
    console.log(`[BROWSER LOG] ${msg.text()}`);
  });

  page.on('pageerror', err => {
    console.error(`[BROWSER ERROR] ${err.toString()}`);
  });

  console.log('Navigating to app...');
  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');
  console.log('App loaded.');

  // Drop customInput and customOutput nodes
  console.log('Dropping customInput node...');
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

  console.log('Dropping customOutput node...');
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customOutput' }));
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 600,
      clientY: 300,
      dataTransfer
    });
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });

  await new Promise(r => setTimeout(r, 1000));

  // Find handles
  const sourceHandleSelector = '.react-flow__node[data-id="customInput-1"] .react-flow__handle-right';
  const targetHandleSelector = '.react-flow__node[data-id="customOutput-1"] .react-flow__handle-left';

  await page.waitForSelector(sourceHandleSelector);
  await page.waitForSelector(targetHandleSelector);

  const sourceBox = await (await page.$(sourceHandleSelector)).boundingBox();
  const targetBox = await (await page.$(targetHandleSelector)).boundingBox();

  console.log('Source Handle Box:', sourceBox);
  console.log('Target Handle Box:', targetBox);

  if (sourceBox && targetBox) {
    console.log('Attempting to connect handles...');
    
    const startX = sourceBox.x + sourceBox.width / 2;
    const startY = sourceBox.y + sourceBox.height / 2;
    const endX = targetBox.x + targetBox.width / 2;
    const endY = targetBox.y + targetBox.height / 2;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await new Promise(r => setTimeout(r, 100));
    await page.mouse.move(endX, endY, { steps: 10 });
    await new Promise(r => setTimeout(r, 100));
    await page.mouse.up();

    await new Promise(r => setTimeout(r, 1000));

    // Check if an edge element exists in DOM
    const edgeCount = await page.evaluate(() => {
      return document.querySelectorAll('.react-flow__edge').length;
    });
    console.log(`Number of edges in DOM: ${edgeCount}`);

    if (edgeCount > 0) {
      console.log('CONNECTION TEST PASSED!');
    } else {
      console.error('CONNECTION TEST FAILED!');
    }
  } else {
    console.error('Could not locate bounding boxes for handles.');
  }

  await page.screenshot({ path: 'after_connection_test.png' });
  await browser.close();
})();
