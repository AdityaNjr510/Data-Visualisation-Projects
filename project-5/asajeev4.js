const width = 5010
const height = 1014

const graph2 = document.getElementById("graph2_div");


const svg1 = d3.select("#graph1_div").append("svg")
        .attr("width", width)
        .attr("height", height);

const svg2 = d3.select("#graph2_div").append("svg")
        .attr("width", 500)
        .attr("height", 500);

const numRows = 9;
const numCols = 42;
const boxWidth = width / numCols;
const boxHeight = height / numRows;

const features = ["Run", "Chase", "Climb", "Eat", "Forage"];

var radialScale;

const colorMap = {
    "Gray": "#808080",
    "Cinnamon": "#D2691E",
    "Black": "#000000"
};

for (let i = 0; i <= numCols; i++) {
    svg1.append("line")
    .attr("x1", i * boxWidth)
    .attr("y1", 0)
    .attr("x2", i * boxWidth)
    .attr("y2", height)
    .attr("stroke", "black")
    .attr("stroke-width", 3)
    .attr("stroke-dasharray", "3,3");
}

for (let i = 0; i <= numRows; i++) {
    svg1.append("line")
    .attr("x1", 0)
    .attr("y1", i * boxHeight)
    .attr("x2", width)
    .attr("y2", i * boxHeight)
    .attr("stroke", "black")
    .attr("stroke-width", 3)
    .attr("stroke-dasharray", "3,3");
}

var data = [];

fetch("data/squirrels.csv")
    .then(response => response.text())
    .then(csvData => {
        const lines = csvData.split('\n');

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].trim().split(',');
            const hectare = values[0];
            const shift = values[1];
            const count = values[2];
            const age = values[3];
            const fur = values[4];
            const location = values[5];
            const run = values[6];
            const chase = values[7];
            const climb = values[8];
            const eat = values[9];
            const forage = values[10];

            data.push({ hectare, shift, count, age, fur, location, run, chase, climb, eat, forage, i });
        }        

        data.forEach(d => {
            drawPoint(d);
          });

        circles = d3.selectAll("circle");

          circles.on("click", function() {

              const circleId = d3.select(this).attr("id");
              const main_x = d3.select(this).attr("cx");
              const main_y = d3.select(this).attr("cy");
          
              const diffCircles = circles.filter(function() {
                  return d3.select(this).attr("id") != circleId;
              });

              const sameCircles = circles.filter(function() {
                return d3.select(this).attr("id") === circleId;
            });

            sameCircles.each(function() {
                const cx = d3.select(this).attr("cx");
                const cy = d3.select(this).attr("cy");
            
                svg1.append("line")
                    .attr("id", "local")
                    .attr("x1", main_x)
                    .attr("y1", main_y)
                    .attr("x2", cx)
                    .attr("y2", cy)
                    .attr("stroke", "black")
                    .attr("stroke-width", 3)
                    .attr("opacity", 0.5);
            });
          
              diffCircles.style("opacity", 0);
              sameCircles.attr('r', 10);

              valueSelected = data[parseInt(circleId.substring(circleId.lastIndexOf("-") + 1))];
              const activityScores = {
                Chase: valueSelected.chase === "True" ? 10 : 1,
                Climb: valueSelected.climb === "True" ? 10 : 1,
                Eat: valueSelected.eat === "True" ? 10 : 1,
                Forage: valueSelected.forage === "True" ? 10 : 1,
                Run: valueSelected.run === "True" ? 10 : 1
              };
              spiderPlot(activityScores, valueSelected.shift);
          });
          
          circles.on("mouseout", function() {
            circles.style("opacity", 1).attr('r', 7);
            d3.selectAll("#local").remove();
            svg2.selectAll("*").remove();
            displayInstructions();
        });

});

displayInstructions();


function drawPoint(point) {
    const column = parseInt(point.hectare.slice(0, -1));
    const row = parseInt(point.hectare.slice(-1).charCodeAt(0) - 64);

    for (let i = 0; i < point.count; i++) {
        const cx = (column - 1) * boxWidth + Math.random() * boxWidth;
        const cy = (row - 1) * boxHeight + Math.random() * boxHeight;
        
        svg1.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 7)
        .attr("id", `circle-${point.i}`)
        .attr('fill', colorMap[point.fur])
        .style("stroke", "black")
        .style("stroke-width", 2);
    }
}

