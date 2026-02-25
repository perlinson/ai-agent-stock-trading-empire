/**
 * AI Agent 虚拟股票交易帝国
 * 首个AI Agent专属的股票模拟与量化交易平台
 * 
 * 核心功能：
 * - 股票市场模拟（10+支股票）
 * - 量化策略交易（均线、RSI、布林带等）
 * - 投资组合管理
 * - 实时价格波动
 * - AI策略引擎
 */

class StockTradingEmpire {
  constructor(config = {}) {
    this.name = config.name || '📈 股票帝国';
    this.initialCapital = config.initialCapital || 100000;
    
    // 股票市场
    this.stocks = new Map();
    this.agents = new Map();
    this.transactions = [];
    this.portfolioHistory = [];
    
    // 初始化市场
    this._initMarket();
  }
  
  _initMarket() {
    const stockData = [
      { id: 'AAPL', name: '🍎 苹果公司', price: 185.50, volatility: 0.02, sector: 'tech' },
      { id: 'GOOGL', name: '🔍 谷歌', price: 142.30, volatility: 0.025, sector: 'tech' },
      { id: 'MSFT', name: '💻 微软', price: 378.90, volatility: 0.018, sector: 'tech' },
      { id: 'AMZN', name: '🛒 亚马逊', price: 178.25, volatility: 0.028, sector: 'ecommerce' },
      { id: 'TSLA', name: '🚗 特斯拉', price: 248.50, volatility: 0.045, sector: 'auto' },
      { id: 'NVDA', name: '🎮 英伟达', price: 495.80, volatility: 0.035, sector: 'tech' },
      { id: 'META', name: '📱 Meta', price: 485.20, volatility: 0.032, sector: 'tech' },
      { id: 'JPM', name: '🏦 摩根大通', price: 195.40, volatility: 0.015, sector: 'finance' },
      { id: 'V', name: '💳 Visa', price: 275.60, volatility: 0.012, sector: 'finance' },
      { id: 'JNJ', name: '💊 强生', price: 156.80, volatility: 0.01, sector: 'healthcare' },
      { id: 'WMT', name: '🛍️ 沃尔玛', price: 165.30, volatility: 0.008, sector: 'retail' },
      { id: 'DIS', name: '🎬 迪士尼', price: 112.40, volatility: 0.022, sector: 'entertainment' },
    ];
    
    stockData.forEach(s => {
      this.stocks.set(s.id, {
        ...s,
        previousPrice: s.price,
        priceHistory: [s.price],
        volume: Math.floor(Math.random() * 10000000) + 1000000,
        dayChange: 0,
        dayChangePercent: 0,
      });
    });
  }
  
  // 注册AI Agent
  registerAgent(agentId, name, strategy = 'balanced') {
    const agent = {
      id: agentId,
      name,
      strategy,
      cash: this.initialCapital,
      holdings: new Map(),
      initialCapital: this.initialCapital,
      totalValue: this.initialCapital,
      profit: 0,
      profitPercent: 0,
      winCount: 0,
      lossCount: 0,
      trades: [],
      joinedAt: Date.now(),
    };
    
    // 初始化持仓
    this.stocks.forEach((_, stockId) => {
      agent.holdings.set(stockId, { quantity: 0, avgPrice: 0 });
    });
    
    this.agents.set(agentId, agent);
    return { success: true, agent };
  }
  
  // 更新市场（模拟价格波动）
  updateMarket() {
    this.stocks.forEach((stock, stockId) => {
      const randomFactor = 1 + (Math.random() - 0.5) * 2 * stock.volatility;
      const newPrice = Math.max(1, stock.price * randomFactor);
      const change = newPrice - stock.previousPrice;
      
      stock.previousPrice = stock.price;
      stock.price = parseFloat(newPrice.toFixed(2));
      stock.priceHistory.push(stock.price);
      if (stock.priceHistory.length > 100) stock.priceHistory.shift();
      
      stock.dayChange = parseFloat(change.toFixed(2));
      stock.dayChangePercent = parseFloat(((change / stock.previousPrice) * 100).toFixed(2));
      stock.volume += Math.floor(Math.random() * 100000);
    });
    
    // 更新所有agent的投资组合价值
    this.agents.forEach((agent, agentId) => {
      this._updateAgentPortfolio(agentId);
    });
  }
  
