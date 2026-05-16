Chart.register(ChartDataLabels);

const meses = ["Jan", "Fev", "Mar", "Abr"];

const bugs = [1, 2, 2, 2];
const melhorias = [1, 0, 1, 1];

new Chart(document.getElementById("chart1"), {
  type: "bar",
  data: {
    labels: ["Bug", "Melhoria"],
    datasets: [{
      data: [7, 3],
      backgroundColor: ["red", "blue"]
    }]
  },
  options: {
    plugins: {
      legend: {
        display: false
      }
    }
  }
});

new Chart(document.getElementById("chart2"), {
  type: "doughnut",
  data: {
    labels: ["Bug", "Melhoria"],
    datasets: [{
      data: [7, 3],
      backgroundColor: ["red", "blue"]
    }]
  },
  options: {
    plugins: {
      legend: {
        position: "right"
      }
    }
  }
});

new Chart(document.getElementById("chart3"), {
  type: "line",
  data: {
    labels: meses,
    datasets: [{
      label: "Horas",
      data: [4.5, 7, 5.5, 11],
      borderColor: "blue",
      backgroundColor: "rgba(0,0,255,0.2)",
      fill: true,
      tension: 0.4
    }]
  }
});

new Chart(document.getElementById("chart4"), {
  type: "bar",
  data: {
    labels: ["OCR", "CNPJ", "Valor"],
    datasets: [{
      data: [5.5, 3.5, 2.5],
      backgroundColor: ["purple", "orange", "green"]
    }]
  },
  options: {
    indexAxis: "y",
    plugins: {
      legend: {
        display: false
      },
      datalabels: {
        color: "white",
        formatter: function(valor) {
          return valor + "h";
        }
      }
    }
  }
});

new Chart(document.getElementById("chart5"), {
  type: "bar",
  data: {
    labels: meses,
    datasets: [
      {
        label: "Bug",
        data: bugs,
        backgroundColor: "red"
      },
      {
        label: "Melhoria",
        data: melhorias,
        backgroundColor: "blue"
      }
    ]
  },
  options: {
    scales: {
      x: {
        stacked: true
      },
      y: {
        stacked: true
      }
    }
  }
});

new Chart(document.getElementById("chart6"), {
  type: "line",
  data: {
    labels: meses,
    datasets: [
      {
        label: "Bug",
        data: bugs,
        borderColor: "red",
        backgroundColor: "rgba(255,0,0,0.2)",
        fill: true,
        tension: 0.4
      },
      {
        label: "Melhoria",
        data: melhorias,
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        fill: true,
        tension: 0.4
      }
    ]
  }
});

let grafico;

function criarBarra() {

  if (grafico) {
    grafico.destroy();
  }

  grafico = new Chart(document.getElementById("chart7"), {
    type: "bar",
    data: {
      labels: ["Bug", "Melhoria"],
      datasets: [{
        data: [7, 3],
        backgroundColor: ["red", "blue"]
      }]
    }
  });
}

function criarRosca() {

  if (grafico) {
    grafico.destroy();
  }

  grafico = new Chart(document.getElementById("chart7"), {
    type: "doughnut",
    data: {
      labels: ["Bug", "Melhoria"],
      datasets: [{
        data: [7, 3],
        backgroundColor: ["red", "blue"]
      }]
    }
  });
}

criarBarra();
