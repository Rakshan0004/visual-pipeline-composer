const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  console.log('Navigating to app...');
  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');
  console.log('App loaded.');

  // Drag a node onto the canvas first
  console.log('Dropping customInput node onto canvas...');
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'customInput' }));
    
    const dropEvent = new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 400,
      clientY: 300,
      dataTransfer
    });
    document.querySelector('.react-flow').dispatchEvent(dropEvent);
  });

  await new Promise(r => setTimeout(r, 1000));

  // Find the node element in the DOM
  const nodeSelector = '.react-flow__node[data-id="customInput-1"]';
  await page.waitForSelector(nodeSelector);

  // Get initial transform style of the node
  const initialTransform = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return el.style.transform;
  }, nodeSelector);
  console.log(`Initial transform: ${initialTransform}`);

  // Get bounding box of the node
  const nodeElement = await page.$(nodeSelector);
  const box = await nodeElement.boundingBox();
  console.log('Node bounding box:', box);

  if (box) {
    // Perform mouse drag
    console.log('Dragging node...');
    const startX = box.x + box.width / 2;
    const startY = box.y + box.height / 2;
    const endX = startX + 200;
    const endY = startY + 150;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await new Promise(r => setTimeout(r, 100));
    await page.mouse.move(endX, endY, { steps: 10 });
    await new Promise(r => setTimeout(r, 100));
    await page.mouse.up();
    
    await new Promise(r => setTimeout(r, 500));

    // Get final transform style of the node
    const finalTransform = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return el.style.transform;
    }, nodeSelector);
    console.log(`Final transform: ${finalTransform}`);

    if (finalTransform !== initialTransform) {
      console.log('DRAG TEST PASSED! The node moved successfully.');
    } else {
      console.error('DRAG TEST FAILED! The node did not move.');
    }
  } else {
    console.error('Could not find bounding box for node.');
  }

  await page.screenshot({ path: 'after_drag.png' });
  await browser.close();
})();
