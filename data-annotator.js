#!/usr/bin/env node
/**
 * 数据标注工具
 * 对抓取的数据进行分类、标注、清洗
 */

const fs = require('fs');
const path = require('path');

// 标注模板
const annotationTemplates = {
  product: {
    name: '电商产品标注',
    fields: [
      { name: 'category', label: '产品类别', type: 'select', options: ['电子产品', '服装', '食品', '家居', '其他'] },
      { name: 'priceRange', label: '价格区间', type: 'select', options: ['0-50元', '50-100元', '100-500元', '500元以上'] },
      { name: 'brand', label: '品牌', type: 'text' },
      { name: 'tags', label: '标签', type: 'text' },
      { name: 'quality', label: '质量评级', type: 'select', options: ['高', '中', '低'] }
    ]
  },
  news: {
    name: '新闻标注',
    fields: [
      { name: 'category', label: '新闻类别', type: 'select', options: ['政治', '经济', '体育', '娱乐', '科技', '其他'] },
      { name: 'importance', label: '重要性', type: 'select', options: ['重要', '一般', '不重要'] },
      { name: 'region', label: '地区', type: 'text' },
      { name: 'keywords', label: '关键词', type: 'text' }
    ]
  },
  social: {
    name: '社交媒体标注',
    fields: [
      { name: 'sentiment', label: '情感倾向', type: 'select', options: ['正面', '负面', '中性'] },
      { name: 'topic', label: '话题', type: 'text' },
      { name: 'platform', label: '平台', type: 'select', options: ['微信', '微博', '抖音', '知乎', '其他'] },
      { name: 'verified', label: '是否认证', type: 'select', options: ['是', '否'] }
    ]
  }
};

// 创建标注脚本
function createAnnotationScript(type) {
  const template = annotationTemplates[type];
  if (!template) {
    console.error('Error: 不支持的标注类型:', type);
    return;
  }

  const script = `// ${template.name} - 标注脚本
// 生成时间: ${new Date().toLocaleString('zh-CN')}

const fs = require('fs');

// 示例数据（实际使用时从JSON文件读取）
const rawData = [
  ${JSON.stringify([{
    id: 'sample-1',
    content: '示例内容',
    timestamp: new Date().toISOString()
  }], null, 2)}
];

// 标注函数
function annotateData(data) {
  return data.map((item, index) => {
    const annotation = {
      id: item.id,
      original: item,
      annotations: {
        ${template.fields.map(field => `
        ${field.name}: get${capitalize(field.name)}(item)`,
        ).join('\n        ')}
      },
      created_at: new Date().toISOString()
    };

    return annotation;
  });
}

// ${template.fields.map(field => `
function get${capitalize(field.name)}(item) {
  // TODO: 实现标注逻辑
  return getDefaultValue('${field.type}');
}`.trim()).join('\n\n')}

function getDefaultValue(type) {
  switch(type) {
    case 'select':
      return '${template.fields[0].options[0]}';
    case 'text':
      return '';
    default:
      return '';
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 执行标注
const annotatedData = annotateData(rawData);

// 保存标注结果
fs.writeFileSync(
  'annotated_data_${type}_${Date.now()}.json',
  JSON.stringify(annotatedData, null, 2)
);

console.log('标注完成！数据已保存');
`;

  const filename = `annotate-${type}.js`;
  const filepath = path.join(__dirname, filename);

  fs.writeFileSync(filepath, script);
  console.log(`标注脚本已创建: ${filepath}\n`);
  console.log('下一步:');
  console.log(`1. 编辑 ${filename}`);
  console.log('2. 实现标注逻辑');
  console.log('3. 运行脚本: node', filename);
  console.log('4. 查看标注结果\n');
}

