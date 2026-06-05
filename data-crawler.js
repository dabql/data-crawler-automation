#!/usr/bin/env node
/**
 * 数据抓取工具
 * 可以快速抓取公开网站数据，用于数据标注
 */

const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

// 示例数据源配置
const dataSources = {
  product: {
    name: '电商产品数据',
    url: 'https://example.com/products',
    selectors: {
      title: '.product-title',
      price: '.product-price',
      image: '.product-image img',
      description: '.product-description'
    },
    format: 'json'
  },
  news: {
    name: '新闻数据',
    url: 'https://example.com/news',
    selectors: {
      title: '.news-title',
      content: '.news-content',
      date: '.news-date',
      author: '.news-author'
    },
    format: 'csv'
  },
  social: {
    name: '社交媒体数据',
    url: 'https://example.com/social',
    selectors: {
      username: '.user-name',
      content: '.user-content',
      likes: '.user-likes',
      comments: '.user-comments'
    },
    format: 'json'
  }
};

// 数据抓取函数
async function crawlData(source, options = {}) {
  const config = dataSources[source];
  if (!config) {
    console.error('❌ 不支持的数据源:', source);
    return;
  }

  const {
    outputDir = './output',
    limit = 100,
    delay = 1000
  } = options;

  console.log(`🕷️  开始抓取: ${config.name}`);
  console.log(`📍 目标URL: ${config.url}`);
  console.log(`📁 输出目录: ${outputDir}`);
  console.log(`📊 抓取数量: ${limit}\n`);

  const data = [];
  let count = 0;

  try {
    // 模拟抓取（实际使用时替换为真实URL和选择器）
    for (let i = 0; i < limit; i++) {
      // 这里应该是真实的抓取逻辑
      // 示例：模拟从API获取数据
      const item = await mockFetchItem(config, i);
      data.push(item);

      console.log(`✅ 已抓取 ${count + 1}/${limit}: ${item.title || item.name}`);

      // 延迟避免被封
      if (i < limit - 1) {
        await sleep(delay);
      }
    }

    // 保存数据
    const filename = `${config.name.replace(/\s+/g, '_')}_${Date.now()}.${config.format}`;
    const filepath = path.join(outputDir, filename);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    if (config.format === 'json') {
      fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    } else if (config.format === 'csv') {
      saveAsCSV(filepath, data);
    }

    console.log(`\n✅ 抓取完成！`);
    console.log(`💾 数据已保存: ${filepath}`);
    console.log(`📊 总计: ${data.length} 条记录\n`);

    return data;

  } catch (error) {
    console.error('❌ 抓取失败:', error.message);
    throw error;
  }
}

// 模拟获取单个数据项
async function mockFetchItem(config, index) {
  // 实际使用时替换为真实的API调用
  const id = index + 1;

  if (config.name === '电商产品数据') {
    return {
      id: `product-${id}`,
      title: `产品 ${id} - 高品质商品`,
      price: (Math.random() * 1000).toFixed(2),
      image: `https://example.com/images/product${id}.jpg`,
      description: `这是产品 ${id} 的详细描述，质量优良，值得购买。`
    };
  } else if (config.name === '新闻数据') {
    return {
      id: `news-${id}`,
      title: `新闻标题 ${id}: 重要消息`,
      content: `这是第 ${id} 条新闻的详细内容，包含更多详细信息。`,
      date: new Date().toLocaleDateString(),
      author: `作者 ${id}`
    };
  } else if (config.name === '社交媒体数据') {
    return {
      id: `social-${id}`,
      username: `用户_${id}`,
      content: `这是第 ${id} 条社交媒体内容，分享一些有趣的事情。`,
      likes: Math.floor(Math.random() * 1000),
      comments: Math.floor(Math.random() * 100)
    };
  }
}

// 保存为CSV
function saveAsCSV(filepath, data) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const headerLine = headers.join(',');

  const rows = data.map(item =>
    headers.map(header => {
      const value = item[header];
      return value ? `"${value}"` : '""';
    }).join(',')
  );

  const csv = [headerLine, ...rows].join('\n');
  fs.writeFileSync(filepath, csv, 'utf-8');
}

// 延迟函数
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 创建标注工具
function createAnnotationTool() {
  console.log('📝 创建数据标注工具...\n');

  const annotationTool = `
// 数据标注工具
// 用途: 对抓取的数据进行分类、标注、清洗

const fs = require('fs');

// 示例标注函数
function annotateData(data) {
  return data.map(item => ({
    ...item,
    category: classifyItem(item),
    sentiment: analyzeSentiment(item.content),
    quality: assessQuality(item)
  }));
}

// 分类函数
function classifyItem(item) {
  if (item.price < 100) return '低价商品';
  if (item.price > 500) return '高价商品';
  return '中等价格商品';
}

// 情感分析函数
function analyzeSentiment(text) {
  const positiveWords = ['好', '优秀', '满意', '喜欢', '棒'];
  const negativeWords = ['差', '不好', '不满意', '讨厌', '差评'];

  let score = 0;
  positiveWords.forEach(word => {
    if (text.includes(word)) score += 1;
  });
  negativeWords.forEach(word => {
    if (text.includes(word)) score -= 1;
  });

  return score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
}

// 质量评估函数
function assessQuality(item) {
  const score = (item.price * 0.6) + (item.likes * 0.4);
  return score > 50 ? 'high' : score > 20 ? 'medium' : 'low';
}

// 使用示例
const rawData = JSON.parse(fs.readFileSync('./output/电商产品数据_时间戳.json', 'utf-8'));
const annotatedData = annotateData(rawData);

fs.writeFileSync(
  './output/标注后数据.json',
  JSON.stringify(annotatedData, null, 2)
);

console.log('✅ 标注完成！');
`;

  const filepath = path.join(__dirname, 'annotation-tool.js');
  fs.writeFileSync(filepath, annotationTool);
  console.log(`✅ 标注工具已创建: ${filepath}\n`);
}

// 主函数
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('🕷️  数据抓取工具\n');
    console.log('用法:');
    console.log('  node data-crawler.js crawl <source> [options]');
    console.log('  node data-crawler.js create-annotation-tool');
    console.log('');
    console.log('数据源:');
    console.log('  product   - 电商产品数据');
    console.log('  news      - 新闻数据');
    console.log('  social    - 社交媒体数据');
    console.log('');
    console.log('示例:');
    console.log('  node data-crawler.js crawl product --limit 50');
    console.log('  node data-crawler.js crawl news --output ./my-data --limit 100');
    console.log('  node data-crawler.js create-annotation-tool');
    console.log('');
    return;
  }

  const command = args[0];

  if (command === 'crawl') {
    const source = args[1];
    const limit = parseInt(args[2]) || 100;
    const outputDir = args[3] || './output';

    await crawlData(source, { limit, outputDir });
  } else if (command === 'create-annotation-tool') {
    createAnnotationTool();
  } else {
    console.log('❌ 未知命令:', command);
  }
}

main();