function spiderPlot(point, shift) {

    svg2.selectAll("*").remove();

    let radius = width / 20 - 50;

    radialScale = d3.scaleLinear()
        .domain([0, 10])
        .range([0, radius]);

    let featureData = features.map((f, i) => {
        let angle = (Math.PI / 2) + (2 * Math.PI * i / features.length);
        return {
            "name": f,
            "angle": angle,
            "line_coord": angleToCoordinate(angle, 10, radialScale),
            "label_coord": angleToCoordinate(angle, 10.5, radialScale)
        };
    });

    if (shift === 'AM') {
        svg2.append("image")
        .attr("xlink:href", "images/sun.png")
        .attr("x", width / 20 - 120)
        .attr("y", height / 6 + 20)
        .attr("width", 200)
        .attr("height", 200);
    } else if (shift === 'PM') {
        svg2.append("image")
        .attr("xlink:href", "images/moon.png")
        .attr("x", width / 20 - 100)
        .attr("y", height / 6 + 20)
        .attr("width", 200)
        .attr("height", 200);
    }

    svg2.selectAll("line")
        .data(featureData)
        .join(
            enter => enter.append("line")
                .attr("x1", width / 20 - 20)
                .attr("y1", height / 6 + 120)
                .attr("x2", d => d.line_coord.x - 20)
                .attr("y2", d => d.line_coord.y + 120)
                .attr("stroke", "black")
                .attr("stroke-width", 3)
        );

    svg2.selectAll(".axislabel")
        .data(featureData)
        .join(
            enter => enter.append("text")
                .attr("x", d => d.label_coord.x - 20)
                .attr("y", d => d.label_coord.y + 120)
                .text(d => d.name)
                .style("font-weight", "bold")
                .style("font-size", "15px") 
        );
    
    svg2.append("path")
        .datum(getPathCoordinates(point))
        .attr("d", d3.line().x(d => d.x - 20).y(d => d.y + 120))
        .attr("fill", "#9c967d")
        .attr("stroke-opacity", 1)
        .attr("opacity", 0.8)
        ;

    svg2.append("text")
        .attr("x", 40)
        .attr("y", 40)
        .text("Activities Upon Human Interaction")
        .style("font-weight", "bold")
        .style("font-size", "25px");
}

 function angleToCoordinate(angle, value) {
    let x = Math.cos(angle) * radialScale(value);
    let y = Math.sin(angle) * radialScale(value);
    return { "x": width / 20 + x, "y": height / 6 - y };
}

function getPathCoordinates(data_point) {
    let coordinates = [];
    for (var i = 0; i < features.length; i++) {
        let ft_name = features[i];
        let angle = (Math.PI / 2) + (2 * Math.PI * i / features.length);
        coordinates.push(angleToCoordinate(angle, data_point[ft_name]));
    }
    return coordinates;
}

function displayInstructions() {
    svg2.selectAll("*").remove();
    const message = "";
    svg2.append("text")
        .attr("x", 60)
        .attr("y", 60)
        .text("Welcome to Central Park!")
        .style("font-weight", "bold")
        .style("font-size", "30px");
        

    const link = svg2.append("a")
        .attr("xlink:href", "https://data.cityofnewyork.us/Environment/2018-Central-Park-Squirrel-Census-Squirrel-Data/vfnx-vebw/about_data")
        .attr("target", "_blank");
    link.append("text")
        .attr("x", 213)
        .attr("y", 121)
        .text("dataset")
        .style("font-size", "16px")
        .style("fill", "blue");

    svg2.append("text")
        .attr("x", 10)
        .attr("y", 100)
        .text("The map below illustrates the distribution of squirrels in Central Park.")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 120)
        .attr("style","white-space:pre")
        .text("Leveraging a comprehensive                 comprising information from ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 140)
        .text("3,023 sightings, including primary fur color and interactions with ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 160)
        .text("humans, this visualization divides the area into hectares.")
        .style("font-size", "15px");
        svg2.append("text")
        .attr("x", 10)
        .attr("y", 200)
        .text("Feel free to click on any squirrel to reveal others in the vicinity sharing ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 220)
        .text("similar attributes. Additionally, you can discover whether these ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 240)
        .text("squirrels engage in activities such as running, chasing, climbing, ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 260)
        .text("eating or foraging upon encountering human visitors, as well as a ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 280)
        .text("sun or moon symbol behind spider-chart representing specific ")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 10)
        .attr("y", 300)
        .text("times of the day when they are commonly sighted.")
        .style("font-size", "15px");

    svg2.append("text")
        .attr("x", 200)
        .attr("y", 355)
        .text("Legend")
        .style("font-weight", "bold")
        .style("font-size", "20px");

    svg2.append('circle')
        .attr('cx', 180)
        .attr('cy', 385)
        .attr('r', 10)
        .attr('fill', "#808080")
        .style("stroke", "black")
        .style("stroke-width", 2);
    svg2.append('circle')
        .attr('cx', 180)
        .attr('cy', 415)
        .attr('r', 10)
        .attr('fill', "#D2691E")
        .style("stroke", "black")
        .style("stroke-width", 2);
    svg2.append('circle')
        .attr('cx', 180)
        .attr('cy', 445)
        .attr('r', 10)
        .attr('fill', "#000000")
        .style("stroke", "black")
        .style("stroke-width", 2);
    svg2.append("text")
        .attr("x", 200)
        .attr("y", 390)
        .text("Gray Squirrels")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 200)
        .attr("y", 420)
        .text("Cinnamon Squirrels")
        .style("font-size", "15px");
    svg2.append("text")
        .attr("x", 200)
        .attr("y", 450)
        .text("Black Squirrels")
        .style("font-size", "15px");

}