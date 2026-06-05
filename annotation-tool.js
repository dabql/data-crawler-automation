// 数据标注工具 - 示例
// 用途: 对抓取的数据进行分类、标注、清洗

const fs = require('fs');

// 示例数据（实际使用时从JSON文件读取）
const rawData = [
  {
    id: 'product-1',
    title: '产品 1 - 高品质商品',
    price: '99.99',
    description: '这是产品 1 的详细描述，质量优良，值得购买。'
  },
  {
    id: 'product-2',
    title: '产品 2 - 高品质商品',
    price: '199.99',
    description: '这是产品 2 的详细描述，质量优良，值得购买。'
  },
  {
    id: 'product-3',
    title: '产品 3 - 高品质商品',
    price: '49.99',
    description: '这是产品 3 的详细描述，质量优良，值得购买。'
  },
  {
    id: 'product-4',
    title: '产品 4 - 高品质商品',
    price: '299.99',
    description: '这是产品 4 的详细描述，质量优良，值得购买。'
  },
  {
    id: 'product-5',
    title: '产品 5 - 高品质商品',
    price: '79.99',
    description: '这是产品 5 的详细描述，质量优良，值得购买。'
  }
];

// 标注函数
function annotateData(data) {
  return data.map(item => {
    const annotation = {
      id: item.id,
      original: item,
      annotations: {
        category: classifyItem(item),
        priceRange: getPriceRange(item.price),
        sentiment: analyzeSentiment(item.description),
        quality: assessQuality(item.price)
      },
      created_at: new Date().toISOString()
    };

    return annotation;
  });
}

// 分类函数
function classifyItem(item) {
  const price = parseFloat(item.price);

  if (price < 50) return '低价商品';
  if (price < 100) return '中低价商品';
  if (price < 200) return '中等价格商品';
  if (price < 500) return '中高价商品';
  return '高价商品';
}

// 价格区间函数
function getPriceRange(price) {
  const p = parseFloat(price);

  if (p < 50) return '0-50元';
  if (p < 100) return '50-100元';
  if (p < 200) return '100-200元';
  if (p < 500) return '200-500元';
  return '500元以上';
}

// 情感分析函数
function analyzeSentiment(text) {
  const positiveWords = ['好', '优秀', '满意', '喜欢', '棒', '优质', '优良', '值得'];
  const negativeWords = ['差', '不好', '不满意', '讨厌', '差评', '劣质', '低劣', '不值得'];

  let score = 0;
  positiveWords.forEach(word => {
    if (text.includes(word)) score += 1;
  });
  negativeWords.forEach(word => {
    if (text.includes(word)) score -= 1;
  });

  return score > 0 ? '正面' : score < 0 ? '负面' : '中性';
}

// 质量评估函数
function assessQuality(price) {
  const p = parseFloat(price);

  if (p >= 200) return '高';
  if (p >= 100) return '中高';
  if (p >= 50) return '中';
  return '低';
}

// 执行标注
const annotatedData = annotateData(rawData);

// 保存标注结果
fs.writeFileSync(
  './output/annotated_products.json',
  JSON.stringify(annotatedData, null, 2)
);

console.log('✅ 标注完成！数据已保存到: ./output/annotated_products.json\n');
console.log('📊 标注统计:');
console.log(`总数据量: ${annotatedData.length}\n`);

// 打印部分结果
console.log('📝 标注示例:');
annotatedData.slice(0, 3).forEach((item, index) => {
  console.log(`\n${index + 1}. ${item.original.title}`);
  console.log(`   价格: ${item.original.price}元`);
  console.log(`   分类: ${item.annotations.category}`);
  console.log(`   价格区间: ${item.annotations.priceRange}`);
  console.log(`   情感: ${item.annotations.sentiment}`);
  console.log(`   质量: ${item.annotations.quality}`);
});

console.log('\n✅ 完成！');