// 创建批量标注工具
function createBatchAnnotator() {
  const tool = `// 批量数据标注工具
// 用途: 批量处理多个数据文件

const fs = require('fs');
const path = require('path');

// 配置
const config = {
  inputDir: './input',
  outputDir: './output',
  types: ['product', 'news', 'social']
};

// 确保输出目录存在
if (!fs.existsSync(config.outputDir)) {
  fs.mkdirSync(config.outputDir, { recursive: true });
}

// 批量标注函数
function batchAnnotate() {
  config.types.forEach(type => {
    const inputFiles = fs.readdirSync(config.inputDir)
      .filter(f => f.includes(type))
      .map(f => path.join(config.inputDir, f));

    if (inputFiles.length === 0) {
      console.log(`Warning: 未找到 ${type} 类型的数据文件`);
      return;
    }

    console.log(`\n处理 ${type} 数据...`);

    inputFiles.forEach(file => {
      try {
        const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
        console.log(`  OK: ${file}: ${data.length} 条记录`);

        // 标注数据
        const annotated = annotateData(data, type);

        // 保存结果
        const outputFilename = `annotated_${path.basename(file)}`;
        const outputPath = path.join(config.outputDir, outputFilename);

        fs.writeFileSync(outputPath, JSON.stringify(annotated, null, 2));
        console.log(`  Saved: ${outputPath}`);

      } catch (error) {
        console.error(`  Error: 处理失败 ${file}:`, error.message);
      }
    });
  });

  console.log('\n批量标注完成！');
}

// 标注数据（示例）
function annotateData(data, type) {
  // TODO: 实现具体的标注逻辑
  return data.map(item => ({
    ...item,
    annotated: true,
    annotation_time: new Date().toISOString()
  }));
}

// 执行
batchAnnotate();
`;

  const filepath = path.join(__dirname, 'batch-annotator.js');
  fs.writeFileSync(filepath, tool);
  console.log(`批量标注工具已创建: ${filepath}\n`);
}

// 生成标注报告
function generateAnnotationReport(annotatedData) {
  const report = {
    total: annotatedData.length,
    categories: {},
    sentiment: {},
    created_at: new Date().toISOString()
  };

  annotatedData.forEach(item => {
    const category = item.annotations.category || '未分类';
    report.categories[category] = (report.categories[category] || 0) + 1;

    const sentiment = item.annotations.sentiment || '未知';
    report.sentiment[sentiment] = (report.sentiment[sentiment] || 0) + 1;
  });

  return report;
}

// 主函数
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('数据标注工具\n');
    console.log('用法:');
    console.log('  node data-annotator.js create <type>');
    console.log('  node data-annotator.js batch');
    console.log('  node data-annotator.js report <file>');
    console.log('');
    console.log('标注类型:');
    console.log('  product   - 电商产品标注');
    console.log('  news      - 新闻标注');
    console.log('  social    - 社交媒体标注');
    console.log('');
    console.log('示例:');
    console.log('  node data-annotator.js create product');
    console.log('  node data-annotator.js batch');
    console.log('  node data-annotator.js report annotated_data.json');
    console.log('');
    return;
  }

  const command = args[0];

  if (command === 'create') {
    const type = args[1];
    createAnnotationScript(type);
  } else if (command === 'batch') {
    createBatchAnnotator();
  } else if (command === 'report') {
    const file = args[1];
    if (!file) {
      console.error('Error: 请指定数据文件');
      return;
    }

    try {
      const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
      const report = generateAnnotationReport(data);

      console.log('\n标注报告:\n');
      console.log(`总数据量: ${report.total}`);
      console.log('\n分类统计:');
      Object.entries(report.categories).forEach(([category, count]) => {
        console.log(`  ${category}: ${count} (${((count / report.total) * 100).toFixed(1)}%)`);
      });
      console.log('\n情感统计:');
      Object.entries(report.sentiment).forEach(([sentiment, count]) => {
        console.log(`  ${sentiment}: ${count} (${((count / report.total) * 100).toFixed(1)}%)`);
      });
      console.log(`\n生成时间: ${report.created_at}\n`);

    } catch (error) {
      console.error('Error: 读取文件失败:', error.message);
    }
  } else {
    console.log('Error: 未知命令:', command);
  }
}

main();
