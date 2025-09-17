import React, {useEffect, useState} from 'react';
import PlotComponent from './plotComponent';
import ResponsiveAppBar from "./ResponsiveAppBar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';

const App = () => {
    const [graph, setGraph] = useState("")

    const style = {
        visibility: graph !== "" ? "" : "hidden",
        marginRight: "40px",
        fontSize: 35
    }

    return (
        <div>
            <ResponsiveAppBar setGraph={(value) => setGraph(value)}/>
            <div style={{display: "flex", flexDirection: "row", margin: "32px", padding: 3, alignItems: "center"}}>
                <ArrowCircleLeftIcon color="primary" style={style} onClick={() => setGraph("")}/>
                <Typography variant="h3">Data visualization</Typography>
            </div>
            <PlotComponent graph={graph} setGraph={(value) => setGraph(value)}/>
        </div>
    );
};

export default App;

