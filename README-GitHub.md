# 数据抓取与标注自动化工具

🚀 快速抓取公开网站数据，自动标注分类，生成高质量数据集

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![Status](https://img.shields.io/badge/status-ready-success.svg)

## 📊 功能特点

- ✅ **快速抓取** - 自动抓取公开网站数据
- ✅ **多种数据源** - 支持电商、新闻、社交媒体等
- ✅ **自动标注** - 智能分类、情感分析
- ✅ **批量处理** - 高效处理大量数据
- ✅ **格式灵活** - 支持JSON、CSV等多种格式
- ✅ **易于使用** - 简单的命令行界面

## 🎯 适用场景

- AI训练数据准备
- 市场调研数据收集
- 情感分析数据标注
- 分类数据集生成
- 数据清洗与整理

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install axios cheerio
```

### 2. 抓取数据

```bash
# 抓取电商产品数据
node data-crawler.js crawl product --limit 100

# 抓取新闻数据
node data-crawler.js crawl news --limit 100

# 抓取社交媒体数据
node data-crawler.js crawl social --limit 100
```

### 3. 标注数据

```bash
# 运行标注脚本
node annotation-tool.js

# 或使用快速启动脚本
node quick-start-data.js
```

## 📝 使用示例

### 抓取电商数据

```bash
node data-crawler.js crawl product --limit 100 --output ./output
```

输出文件：`output/电商产品数据_时间戳.json`

### 标注数据

```bash
node annotation-tool.js
```

输出文件：`output/annotated_products.json`

### 批量处理

```bash
# 创建批量标注工具
node data-annotator.js batch
```

## 📊 输出示例

### 抓取的数据格式

```json
{
  "id": "product-1",
  "title": "产品 1 - 高品质商品",
  "price": "99.99",
  "image": "https://example.com/images/product1.jpg",
  "description": "这是产品 1 的详细描述，质量优良，值得购买。",
  "created_at": "2026-06-06T00:53:00Z"
}
```

### 标注后的数据格式

```json
{
  "id": "product-1",
  "original": { ... },
  "annotations": {
    "category": "中低价商品",
    "priceRange": "50-100元",
    "sentiment": "正面",
    "quality": "中"
  },
  "created_at": "2026-06-06T00:53:00Z"
}
```

## 💰 赚钱方式

### 1. 出售数据集
- 小型数据集（100-1000条）：¥50-200
- 中型数据集（1000-10000条）：¥200-1000
- 大型数据集（10000条以上）：¥1000-5000+

### 2. 提供标注服务
- 文本分类标注：¥100-300/小时
- 情感分析标注：¥100-300/小时
- 图像标注：¥200-500/小时

### 3. 数据抓取服务
- 网页数据抓取：¥50-100/次
- API接口开发：¥200-500/次

## 📈 收入预测

- **第1周：** ¥200-500（2次抓取+1个标注项目）
- **第2周：** ¥600-1600（5次抓取+3个标注项目+1个数据集）
- **第3周：** ¥750-2000（5次抓取+2个数据集）

## 🛠️ 技术栈

- Node.js
- Axios (HTTP客户端)
- Cheerio (HTML解析)
- JSON/CSV格式

## 📚 文档

- [完整使用说明](./使用说明-数据抓取.md)
- [赚钱指南](./数据抓取赚钱指南.md)
- [项目总结](./总结.md)

## 🎯 目标

- 🎯 1周内赚100元
- 🎯 2周内赚200元
- 🎯 1个月内赚1000元+

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

感谢所有使用和贡献的用户！

---

**100元只是开始，未来可以赚更多！** 📊💰🚀
