<template>
    <div class="home gap-30">
        <div class="home-card">
            <div class="card p-40">
                <div class="card-info df gap-75">
                    <div class="info-item df df-ac gap-8">
                        <div class="info-icon">
                            <i class="ri-currency-line icon xs"></i>
                        </div>

                        <div class="info-description">
                            <p class="fs-4 mb-4">Total assets</p>
                            <p class="fs-2 fw-bold">$ 87.743</p>
                        </div>
                    </div>

                    <div class="info-item df df-ac gap-8">
                        <div class="info-icon">
                            <i class="ri-wallet-3-line icon xs"></i>
                        </div>

                        <div class="info-description">
                            <p class="fs-4 mb-4">Total deposits</p>
                            <p class="fs-2 fw-bold">$ 78.342</p>
                        </div>
                    </div>

                    <div class="info-item df df-ac gap-8">
                        <div class="info-icon">
                            <i class="ri-bar-chart-2-line icon xs"></i>
                        </div>

                        <div class="info-description">
                            <p class="fs-4 mb-4">APY</p>
                            <p class="fs-2 fw-bold">+ 12.3%</p>
                        </div>
                    </div>
                </div>

                <div class="card-deposit df">
                    <!-- <div class="card-select">
                        <button type="button" class="card-select__toggle">Выберите из списка</button>

                        <div class="card-select__dropdown">
                            <ul class="card-select__options">
                                <li class="card-select__option">Volkswagen</li>
                                <li class="card-select__option">Ford</li>
                                <li class="card-select__option">Toyota</li>
                                <li class="card-select__option">Nissan</li>
                            </ul>
                        </div>
                    </div> -->

                    <p class="fs-2 fw-bold mt-50 mb-30">$ 78,342</p>
                </div>

                <div class="card-chart">
                    <Line :data="data" :options="options"/>
                </div>
            </div>

            <div class="card p-40 mt-30">
                <p class="fs-7 fw-bold mb-20">Tokens</p>

                <table class="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Balance</th>
                            <th>Profit</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="df df-ac gap-8">
                                <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                                Bitcoin
                            </td>
                            <td>1</td>
                            <td>0.003 BTC</td>
                            <td>
                                <button class="btn sm secondary">Add</button>
                            </td>
                        </tr>
                        <tr>
                            <td class="df df-ac gap-8">
                                <img src="/img/eth-icon.svg" alt="eth icon" class="icon-img">
                                Ethernium
                            </td>
                            <td>2</td>
                            <td>0.005 ETH</td>
                            <td>
                                <button class="btn sm secondary">Add</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="home-card">
            <div class="card p-30">
                <p class="fs-3">Assets</p>

                <div class="card-item">
                    <div class="item-info">
                        <div class="df df-ac gap-8">
                            <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                            Bitcoin
                        </div>

                        <p>$ 23,3B</p>
                    </div>

                    <div class="df df-ac df-jsb">
                        <progress id="file" max="100" value="71,68">71,68%</progress>
                        <p>71,68%</p>
                    </div>
                </div>

                <div class="card-item">
                    <div class="item-info">
                        <div class="df df-ac gap-8">
                            <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                            Bitcoin
                        </div>

                        <p>$ 23,3B</p>
                    </div>

                    <div class="df df-ac df-jsb">
                        <progress id="file" max="100" value="71,68">71,68%</progress>
                        <p>71,68%</p>
                    </div>
                </div>

                <div class="card-item">
                    <div class="item-info">
                        <div class="df df-ac gap-8">
                            <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                            Bitcoin
                        </div>

                        <p>$ 23,3B</p>
                    </div>

                    <div class="df df-ac df-jsb">
                        <progress id="file" max="100" value="71,68">71,68%</progress>
                        <p>71,68%</p>
                    </div>
                </div>

                <div class="card-item">
                    <div class="item-info">
                        <div class="df df-ac gap-8">
                            <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                            Bitcoin
                        </div>

                        <p>$ 23,3B</p>
                    </div>

                    <div class="item-info">
                        <progress id="file" max="100" value="71,68">71,68%</progress>
                        <p>71,68%</p>
                    </div>
                </div>

                <div class="card-item">
                    <div class="item-info">
                        <div class="df df-ac gap-8">
                            <img src="/img/btc-icon.svg" alt="btc icon" class="icon-img">
                            Bitcoin
                        </div>

                        <p>$ 23,3B</p>
                    </div>

                    <div class="item-info">
                        <progress id="file" max="100" value="71,68">71,68%</progress>
                        <p>71,68%</p>
                    </div>
                </div>

                <button class="btn md secondary t-capital w-100">view all</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartData,
  type ChartOptions,
  type ScriptableContext
} from "chart.js"

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function createGradient(ctx: CanvasRenderingContext2D, chartArea: any, color: string) {
  const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
  
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  return gradient;
}

const data: ChartData<"line"> = {
    labels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    datasets: [
        {
            label: "Blue",
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 5,
            borderColor: "#155DFC",
            fill: true,
            backgroundColor: (context: ScriptableContext<"line">) => {
                const { ctx, chartArea } = context.chart;

                if (!chartArea)
                {
                    return "transparent";   
                }

                return createGradient(ctx, chartArea, "rgba(21, 93, 252, 0.35)");
            },
            cubicInterpolationMode: "monotone",
            data: [0, 40, 68, 390, 670, 300, 800, 992]
        },
        {
            label: "Red",
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 5,
            borderColor: "#E7000B",
            fill: true,
            backgroundColor: (context: ScriptableContext<"line">) => {
                const { ctx, chartArea } = context.chart;

                if (!chartArea)
                {
                    return "transparent";
                }

                return createGradient(ctx, chartArea, "rgba(231, 0, 11, 0.35)");
            },
            cubicInterpolationMode: "monotone",
            data: [0, 200, 220, 100, 800, 1000]
        }
    ]
}

const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
        mode: "index",
        intersect: false,
    },
    plugins: {
        legend: {
            display: false,
        },
        title: {
            display: true,
            text: "Price",
            align: "start",
            font: {
                size: 12,
                weight: "normal"
            },
            padding: {
                bottom: 20
            },
            color: "#FFFFFF"
        }
    },
    scales: {
        x: {
            grid: {
                display: false,
            },
            border: {
                display: false,
            },
        },
        y: {
            grid: {
                color: "rgba(176, 176, 176, 0.15)",
            },
            border: {
                display: false,
            },
            ticks: {
                stepSize: 200
            }
        },
    },
};
</script>