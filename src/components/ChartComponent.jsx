import React, { useEffect, useRef } from 'react';

const ChartComponent = ({ type, data, width = 400, height = 300 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set canvas size
    canvas.width = width;
    canvas.height = height;
    
    // Draw chart based on type
    switch (type) {
      case 'bar':
        drawBarChart(ctx, data, width, height);
        break;
      case 'line':
        drawLineChart(ctx, data, width, height);
        break;
      case 'pie':
        drawPieChart(ctx, data, width, height);
        break;
      case 'area':
        drawAreaChart(ctx, data, width, height);
        break;
      case 'scatter':
        drawScatterChart(ctx, data, width, height);
        break;
      case 'doughnut':
        drawDoughnutChart(ctx, data, width, height);
        break;
      default:
        drawBarChart(ctx, data, width, height);
    }
  }, [type, data, width, height]);

  const drawBarChart = (ctx, data, width, height) => {
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const barWidth = chartWidth / data.labels.length;
    const maxValue = Math.max(...data.datasets[0].data);

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw bars
    data.datasets[0].data.forEach((value, index) => {
      const barHeight = (value / maxValue) * chartHeight;
      const x = padding + index * barWidth + barWidth * 0.1;
      const y = height - padding - barHeight;
      
      ctx.fillStyle = data.datasets[0].backgroundColor[index] || '#36A2EB';
      ctx.fillRect(x, y, barWidth * 0.8, barHeight);
      
      // Draw labels
      ctx.fillStyle = '#333';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(data.labels[index], x + barWidth * 0.4, height - padding + 15);
      
      // Draw values
      ctx.fillText(value.toString(), x + barWidth * 0.4, y - 5);
    });
  };

  const drawLineChart = (ctx, data, width, height) => {
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const stepX = chartWidth / (data.labels.length - 1);
    const maxValue = Math.max(...data.datasets[0].data);

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw line
    ctx.strokeStyle = data.datasets[0].borderColor || '#36A2EB';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.datasets[0].data.forEach((value, index) => {
      const x = padding + index * stepX;
      const y = height - padding - (value / maxValue) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      
      // Draw points
      ctx.fillStyle = data.datasets[0].borderColor || '#36A2EB';
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });
    
    ctx.stroke();

    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    data.labels.forEach((label, index) => {
      const x = padding + index * stepX;
      ctx.fillText(label, x, height - padding + 15);
    });
  };

  const drawPieChart = (ctx, data, width, height) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;
    const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);
    
    let currentAngle = -Math.PI / 2;
    
    data.datasets[0].data.forEach((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;
      
      ctx.fillStyle = data.datasets[0].backgroundColor[index] || '#36A2EB';
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.closePath();
      ctx.fill();
      
      // Draw labels
      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
      const labelY = centerY + Math.sin(labelAngle) * (radius + 20);
      
      ctx.fillStyle = '#333';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(data.labels[index], labelX, labelY);
      
      currentAngle += sliceAngle;
    });
  };

  const drawAreaChart = (ctx, data, width, height) => {
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const stepX = chartWidth / (data.labels.length - 1);
    const maxValue = Math.max(...data.datasets[0].data);

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw area
    ctx.fillStyle = 'rgba(54, 162, 235, 0.3)';
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    
    data.datasets[0].data.forEach((value, index) => {
      const x = padding + index * stepX;
      const y = height - padding - (value / maxValue) * chartHeight;
      ctx.lineTo(x, y);
    });
    
    ctx.lineTo(padding + (data.labels.length - 1) * stepX, height - padding);
    ctx.closePath();
    ctx.fill();

    // Draw line on top
    ctx.strokeStyle = '#36A2EB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    data.datasets[0].data.forEach((value, index) => {
      const x = padding + index * stepX;
      const y = height - padding - (value / maxValue) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
  };

  const drawScatterChart = (ctx, data, width, height) => {
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const maxValue = Math.max(...data.datasets[0].data);

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw scatter points
    data.datasets[0].data.forEach((value, index) => {
      const x = padding + (index / (data.labels.length - 1)) * chartWidth;
      const y = height - padding - (value / maxValue) * chartHeight;
      
      ctx.fillStyle = data.datasets[0].backgroundColor[index] || '#36A2EB';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  const drawDoughnutChart = (ctx, data, width, height) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = Math.min(width, height) / 2 - 40;
    const innerRadius = outerRadius * 0.6;
    const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);
    
    let currentAngle = -Math.PI / 2;
    
    data.datasets[0].data.forEach((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;
      
      ctx.fillStyle = data.datasets[0].backgroundColor[index] || '#36A2EB';
      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fill();
      
      currentAngle += sliceAngle;
    });
  };

  return (
    <div className="chart-container">
      <canvas 
        ref={canvasRef} 
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default ChartComponent;