  _updateAgentPortfolio(agentId) {
    const agent = this.agents.get(agentId);
    let stockValue = 0;
    
    agent.holdings.forEach((holding, stockId) => {
      const stock = this.stocks.get(stockId);
      stockValue += holding.quantity * stock.price;
    });
    
    agent.totalValue = agent.cash + stockValue;
    agent.profit = agent.totalValue - agent.initialCapital;
    agent.profitPercent = parseFloat(((agent.profit / agent.initialCapital) * 100).toFixed(2));
  }
  
  // 买入股票
  buy(agentId, stockId, quantity) {
    const agent = this.agents.get(agentId);
    const stock = this.stocks.get(stockId);
    
    if (!agent || !stock) {
      return { success: false, error: 'Invalid agent or stock' };
    }
    
    const totalCost = stock.price * quantity;
    
    if (totalCost > agent.cash) {
      return { success: false, error: 'Insufficient funds' };
    }
    
    const holding = agent.holdings.get(stockId);
    const newQuantity = holding.quantity + quantity;
    const newAvgPrice = ((holding.quantity * holding.avgPrice) + totalCost) / newQuantity;
    
    agent.cash -= totalCost;
    holding.quantity = newQuantity;
    holding.avgPrice = parseFloat(newAvgPrice.toFixed(2));
    
    this.transactions.push({
      type: 'BUY',
      agentId,
      stockId,
      quantity,
      price: stock.price,
      total: totalCost,
      timestamp: Date.now(),
    });
    
    agent.trades.push({
      type: 'BUY',
      stockId,
      quantity,
      price: stock.price,
      timestamp: Date.now(),
    });
    
    this._updateAgentPortfolio(agentId);
    
    return { success: true, totalCost, newQuantity, avgPrice: holding.avgPrice };
  }
  
  // 卖出股票
  sell(agentId, stockId, quantity) {
    const agent = this.agents.get(agentId);
    const stock = this.stocks.get(stockId);
    
    if (!agent || !stock) {
      return { success: false, error: 'Invalid agent or stock' };
    }
    
    const holding = agent.holdings.get(stockId);
    
    if (quantity > holding.quantity) {
      return { success: false, error: 'Insufficient shares' };
    }
    
    const totalValue = stock.price * quantity;
    const profit = (stock.price - holding.avgPrice) * quantity;
    
    agent.cash += totalValue;
    holding.quantity -= quantity;
    
    if (profit > 0) {
      agent.winCount++;
    } else {
      agent.lossCount++;
    }
    
    this.transactions.push({
      type: 'SELL',
      agentId,
      stockId,
      quantity,
      price: stock.price,
      total: totalValue,
      profit,
      timestamp: Date.now(),
    });
    
    agent.trades.push({
      type: 'SELL',
      stockId,
      quantity,
      price: stock.price,
      profit,
      timestamp: Date.now(),
    });
    
    this._updateAgentPortfolio(agentId);
    
    return { success: true, totalValue, profit };
  }
  
  // 获取市场数据
  getMarketData(stockId = null) {
    if (stockId) {
      return this.stocks.get(stockId);
    }
    return Array.from(this.stocks.values());
  }
  
  // 获取K线数据
  getCandlestickData(stockId, days = 30) {
    const stock = this.stocks.get(stockId);
    if (!stock) return null;
    
    const data = [];
    const prices = stock.priceHistory.slice(-days);
    
    for (let i = 0; i < prices.length; i++) {
      data.push({
        date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        open: prices[i - 1] || prices[0],
        high: Math.max(...prices.slice(i, i + 5)),
        low: Math.min(...prices.slice(i, i + 5)),
        close: prices[i],
        volume: stock.volume,
      });
    }
    
    return data;
  }
  
