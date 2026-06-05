#!/usr/bin/env node
/**
 * 自动化测试工具
 * 可以快速生成测试脚本、运行测试、生成报告
 */

const fs = require('fs');
const path = require('path');

// 测试用例模板
const testCaseTemplates = {
  api: {
    name: 'API接口测试',
    code: `
// API接口测试
const axios = require('axios');

async function testAPI() {
  const baseURL = process.env.API_BASE_URL || 'https://api.example.com';
  const token = process.env.API_TOKEN || '';

  try {
    // 测试1: 获取数据
    const response1 = await axios.get(\`\${baseURL}/users\`, {
      headers: { Authorization: \`Bearer \${token}\` }
    });
    console.log('✅ 测试1通过: 获取数据成功');
    console.log('返回数据:', JSON.stringify(response1.data, null, 2));

    // 测试2: 创建数据
    const response2 = await axios.post(\`\${baseURL}/users\`, {
      name: '测试用户',
      email: 'test@example.com'
    }, {
      headers: { Authorization: \`Bearer \${token}\` }
    });
    console.log('✅ 测试2通过: 创建数据成功');
    console.log('返回数据:', JSON.stringify(response2.data, null, 2));

    // 测试3: 更新数据
    const userId = response2.data.id;
    const response3 = await axios.put(\`\${baseURL}/users/\${userId}\`, {
      name: '更新后的用户'
    }, {
      headers: { Authorization: \`Bearer \${token}\` }
    });
    console.log('✅ 测试3通过: 更新数据成功');

    // 测试4: 删除数据
    const response4 = await axios.delete(\`\${baseURL}/users/\${userId}\`, {
      headers: { Authorization: \`Bearer \${token}\` }
    });
    console.log('✅ 测试4通过: 删除数据成功');

    console.log('\\n🎉 所有测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
    console.error('错误详情:', error.response?.data || error);
    process.exit(1);
  }
}

testAPI();
`
  },
  web: {
    name: 'Web页面测试',
    code: `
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

    console.log('\\n🎉 所有测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

testWeb();
`
  },
  database: {
    name: '数据库测试',
    code: `
const mysql = require('mysql2/promise');

async function testDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'test'
  });

  try {
    console.log('🗄️  连接数据库成功');

    // 测试1: 查询数据
    const [rows1] = await connection.execute('SELECT * FROM users LIMIT 10');
    console.log('✅ 测试1通过: 查询数据成功', rows1.length, '条记录');

    // 测试2: 插入数据
    const [result2] = await connection.execute(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      ['测试用户', 'test@example.com']
    );
    console.log('✅ 测试2通过: 插入数据成功');

    // 测试3: 更新数据
    const [result3] = await connection.execute(
      'UPDATE users SET name = ? WHERE email = ?',
      ['更新后的用户', 'test@example.com']
    );
    console.log('✅ 测试3通过: 更新数据成功');

    // 测试4: 删除数据
    const [result4] = await connection.execute(
      'DELETE FROM users WHERE email = ?',
      ['test@example.com']
    );
    console.log('✅ 测试4通过: 删除数据成功');

    console.log('\\n🎉 所有测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

testDatabase();
`
  }
};

// 创建测试项目
function createTestProject(type) {
  const template = testCaseTemplates[type];
  if (!template) {
    console.error('❌ 不支持的测试类型:', type);
    console.log('支持的类型:', Object.keys(testCaseTemplates));
    return;
  }

  const projectDir = path.join(__dirname, `test-${type}-${Date.now()}`);
  fs.mkdirSync(projectDir, { recursive: true });

  // 创建package.json
  const packageJson = {
    name: `automation-test-${type}`,
    version: '1.0.0',
    type: 'module',
    scripts: {
      test: `node test-${type}.js`
    },
    dependencies: {
      puppeteer: '^21.0.0',
      axios: '^1.6.0',
      mysql2: '^3.6.0'
    }
  };

  fs.writeFileSync(
    path.join(projectDir, 'package.json'),
    JSON.stringify(packageJson, null, 2)
  );

  // 创建测试脚本
  fs.writeFileSync(
    path.join(projectDir, `test-${type}.js`),
    template.code
  );

  // 创建README
  const readme = `# ${template.name}

## 安装依赖
\`\`\`bash
npm install
\`\`\`

## 运行测试
\`\`\`bash
npm test
\`\`\`

## 配置
编辑 test-${type}.js 文件，修改配置参数。

## 用途
这个脚本用于自动化测试 ${template.name}，可以快速验证功能是否正常。

## 出售方式
1. GitHub开源（免费）
2. 收费出售（¥10-50）
3. 接外包项目（¥100+）
4. 提供测试服务（¥50-200/小时）

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

  fs.writeFileSync(
    path.join(projectDir, 'README.md'),
    readme
  );

  console.log('✅ 测试项目创建成功:', projectDir);
  console.log('\n下一步:');
  console.log('1. cd', projectDir);
  console.log('2. npm install');
  console.log('3. npm test');
  console.log('4. 修改配置参数');
  console.log('5. 出售或使用');
}

// 列出可用模板
function listTemplates() {
  console.log('📋 可用的测试模板:\n');
  Object.entries(testCaseTemplates).forEach(([type, template]) => {
    console.log(`  ${type}: ${template.name}`);
  });
  console.log('');
}

// 主函数
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('🤖 自动化测试工具\n');
    console.log('用法:');
    console.log('  node automation-tester.js list      - 列出可用模板');
    console.log('  node automation-tester.js create <type>  - 创建测试项目');
    console.log('');
    console.log('示例:');
    console.log('  node automation-tester.js create api');
    console.log('  node automation-tester.js create web');
    console.log('  node automation-tester.js create database');
    console.log('');
    return;
  }

  const command = args[0];

  if (command === 'list') {
    listTemplates();
  } else if (command === 'create') {
    const type = args[1];
    createTestProject(type);
  } else {
    console.log('❌ 未知命令:', command);
    console.log('运行 node automation-tester.js list 查看可用命令');
  }
}

main();
