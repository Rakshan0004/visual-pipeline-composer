const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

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

  // Find handles and connect
  const sourceHandleSelector = '.react-flow__node[data-id="customInput-1"] .react-flow__handle-right';
  const targetHandleSelector = '.react-flow__node[data-id="customOutput-1"] .react-flow__handle-left';

  await page.waitForSelector(sourceHandleSelector);
  await page.waitForSelector(targetHandleSelector);

  const sourceBox = await (await page.$(sourceHandleSelector)).boundingBox();
  const targetBox = await (await page.$(targetHandleSelector)).boundingBox();

  if (sourceBox && targetBox) {
    console.log('Connecting handles...');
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

    // Check edge exists
    let edgeCount = await page.evaluate(() => {
      return document.querySelectorAll('.react-flow__edge').length;
    });
    console.log(`Edges in DOM before deletion: ${edgeCount}`);

    // Click the edge to select it
    // Wait, the edge path has an overlay or is clickable. Let's find the SVG path
    const edgeSelector = '.react-flow__edge';
    await page.waitForSelector(edgeSelector);
    
    // Click on the middle of the edge path
    const edgeElement = await page.$(edgeSelector);
    const edgeBox = await edgeElement.boundingBox();
    console.log('Edge Bounding Box:', edgeBox);
    
    if (edgeBox) {
      console.log('Clicking the edge...');
      await page.mouse.click(edgeBox.x + edgeBox.width / 2, edgeBox.y + edgeBox.height / 2);
      await new Promise(r => setTimeout(r, 500));

      // Verify edge is selected
      const isSelected = await page.evaluate((sel) => {
        const edge = document.querySelector(sel);
        return edge.classList.contains('selected');
      }, edgeSelector);
      console.log(`Edge is selected: ${isSelected}`);

      // Press the Delete key
      console.log('Pressing the Delete key...');
      await page.keyboard.press('Delete');
      await new Promise(r => setTimeout(r, 1000));

      // Verify edge is gone
      edgeCount = await page.evaluate(() => {
        return document.querySelectorAll('.react-flow__edge').length;
      });
      console.log(`Edges in DOM after deletion: ${edgeCount}`);

      if (edgeCount === 0) {
        console.log('DELETE TEST PASSED!');
      } else {
        console.error('DELETE TEST FAILED! Edge was not deleted.');
      }
    } else {
      console.error('Could not get bounding box for edge.');
    }
  } else {
    console.error('Could not locate bounding boxes for handles.');
  }

  await page.screenshot({ path: 'after_delete_test.png' });
  await browser.close();
})();