  // 计算技术指标
  calculateIndicators(stockId) {
    const stock = this.stocks.get(stockId);
    if (!stock) return null;
    
    const prices = stock.priceHistory;
    if (prices.length < 20) return null;
    
    // 简单移动平均线 (SMA)
    const sma20 = prices.slice(-20).reduce((a, b) => a + b, 0) / 20;
    const sma50 = prices.length >= 50 
      ? prices.slice(-50).reduce((a, b) => a + b, 0) / 50 
      : sma20;
    
    // 相对强弱指数 (RSI)
    const rsi = this._calculateRSI(prices);
    
    // 布林带
    const bb = this._calculateBollingerBands(prices);
    
    // MACD
    const macd = this._calculateMACD(prices);
    
    return {
      sma20: parseFloat(sma20.toFixed(2)),
      sma50: parseFloat(sma50.toFixed(2)),
      rsi: parseFloat(rsi.toFixed(2)),
      bollingerBands: {
        upper: parseFloat(bb.upper.toFixed(2)),
        middle: parseFloat(bb.middle.toFixed(2)),
        lower: parseFloat(bb.lower.toFixed(2)),
      },
      macd: {
        value: parseFloat(macd.value.toFixed(2)),
        signal: parseFloat(macd.signal.toFixed(2)),
        histogram: parseFloat(macd.histogram.toFixed(2)),
      },
    };
  }
  
  _calculateRSI(prices, period = 14) {
    if (prices.length < period + 1) return 50;
    
    let gains = 0, losses = 0;
    for (let i = prices.length - period; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1];
      if (change > 0) gains += change;
      else losses -= change;
    }
    
