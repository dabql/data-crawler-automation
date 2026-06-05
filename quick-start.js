#!/usr/bin/env node
/**
 * 快速启动赚钱项目
 */

const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 自动化测试赚钱项目快速启动\n');

const projects = [
  {
    name: 'API测试脚本',
    path: 'test-api-1780675740200',
    install: 'npm install',
    test: 'npm test'
  },
  {
    name: 'Web测试脚本',
    path: 'test-web-1780675747163',
    install: 'npm install',
    test: 'npm test'
  }
];

async function main() {
  console.log('📋 可用项目:\n');

  projects.forEach((project, index) => {
    console.log(`${index + 1}. ${project.name}`);
    console.log(`   路径: ${project.path}`);
    console.log('');
  });

  console.log('选择项目编号 (1-2) 或按 Enter 跳过: ');

  // 简化版：直接运行第一个项目
  const project = projects[0];

  console.log(`\n📦 安装 ${project.name} 依赖...`);
  try {
    execSync(`cd ${project.path} && npm install`, { stdio: 'inherit' });
    console.log('✅ 安装完成\n');

    console.log(`🧪 运行 ${project.name} 测试...`);
    execSync(`cd ${project.path} && npm test`, { stdio: 'inherit' });
    console.log('✅ 测试通过\n');

    console.log('🎉 ${project.name} 准备就绪！');
    console.log('\n下一步:');
    console.log('1. 编辑 test-api.js，修改API地址和参数');
    console.log('2. 运行 npm test 测试');
    console.log('3. 在GitHub发布，或接外包订单');
    console.log('4. 目标: 每个脚本售价 ¥10-50');

  } catch (error) {
    console.error('❌ 错误:', error.message);
    console.log('\n手动执行:');
    console.log(`cd ${project.path}`);
    console.log('npm install');
    console.log('npm test');
  }
}

main();
