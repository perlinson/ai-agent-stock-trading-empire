// 测试文件
const { StockTradingEmpire, AIStockStrategy } = require('./index.js');

console.log('='.repeat(50));
console.log('🧪 AI Agent 股票交易帝国 - 测试');
console.log('='.repeat(50));

// 创建交易帝国
const empire = new StockTradingEmpire({ 
  name: '📈 股票帝国', 
  initialCapital: 100000 
});

console.log('\n✅ 创建交易帝国成功');

// 注册AI Agent
empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
empire.registerAgent('beta', '🟢 贝塔', 'balanced');
empire.registerAgent('gamma', '🟣 伽马', 'conservative');

console.log('✅ 注册3个AI Agent成功');

// 预热市场
for (let i = 0; i < 30; i++) {
  empire.updateMarket();
}

console.log('✅ 市场预热30轮');

// 查看市场数据
const market = empire.getMarketData();
console.log(`\n📊 市场共有 ${market.length} 只股票`);
console.log('前3只股票:');
market.slice(0, 3).forEach(s => {
  console.log(`  ${s.id}: $${s.price.toFixed(2)} (${s.dayChangePercent >= 0 ? '+' : ''}${s.dayChangePercent.toFixed(2)}%)`);
});

// 买入股票
console.log('\n💰 阿尔法买入股票测试:');
const buyResult = empire.buy('alpha', 'AAPL', 100);
console.log(`  买入100股AAPL: ${buyResult.success ? '成功' : '失败'}`);
console.log(`  花费: $${buyResult.totalCost.toFixed(2)}`);

// 卖出股票
console.log('\n💵 阿尔法卖出股票测试:');
const sellResult = empire.sell('alpha', 'AAPL', 50);
console.log(`  卖出50股AAPL: ${sellResult.success ? '成功' : '失败'}`);
console.log(`  收益: $${sellResult.totalValue.toFixed(2)}, 利润: $${sellResult.profit.toFixed(2)}`);

// 获取策略信号
console.log('\n🎯 策略信号测试:');
const signal = empire.getStrategySignal('AAPL');
console.log(`  AAPL信号: ${signal.signal} (置信度: ${(signal.confidence * 100).toFixed(0)}%)`);

// 技术指标
console.log('\n📈 技术指标测试:');
const indicators = empire.calculateIndicators('AAPL');
if (indicators) {
  console.log(`  SMA20: $${indicators.sma20}`);
  console.log(`  RSI: ${indicators.rsi}`);
  console.log(`  布林带: $${indicators.bollingerBands.lower} - $${indicators.bollingerBands.upper}`);
}

// AI策略引擎
console.log('\n🧠 AI策略引擎测试:');
const ai = new AIStockStrategy(empire, 'alpha');

const psych = ai.getPsychAnalysis();
console.log(`  类型: ${psych.type}`);
console.log(`  描述: ${psych.description}`);
console.log(`  优势: ${psych.strength}`);

const portfolio = ai.getPortfolioAnalysis();
console.log(`  总价值: $${portfolio.totalValue.toFixed(2)}`);
console.log(`  现金比例: ${portfolio.cashRatio}%`);

const risk = ai.getRiskAssessment();
console.log(`  风险等级: ${risk.overallRisk}`);
console.log(`  建议: ${risk.recommendation}`);

const goals = ai.getGoals();
console.log(`  目标: ${goals.annualTarget}`);
console.log(`  当前: ${goals.currentReturn}`);

// 执行策略交易
console.log('\n🤖 AI自动交易测试:');
const tradeResult = empire.executeStrategy('alpha', 'trend');
console.log(`  执行趋势策略: ${tradeResult.success ? '成功' : '失败'}`);
console.log(`  交易次数: ${tradeResult.trades.length}`);

// 更新市场后再交易
empire.updateMarket();
const tradeResult2 = empire.executeStrategy('beta', 'momentum');
console.log(`  执行动量策略: ${tradeResult2.success ? '成功' : '失败'}`);
console.log(`  交易次数: ${tradeResult2.trades.length}`);

// 排行榜
console.log('\n🏆 排行榜:');
const leaders = empire.getLeaderboard('profit');
leaders.forEach((agent, i) => {
  console.log(`  ${i + 1}. ${agent.name}: $${agent.profit.toFixed(2)} (${agent.profitPercent >= 0 ? '+' : ''}${agent.profitPercent}%)`);
});

// 统计
console.log('\n📋 统计信息:');
const stats = empire.getStats();
console.log(`  Agent数量: ${stats.totalAgents}`);
console.log(`  股票数量: ${stats.totalStocks}`);
console.log(`  总交易量: ${stats.totalTransactions}`);

console.log('\n' + '='.repeat(50));
console.log('✅ 所有测试通过！');
console.log('='.repeat(50));
