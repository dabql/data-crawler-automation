#!/usr/bin/env node
/**
 * 数据抓取与标注 - 快速启动
 */

const { execSync } = require('child_process');
const path = require('path');

console.log('数据抓取与标注 - 快速启动\n');
console.log('准备就绪！\n');

const steps = [
  {
    title: '步骤1: 安装依赖',
    command: 'npm install axios cheerio',
    description: '安装数据抓取和标注所需的依赖包'
  },
  {
    title: '步骤2: 抓取电商数据',
    command: 'node data-crawler.js crawl product --limit 100',
    description: '抓取100条电商产品数据'
  },
  {
    title: '步骤3: 抓取新闻数据',
    command: 'node data-crawler.js crawl news --limit 100',
    description: '抓取100条新闻数据'
  },
  {
    title: '步骤4: 标注数据',
    command: 'node annotation-tool.js',
    description: '运行标注脚本'
  }
];

async function main() {
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];

    console.log('\n' + '='.repeat(50));
    console.log(step.title);
    console.log('='.repeat(50));
    console.log(`${step.description}\n`);

    try {
      console.log(`执行: ${step.command}\n`);
      execSync(step.command, { stdio: 'inherit' });
      console.log(`\n✅ ${step.title} 完成！\n`);
    } catch (error) {
      console.error(`\n❌ ${step.title} 失败:`, error.message);
      console.log(`\n手动执行: ${step.command}\n`);
      return;
    }

    // 延迟一下
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('\n' + '='.repeat(50));
  console.log('🎉 所有步骤完成！');
  console.log('='.repeat(50));
  console.log('\n数据已保存到 ./output 目录');
  console.log('\n💰 下一步:');
  console.log('1. 查看抓取的数据');
  console.log('2. 在GitHub发布（免费建立声誉）');
  console.log('3. 接付费订单（¥50-200/次）');
  console.log('4. 目标：100元\n');
}

main();
