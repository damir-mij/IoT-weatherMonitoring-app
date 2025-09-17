import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const bull = (
    <Box
        component="span"
        sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
        •
    </Box>
);

export default function BasicCard(props) {
    return (
        <Card sx={{ minWidth: 275, margin: 3 }}>
            <CardContent>
                <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                    Last measured value
                </Typography>
                <Typography variant="h5" component="div">
                    {props.graph}
                </Typography>
                <Typography variant="body1">
                    {props.value} {props.unit}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={() => props.onCardClick()}>SHOW GRAPH</Button>
            </CardActions>
        </Card>
    );
}