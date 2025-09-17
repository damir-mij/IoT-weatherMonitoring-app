import React, {useEffect, useState} from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';
import BasicCard from "./BasicCard";
import {Grid} from "@mui/material";

const PlotComponent = (props) => {
    const [temperatureData, setTemperatureData] = useState([]);
    const [humidityData, setHumidityData] = useState([]);
    const [pressureData, setPressureData] = useState([]);
    const [yMax, setYMax] = useState(10); // Initial maximum value for y-axis

    useEffect(() => {
        const fetchData = async () => {
            try {
                const responseTemperature = await axios.get('http://localhost:5000/api/temperature');
                const responseHumidity = await axios.get('http://localhost:5000/api/humidity');
                const responsePressure = await axios.get('http://localhost:5000/api/pressure');

                setTemperatureData(responseTemperature.data);
                setHumidityData(responseHumidity.data);
                setPressureData(responsePressure.data);

                const allData = [
                    ...responseTemperature.data,
                    ...responseHumidity.data,
                    ...responsePressure.data,
                ];
                const maxNumber = Math.max(...allData.map(entry => entry.value));
                setYMax(Math.max(yMax, maxNumber));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();

        const interval = setInterval(fetchData, 450);

        return () => {
            clearInterval(interval);
        };
    }, [yMax]);

    const lastTenTemperatureData = temperatureData.slice(-30);
    const temperatureTimestamps = lastTenTemperatureData.map(entry => entry.timestamp);
    const temperatureValues = lastTenTemperatureData.map(entry => entry.value);

    const lastTenHumidityData = humidityData.slice(-30);
    const humidityTimestamps = lastTenHumidityData.map(entry => entry.timestamp);
    const humidityValues = lastTenHumidityData.map(entry => entry.value);

    const lastTenPressureData = pressureData.slice(-30);
    const pressureTimestamps = lastTenPressureData.map(entry => entry.timestamp);
    const pressureValues = lastTenPressureData.map(entry => entry.value);

    return (
        <>
            {props.graph === "" && <Grid container spacing={1}>
                <Grid item xs={4}>
                    <BasicCard graph={"Temperature"} unit={"°C"}
                               value={temperatureValues.at((temperatureValues.length - 1))}
                               onCardClick={() => props.setGraph("Temperature")}/>
                </Grid>
                <Grid item xs={4}>
                    <BasicCard graph={"Pressure"} unit={"Pa"} value={pressureValues.at((pressureValues.length - 1))}
                               onCardClick={() => props.setGraph("Pressure")}/>
                </Grid>
                <Grid item xs={4}>
                    <BasicCard graph={"Humidity"} unit={" %"}
                               value={humidityValues.at((humidityValues.length - 1))}
                               onCardClick={() => props.setGraph("Humidity")}/>
                </Grid>
            </Grid>}
            {props.graph === "Temperature" && <Plot
                data={[
                    {
                        x: temperatureTimestamps,
                        y: temperatureValues,
                        type: 'scatter',
                        mode: 'lines+markers',
                        marker: {color: 'blue'},
                    },
                ]}
                layout={{
                    title: 'Temperature',
                    xaxis: {title: 'Timestamp'},
                    yaxis: {title: 'Temperature', autorange: true, range: [0, yMax]},
                }}
            />
            }

            {props.graph === "Humidity" && <Plot
                data={[
                    {
                        x: humidityTimestamps,
                        y: humidityValues,
                        type: 'scatter',
                        mode: 'lines+markers',
                        marker: {color: 'green'},
                    },
                ]}
                layout={{
                    title: 'Humidity',
                    xaxis: {title: 'Timestamp'},
                    yaxis: {title: 'Humidity', autorange: true, range: [0, yMax]},
                }}
            />}

            {props.graph === "Pressure" && <Plot
                data={[
                    {
                        x: pressureTimestamps,
                        y: pressureValues,
                        type: 'scatter',
                        mode: 'lines+markers',
                        marker: {color: 'red'},
                    },
                ]}
                layout={{
                    title: 'Pressure',
                    xaxis: {title: 'Timestamp'},
                    yaxis: {title: 'Pressure', autorange: true, range: [0, yMax]},
                }}
            />}

        </>
    );
};

export default PlotComponent;

/* PRETHODNI KOD KOJI SIG. RADI - JEDAN PLOT SAMO
import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';

const PlotComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/numbers');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();

    // Polling function to fetch updated data every second
    const interval = setInterval(fetchData, 1000);

    // Clean up the interval on component unmount
    return () => {
      clearInterval(interval);
    };
  }, []);

  // Retrieve the last 10 data points
  const lastTenData = data.slice(-10);

  const timestamps = lastTenData.map(entry => entry.timestamp);
  const numbers = lastTenData.map(entry => entry.number);

  return (
    <Plot
      data={[
        {
          x: timestamps,
          y: numbers,
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: 'blue' },
        },
      ]}
      layout={{
        title: '',
        xaxis: { title: 'Timestamp' },
        yaxis: { title: 'Number' },
      }}
    />
  );
};

export default PlotComponent;
*/
/* ORIGINALNI KOD ZA PLOT
import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';

const PlotComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/numbers');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  // Retrieve the last 10 data points
  const lastTenData = data.slice(-10);

  const timestamps = lastTenData.map(entry => entry.timestamp);
  const numbers = lastTenData.map(entry => entry.number);

  return (
    <Plot
      data={[
        {
          x: timestamps,
          y: numbers,
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: 'blue' },
        },
      ]}
      layout={{
        title: 'Random Numbers',
        xaxis: { title: 'Timestamp' },
        yaxis: { title: 'Number' },
      }}
    />
  );
};

export default PlotComponent;

*/