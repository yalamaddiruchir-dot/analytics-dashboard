// Mock Data Generator for Business Analytics Dashboard

const getDaysArray = (numDays) => {
  const arr = [];
  const today = new Date();
  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    arr.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  }
  return arr;
};

const getMonthsArray = (numMonths) => {
  const arr = [];
  const today = new Date();
  for (let i = numMonths - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    arr.push(d.toLocaleDateString('en-US', { month: 'short' }));
  }
  return arr;
};

export const fetchDashboardData = (dateRange = '30d', department = 'All') => {
  // Scale factor depending on department
  let scaler = 1.0;
  if (department === 'SaaS') scaler = 0.65;
  if (department === 'E-commerce') scaler = 0.85;
  if (department === 'Enterprise') scaler = 1.25;

  // Scale depending on date range
  let timeMultiplier = 1;
  let labels = [];
  if (dateRange === '7d') {
    labels = getDaysArray(7);
    timeMultiplier = 0.23;
  } else if (dateRange === '30d') {
    labels = getDaysArray(30);
    timeMultiplier = 1;
  } else if (dateRange === '90d') {
    labels = getDaysArray(12).map((_, idx) => `Week ${idx + 1}`);
    timeMultiplier = 3;
  } else if (dateRange === '12mo') {
    labels = getMonthsArray(12);
    timeMultiplier = 12;
  }

  // 1. Generate Revenue trend
  const revenueData = labels.map((label, index) => {
    // Add some random noise and a general upward trend
    const baseVal = 5000 * scaler;
    const trend = index * 120 * scaler;
    const noise = Math.sin(index * 1.5) * 800 * scaler + (Math.random() - 0.5) * 400;
    const revVal = Math.round(baseVal + trend + noise);
    const targetVal = Math.round(baseVal * 1.1 + trend);
    
    return {
      name: label,
      Revenue: revVal,
      Target: targetVal,
      Profit: Math.round(revVal * 0.62)
    };
  });

  // Calculate stats summaries
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.Revenue, 0);
  const totalTarget = revenueData.reduce((sum, item) => sum + item.Target, 0);
  const totalProfit = revenueData.reduce((sum, item) => sum + item.Profit, 0);
  
  const revenueGrowth = department === 'Enterprise' ? 14.8 : 18.2;
  const userGrowth = department === 'SaaS' ? 24.1 : 12.5;

  const baseUsers = Math.round(15000 * scaler * timeMultiplier);
  const activeUsers = Math.round(baseUsers + (Math.random() - 0.2) * 500);

  // Conversion rates:
  // SaaS: high conversion
  // E-commerce: low conversion
  let conversionRate = 2.8;
  if (department === 'SaaS') conversionRate = 4.2;
  if (department === 'E-commerce') conversionRate = 1.9;
  if (department === 'Enterprise') conversionRate = 0.8;

  // 2. Generate Category Breakdown
  let categories = [
    { name: 'Direct Sales', value: Math.round(45000 * scaler) },
    { name: 'Subscription', value: Math.round(65000 * scaler) },
    { name: 'Partner Referrals', value: Math.round(25000 * scaler) },
    { name: 'App Store', value: Math.round(15000 * scaler) }
  ];

  if (department === 'SaaS') {
    categories = [
      { name: 'Pro Annual', value: 85000 },
      { name: 'Pro Monthly', value: 45000 },
      { name: 'Enterprise License', value: 95000 },
      { name: 'Add-on Seats', value: 20000 }
    ];
  } else if (department === 'E-commerce') {
    categories = [
      { name: 'Electronics', value: 120000 },
      { name: 'Apparel', value: 85000 },
      { name: 'Home & Kitchen', value: 45000 },
      { name: 'Accessories', value: 35000 }
    ];
  } else if (department === 'Enterprise') {
    categories = [
      { name: 'Software Licenses', value: 250000 },
      { name: 'Implementation Service', value: 120000 },
      { name: 'Premium Support SLA', value: 80000 },
      { name: 'Custom Extensions', value: 45000 }
    ];
  }

  // 3. Generate User growth over time
  const usersTrend = labels.map((label, index) => {
    const baseVal = 2000 * scaler;
    const trend = index * 450 * scaler;
    const noise = Math.cos(index * 0.8) * 300 * scaler + (Math.random() - 0.5) * 100;
    return {
      name: label,
      ActiveUsers: Math.round(baseVal + trend + noise),
      NewSignups: Math.round((baseVal / 8) + (trend / 15) + (noise / 10))
    };
  });

  // 4. Sales Funnel Data
  const funnelData = [
    { name: 'Impressions', value: Math.round(100000 * scaler), fill: '#4facfe' },
    { name: 'Product Views', value: Math.round(65000 * scaler), fill: '#00f2fe' },
    { name: 'Added to Cart', value: Math.round(25000 * scaler), fill: '#8a2be2' },
    { name: 'Initiated Checkout', value: Math.round(12000 * scaler), fill: '#ff007f' },
    { name: 'Purchased', value: Math.round(statsSum => (statsSum || 4500) * scaler), fill: '#00e676' }
  ];
  // Calculate specific purchase based on conversion rate
  funnelData[4].value = Math.round(funnelData[0].value * (conversionRate / 100));

  // 5. Recent Transactions / Orders list
  const recentOrders = [
    { id: 'ORD-9824', customer: 'Sarah Jenkins', amount: department === 'Enterprise' ? 24500 : 1250, status: 'Completed', date: 'Just now', product: 'Enterprise Suite' },
    { id: 'ORD-9823', customer: 'Alex Rivera', amount: department === 'Enterprise' ? 18000 : 450, status: 'Completed', date: '10 mins ago', product: 'Pro Plan Subscription' },
    { id: 'ORD-9822', customer: 'Emma Watson', amount: department === 'Enterprise' ? 45000 : 89, status: 'Pending', date: '45 mins ago', product: 'Developer Core SDK' },
    { id: 'ORD-9821', customer: 'David Kim', amount: department === 'Enterprise' ? 12000 : 120, status: 'Failed', date: '2 hours ago', product: 'Cloud Hosting Node' },
    { id: 'ORD-9820', customer: 'Jessica Alba', amount: department === 'Enterprise' ? 32000 : 850, status: 'Completed', date: '4 hours ago', product: 'Integration Training' }
  ];

  // 6. User Retention sparkline / spark metrics
  const userRetentionData = [
    { week: 'W1', Rate: 100 },
    { week: 'W2', Rate: 82 },
    { week: 'W3', Rate: 74 },
    { week: 'W4', Rate: 68 },
    { week: 'W5', Rate: 65 },
    { week: 'W6', Rate: 62 },
    { week: 'W7', Rate: 61 }
  ];

  return {
    overviewStats: {
      revenue: {
        value: totalRevenue,
        growth: revenueGrowth,
        sparkline: revenueData.slice(-7).map(d => d.Revenue)
      },
      users: {
        value: activeUsers,
        growth: userGrowth,
        sparkline: usersTrend.slice(-7).map(d => d.ActiveUsers)
      },
      conversion: {
        value: conversionRate,
        growth: 2.1,
        sparkline: [2.2, 2.3, 2.4, 2.5, 2.6, 2.7, conversionRate]
      },
      profit: {
        value: totalProfit,
        growth: 15.4,
        sparkline: revenueData.slice(-7).map(d => d.Profit)
      }
    },
    revenueTrend: revenueData,
    categoryBreakdown: categories,
    userGrowthTrend: usersTrend,
    funnelData,
    recentOrders,
    userRetentionData
  };
};
