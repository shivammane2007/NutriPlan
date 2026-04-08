'use client'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

interface NutritionChartProps {
  data: number[]
  labels: string[]
  target: number
  color?: string
}

export default function NutritionChart({ data, labels, target, color = '#4ADE80' }: NutritionChartProps) {
  const chartData = {
    labels,
    datasets: [{
      data,
      borderColor: color,
      backgroundColor: `${color}15`,
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: color,
      pointRadius: 3,
      pointHoverRadius: 6,
    }]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#131820',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#F0F4F8',
        bodyColor: '#8B97A8',
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#8B97A8', font: { size: 11 } },
        border: { display: false },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#8B97A8', font: { size: 11 } },
        border: { display: false },
      },
    },
  }

  return (
    <div style={{ height: '140px' }}>
      <Line data={chartData} options={options} />
    </div>
  )
}
