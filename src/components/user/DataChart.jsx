import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const DataChart = () => {
    const chartRef = useRef(null);

    useEffect(() => {
        // Sample data for the chart
        const data = {
          labels: ["January", "February", "March", "April", "May"],
          datasets: [
            {
              label: "My First Dataset",
              borderColor: "rgb(75, 192, 192)",
              data: [0, 10, 5, 2, 20],
            },
          ],
        };
    
        // Chart configuration
        const options = {
          scales: {
            x: {
              type: "linear",
              position: "bottom",
            },
            y: {
              min: 0,
            },
          },
        };
    
        // Create the chart
        const myChart = new Chart(chartRef.current, {
          type: "line",
          data: data,
          options: options,
        });
    
        // Cleanup on component unmount
        return () => myChart.destroy();
      }, []);
    

  return (
    <div>
       <div className="row">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Chart</h5>
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataChart
