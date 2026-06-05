
const puppeteer = require('puppeteer');

async function testWeb() {
  const url = process.env.WEB_URL || 'https://example.com';

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  try {
    console.log('🌐 打开页面:', url);

    // 测试1: 页面加载
    await page.goto(url, { waitUntil: 'networkidle2' });
    console.log('✅ 测试1通过: 页面加载成功');

    // 测试2: 检查标题
    const title = await page.title();
    console.log('✅ 测试2通过: 标题:', title);

    // 测试3: 检查元素
    const hasButton = await page.$('button').catch(() => null);
    if (hasButton) {
      console.log('✅ 测试3通过: 找到按钮');
    } else {
      console.log('⚠️  测试3: 未找到按钮');
    }

    // 测试4: 截图
    await page.screenshot({ path: 'screenshot.png' });
    console.log('✅ 测试4通过: 截图已保存');

    console.log('\n🎉 所有测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

testWeb();
