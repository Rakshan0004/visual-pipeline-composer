const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  let alertText = null;
  // Listen for the native alert dialog
  page.on('dialog', async dialog => {
    alertText = dialog.message();
    console.log(`[ALERT DETECTED] ${alertText}`);
    await dialog.accept();
  });

  console.log('Navigating to app...');
  await page.goto('http://localhost:3000');
  await page.waitForSelector('.react-flow');
  console.log('App loaded.');

  // Drop a Text Node onto the canvas
  console.log('Dropping text node...');
  await page.evaluate(() => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: 'text' }));
    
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

  const textNodeSelector = '.react-flow__node[data-id="text-1"]';
  await page.waitForSelector(textNodeSelector);

  // Get initial dimensions
  const initialBoundingBox = await (await page.$(textNodeSelector)).boundingBox();
  console.log('Initial Text Node bounding box:', initialBoundingBox);

  // Type some text to declare variables: "val: {{varA}} and {{varB}}"
  console.log('Focusing textarea and typing...');
  const textareaSelector = `${textNodeSelector} textarea`;
  await page.focus(textareaSelector);
  
  // Clear default text (which is '{{input}}') first
  await page.evaluate((sel) => {
    document.querySelector(sel).value = '';
  }, textareaSelector);
  
  await page.keyboard.type('Hello {{varA}} and {{varB}}!');
  // Wait for React state to update handles and re-render
  await new Promise(r => setTimeout(r, 1000));

  // Get final dimensions
  const finalBoundingBox = await (await page.$(textNodeSelector)).boundingBox();
  console.log('Final Text Node bounding box after typing:', finalBoundingBox);

  if (finalBoundingBox.width !== initialBoundingBox.width || finalBoundingBox.height !== initialBoundingBox.height) {
    console.log('RESIZE TEST PASSED! The text node dimensions changed dynamically.');
  } else {
    console.error('RESIZE TEST FAILED! The text node did not change dimensions.');
  }

  // Check if target handles for varA and varB were created on the left
  const targetHandles = await page.evaluate((nodeSel) => {
    const node = document.querySelector(nodeSel);
    const handles = Array.from(node.querySelectorAll('.react-flow__handle-left, .handle-target'));
    return handles.map(h => ({
      id: h.getAttribute('data-handleid'),
      html: h.outerHTML
    }));
  }, textNodeSelector);
  console.log('Dynamic Target Handles found:', targetHandles);

  const hasVarA = targetHandles.some(h => h.id && h.id.includes('varA'));
  const hasVarB = targetHandles.some(h => h.id && h.id.includes('varB'));
  if (hasVarA && hasVarB) {
    console.log('DYNAMIC HANDLES TEST PASSED! Handles for varA and varB were created.');
  } else {
    console.error('DYNAMIC HANDLES TEST FAILED!');
  }

  // Click Submit / Run Pipeline
  console.log('Clicking Run Pipeline button...');
  await page.click('.btn-submit-premium');
  
  // Wait for the alert and modal to show up
  await new Promise(r => setTimeout(r, 1500));

  if (alertText) {
    console.log('SUBMISSION ALERT TEST PASSED!');
  } else {
    console.error('SUBMISSION ALERT TEST FAILED! No alert was triggered.');
  }

  // Check if results modal overlay is visible
  const modalVisible = await page.evaluate(() => {
    return document.querySelector('.submit-modal-container') !== null;
  });
  console.log('Results modal overlay is visible:', modalVisible);

  await page.screenshot({ path: 'after_text_node_test.png' });
  await browser.close();
})();
