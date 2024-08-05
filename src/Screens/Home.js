import { Box } from "@mui/material";
import React from "react";
import Inprogress from "../Components/Inprogress";

function Home({screenHeight}){
    return(
        <Box>
            <Inprogress screenHeight={screenHeight} />
        </Box>
    )
}

export default Home