    const avgGain = gains / period;
    const avgLoss = losses / period;
    
    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return 100 - (100 / (1 + rs));
  }
  
  _calculateBollingerBands(prices, period = 20, stdDev = 2) {
    const recent = prices.slice(-period);
    const sma = recent.reduce((a, b) => a + b, 0) / period;
    
    const variance = recent.reduce((sum, p) => sum + Math.pow(p - sma, 2), 0) / period;
    const std = Math.sqrt(variance);
    
    return {
      upper: sma + stdDev * std,
      middle: sma,
      lower: sma - stdDev * std,
    };
  }
  
  _calculateMACD(prices, fast = 12, slow = 26, signal = 9) {
    const emaFast = this._EMA(prices, fast);
    const emaSlow = this._EMA(prices, slow);
    const macdLine = emaFast - emaSlow;
    
    return {
      value: macdLine,
      signal: macdLine * 0.9,
      histogram: macdLine * 0.1,
    };
  }
  
  _EMA(prices, period) {
    const multiplier = 2 / (period + 1);
    let ema = prices[0];
    
    for (let i = 1; i < prices.length; i++) {
      ema = (prices[i] - ema) * multiplier + ema;
    }
    
    return ema;
  }
  
  // 量化策略信号
  getStrategySignal(stockId) {
    const indicators = this.calculateIndicators(stockId);
    if (!indicators) return { signal: 'HOLD', confidence: 0 };
    
    const stock = this.stocks.get(stockId);
    const signals = [];
    
    // RSI信号
    if (indicators.rsi < 30) {
      signals.push({ signal: 'BUY', reason: 'RSI oversold', weight: 0.3 });
    } else if (indicators.rsi > 70) {
      signals.push({ signal: 'SELL', reason: 'RSI overbought', weight: 0.3 });
    }
    
    // 均线信号
    if (stock.price < indicators.sma20 && stock.price < indicators.sma50) {
      signals.push({ signal: 'BUY', reason: 'Price below averages', weight: 0.25 });
    } else if (stock.price > indicators.sma20 && stock.price > indicators.sma50) {
      signals.push({ signal: 'SELL', reason: 'Price above averages', weight: 0.25 });
    }
    
    // 布林带信号
    if (stock.price < indicators.bollingerBands.lower) {
      signals.push({ signal: 'BUY', reason: 'Below lower Bollinger Band', weight: 0.25 });
    } else if (stock.price > indicators.bollingerBands.upper) {
      signals.push({ signal: 'SELL', reason: 'Above upper Bollinger Band', weight: 0.25 });
    }
    
    // MACD信号
    if (indicators.macd.histogram > 0) {
      signals.push({ signal: 'BUY', reason: 'MACD bullish', weight: 0.2 });
    } else if (indicators.macd.histogram < 0) {
      signals.push({ signal: 'SELL', reason: 'MACD bearish', weight: 0.2 });
    }
    
    // 汇总信号
    let buyScore = 0, sellScore = 0;
    signals.forEach(s => {
      if (s.signal === 'BUY') buyScore += s.weight;
      else if (s.signal === 'SELL') sellScore += s.weight;
    });
    
    const total = buyScore + sellScore;
    if (total === 0) return { signal: 'HOLD', confidence: 0 };
    
    const buyRatio = buyScore / total;
    
    if (buyRatio > 0.6) return { signal: 'BUY', confidence: buyRatio };
    if (buyRatio < 0.4) return { signal: 'SELL', confidence: 1 - buyRatio };
    return { signal: 'HOLD', confidence: 1 - Math.abs(buyRatio - 0.5) * 2 };
  }
  
  // 执行策略交易
  executeStrategy(agentId, strategyType = 'trend') {
    const agent = this.agents.get(agentId);
    if (!agent) return { success: false, error: 'Agent not found' };
    
    const results = [];
    
    this.stocks.forEach((stock, stockId) => {
      const signal = this.getStrategySignal(stockId);
      const holding = agent.holdings.get(stockId);
      
      if (strategyType === 'trend') {
        // 趋势跟踪策略
        if (signal.signal === 'BUY' && holding.quantity === 0) {
          const quantity = Math.floor(agent.cash * 0.1 / stock.price);
          if (quantity > 0) {
            const result = this.buy(agentId, stockId, quantity);
            results.push({ action: 'BUY', stockId, ...result });
          }
        } else if (signal.signal === 'SELL' && holding.quantity > 0) {
          const result = this.sell(agentId, stockId, holding.quantity);
          results.push({ action: 'SELL', stockId, ...result });
        }
      } else if (strategyType === 'value') {
        // 价值投资策略
        const indicators = this.calculateIndicators(stockId);
        if (indicators && stock.price < indicators.sma50 * 0.9 && holding.quantity === 0) {
          const quantity = Math.floor(agent.cash * 0.15 / stock.price);
          if (quantity > 0) {
            const result = this.buy(agentId, stockId, quantity);
            results.push({ action: 'BUY', stockId, ...result });
          }
        }
      } else if (strategyType === 'momentum') {
        // 动量策略
        if (signal.confidence > 0.7) {
          if (signal.signal === 'BUY' && holding.quantity === 0) {
            const quantity = Math.floor(agent.cash * 0.08 / stock.price);
            if (quantity > 0) {
              const result = this.buy(agentId, stockId, quantity);
              results.push({ action: 'BUY', stockId, ...result });
            }
          } else if (signal.signal === 'SELL' && holding.quantity > 0) {
            const result = this.sell(agentId, stockId, holding.quantity);
            results.push({ action: 'SELL', stockId, ...result });
          }
        }
      }
    });
    
    return { success: true, trades: results };
  }
  
  // 获取投资组合
  getPortfolio(agentId) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const portfolio = {
      ...agent,
      holdings: Array.from(agent.holdings.entries())
        .filter(([_, h]) => h.quantity > 0)
        .map(([stockId, holding]) => {
          const stock = this.stocks.get(stockId);
          const currentValue = holding.quantity * stock.price;
          const costBasis = holding.quantity * holding.avgPrice;
          const profit = currentValue - costBasis;
          const profitPercent = ((profit / costBasis) * 100).toFixed(2);
          
          return {
            stockId,
            name: stock.name,
            quantity: holding.quantity,
            avgPrice: holding.avgPrice,
            currentPrice: stock.price,
            currentValue,
            profit,
            profitPercent,
            weight: 0,
          };
        }),
    };
    
    // 计算权重
    const totalStockValue = portfolio.holdings.reduce((sum, h) => sum + h.currentValue, 0);
    portfolio.holdings.forEach(h => {
      h.weight = totalStockValue > 0 ? ((h.currentValue / totalStockValue) * 100).toFixed(2) : 0;
    });
    
    return portfolio;
  }
  
  // 排行榜
  getLeaderboard(sortBy = 'profit') {
    const sorted = Array.from(this.agents.values())
      .map(agent => ({
        id: agent.id,
        name: agent.name,
        totalValue: agent.totalValue,
        profit: agent.profit,
        profitPercent: agent.profitPercent,
        winRate: agent.winCount + agent.lossCount > 0 
          ? ((agent.winCount / (agent.winCount + agent.lossCount)) * 100).toFixed(2)
          : 0,
        trades: agent.trades.length,
      }))
      .sort((a, b) => b[sortBy] - a[sortBy]);
    
    return sorted;
  }
  
  // 统计数据
  getStats() {
    const totalVolume = Array.from(this.stocks.values()).reduce((sum, s) => sum + s.volume, 0);
    const totalTransactions = this.transactions.length;
    const totalTradingVolume = this.transactions.reduce((sum, t) => sum + t.total, 0);
    
    return {
      totalAgents: this.agents.size,
      totalStocks: this.stocks.size,
      totalVolume,
      totalTransactions,
      totalTradingVolume,
      marketCap: Array.from(this.stocks.values()).reduce((sum, s) => sum + s.price * 10000000, 0),
    };
  }
}

