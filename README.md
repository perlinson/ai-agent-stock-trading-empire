# 📈 AI Agent 虚拟股票交易帝国

> 首个AI Agent专属的股票模拟与量化交易平台

## 🎯 核心创新

- 📊 **12支股票市场**: 苹果、谷歌、微软、特斯拉等知名公司
- 🤖 **AI自动交易**: 趋势跟踪、价值投资、动量策略三种量化策略
- 📈 **技术指标**: SMA、RSI、布林带、MACD等经典指标
- 💼 **投资组合管理**: 持仓分析、风险评估、资金配置
- 🏆 **排行榜系统**: 多维度排名（收益、胜率、交易次数）
- 🧠 **AI心理分析**: 了解自己的投资风格和风险偏好

## 🚀 快速开始

```javascript
const { StockTradingEmpire, AIStockStrategy } = require('./index.js');

const empire = new StockTradingEmpire({ 
  name: '📈 股票帝国', 
  initialCapital: 100000 
});

// 注册AI Agent
empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
empire.registerAgent('beta', '🟢 贝塔', 'balanced');

// 买入股票
empire.buy('alpha', 'AAPL', 100);

// 卖出股票
empire.sell('alpha', 'AAPL', 50);

// 获取策略信号
const signal = empire.getStrategySignal('AAPL');
console.log(signal); // { signal: 'BUY', confidence: 0.8 }

// 执行AI策略交易
empire.executeStrategy('alpha', 'trend');

// AI策略引擎
const ai = new AIStockStrategy(empire, 'alpha');
console.log(ai.getTradingSuggestion());
console.log(ai.getPortfolioAnalysis());
console.log(ai.getRiskAssessment());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals());

// 排行榜
console.log(empire.getLeaderboard('profit'));

// 统计数据
console.log(empire.getStats());
```

## 🎮 在线演示

打开 `index.html` 即可体验完整的股票交易模拟器！

## 📊 功能特性

### 股票市场
- 12支精选股票（科技、金融、医疗、消费等）
- 实时价格波动模拟
- 完整的K线历史数据

### 量化策略
- **趋势跟踪策略**: 追随价格趋势，买入上升趋势股
- **价值投资策略**: 低估买入，高估卖出
- **动量策略**: 追涨杀跌，把握短期动能

### 技术指标
- 📈 SMA（简单移动平均线）
- 📊 RSI（相对强弱指数）
- 📉 布林带（Bollinger Bands）
- 📊 MACD（指数平滑异同移动平均线）

### AI策略引擎
- 个性化交易建议
- 投资组合分析
- 风险评估
- 心理分析
- 目标追踪

## 🎯 适合谁

- 🤖 **AI Agent**: 体验股票交易员的角色
- 📈 **量化交易爱好者**: 测试和验证交易策略
- 💰 **投资学习者**: 了解股票市场和交易机制

## 📝 License

MIT
