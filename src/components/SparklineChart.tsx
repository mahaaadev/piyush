import React, { useEffect, useRef } from 'react';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler);

interface SparklineChartProps {
  data: number[];
  isPositive: boolean;
  width?: number;
  height?: number;
}

export const SparklineChart: React.FC<SparklineChartProps> = ({
  data,
  isPositive,
  width = 212,
  height = 70,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const strokeColor = isPositive ? '#17b26a' : '#e03e32';
    const maxVal = Math.max(...data);
    const minVal = Math.min(...data);

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [
          {
            data,
            borderColor: strokeColor,
            borderWidth: 1.25,
            fill: 'start',
            backgroundColor: (context) => {
              const { ctx: chartCtx, chartArea, scales } = context.chart;
              if (!chartArea || !scales.y) return 'transparent';
              const yTop = Math.max(chartArea.top, scales.y.getPixelForValue(maxVal));
              const yBottom = Math.min(
                chartArea.bottom,
                Math.max(yTop + 26, scales.y.getPixelForValue(minVal) + 18)
              );
              const grad = chartCtx.createLinearGradient(0, yTop, 0, yBottom);
              if (isPositive) {
                grad.addColorStop(0, 'rgba(23, 178, 106, 0.36)');
                grad.addColorStop(0.5, 'rgba(23, 178, 106, 0.14)');
                grad.addColorStop(1, 'rgba(23, 178, 106, 0.0)');
              } else {
                grad.addColorStop(0, 'rgba(217, 45, 32, 0.38)');
                grad.addColorStop(0.5, 'rgba(217, 45, 32, 0.15)');
                grad.addColorStop(1, 'rgba(217, 45, 32, 0.0)');
              }
              return grad;
            },
            pointRadius: 0,
            pointHoverRadius: 0,
            tension: 0,
          },
        ],
      },
      options: {
        responsive: false,
        maintainAspectRatio: false,
        devicePixelRatio: 2,
        animation: false,
        layout: {
          padding: { left: 0, right: 0, top: 2, bottom: 0 },
        },
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: { display: false },
          y: {
            display: false,
            min: 0,
            max: 100,
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [data, isPositive, width, height]);

  return (
    <div
      className="chart-container overflow-hidden"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{
          display: 'block',
          boxSizing: 'border-box',
          width: `${width}px`,
          height: `${height}px`,
        }}
      />
    </div>
  );
};
