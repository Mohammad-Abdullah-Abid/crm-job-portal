import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const LeadsByStatusChart = ({ data }) => {
  // Prepare data for chart
  const chartData = data.map((item) => ({
    name: item.status,
    value: item.count,
  }));

  // Color palette for different statuses
  const COLORS = {
    New: '#3B82F6', // Blue
    Contacted: '#F59E0B', // Yellow/Amber
    Qualified: '#10B981', // Green
    Lost: '#EF4444', // Red
  };

  const getColor = (name) => COLORS[name] || '#6B7280';

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No leads data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.name)} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => value} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default LeadsByStatusChart;