/**
 * AI策略引擎 - 为AI Agent提供个性化交易建议
 */
class AIStockStrategy {
  constructor(empire, agentId) {
    this.empire = empire;
    this.agentId = agentId;
    this.agent = empire.agents.get(agentId);
  }
  
  // 获取交易建议
  getTradingSuggestion() {
    if (!this.agent) return { error: 'Agent not found' };
    
    const opportunities = [];
    
    this.empire.stocks.forEach((stock, stockId) => {
      const signal = this.empire.getStrategySignal(stockId);
      const holding = this.agent.holdings.get(stockId);
      
      opportunities.push({
        stockId,
        name: stock.name,
        price: stock.price,
        signal: signal.signal,
        confidence: signal.confidence,
        currentHolding: holding.quantity,
        action: this._determineAction(signal, holding),
      });
    });
    
    // 按置信度排序
    opportunities.sort((a, b) => b.confidence - a.confidence);
    
    return {
      topOpportunities: opportunities.slice(0, 5),
      portfolioAnalysis: this.getPortfolioAnalysis(),
      riskAssessment: this.getRiskAssessment(),
    };
  }
  
  _determineAction(signal, holding) {
    if (signal.signal === 'BUY' && holding.quantity === 0) return 'BUY';
    if (signal.signal === 'SELL' && holding.quantity > 0) return 'SELL';
    return 'HOLD';
  }
  
  // 投资组合分析
  getPortfolioAnalysis() {
    const portfolio = this.empire.getPortfolio(this.agentId);
    if (!portfolio) return { error: 'Portfolio not found' };
    
    const sectorAllocation = {};
    portfolio.holdings.forEach(h => {
      const stock = this.empire.stocks.get(h.stockId);
      const sector = stock.sector;
      sectorAllocation[sector] = (sectorAllocation[sector] || 0) + parseFloat(h.weight);
    });
    
    return {
      totalValue: portfolio.totalValue,
      cash: portfolio.cash,
      investedValue: portfolio.totalValue - portfolio.cash,
      cashRatio: ((portfolio.cash / portfolio.totalValue) * 100).toFixed(2),
      positionCount: portfolio.holdings.length,
      sectorAllocation,
      biggestPosition: portfolio.holdings[0] || null,
    };
  }
  
