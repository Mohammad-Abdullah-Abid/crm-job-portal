import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DealsByStageChart = ({ data }) => {
  // Prepare data for chart
  const chartData = data.map((item) => ({
    stage: item.stage,
    count: item.count,
    amount: item.totalAmount || 0,
  }));

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No deals data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="stage"
          angle={-45}
          textAnchor="end"
          height={100}
          interval={0}
          fontSize={12}
        />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip
          formatter={(value, name) => {
            if (name === 'amount') {
              return [`$${value.toLocaleString()}`, 'Total Amount'];
            }
            return [value, 'Count'];
          }}
        />
        <Legend />
        <Bar
          yAxisId="left"
          dataKey="count"
          fill="#3B82F6"
          name="Deal Count"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          yAxisId="right"
          dataKey="amount"
          fill="#10B981"
          name="Total Amount"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default DealsByStageChart;