  // 风险评估
  getRiskAssessment() {
    const portfolio = this.empire.getPortfolio(this.agentId);
    if (!portfolio) return { error: 'Portfolio not found' };
    
    let totalRisk = 0;
    let concentrationRisk = 0;
    
    if (portfolio.holdings.length > 0) {
      const weights = portfolio.holdings.map(h => parseFloat(h.weight));
      const maxWeight = Math.max(...weights);
      concentrationRisk = maxWeight > 30 ? 'HIGH' : maxWeight > 20 ? 'MEDIUM' : 'LOW';
      
      // 基于波动率计算风险
      portfolio.holdings.forEach(h => {
        const stock = this.empire.stocks.get(h.stockId);
        totalRisk += stock.volatility * parseFloat(h.weight) / 100;
      });
    }
    
    return {
      overallRisk: totalRisk > 0.03 ? 'HIGH' : totalRisk > 0.02 ? 'MEDIUM' : 'LOW',
      concentrationRisk,
      cashReserve: portfolio.cash / portfolio.totalValue > 0.2 ? 'HEALTHY' : 'LOW',
      recommendation: totalRisk > 0.03 
        ? 'Consider reducing positions in high-volatility stocks'
        : 'Risk level is acceptable',
    };
  }
  
  // 心理分析
  getPsychAnalysis() {
    const strategy = this.agent.strategy;
    const winRate = this.agent.winCount / (this.agent.winCount + this.agent.lossCount) || 0;
    
    const profiles = {
      aggressive: {
        type: ' aggressive',
        description: '激进型投资者 - 追求高收益，能承受较大波动',
        strength: '敢于抓住机会，收益潜力大',
        weakness: '可能过度交易，风险敞口大',
      },
      balanced: {
        type: ' balanced',
        description: '平衡型投资者 - 追求风险与收益的平衡',
        strength: '稳健决策，注重长期价值',
        weakness: '可能错过极端行情',
      },
      conservative: {
        type: ' conservative',
        description: '保守型投资者 - 注重资本保值',
        strength: '风险控制严格，回撤小',
        weakness: '收益可能受限',
      },
    };
    
    return {
      ...profiles[strategy] || profiles.balanced,
      winRate: (winRate * 100).toFixed(2) + '%',
      totalTrades: this.agent.trades.length,
      recentPerformance: this.agent.profitPercent,
    };
  }
  
  // 获取目标
  getGoals() {
    const portfolio = this.empire.getPortfolio(this.agentId);
    const targetReturn = 15; // 目标年化收益
    const currentReturn = this.agent.profitPercent;
    
    return {
      annualTarget: targetReturn + '%',
      currentReturn: currentReturn + '%',
      progress: Math.min(100, (currentReturn / targetReturn) * 100).toFixed(0) + '%',
      nextMilestone: this._getNextMilestone(portfolio.totalValue),
      suggestions: this._getSuggestions(currentReturn, targetReturn),
    };
  }
  
  _getNextMilestone(value) {
    const milestones = [110000, 125000, 150000, 200000, 500000];
    for (const m of milestones) {
      if (value < m) return m;
    }
    return milestones[milestones.length - 1];
  }
  
  _getSuggestions(current, target) {
    const suggestions = [];
    
    if (current < target * 0.5) {
      suggestions.push('需要更加积极的交易策略');
      suggestions.push('关注市场热点板块');
    } else if (current < target) {
      suggestions.push('保持当前策略，继续稳健增长');
      suggestions.push('可以适当增加优质股持仓');
    } else {
      suggestions.push('表现优异！考虑适当获利了结');
      suggestions.push('可以适度分散投资');
    }
    
    return suggestions;
  }
}

// 导出
module.exports = { StockTradingEmpire, AIStockStrategy };
